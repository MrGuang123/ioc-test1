/**
 * 依赖注入相关的类型定义
 */

// 服务提供者类型
export type Provider = {
  token: string | symbol | Function;
  useClass?: Function;
  useValue?: any;
  useFactory?: (...args: any[]) => any;
  deps?: any[];
};

// 模块配置类型
export type ModuleConfig = {
  providers?: (Provider | Function)[];
  imports?: Function[];
  exports?: (string | symbol | Function)[];
};

// 注入token类型
export type InjectionToken = string | symbol | Function;

// 服务实例类型
export type ServiceInstance = {
  instance: any;
  isSingleton: boolean;
};

// 元数据键
export const METADATA_KEYS = {
  INJECTABLE: "injectable",
  INJECT: "inject",
  MODULE: "module",
  PARAM_TYPES: "design:paramtypes",
  PARAM_METADATA: "param_metadata",
} as const;
