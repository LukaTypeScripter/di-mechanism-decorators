"use strict";
/**
 * Mini-Angular - A lightweight DI Framework with Decorators
 *
 * @example
 * ```typescript
 * import {
 *   Injectable,
 *   Component,
 *   Inject,
 *   InjectionToken,
 *   rootInjector
 * } from 'mini-angular';
 *
 * // Define an injection token
 * const API_URL = new InjectionToken<string>('API_URL');
 *
 * // Create an injectable service
 * @Injectable({ providedIn: 'root' })
 * class ApiService {
 *   constructor(@Inject(API_URL) private apiUrl: string) {}
 * }
 *
 * // Create a component
 * @Component({
 *   providers: [ApiService]
 * })
 * class MyComponent {
 *   constructor(private api: ApiService) {}
 * }
 * ```
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.safeDestroy = exports.safeInit = exports.withLifecycle = exports.Managed = exports.lifecycleManager = exports.LifecycleManager = exports.createModule = exports.createChildInjector = exports.createInjector = exports.PlatformInjector = exports.rootInjector = exports.Injector = exports.InjectionError = exports.Container = exports.SkipSelf = exports.Self = exports.Optional = exports.Inject = exports.Component = exports.Injectable = exports.isSkipSelfParam = exports.isSelfParam = exports.isOptionalParam = exports.resolveParamToken = exports.getInjectMetadata = exports.getParamTypes = exports.isComponent = exports.getComponentMetadata = exports.setComponentMetadata = exports.isInjectable = exports.getInjectableMetadata = exports.setInjectableMetadata = exports.METADATA_KEYS = exports.hasAfterInject = exports.hasOnDestroy = exports.hasOnInit = exports.InjectionToken = void 0;
// Re-export reflect-metadata (must be imported first)
require("reflect-metadata");
// Types
var types_1 = require("./types");
Object.defineProperty(exports, "InjectionToken", { enumerable: true, get: function () { return types_1.InjectionToken; } });
Object.defineProperty(exports, "hasOnInit", { enumerable: true, get: function () { return types_1.hasOnInit; } });
Object.defineProperty(exports, "hasOnDestroy", { enumerable: true, get: function () { return types_1.hasOnDestroy; } });
Object.defineProperty(exports, "hasAfterInject", { enumerable: true, get: function () { return types_1.hasAfterInject; } });
// Metadata utilities
var metadata_1 = require("./metadata");
Object.defineProperty(exports, "METADATA_KEYS", { enumerable: true, get: function () { return metadata_1.METADATA_KEYS; } });
Object.defineProperty(exports, "setInjectableMetadata", { enumerable: true, get: function () { return metadata_1.setInjectableMetadata; } });
Object.defineProperty(exports, "getInjectableMetadata", { enumerable: true, get: function () { return metadata_1.getInjectableMetadata; } });
Object.defineProperty(exports, "isInjectable", { enumerable: true, get: function () { return metadata_1.isInjectable; } });
Object.defineProperty(exports, "setComponentMetadata", { enumerable: true, get: function () { return metadata_1.setComponentMetadata; } });
Object.defineProperty(exports, "getComponentMetadata", { enumerable: true, get: function () { return metadata_1.getComponentMetadata; } });
Object.defineProperty(exports, "isComponent", { enumerable: true, get: function () { return metadata_1.isComponent; } });
Object.defineProperty(exports, "getParamTypes", { enumerable: true, get: function () { return metadata_1.getParamTypes; } });
Object.defineProperty(exports, "getInjectMetadata", { enumerable: true, get: function () { return metadata_1.getInjectMetadata; } });
Object.defineProperty(exports, "resolveParamToken", { enumerable: true, get: function () { return metadata_1.resolveParamToken; } });
Object.defineProperty(exports, "isOptionalParam", { enumerable: true, get: function () { return metadata_1.isOptionalParam; } });
Object.defineProperty(exports, "isSelfParam", { enumerable: true, get: function () { return metadata_1.isSelfParam; } });
Object.defineProperty(exports, "isSkipSelfParam", { enumerable: true, get: function () { return metadata_1.isSkipSelfParam; } });
// Decorators
var decorators_1 = require("./decorators");
Object.defineProperty(exports, "Injectable", { enumerable: true, get: function () { return decorators_1.Injectable; } });
Object.defineProperty(exports, "Component", { enumerable: true, get: function () { return decorators_1.Component; } });
Object.defineProperty(exports, "Inject", { enumerable: true, get: function () { return decorators_1.Inject; } });
Object.defineProperty(exports, "Optional", { enumerable: true, get: function () { return decorators_1.Optional; } });
Object.defineProperty(exports, "Self", { enumerable: true, get: function () { return decorators_1.Self; } });
Object.defineProperty(exports, "SkipSelf", { enumerable: true, get: function () { return decorators_1.SkipSelf; } });
// Container
var container_1 = require("./container");
Object.defineProperty(exports, "Container", { enumerable: true, get: function () { return container_1.Container; } });
Object.defineProperty(exports, "InjectionError", { enumerable: true, get: function () { return container_1.InjectionError; } });
// Injector
var injector_1 = require("./injector");
Object.defineProperty(exports, "Injector", { enumerable: true, get: function () { return injector_1.Injector; } });
Object.defineProperty(exports, "rootInjector", { enumerable: true, get: function () { return injector_1.rootInjector; } });
Object.defineProperty(exports, "PlatformInjector", { enumerable: true, get: function () { return injector_1.PlatformInjector; } });
Object.defineProperty(exports, "createInjector", { enumerable: true, get: function () { return injector_1.createInjector; } });
Object.defineProperty(exports, "createChildInjector", { enumerable: true, get: function () { return injector_1.createChildInjector; } });
Object.defineProperty(exports, "createModule", { enumerable: true, get: function () { return injector_1.createModule; } });
// Lifecycle
var lifecycle_1 = require("./lifecycle");
Object.defineProperty(exports, "LifecycleManager", { enumerable: true, get: function () { return lifecycle_1.LifecycleManager; } });
Object.defineProperty(exports, "lifecycleManager", { enumerable: true, get: function () { return lifecycle_1.lifecycleManager; } });
Object.defineProperty(exports, "Managed", { enumerable: true, get: function () { return lifecycle_1.Managed; } });
Object.defineProperty(exports, "withLifecycle", { enumerable: true, get: function () { return lifecycle_1.withLifecycle; } });
Object.defineProperty(exports, "safeInit", { enumerable: true, get: function () { return lifecycle_1.safeInit; } });
Object.defineProperty(exports, "safeDestroy", { enumerable: true, get: function () { return lifecycle_1.safeDestroy; } });
