
import {
  Token,
  Provider,
  Constructor,
  ClassProvider,
  ValueProvider,
  FactoryProvider,
  ExistingProvider,
  InjectionToken,
  hasOnInit,
  hasAfterInject,
} from './types';
import {
  isInjectable,
  getInjectableMetadata,
  getParamTypes,
  getInjectMetadata,
  isOptionalParam,
  isSelfParam,
  isSkipSelfParam,
  resolveParamToken,
} from './metadata';


export class InjectionError extends Error {
  constructor(message: string, public readonly token?: Token) {
    super(message);
    this.name = 'InjectionError';
  }
}


interface ProviderRecord<T = any> {
  token: Token<T>;
  useClass?: Constructor<T>;
  useValue?: T;
  useFactory?: (...deps: any[]) => T;
  useExisting?: Token<T>;
  deps?: Token[];
  scope: 'singleton' | 'transient' | 'request';
  instance?: T;
}


export class Container {
  private providers = new Map<Token, ProviderRecord>();
  private resolving = new Set<Token>();

  constructor(private parent?: Container) {}


  register<T>(provider: Provider<T>): this {
    const record = this.normalizeProvider(provider);
    this.providers.set(record.token, record);
    return this;
  }


  registerAll(providers: Provider[]): this {
    providers.forEach((provider) => this.register(provider));
    return this;
  }


  has(token: Token): boolean {
    return this.providers.has(token);
  }


  hasInHierarchy(token: Token): boolean {
    if (this.has(token)) return true;
    return this.parent ? this.parent.hasInHierarchy(token) : false;
  }


  resolve<T>(token: Token<T>, options: ResolveOptions = {}): T {
    const { optional = false, self = false, skipSelf = false } = options;

    if (skipSelf) {
      if (!this.parent) {
        if (optional) return undefined as T;
        throw new InjectionError(
          `No parent injector available for @SkipSelf() on token: ${this.tokenToString(token)}`,
          token
        );
      }
      return this.parent.resolve(token, { ...options, skipSelf: false });
    }

    const record = this.getProviderRecord(token, self);

    if (!record) {
      if (this.isAutoRegisterable(token)) {
        this.register(token as Constructor);
        return this.resolve(token, options);
      }

      if (optional) return undefined as T;
      throw new InjectionError(
        `No provider found for token: ${this.tokenToString(token)}`,
        token
      );
    }

    return this.instantiate(record);
  }


  createChild(): Container {
    return new Container(this);
  }


  getParent(): Container | undefined {
    return this.parent;
  }


  clearInstances(): void {
    this.providers.forEach((record) => {
      record.instance = undefined;
    });
  }


  async destroy(): Promise<void> {
    const destroyPromises: Promise<void>[] = [];

    this.providers.forEach((record) => {
      if (record.instance && typeof record.instance === 'object') {
        const instance = record.instance as any;
        if (typeof instance.onDestroy === 'function') {
          const result = instance.onDestroy();
          if (result instanceof Promise) {
            destroyPromises.push(result);
          }
        }
      }
    });

    await Promise.all(destroyPromises);
    this.providers.clear();
  }


  private getProviderRecord(token: Token, selfOnly: boolean): ProviderRecord | undefined {
    if (this.providers.has(token)) {
      return this.providers.get(token);
    }

    if (!selfOnly && this.parent) {
      return this.parent.getProviderRecord(token, false);
    }

    return undefined;
  }


  private normalizeProvider<T>(provider: Provider<T>): ProviderRecord<T> {
    if (typeof provider === 'function') {
      const metadata = getInjectableMetadata(provider);
      return {
        token: provider,
        useClass: provider as Constructor<T>,
        scope: metadata?.scope || 'singleton',
      };
    }

    if ('useClass' in provider) {
      const classProvider = provider as ClassProvider<T>;
      const metadata = getInjectableMetadata(classProvider.useClass);
      return {
        token: classProvider.provide,
        useClass: classProvider.useClass,
        scope: metadata?.scope || 'singleton',
      };
    }

    if ('useValue' in provider) {
      const valueProvider = provider as ValueProvider<T>;
      return {
        token: valueProvider.provide,
        useValue: valueProvider.useValue,
        scope: 'singleton',
        instance: valueProvider.useValue,
      };
    }

    if ('useFactory' in provider) {
      const factoryProvider = provider as FactoryProvider<T>;
      return {
        token: factoryProvider.provide,
        useFactory: factoryProvider.useFactory,
        deps: factoryProvider.deps || [],
        scope: 'singleton',
      };
    }

    if ('useExisting' in provider) {
      const existingProvider = provider as ExistingProvider<T>;
      return {
        token: existingProvider.provide,
        useExisting: existingProvider.useExisting,
        scope: 'singleton',
      };
    }

    throw new InjectionError(`Invalid provider configuration: ${JSON.stringify(provider)}`);
  }


  private instantiate<T>(record: ProviderRecord<T>): T {
    if (record.scope === 'singleton' && record.instance !== undefined) {
      return record.instance;
    }

    if (this.resolving.has(record.token)) {
      throw new InjectionError(
        `Circular dependency detected for token: ${this.tokenToString(record.token)}`,
        record.token
      );
    }

    this.resolving.add(record.token);

    try {
      let instance: T;

      if (record.useValue !== undefined) {
        instance = record.useValue;
      } else if (record.useFactory) {
        const deps = (record.deps || []).map((dep) => this.resolve(dep));
        instance = record.useFactory(...deps);
      } else if (record.useExisting) {
        instance = this.resolve(record.useExisting);
      } else if (record.useClass) {
        instance = this.createInstance(record.useClass);
      } else {
        throw new InjectionError(
          `Invalid provider record for token: ${this.tokenToString(record.token)}`,
          record.token
        );
      }

      // Store singleton instance
      if (record.scope === 'singleton') {
        record.instance = instance;
      }

      return instance;
    } finally {
      this.resolving.delete(record.token);
    }
  }


  private createInstance<T>(ctor: Constructor<T>): T {
    const paramTypes = getParamTypes(ctor);
    const injectTokens = getInjectMetadata(ctor);

    const dependencies = paramTypes.map((paramType: any, index: number) => {
      const token = resolveParamToken(ctor, index) || paramType;
      const isOptional = isOptionalParam(ctor, index);
      const isSelf = isSelfParam(ctor, index);
      const isSkipSelf = isSkipSelfParam(ctor, index);

      if (!token) {
        if (isOptional) return undefined;
        throw new InjectionError(
          `Cannot resolve parameter ${index} of ${ctor.name}: no type information available`,
          undefined
        );
      }

      return this.resolve(token, {
        optional: isOptional,
        self: isSelf,
        skipSelf: isSkipSelf,
      });
    });

    const instance = new ctor(...dependencies);

    this.invokeLifecycleHooks(instance);

    return instance;
  }


  private async invokeLifecycleHooks(instance: any): Promise<void> {
    if (hasAfterInject(instance)) {
      await instance.afterInject();
    }

    if (hasOnInit(instance)) {
      await instance.onInit();
    }
  }

  private isAutoRegisterable(token: Token): boolean {
    return typeof token === 'function' && isInjectable(token);
  }


  private tokenToString(token: Token): string {
    if (typeof token === 'function') {
      return token.name || 'Anonymous';
    }
    if (token instanceof InjectionToken) {
      return token.toString();
    }
    if (typeof token === 'symbol') {
      return token.toString();
    }
    return String(token);
  }
}


interface ResolveOptions {
  optional?: boolean;
  self?: boolean;
  skipSelf?: boolean;
}
