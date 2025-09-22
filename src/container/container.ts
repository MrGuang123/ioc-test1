import "reflect-metadata";
import {
  Provider,
  InjectionToken,
  ServiceInstance,
  ModuleConfig,
  METADATA_KEYS,
} from "../types";

/**
 * IOC容器类
 * 负责管理服务的注册、解析和生命周期
 */
export class Container {
  private providers = new Map<InjectionToken, Provider>();
  private instances = new Map<
    InjectionToken,
    ServiceInstance
  >();
  private resolving = new Set<InjectionToken>();

  /**
   * 注册服务提供者
   */
  register(provider: Provider): void {
    this.providers.set(provider.token, provider);
  }

  /**
   * 批量注册服务提供者
   */
  registerProviders(providers: Provider[]): void {
    providers.forEach((provider) =>
      this.register(provider)
    );
  }

  /**
   * 解析服务实例
   */
  resolve<T = any>(token: InjectionToken): T {
    // 检查是否正在解析中（循环依赖检测）
    if (this.resolving.has(token)) {
      throw new Error(`检测到循环依赖: ${String(token)}`);
    }

    // 如果已有实例，直接返回
    const existingInstance = this.instances.get(token);
    if (existingInstance) {
      return existingInstance.instance;
    }

    // 标记正在解析
    this.resolving.add(token);

    try {
      const provider = this.providers.get(token);
      if (!provider) {
        throw new Error(
          `未找到服务提供者: ${String(token)}`
        );
      }

      let instance: any;

      if (provider.useValue !== undefined) {
        // 使用值提供者
        instance = provider.useValue;
      } else if (provider.useFactory) {
        // 使用工厂提供者
        const deps = provider.deps
          ? provider.deps.map((dep) => this.resolve(dep))
          : [];
        instance = provider.useFactory(...deps);
      } else if (provider.useClass) {
        // 使用类提供者
        instance = this.createInstance(provider.useClass);
      } else {
        throw new Error(
          `无效的服务提供者配置: ${String(token)}`
        );
      }

      // 存储实例
      this.instances.set(token, {
        instance,
        isSingleton: true,
      });

      return instance;
    } finally {
      // 移除解析标记
      this.resolving.delete(token);
    }
  }

  /**
   * 创建类实例
   */
  private createInstance<T>(target: Function): T {
    // 获取构造函数参数类型
    const paramTypes =
      Reflect.getMetadata(
        METADATA_KEYS.PARAM_TYPES,
        target
      ) || [];

    // 获取参数注入元数据
    const paramMetadata =
      Reflect.getMetadata(
        METADATA_KEYS.PARAM_METADATA,
        target
      ) || [];

    // 解析依赖
    const args = paramTypes.map(
      (paramType: any, index: number) => {
        // 优先使用@Inject装饰器指定的token
        const injectToken = paramMetadata[index];
        if (injectToken) {
          return this.resolve(injectToken);
        }

        // 否则使用参数类型作为token
        return this.resolve(paramType);
      }
    );

    // 创建实例
    return new (target as any)(...args);
  }

  /**
   * 检查服务是否已注册
   */
  has(token: InjectionToken): boolean {
    return this.providers.has(token);
  }

  /**
   * 清空容器
   */
  clear(): void {
    this.providers.clear();
    this.instances.clear();
    this.resolving.clear();
  }

  /**
   * 获取所有已注册的服务token
   */
  getRegisteredTokens(): InjectionToken[] {
    return Array.from(this.providers.keys());
  }
}
