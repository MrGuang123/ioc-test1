import "reflect-metadata";
import { METADATA_KEYS, ModuleConfig } from "../types";

/**
 * @Module 装饰器
 * 标记一个类为模块，并配置其提供者和导入
 */
export function Module(config: ModuleConfig) {
  return function <T extends { new (...args: any[]): {} }>(
    target: T
  ) {
    // 标记类为模块
    Reflect.defineMetadata(
      METADATA_KEYS.MODULE,
      config,
      target
    );
    return target;
  };
}
