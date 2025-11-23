
export type Token<T = any> = Constructor<T> | InjectionToken<T> | string | symbol;

export interface Constructor<T = any> {
  new (...args: any[]): T;
}

export interface AbstractConstructor<T = any> {
  prototype: T;
}

export class InjectionToken<T = any> {
  constructor(
    public readonly description: string,
    public readonly options?: { factory?: () => T }
  ) {}

  toString(): string {
    return `InjectionToken(${this.description})`;
  }
}

export interface ClassProvider<T = any> {
  provide: Token<T>;
  useClass: Constructor<T>;
}

export interface ValueProvider<T = any> {
  provide: Token<T>;
  useValue: T;
}

export interface FactoryProvider<T = any> {
  provide: Token<T>;
  useFactory: (...deps: any[]) => T;
  deps?: Token[];
}

export interface ExistingProvider<T = any> {
  provide: Token<T>;
  useExisting: Token<T>;
}

export type Provider<T = any> =
  | Constructor<T>
  | ClassProvider<T>
  | ValueProvider<T>
  | FactoryProvider<T>
  | ExistingProvider<T>;

export interface InjectableOptions {
  providedIn?: 'root' | 'platform' | null;
  scope?: 'singleton' | 'transient' | 'request';
}

export interface ComponentOptions {
  selector?: string;
  providers?: Provider[];
  template?: string;
}

export interface OnInit {
  onInit(): void | Promise<void>;
}

export interface OnDestroy {
  onDestroy(): void | Promise<void>;
}

export interface AfterInject {
  afterInject(): void | Promise<void>;
}

export function hasOnInit(obj: any): obj is OnInit {
  return obj && typeof obj.onInit === 'function';
}

export function hasOnDestroy(obj: any): obj is OnDestroy {
  return obj && typeof obj.onDestroy === 'function';
}

export function hasAfterInject(obj: any): obj is AfterInject {
  return obj && typeof obj.afterInject === 'function';
}
