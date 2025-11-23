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
exports.PlatformInjector = exports.rootInjector = exports.Injector = void 0;
exports.createInjector = createInjector;
exports.createChildInjector = createChildInjector;
exports.createModule = createModule;
/**
 * Hierarchical Injector System for Mini-Angular
 */
var container_1 = require("./container");
var metadata_1 = require("./metadata");
/**
 * Injector - provides a hierarchical dependency injection system
 * Similar to Angular's injector hierarchy
 */
var Injector = /** @class */ (function () {
    function Injector(providers, parent, name) {
        if (providers === void 0) { providers = []; }
        this.parent = parent;
        this.name = name;
        this.children = new Set();
        this.destroyed = false;
        this.container = new container_1.Container(parent === null || parent === void 0 ? void 0 : parent.container);
        this.container.registerAll(providers);
        // Register self for injection
        this.container.register({
            provide: Injector,
            useValue: this,
        });
        if (parent) {
            parent.children.add(this);
        }
    }
    /**
     * Get a dependency by its token
     */
    Injector.prototype.get = function (token, notFoundValue) {
        this.checkDestroyed();
        try {
            return this.container.resolve(token);
        }
        catch (error) {
            if (notFoundValue !== undefined) {
                return notFoundValue;
            }
            throw error;
        }
    };
    /**
     * Check if a dependency exists in this injector or parent hierarchy
     */
    Injector.prototype.has = function (token) {
        return this.container.hasInHierarchy(token);
    };
    /**
     * Register a provider with this injector
     */
    Injector.prototype.register = function (provider) {
        this.checkDestroyed();
        this.container.register(provider);
        return this;
    };
    /**
     * Create a child injector with additional providers
     */
    Injector.prototype.createChild = function (providers, name) {
        if (providers === void 0) { providers = []; }
        this.checkDestroyed();
        return new Injector(providers, this, name);
    };
    /**
     * Create a component injector with component-specific providers
     */
    Injector.prototype.createComponentInjector = function (componentClass, additionalProviders) {
        if (additionalProviders === void 0) { additionalProviders = []; }
        this.checkDestroyed();
        var componentMetadata = (0, metadata_1.getComponentMetadata)(componentClass);
        var componentProviders = (componentMetadata === null || componentMetadata === void 0 ? void 0 : componentMetadata.providers) || [];
        // Create child injector with component providers
        var componentInjector = this.createChild(__spreadArray(__spreadArray(__spreadArray([], componentProviders, true), additionalProviders, true), [componentClass], false), componentClass.name);
        // Resolve the component instance
        var instance = componentInjector.get(componentClass);
        return { injector: componentInjector, instance: instance };
    };
    /**
     * Get the parent injector
     */
    Injector.prototype.getParent = function () {
        return this.parent;
    };
    /**
     * Get all child injectors
     */
    Injector.prototype.getChildren = function () {
        return Array.from(this.children);
    };
    /**
     * Get injector name (useful for debugging)
     */
    Injector.prototype.getName = function () {
        return this.name;
    };
    /**
     * Get the path from root to this injector
     */
    Injector.prototype.getPath = function () {
        var path = [];
        var current = this;
        while (current) {
            path.unshift(current.name || 'anonymous');
            current = current.parent;
        }
        return path;
    };
    /**
     * Destroy this injector and all child injectors
     */
    Injector.prototype.destroy = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _i, _a, child;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (this.destroyed)
                            return [2 /*return*/];
                        _i = 0, _a = this.children;
                        _b.label = 1;
                    case 1:
                        if (!(_i < _a.length)) return [3 /*break*/, 4];
                        child = _a[_i];
                        return [4 /*yield*/, child.destroy()];
                    case 2:
                        _b.sent();
                        _b.label = 3;
                    case 3:
                        _i++;
                        return [3 /*break*/, 1];
                    case 4:
                        this.children.clear();
                        // Destroy container
                        return [4 /*yield*/, this.container.destroy()];
                    case 5:
                        // Destroy container
                        _b.sent();
                        // Remove from parent
                        if (this.parent) {
                            this.parent.children.delete(this);
                        }
                        this.destroyed = true;
                        return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Check if this injector has been destroyed
     */
    Injector.prototype.isDestroyed = function () {
        return this.destroyed;
    };
    Injector.prototype.checkDestroyed = function () {
        if (this.destroyed) {
            throw new container_1.InjectionError('Injector has been destroyed');
        }
    };
    return Injector;
}());
exports.Injector = Injector;
/**
 * Root injector instance - the top of the injector hierarchy
 */
exports.rootInjector = new Injector([], undefined, 'root');
/**
 * Platform injector - for platform-level services
 * Parent of root injector in a more complex setup
 */
var PlatformInjector = /** @class */ (function (_super) {
    __extends(PlatformInjector, _super);
    function PlatformInjector() {
        return _super.call(this, [], undefined, 'platform') || this;
    }
    PlatformInjector.getInstance = function () {
        if (!PlatformInjector.instance) {
            PlatformInjector.instance = new PlatformInjector();
        }
        return PlatformInjector.instance;
    };
    PlatformInjector.reset = function () {
        if (PlatformInjector.instance) {
            PlatformInjector.instance.destroy();
            PlatformInjector.instance = undefined;
        }
    };
    return PlatformInjector;
}(Injector));
exports.PlatformInjector = PlatformInjector;
/**
 * Create a standalone injector (not part of the main hierarchy)
 */
function createInjector(providers, name) {
    return new Injector(providers, undefined, name);
}
/**
 * Create a child injector from the root
 */
function createChildInjector(providers, name) {
    return exports.rootInjector.createChild(providers, name);
}
function createModule(config, name) {
    var _a = config.providers, providers = _a === void 0 ? [] : _a, _b = config.imports, imports = _b === void 0 ? [] : _b, _c = config.exports, exportTokens = _c === void 0 ? [] : _c;
    // Collect providers from imports (only exported ones)
    var importedProviders = [];
    var _loop_1 = function (importedInjector) {
        var _loop_2 = function (token) {
            if (importedInjector.has(token)) {
                importedProviders.push({
                    provide: token,
                    useFactory: function () { return importedInjector.get(token); },
                });
            }
        };
        for (var _d = 0, exportTokens_1 = exportTokens; _d < exportTokens_1.length; _d++) {
            var token = exportTokens_1[_d];
            _loop_2(token);
        }
    };
    for (var _i = 0, imports_1 = imports; _i < imports_1.length; _i++) {
        var importedInjector = imports_1[_i];
        _loop_1(importedInjector);
    }
    return createInjector(__spreadArray(__spreadArray([], importedProviders, true), providers, true), name);
}
