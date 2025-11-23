"use strict";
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
exports.lifecycleManager = exports.LifecycleManager = void 0;
exports.Managed = Managed;
exports.withLifecycle = withLifecycle;
exports.safeInit = safeInit;
exports.safeDestroy = safeDestroy;
/**
 * Lifecycle Hooks for Mini-Angular
 */
var types_1 = require("./types");
/**
 * Lifecycle manager for tracking and managing instance lifecycles
 */
var LifecycleManager = /** @class */ (function () {
    function LifecycleManager() {
        this.instances = new Set();
        this.initPromises = new Map();
    }
    /**
     * Register an instance for lifecycle management
     */
    LifecycleManager.prototype.register = function (instance) {
        this.instances.add(instance);
    };
    /**
     * Unregister an instance
     */
    LifecycleManager.prototype.unregister = function (instance) {
        this.instances.delete(instance);
        this.initPromises.delete(instance);
    };
    /**
     * Call afterInject hook on an instance
     */
    LifecycleManager.prototype.callAfterInject = function (instance) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!(0, types_1.hasAfterInject)(instance)) return [3 /*break*/, 2];
                        return [4 /*yield*/, instance.afterInject()];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Call onInit hook on an instance
     */
    LifecycleManager.prototype.callOnInit = function (instance) {
        return __awaiter(this, void 0, void 0, function () {
            var promise;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!(0, types_1.hasOnInit)(instance)) return [3 /*break*/, 2];
                        // Prevent double initialization
                        if (this.initPromises.has(instance)) {
                            return [2 /*return*/, this.initPromises.get(instance)];
                        }
                        promise = Promise.resolve(instance.onInit());
                        this.initPromises.set(instance, promise);
                        return [4 /*yield*/, promise];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Call onDestroy hook on an instance
     */
    LifecycleManager.prototype.callOnDestroy = function (instance) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!(0, types_1.hasOnDestroy)(instance)) return [3 /*break*/, 2];
                        return [4 /*yield*/, instance.onDestroy()];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2:
                        this.unregister(instance);
                        return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Initialize all registered instances
     */
    LifecycleManager.prototype.initializeAll = function () {
        return __awaiter(this, void 0, void 0, function () {
            var initPromises;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        initPromises = Array.from(this.instances).map(function (instance) {
                            return _this.callOnInit(instance);
                        });
                        return [4 /*yield*/, Promise.all(initPromises)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Destroy all registered instances
     */
    LifecycleManager.prototype.destroyAll = function () {
        return __awaiter(this, void 0, void 0, function () {
            var instances, _i, instances_1, instance;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        instances = Array.from(this.instances).reverse();
                        _i = 0, instances_1 = instances;
                        _a.label = 1;
                    case 1:
                        if (!(_i < instances_1.length)) return [3 /*break*/, 4];
                        instance = instances_1[_i];
                        return [4 /*yield*/, this.callOnDestroy(instance)];
                    case 2:
                        _a.sent();
                        _a.label = 3;
                    case 3:
                        _i++;
                        return [3 /*break*/, 1];
                    case 4:
                        this.instances.clear();
                        this.initPromises.clear();
                        return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Get all registered instances
     */
    LifecycleManager.prototype.getInstances = function () {
        return Array.from(this.instances);
    };
    /**
     * Check if an instance has been initialized
     */
    LifecycleManager.prototype.isInitialized = function (instance) {
        return this.initPromises.has(instance);
    };
    return LifecycleManager;
}());
exports.LifecycleManager = LifecycleManager;
/**
 * Global lifecycle manager instance
 */
exports.lifecycleManager = new LifecycleManager();
/**
 * Decorator to automatically register with lifecycle manager
 */
function Managed() {
    return function (target) {
        var original = target;
        // Wrap the constructor to register with lifecycle manager
        var wrapped = function () {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                args[_i] = arguments[_i];
            }
            var instance = new (original.bind.apply(original, __spreadArray([void 0], args, false)))();
            exports.lifecycleManager.register(instance);
            return instance;
        };
        // Copy prototype and static properties
        wrapped.prototype = original.prototype;
        Object.setPrototypeOf(wrapped, original);
        // Copy metadata
        Reflect.getMetadataKeys(original).forEach(function (key) {
            var metadata = Reflect.getMetadata(key, original);
            Reflect.defineMetadata(key, metadata, wrapped);
        });
        return wrapped;
    };
}
/**
 * Utility to create a lifecycle-aware wrapper for any object
 */
function withLifecycle(instance) {
    var manager = new LifecycleManager();
    manager.register(instance);
    return Object.assign(instance, {
        __lifecycleInit: function () { return manager.callOnInit(instance); },
        __lifecycleDestroy: function () { return manager.callOnDestroy(instance); },
    });
}
/**
 * Helper to run initialization safely
 */
function safeInit(instance) {
    return __awaiter(this, void 0, void 0, function () {
        var error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 3, , 4]);
                    if (!(0, types_1.hasOnInit)(instance)) return [3 /*break*/, 2];
                    return [4 /*yield*/, instance.onInit()];
                case 1:
                    _a.sent();
                    _a.label = 2;
                case 2: return [2 /*return*/, true];
                case 3:
                    error_1 = _a.sent();
                    console.error('Lifecycle init error:', error_1);
                    return [2 /*return*/, false];
                case 4: return [2 /*return*/];
            }
        });
    });
}
/**
 * Helper to run destruction safely
 */
function safeDestroy(instance) {
    return __awaiter(this, void 0, void 0, function () {
        var error_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 3, , 4]);
                    if (!(0, types_1.hasOnDestroy)(instance)) return [3 /*break*/, 2];
                    return [4 /*yield*/, instance.onDestroy()];
                case 1:
                    _a.sent();
                    _a.label = 2;
                case 2: return [2 /*return*/, true];
                case 3:
                    error_2 = _a.sent();
                    console.error('Lifecycle destroy error:', error_2);
                    return [2 /*return*/, false];
                case 4: return [2 /*return*/];
            }
        });
    });
}
