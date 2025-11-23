import 'reflect-metadata';
import { Token, InjectableOptions, ComponentOptions, Provider } from './types';

export const METADATA_KEYS = {
  INJECTABLE: Symbol('mini-angular:injectable'),
  COMPONENT: Symbol('mini-angular:component'),
  INJECT: Symbol('mini-angular:inject'),
  PARAM_TYPES: 'design:paramtypes',
  OPTIONAL: Symbol('mini-angular:optional'),
  SELF: Symbol('mini-angular:self'),
  SKIP_SELF: Symbol('mini-angular:skipSelf'),
} as const;


export function setInjectableMetadata(target: Function, options: InjectableOptions): void {
  Reflect.defineMetadata(METADATA_KEYS.INJECTABLE, options, target);
}


export function getInjectableMetadata(target: Function): InjectableOptions | undefined {
  return Reflect.getMetadata(METADATA_KEYS.INJECTABLE, target);
}


export function isInjectable(target: Function): boolean {
  return Reflect.hasMetadata(METADATA_KEYS.INJECTABLE, target);
}


export function setComponentMetadata(target: Function, options: ComponentOptions): void {
  Reflect.defineMetadata(METADATA_KEYS.COMPONENT, options, target);
}


export function getComponentMetadata(target: Function): ComponentOptions | undefined {
  return Reflect.getMetadata(METADATA_KEYS.COMPONENT, target);
}


export function isComponent(target: Function): boolean {
  return Reflect.hasMetadata(METADATA_KEYS.COMPONENT, target);
}


export function setInjectMetadata(target: Function, parameterIndex: number, token: Token): void {
  const existingTokens: Map<number, Token> =
    Reflect.getMetadata(METADATA_KEYS.INJECT, target) || new Map();
  existingTokens.set(parameterIndex, token);
  Reflect.defineMetadata(METADATA_KEYS.INJECT, existingTokens, target);
}


export function getInjectMetadata(target: Function): Map<number, Token> {
  return Reflect.getMetadata(METADATA_KEYS.INJECT, target) || new Map();
}


export function setOptionalMetadata(target: Function, parameterIndex: number): void {
  const optionals: Set<number> =
    Reflect.getMetadata(METADATA_KEYS.OPTIONAL, target) || new Set();
  optionals.add(parameterIndex);
  Reflect.defineMetadata(METADATA_KEYS.OPTIONAL, optionals, target);
}


export function isOptionalParam(target: Function, parameterIndex: number): boolean {
  const optionals: Set<number> =
    Reflect.getMetadata(METADATA_KEYS.OPTIONAL, target) || new Set();
  return optionals.has(parameterIndex);
}


export function setSelfMetadata(target: Function, parameterIndex: number): void {
  const selfs: Set<number> =
    Reflect.getMetadata(METADATA_KEYS.SELF, target) || new Set();
  selfs.add(parameterIndex);
  Reflect.defineMetadata(METADATA_KEYS.SELF, selfs, target);
}


export function isSelfParam(target: Function, parameterIndex: number): boolean {
  const selfs: Set<number> =
    Reflect.getMetadata(METADATA_KEYS.SELF, target) || new Set();
  return selfs.has(parameterIndex);
}


export function setSkipSelfMetadata(target: Function, parameterIndex: number): void {
  const skipSelfs: Set<number> =
    Reflect.getMetadata(METADATA_KEYS.SKIP_SELF, target) || new Set();
  skipSelfs.add(parameterIndex);
  Reflect.defineMetadata(METADATA_KEYS.SKIP_SELF, skipSelfs, target);
}


export function isSkipSelfParam(target: Function, parameterIndex: number): boolean {
  const skipSelfs: Set<number> =
    Reflect.getMetadata(METADATA_KEYS.SKIP_SELF, target) || new Set();
  return skipSelfs.has(parameterIndex);
}


export function getParamTypes(target: Function): any[] {
  return Reflect.getMetadata(METADATA_KEYS.PARAM_TYPES, target) || [];
}


export function resolveParamToken(target: Function, parameterIndex: number): Token | undefined {
  const injectTokens = getInjectMetadata(target);
  if (injectTokens.has(parameterIndex)) {
    return injectTokens.get(parameterIndex);
  }

  const paramTypes = getParamTypes(target);
  return paramTypes[parameterIndex];
}
