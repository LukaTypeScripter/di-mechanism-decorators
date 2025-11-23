"use strict";
/**
 * Core types and interfaces for Mini-Angular DI Framework
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.InjectionToken = void 0;
exports.hasOnInit = hasOnInit;
exports.hasOnDestroy = hasOnDestroy;
exports.hasAfterInject = hasAfterInject;
var InjectionToken = /** @class */ (function () {
    function InjectionToken(description, options) {
        this.description = description;
        this.options = options;
    }
    InjectionToken.prototype.toString = function () {
        return "InjectionToken(".concat(this.description, ")");
    };
    return InjectionToken;
}());
exports.InjectionToken = InjectionToken;
function hasOnInit(obj) {
    return obj && typeof obj.onInit === 'function';
}
function hasOnDestroy(obj) {
    return obj && typeof obj.onDestroy === 'function';
}
function hasAfterInject(obj) {
    return obj && typeof obj.afterInject === 'function';
}
