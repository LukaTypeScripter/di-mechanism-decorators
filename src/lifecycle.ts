import {
  hasOnInit,
  hasOnDestroy,
  hasAfterInject,
} from './types';


export class LifecycleManager {
  private instances: Set<object> = new Set();
  private initPromises: Map<object, Promise<void>> = new Map();


  register(instance: object): void {
    this.instances.add(instance);
  }


  unregister(instance: object): void {
    this.instances.delete(instance);
    this.initPromises.delete(instance);
  }


  async callAfterInject(instance: object): Promise<void> {
    if (hasAfterInject(instance)) {
      await instance.afterInject();
    }
  }


  async callOnInit(instance: object): Promise<void> {
    if (hasOnInit(instance)) {
      if (this.initPromises.has(instance)) {
        return this.initPromises.get(instance);
      }

      const promise = Promise.resolve(instance.onInit());
      this.initPromises.set(instance, promise);
      await promise;
    }
  }


  async callOnDestroy(instance: object): Promise<void> {
    if (hasOnDestroy(instance)) {
      await instance.onDestroy();
    }
    this.unregister(instance);
  }


  async initializeAll(): Promise<void> {
    const initPromises = Array.from(this.instances).map((instance) =>
      this.callOnInit(instance)
    );
    await Promise.all(initPromises);
  }


  async destroyAll(): Promise<void> {
    const instances = Array.from(this.instances).reverse();
    for (const instance of instances) {
      await this.callOnDestroy(instance);
    }
    this.instances.clear();
    this.initPromises.clear();
  }

  getInstances(): object[] {
    return Array.from(this.instances);
  }


  isInitialized(instance: object): boolean {
    return this.initPromises.has(instance);
  }
}


export const lifecycleManager = new LifecycleManager();


export function Managed(): ClassDecorator {
  return function <T extends Function>(target: T): T {
    const original = target as any;

    const wrapped: any = function (...args: any[]) {
      const instance = new original(...args);
      lifecycleManager.register(instance);
      return instance;
    };

    wrapped.prototype = original.prototype;
    Object.setPrototypeOf(wrapped, original);

    Reflect.getMetadataKeys(original).forEach((key) => {
      const metadata = Reflect.getMetadata(key, original);
      Reflect.defineMetadata(key, metadata, wrapped);
    });

    return wrapped as T;
  };
}


export function withLifecycle<T extends object>(instance: T): T & {
  __lifecycleInit: () => Promise<void>;
  __lifecycleDestroy: () => Promise<void>;
} {
  const manager = new LifecycleManager();
  manager.register(instance);

  return Object.assign(instance, {
    __lifecycleInit: () => manager.callOnInit(instance),
    __lifecycleDestroy: () => manager.callOnDestroy(instance),
  });
}


export async function safeInit(instance: object): Promise<boolean> {
  try {
    if (hasOnInit(instance)) {
      await instance.onInit();
    }
    return true;
  } catch (error) {
    console.error('Lifecycle init error:', error);
    return false;
  }
}


export async function safeDestroy(instance: object): Promise<boolean> {
  try {
    if (hasOnDestroy(instance)) {
      await instance.onDestroy();
    }
    return true;
  } catch (error) {
    console.error('Lifecycle destroy error:', error);
    return false;
  }
}
