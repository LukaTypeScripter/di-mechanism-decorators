"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Injectable = Injectable;
exports.Component = Component;
exports.Inject = Inject;
exports.Optional = Optional;
exports.Self = Self;
exports.SkipSelf = SkipSelf;
var metadata_1 = require("./metadata");
var injector_1 = require("./injector");
/**
 * @Injectable decorator
 * Marks a class as injectable and optionally registers it with the root injector
 *
 * @example
 * ```typescript
 * @Injectable()
 * class MyService {}
 *
 * @Injectable({ providedIn: 'root' })
 * class SingletonService {}
 *
 * @Injectable({ scope: 'transient' })
 * class TransientService {}
 * ```
 */
function Injectable(options) {
    if (options === void 0) { options = {}; }
    return function (target) {
        var defaultOptions = __assign({ providedIn: null, scope: 'singleton' }, options);
        (0, metadata_1.setInjectableMetadata)(target, defaultOptions);
        if (defaultOptions.providedIn === 'root') {
            injector_1.rootInjector.register(target);
        }
        return target;
    };
}
/**
 * @Component decorator
 * Marks a class as a component with its own providers
 *
 * @example
 * ```typescript
 * @Component({
 *   selector: 'app-root',
 *   providers: [MyService],
 *   template: '<div>Hello</div>'
 * })
 * class AppComponent {}
 * ```
 */
function Component(options) {
    if (options === void 0) { options = {}; }
    return function (target) {
        // Components are implicitly injectable
        (0, metadata_1.setInjectableMetadata)(target, { providedIn: null, scope: 'transient' });
        (0, metadata_1.setComponentMetadata)(target, options);
        return target;
    };
}
/**
 * @Inject decorator
 * Specifies a custom token for dependency injection
 *
 * @example
 * ```typescript
 * const API_URL = new InjectionToken<string>('API_URL');
 *
 * @Injectable()
 * class ApiService {
 *   constructor(@Inject(API_URL) private apiUrl: string) {}
 * }
 * ```
 */
function Inject(token) {
    return function (target, propertyKey, parameterIndex) {
        (0, metadata_1.setInjectMetadata)(target, parameterIndex, token);
    };
}
/**
 * @Optional decorator
 * Marks a dependency as optional (won't throw if not found)
 *
 * @example
 * ```typescript
 * @Injectable()
 * class MyService {
 *   constructor(@Optional() private logger?: LoggerService) {}
 * }
 * ```
 */
function Optional() {
    return function (target, propertyKey, parameterIndex) {
        (0, metadata_1.setOptionalMetadata)(target, parameterIndex);
    };
}
/**
 * @Self decorator
 * Only look for dependency in the current injector (don't traverse parent)
 *
 * @example
 * ```typescript
 * @Injectable()
 * class MyService {
 *   constructor(@Self() private localService: LocalService) {}
 * }
 * ```
 */
function Self() {
    return function (target, propertyKey, parameterIndex) {
        (0, metadata_1.setSelfMetadata)(target, parameterIndex);
    };
}
/**
 * @SkipSelf decorator
 * Skip the current injector and look in parent injectors only
 *
 * @example
 * ```typescript
 * @Injectable()
 * class ChildService {
 *   constructor(@SkipSelf() private parentService: ParentService) {}
 * }
 * ```
 */
function SkipSelf() {
    return function (target, propertyKey, parameterIndex) {
        (0, metadata_1.setSkipSelfMetadata)(target, parameterIndex);
    };
}
