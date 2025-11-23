import 'reflect-metadata';

export {
  Token,
  Constructor,
  AbstractConstructor,
  InjectionToken,
  Provider,
  ClassProvider,
  ValueProvider,
  FactoryProvider,
  ExistingProvider,
  InjectableOptions,
  ComponentOptions,
  OnInit,
  OnDestroy,
  AfterInject,
  hasOnInit,
  hasOnDestroy,
  hasAfterInject,
} from './types';

export {
  METADATA_KEYS,
  setInjectableMetadata,
  getInjectableMetadata,
  isInjectable,
  setComponentMetadata,
  getComponentMetadata,
  isComponent,
  getParamTypes,
  getInjectMetadata,
  resolveParamToken,
  isOptionalParam,
  isSelfParam,
  isSkipSelfParam,
} from './metadata';

export {
  Injectable,
  Component,
  Inject,
  Optional,
  Self,
  SkipSelf,
} from './decorators';

export { Container, InjectionError } from './container';

export {
  Injector,
  rootInjector,
  PlatformInjector,
  createInjector,
  createChildInjector,
  createModule,
  ModuleConfig,
} from './injector';

export {
  LifecycleManager,
  lifecycleManager,
  Managed,
  withLifecycle,
  safeInit,
  safeDestroy,
} from './lifecycle';
