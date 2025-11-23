
import { Container, InjectionError } from './container';
import {
  Token,
  Provider,
  Constructor,
} from './types';
import { getComponentMetadata } from './metadata';


export class Injector {
  private container: Container;
  private children: Set<Injector> = new Set();
  private destroyed = false;

  constructor(
    providers: Provider[] = [],
    private parent?: Injector,
    private name?: string
  ) {
    this.container = new Container(parent?.container);
    this.container.registerAll(providers);

    this.container.register({
      provide: Injector,
      useValue: this,
    });

    if (parent) {
      parent.children.add(this);
    }
  }


  get<T>(token: Token<T>, notFoundValue?: T): T {
    this.checkDestroyed();

    try {
      return this.container.resolve(token);
    } catch (error) {
      if (notFoundValue !== undefined) {
        return notFoundValue;
      }
      throw error;
    }
  }


  has(token: Token): boolean {
    return this.container.hasInHierarchy(token);
  }


  register<T>(provider: Provider<T>): this {
    this.checkDestroyed();
    this.container.register(provider);
    return this;
  }


  createChild(providers: Provider[] = [], name?: string): Injector {
    this.checkDestroyed();
    return new Injector(providers, this, name);
  }


  createComponentInjector<T>(
    componentClass: Constructor<T>,
    additionalProviders: Provider[] = []
  ): { injector: Injector; instance: T } {
    this.checkDestroyed();

    const componentMetadata = getComponentMetadata(componentClass);
    const componentProviders = componentMetadata?.providers || [];

    const componentInjector = this.createChild(
      [...componentProviders, ...additionalProviders, componentClass],
      componentClass.name
    );

    const instance = componentInjector.get(componentClass);

    return { injector: componentInjector, instance };
  }


  getParent(): Injector | undefined {
    return this.parent;
  }


  getChildren(): Injector[] {
    return Array.from(this.children);
  }


  getName(): string | undefined {
    return this.name;
  }


  getPath(): string[] {
    const path: string[] = [];
    let current: Injector | undefined = this;

    while (current) {
      path.unshift(current.name || 'anonymous');
      current = current.parent;
    }

    return path;
  }


  async destroy(): Promise<void> {
    if (this.destroyed) return;

    for (const child of this.children) {
      await child.destroy();
    }
    this.children.clear();

    await this.container.destroy();

    if (this.parent) {
      this.parent.children.delete(this);
    }

    this.destroyed = true;
  }


  isDestroyed(): boolean {
    return this.destroyed;
  }

  private checkDestroyed(): void {
    if (this.destroyed) {
      throw new InjectionError('Injector has been destroyed');
    }
  }
}


export const rootInjector = new Injector([], undefined, 'root');


export class PlatformInjector extends Injector {
  private static instance: PlatformInjector;

  private constructor() {
    super([], undefined, 'platform');
  }

  static getInstance(): PlatformInjector {
    if (!PlatformInjector.instance) {
      PlatformInjector.instance = new PlatformInjector();
    }
    return PlatformInjector.instance;
  }

  static reset(): void {
    if (PlatformInjector.instance) {
      PlatformInjector.instance.destroy();
      PlatformInjector.instance = undefined!;
    }
  }
}


export function createInjector(providers: Provider[], name?: string): Injector {
  return new Injector(providers, undefined, name);
}


export function createChildInjector(
  providers: Provider[],
  name?: string
): Injector {
  return rootInjector.createChild(providers, name);
}


export interface ModuleConfig {
  providers?: Provider[];
  imports?: Injector[];
  exports?: Token[];
}

export function createModule(config: ModuleConfig, name?: string): Injector {
  const { providers = [], imports = [], exports: exportTokens = [] } = config;

  const importedProviders: Provider[] = [];
  for (const importedInjector of imports) {
    for (const token of exportTokens) {
      if (importedInjector.has(token)) {
        importedProviders.push({
          provide: token,
          useFactory: () => importedInjector.get(token),
        });
      }
    }
  }

  return createInjector([...importedProviders, ...providers], name);
}
