"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.METADATA_KEYS = void 0;
exports.setInjectableMetadata = setInjectableMetadata;
exports.getInjectableMetadata = getInjectableMetadata;
exports.isInjectable = isInjectable;
exports.setComponentMetadata = setComponentMetadata;
exports.getComponentMetadata = getComponentMetadata;
exports.isComponent = isComponent;
exports.setInjectMetadata = setInjectMetadata;
exports.getInjectMetadata = getInjectMetadata;
exports.setOptionalMetadata = setOptionalMetadata;
exports.isOptionalParam = isOptionalParam;
exports.setSelfMetadata = setSelfMetadata;
exports.isSelfParam = isSelfParam;
exports.setSkipSelfMetadata = setSkipSelfMetadata;
exports.isSkipSelfParam = isSkipSelfParam;
exports.getParamTypes = getParamTypes;
exports.resolveParamToken = resolveParamToken;
/**
 * Metadata reflection utilities for Mini-Angular
 */
require("reflect-metadata");
// Metadata keys
exports.METADATA_KEYS = {
    INJECTABLE: Symbol('mini-angular:injectable'),
    COMPONENT: Symbol('mini-angular:component'),
    INJECT: Symbol('mini-angular:inject'),
    PARAM_TYPES: 'design:paramtypes',
    OPTIONAL: Symbol('mini-angular:optional'),
    SELF: Symbol('mini-angular:self'),
    SKIP_SELF: Symbol('mini-angular:skipSelf'),
};
/**
 * Set injectable metadata on a class
 */
function setInjectableMetadata(target, options) {
    Reflect.defineMetadata(exports.METADATA_KEYS.INJECTABLE, options, target);
}
/**
 * Get injectable metadata from a class
 */
function getInjectableMetadata(target) {
    return Reflect.getMetadata(exports.METADATA_KEYS.INJECTABLE, target);
}
/**
 * Check if a class is injectable
 */
function isInjectable(target) {
    return Reflect.hasMetadata(exports.METADATA_KEYS.INJECTABLE, target);
}
/**
 * Set component metadata on a class
 */
function setComponentMetadata(target, options) {
    Reflect.defineMetadata(exports.METADATA_KEYS.COMPONENT, options, target);
}
/**
 * Get component metadata from a class
 */
function getComponentMetadata(target) {
    return Reflect.getMetadata(exports.METADATA_KEYS.COMPONENT, target);
}
/**
 * Check if a class is a component
 */
function isComponent(target) {
    return Reflect.hasMetadata(exports.METADATA_KEYS.COMPONENT, target);
}
/**
 * Set injection token for a specific parameter
 */
function setInjectMetadata(target, parameterIndex, token) {
    var existingTokens = Reflect.getMetadata(exports.METADATA_KEYS.INJECT, target) || new Map();
    existingTokens.set(parameterIndex, token);
    Reflect.defineMetadata(exports.METADATA_KEYS.INJECT, existingTokens, target);
}
/**
 * Get all injection tokens for a class
 */
function getInjectMetadata(target) {
    return Reflect.getMetadata(exports.METADATA_KEYS.INJECT, target) || new Map();
}
/**
 * Set optional flag for a parameter
 */
function setOptionalMetadata(target, parameterIndex) {
    var optionals = Reflect.getMetadata(exports.METADATA_KEYS.OPTIONAL, target) || new Set();
    optionals.add(parameterIndex);
    Reflect.defineMetadata(exports.METADATA_KEYS.OPTIONAL, optionals, target);
}
/**
 * Check if a parameter is optional
 */
function isOptionalParam(target, parameterIndex) {
    var optionals = Reflect.getMetadata(exports.METADATA_KEYS.OPTIONAL, target) || new Set();
    return optionals.has(parameterIndex);
}
/**
 * Set self flag for a parameter (only look in current injector)
 */
function setSelfMetadata(target, parameterIndex) {
    var selfs = Reflect.getMetadata(exports.METADATA_KEYS.SELF, target) || new Set();
    selfs.add(parameterIndex);
    Reflect.defineMetadata(exports.METADATA_KEYS.SELF, selfs, target);
}
/**
 * Check if a parameter has @Self decorator
 */
function isSelfParam(target, parameterIndex) {
    var selfs = Reflect.getMetadata(exports.METADATA_KEYS.SELF, target) || new Set();
    return selfs.has(parameterIndex);
}
/**
 * Set skipSelf flag for a parameter (skip current injector)
 */
function setSkipSelfMetadata(target, parameterIndex) {
    var skipSelfs = Reflect.getMetadata(exports.METADATA_KEYS.SKIP_SELF, target) || new Set();
    skipSelfs.add(parameterIndex);
    Reflect.defineMetadata(exports.METADATA_KEYS.SKIP_SELF, skipSelfs, target);
}
/**
 * Check if a parameter has @SkipSelf decorator
 */
function isSkipSelfParam(target, parameterIndex) {
    var skipSelfs = Reflect.getMetadata(exports.METADATA_KEYS.SKIP_SELF, target) || new Set();
    return skipSelfs.has(parameterIndex);
}
/**
 * Get constructor parameter types using TypeScript metadata
 */
function getParamTypes(target) {
    return Reflect.getMetadata(exports.METADATA_KEYS.PARAM_TYPES, target) || [];
}
/**
 * Resolve the token for a specific parameter
 */
function resolveParamToken(target, parameterIndex) {
    var injectTokens = getInjectMetadata(target);
    if (injectTokens.has(parameterIndex)) {
        return injectTokens.get(parameterIndex);
    }
    var paramTypes = getParamTypes(target);
    return paramTypes[parameterIndex];
}
