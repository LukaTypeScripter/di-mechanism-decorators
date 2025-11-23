"use strict";
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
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
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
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
/**
 * Mini-Angular Example - Demonstrates all features of the DI framework
 */
require("reflect-metadata");
var index_1 = require("./index");
// ============================================
// 1. Basic Injectable Service
// ============================================
var LoggerService = function () {
    var _classDecorators = [(0, index_1.Injectable)({ providedIn: 'root' })];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var LoggerService = _classThis = /** @class */ (function () {
        function LoggerService_1() {
            this.logs = [];
        }
        LoggerService_1.prototype.onInit = function () {
            console.log('[LoggerService] Initialized');
        };
        LoggerService_1.prototype.onDestroy = function () {
            console.log('[LoggerService] Destroyed');
        };
        LoggerService_1.prototype.log = function (message) {
            var timestamp = new Date().toISOString();
            var entry = "[".concat(timestamp, "] ").concat(message);
            this.logs.push(entry);
            console.log(entry);
        };
        LoggerService_1.prototype.getLogs = function () {
            return __spreadArray([], this.logs, true);
        };
        return LoggerService_1;
    }());
    __setFunctionName(_classThis, "LoggerService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        LoggerService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return LoggerService = _classThis;
}();
// ============================================
// 2. Injection Tokens for Configuration
// ============================================
var API_URL = new index_1.InjectionToken('API_URL');
var API_KEY = new index_1.InjectionToken('API_KEY');
var CONFIG = new index_1.InjectionToken('CONFIG');
// ============================================
// 3. Service with Dependencies
// ============================================
var ApiService = function () {
    var _classDecorators = [(0, index_1.Injectable)({ providedIn: 'root' })];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var ApiService = _classThis = /** @class */ (function () {
        function ApiService_1(logger, apiUrl, apiKey) {
            this.logger = logger;
            this.apiUrl = apiUrl;
            this.apiKey = apiKey;
        }
        ApiService_1.prototype.afterInject = function () {
            this.logger.log("ApiService configured with URL: ".concat(this.apiUrl));
            if (this.apiKey) {
                this.logger.log('API Key is configured');
            }
        };
        ApiService_1.prototype.fetchData = function (endpoint) {
            return __awaiter(this, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    this.logger.log("Fetching: ".concat(this.apiUrl, "/").concat(endpoint));
                    // Simulated API call
                    return [2 /*return*/, { data: "Response from ".concat(endpoint) }];
                });
            });
        };
        return ApiService_1;
    }());
    __setFunctionName(_classThis, "ApiService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ApiService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ApiService = _classThis;
}();
// ============================================
// 4. Transient Service (new instance each time)
// ============================================
var RequestContext = function () {
    var _classDecorators = [(0, index_1.Injectable)({ scope: 'transient' })];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var RequestContext = _classThis = /** @class */ (function () {
        function RequestContext_1() {
            this.requestId = Math.random().toString(36).substring(7);
            this.timestamp = new Date();
            console.log("[RequestContext] Created: ".concat(this.requestId));
        }
        return RequestContext_1;
    }());
    __setFunctionName(_classThis, "RequestContext");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        RequestContext = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return RequestContext = _classThis;
}();
// ============================================
// 5. Hierarchical Injection Example
// ============================================
var DatabaseService = function () {
    var _classDecorators = [(0, index_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var DatabaseService = _classThis = /** @class */ (function () {
        function DatabaseService_1(logger, dbName) {
            this.logger = logger;
            this.dbName = dbName;
        }
        DatabaseService_1.prototype.query = function (sql) {
            this.logger.log("[".concat(this.dbName, "] Executing: ").concat(sql));
        };
        return DatabaseService_1;
    }());
    __setFunctionName(_classThis, "DatabaseService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        DatabaseService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return DatabaseService = _classThis;
}();
// ============================================
// 6. Component with Local Providers
// ============================================
var UserProfileComponent = function () {
    var _classDecorators = [(0, index_1.Component)({
            selector: 'user-profile',
            providers: [
                { provide: 'COMPONENT_ID', useValue: 'user-profile-001' },
            ],
        })];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var UserProfileComponent = _classThis = /** @class */ (function () {
        function UserProfileComponent_1(api, componentId, context) {
            this.api = api;
            this.componentId = componentId;
            this.context = context;
        }
        UserProfileComponent_1.prototype.onInit = function () {
            console.log("[UserProfileComponent] Initialized with ID: ".concat(this.componentId));
        };
        UserProfileComponent_1.prototype.loadUser = function (userId) {
            return __awaiter(this, void 0, void 0, function () {
                var user;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.api.fetchData("users/".concat(userId))];
                        case 1:
                            user = _a.sent();
                            console.log('User loaded:', user);
                            return [2 /*return*/];
                    }
                });
            });
        };
        return UserProfileComponent_1;
    }());
    __setFunctionName(_classThis, "UserProfileComponent");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        UserProfileComponent = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return UserProfileComponent = _classThis;
}();
// ============================================
// 7. @Self and @SkipSelf Examples
// ============================================
var ParentService = function () {
    var _classDecorators = [(0, index_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var ParentService = _classThis = /** @class */ (function () {
        function ParentService_1() {
            this.name = 'parent';
        }
        return ParentService_1;
    }());
    __setFunctionName(_classThis, "ParentService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ParentService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ParentService = _classThis;
}();
var ChildService = function () {
    var _classDecorators = [(0, index_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var ChildService = _classThis = /** @class */ (function () {
        function ChildService_1(parentService) {
            this.parentService = parentService;
            console.log("[ChildService] Using parent service: ".concat(parentService.name));
        }
        return ChildService_1;
    }());
    __setFunctionName(_classThis, "ChildService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ChildService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ChildService = _classThis;
}();
// ============================================
// Main Demo
// ============================================
function main() {
    return __awaiter(this, void 0, void 0, function () {
        var appInjector, logger, api, transientInjector, ctx1, ctx2, _a, userProfile, componentInjector, parentInjector, childInjector, childService, factoryInjector, greeting;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    console.log('='.repeat(50));
                    console.log('Mini-Angular DI Framework Demo');
                    console.log('='.repeat(50));
                    console.log();
                    // Register configuration tokens
                    index_1.rootInjector.get(index_1.Injector); // Ensure root injector is initialized
                    appInjector = (0, index_1.createChildInjector)([
                        { provide: API_URL, useValue: 'https://api.example.com' },
                        { provide: API_KEY, useValue: 'secret-key-123' },
                        { provide: CONFIG, useValue: { debug: true, maxRetries: 3 } },
                        { provide: 'DB_NAME', useValue: 'main_database' },
                        LoggerService,
                        ApiService,
                        DatabaseService,
                    ], 'app');
                    console.log('1. Basic Injectable Service');
                    console.log('-'.repeat(50));
                    logger = appInjector.get(LoggerService);
                    logger.log('Application started');
                    console.log();
                    console.log('2. Service with @Inject and @Optional');
                    console.log('-'.repeat(50));
                    api = appInjector.get(ApiService);
                    return [4 /*yield*/, api.fetchData('users')];
                case 1:
                    _b.sent();
                    console.log();
                    console.log('3. Transient Scope (new instance each time)');
                    console.log('-'.repeat(50));
                    transientInjector = appInjector.createChild([RequestContext]);
                    ctx1 = transientInjector.get(RequestContext);
                    ctx2 = transientInjector.get(RequestContext);
                    console.log("Same instance? ".concat(ctx1 === ctx2));
                    console.log();
                    console.log('4. Component with Local Providers');
                    console.log('-'.repeat(50));
                    _a = appInjector.createComponentInjector(UserProfileComponent), userProfile = _a.instance, componentInjector = _a.injector;
                    return [4 /*yield*/, userProfile.loadUser('123')];
                case 2:
                    _b.sent();
                    console.log();
                    console.log('5. Hierarchical Injection (@SkipSelf)');
                    console.log('-'.repeat(50));
                    parentInjector = (0, index_1.createChildInjector)([
                        { provide: ParentService, useValue: { name: 'root-parent' } },
                    ], 'parent');
                    childInjector = parentInjector.createChild([
                        { provide: ParentService, useValue: { name: 'local-parent' } },
                        ChildService,
                    ], 'child');
                    childService = childInjector.get(ChildService);
                    console.log();
                    console.log('6. Factory Provider');
                    console.log('-'.repeat(50));
                    factoryInjector = (0, index_1.createChildInjector)([
                        LoggerService,
                        {
                            provide: 'GREETING',
                            useFactory: function (logger) {
                                logger.log('Creating greeting...');
                                return 'Hello from factory!';
                            },
                            deps: [LoggerService],
                        },
                    ], 'factory');
                    greeting = factoryInjector.get('GREETING');
                    console.log('Greeting:', greeting);
                    console.log();
                    console.log('7. Injector Hierarchy Info');
                    console.log('-'.repeat(50));
                    console.log('Child injector path:', childInjector.getPath().join(' -> '));
                    console.log('Component injector path:', componentInjector.getPath().join(' -> '));
                    console.log();
                    console.log('8. Cleanup');
                    console.log('-'.repeat(50));
                    return [4 /*yield*/, componentInjector.destroy()];
                case 3:
                    _b.sent();
                    console.log('Component injector destroyed');
                    console.log();
                    console.log('='.repeat(50));
                    console.log('Demo completed successfully!');
                    console.log('='.repeat(50));
                    return [2 /*return*/];
            }
        });
    });
}
// Run the demo
main().catch(console.error);
