"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Container = exports.InjectionError = void 0;
/**
 * Dependency Injection Container for Mini-Angular
 */
var types_1 = require("./types");
var metadata_1 = require("./metadata");
/**
 * Error thrown when a dependency cannot be resolved
 */
var InjectionError = /** @class */ (function (_super) {
    __extends(InjectionError, _super);
    function InjectionError(message, token) {
        var _this = _super.call(this, message) || this;
        _this.token = token;
        _this.name = 'InjectionError';
        return _this;
    }
    return InjectionError;
}(Error));
exports.InjectionError = InjectionError;
/**
 * DI Container - manages dependency registration and resolution
 */
var Container = /** @class */ (function () {
    function Container(parent) {
        this.parent = parent;
        this.providers = new Map();
        this.resolving = new Set();
    }
    /**
     * Register a provider with the container
     */
    Container.prototype.register = function (provider) {
        var record = this.normalizeProvider(provider);
        this.providers.set(record.token, record);
        return this;
    };
    /**
     * Register multiple providers
     */
    Container.prototype.registerAll = function (providers) {
        var _this = this;
        providers.forEach(function (provider) { return _this.register(provider); });
        return this;
    };
    /**
     * Check if a token is registered in this container (not parent)
     */
    Container.prototype.has = function (token) {
        return this.providers.has(token);
    };
    /**
     * Check if a token is registered anywhere in the hierarchy
     */
    Container.prototype.hasInHierarchy = function (token) {
        if (this.has(token))
            return true;
        return this.parent ? this.parent.hasInHierarchy(token) : false;
    };
    /**
     * Resolve a dependency by its token
     */
    Container.prototype.resolve = function (token, options) {
        if (options === void 0) { options = {}; }
        var _a = options.optional, optional = _a === void 0 ? false : _a, _b = options.self, self = _b === void 0 ? false : _b, _c = options.skipSelf, skipSelf = _c === void 0 ? false : _c;
        // Handle skipSelf - start from parent
        if (skipSelf) {
            if (!this.parent) {
                if (optional)
                    return undefined;
                throw new InjectionError("No parent injector available for @SkipSelf() on token: ".concat(this.tokenToString(token)), token);
            }
            return this.parent.resolve(token, __assign(__assign({}, options), { skipSelf: false }));
        }
        // Try to find the provider
        var record = this.getProviderRecord(token, self);
        if (!record) {
            // Check if it's a class that can be auto-registered
            if (this.isAutoRegisterable(token)) {
                this.register(token);
                return this.resolve(token, options);
            }
            if (optional)
                return undefined;
            throw new InjectionError("No provider found for token: ".concat(this.tokenToString(token)), token);
        }
        return this.instantiate(record);
    };
    /**
     * Create a child container with this container as parent
     */
    Container.prototype.createChild = function () {
        return new Container(this);
    };
    /**
     * Get the parent container
     */
    Container.prototype.getParent = function () {
        return this.parent;
    };
    /**
     * Clear all instances (useful for testing)
     */
    Container.prototype.clearInstances = function () {
        this.providers.forEach(function (record) {
            record.instance = undefined;
        });
    };
    /**
     * Destroy the container and all singleton instances
     */
    Container.prototype.destroy = function () {
        return __awaiter(this, void 0, void 0, function () {
            var destroyPromises;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        destroyPromises = [];
                        this.providers.forEach(function (record) {
                            if (record.instance && typeof record.instance === 'object') {
                                var instance = record.instance;
                                if (typeof instance.onDestroy === 'function') {
                                    var result = instance.onDestroy();
                                    if (result instanceof Promise) {
                                        destroyPromises.push(result);
                                    }
                                }
                            }
                        });
                        return [4 /*yield*/, Promise.all(destroyPromises)];
                    case 1:
                        _a.sent();
                        this.providers.clear();
                        return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Get provider record for a token
     */
    Container.prototype.getProviderRecord = function (token, selfOnly) {
        if (this.providers.has(token)) {
            return this.providers.get(token);
        }
        if (!selfOnly && this.parent) {
            return this.parent.getProviderRecord(token, false);
        }
        return undefined;
    };
    /**
     * Normalize different provider formats into a consistent record
     */
    Container.prototype.normalizeProvider = function (provider) {
        // Simple class provider
        if (typeof provider === 'function') {
            var metadata = (0, metadata_1.getInjectableMetadata)(provider);
            console.log(metadata);
            return {
                token: provider,
                useClass: provider,
                scope: (metadata === null || metadata === void 0 ? void 0 : metadata.scope) || 'singleton',
            };
        }
        // ClassProvider
        if ('useClass' in provider) {
            var classProvider = provider;
            var metadata = (0, metadata_1.getInjectableMetadata)(classProvider.useClass);
            return {
                token: classProvider.provide,
                useClass: classProvider.useClass,
                scope: (metadata === null || metadata === void 0 ? void 0 : metadata.scope) || 'singleton',
            };
        }
        // ValueProvider
        if ('useValue' in provider) {
            var valueProvider = provider;
            return {
                token: valueProvider.provide,
                useValue: valueProvider.useValue,
                scope: 'singleton',
                instance: valueProvider.useValue,
            };
        }
        // FactoryProvider
        if ('useFactory' in provider) {
            var factoryProvider = provider;
            return {
                token: factoryProvider.provide,
                useFactory: factoryProvider.useFactory,
                deps: factoryProvider.deps || [],
                scope: 'singleton',
            };
        }
        // ExistingProvider
        if ('useExisting' in provider) {
            var existingProvider = provider;
            return {
                token: existingProvider.provide,
                useExisting: existingProvider.useExisting,
                scope: 'singleton',
            };
        }
        throw new InjectionError("Invalid provider configuration: ".concat(JSON.stringify(provider)));
    };
    /**
     * Instantiate a provider record
     */
    Container.prototype.instantiate = function (record) {
        var _this = this;
        // Return existing instance for singletons
        if (record.scope === 'singleton' && record.instance !== undefined) {
            return record.instance;
        }
        // Detect circular dependencies
        if (this.resolving.has(record.token)) {
            throw new InjectionError("Circular dependency detected for token: ".concat(this.tokenToString(record.token)), record.token);
        }
        this.resolving.add(record.token);
        try {
            var instance = void 0;
            if (record.useValue !== undefined) {
                instance = record.useValue;
            }
            else if (record.useFactory) {
                var deps = (record.deps || []).map(function (dep) { return _this.resolve(dep); });
                instance = record.useFactory.apply(record, deps);
            }
            else if (record.useExisting) {
                instance = this.resolve(record.useExisting);
            }
            else if (record.useClass) {
                instance = this.createInstance(record.useClass);
            }
            else {
                throw new InjectionError("Invalid provider record for token: ".concat(this.tokenToString(record.token)), record.token);
            }
            // Store singleton instance
            if (record.scope === 'singleton') {
                record.instance = instance;
            }
            return instance;
        }
        finally {
            this.resolving.delete(record.token);
        }
    };
    /**
     * Create an instance of a class with dependency injection
     */
    Container.prototype.createInstance = function (ctor) {
        var _this = this;
        var paramTypes = (0, metadata_1.getParamTypes)(ctor);
        var injectTokens = (0, metadata_1.getInjectMetadata)(ctor);
        var dependencies = paramTypes.map(function (paramType, index) {
            var token = (0, metadata_1.resolveParamToken)(ctor, index) || paramType;
            var isOptional = (0, metadata_1.isOptionalParam)(ctor, index);
            var isSelf = (0, metadata_1.isSelfParam)(ctor, index);
            var isSkipSelf = (0, metadata_1.isSkipSelfParam)(ctor, index);
            if (!token) {
                if (isOptional)
                    return undefined;
                throw new InjectionError("Cannot resolve parameter ".concat(index, " of ").concat(ctor.name, ": no type information available"), undefined);
            }
            return _this.resolve(token, {
                optional: isOptional,
                self: isSelf,
                skipSelf: isSkipSelf,
            });
        });
        var instance = new (ctor.bind.apply(ctor, __spreadArray([void 0], dependencies, false)))();
        // Call lifecycle hooks
        this.invokeLifecycleHooks(instance);
        return instance;
    };
    /**
     * Invoke lifecycle hooks on an instance
     */
    Container.prototype.invokeLifecycleHooks = function (instance) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!(0, types_1.hasAfterInject)(instance)) return [3 /*break*/, 2];
                        return [4 /*yield*/, instance.afterInject()];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2:
                        if (!(0, types_1.hasOnInit)(instance)) return [3 /*break*/, 4];
                        return [4 /*yield*/, instance.onInit()];
                    case 3:
                        _a.sent();
                        _a.label = 4;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Check if a token can be auto-registered
     */
    Container.prototype.isAutoRegisterable = function (token) {
        return typeof token === 'function' && (0, metadata_1.isInjectable)(token);
    };
    /**
     * Convert token to string for error messages
     */
    Container.prototype.tokenToString = function (token) {
        if (typeof token === 'function') {
            return token.name || 'Anonymous';
        }
        if (token instanceof types_1.InjectionToken) {
            return token.toString();
        }
        if (typeof token === 'symbol') {
            return token.toString();
        }
        return String(token);
    };
    return Container;
}());
exports.Container = Container;
