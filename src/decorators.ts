import {
  Token,
  InjectableOptions,
  ComponentOptions,
  Constructor,
} from './types';
import {
  setInjectableMetadata,
  setComponentMetadata,
  setInjectMetadata,
  setOptionalMetadata,
  setSelfMetadata,
  setSkipSelfMetadata,
} from './metadata';
import { rootInjector } from './injector';


export function Injectable(options: InjectableOptions = {}): ClassDecorator {
  return function <T extends Function>(target: T): T {
    const defaultOptions: InjectableOptions = {
      providedIn: null,
      scope: 'singleton',
      ...options,
    };

    setInjectableMetadata(target, defaultOptions);

    if (defaultOptions.providedIn === 'root') {
      rootInjector.register(target as unknown as Constructor);
    }

    return target;
  };
}


export function Component(options: ComponentOptions = {}): ClassDecorator {
  return function <T extends Function>(target: T): T {
    // Components are implicitly injectable
    setInjectableMetadata(target, { providedIn: null, scope: 'transient' });
    setComponentMetadata(target, options);
    return target;
  };
}


export function Inject(token: Token): ParameterDecorator {
  return function (
    target: Object,
    propertyKey: string | symbol | undefined,
    parameterIndex: number
  ): void {
    setInjectMetadata(target as Function, parameterIndex, token);
  };
}


export function Optional(): ParameterDecorator {
  return function (
    target: Object,
    propertyKey: string | symbol | undefined,
    parameterIndex: number
  ): void {
    setOptionalMetadata(target as Function, parameterIndex);
  };
}


export function Self(): ParameterDecorator {
  return function (
    target: Object,
    propertyKey: string | symbol | undefined,
    parameterIndex: number
  ): void {
    setSelfMetadata(target as Function, parameterIndex);
  };
}


export function SkipSelf(): ParameterDecorator {
  return function (
    target: Object,
    propertyKey: string | symbol | undefined,
    parameterIndex: number
  ): void {
    setSkipSelfMetadata(target as Function, parameterIndex);
  };
}
