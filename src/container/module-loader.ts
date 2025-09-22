import "reflect-metadata";
import { Container } from "./container";
import {
  ModuleConfig,
  METADATA_KEYS,
  Provider,
} from "../types";

/**
 * 模块加载器
 * 负责加载模块配置并注册服务提供者
 */
export class ModuleLoader {
  private container: Container;
  private loadedModules = new Set<Function>();

  constructor(container: Container) {
    this.container = container;
  }

  /**
   * 加载模块
   */
  loadModule(moduleClass: Function): void {
    if (this.loadedModules.has(moduleClass)) {
      return; // 避免重复加载
    }

    const config = Reflect.getMetadata(
      METADATA_KEYS.MODULE,
      moduleClass
    ) as ModuleConfig;
    if (!config) {
      throw new Error(
        `模块 ${moduleClass.name} 没有使用 @Module 装饰器`
      );
    }

    // 加载导入的模块
    if (config.imports) {
      config.imports.forEach((importedModule) => {
        this.loadModule(importedModule);
      });
    }

    // 注册提供者
    if (config.providers) {
      this.registerProviders(config.providers);
    }

    // 标记模块已加载
    this.loadedModules.add(moduleClass);
  }

  /**
   * 注册服务提供者
   */
  private registerProviders(
    providers: (Provider | Function)[]
  ): void {
    providers.forEach((provider) => {
      // 如果provider是类，自动创建Provider配置
      if (typeof provider === "function") {
        const providerConfig: Provider = {
          token: provider,
          useClass: provider,
        };
        this.container.register(providerConfig);
      } else {
        this.container.register(provider);
      }
    });
  }

  /**
   * 获取已加载的模块
   */
  getLoadedModules(): Function[] {
    return Array.from(this.loadedModules);
  }

  /**
   * 清空已加载的模块
   */
  clear(): void {
    this.loadedModules.clear();
  }
}
