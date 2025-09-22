import "reflect-metadata";
import { METADATA_KEYS } from "../types";

/**
 * @Injectable 装饰器
 * 标记一个类为可注入的服务
 */
export function Injectable(
  token?: string | symbol | Function
) {
  return function <T extends { new (...args: any[]): {} }>(
    target: T
  ) {
    // 标记类为可注入
    Reflect.defineMetadata(
      METADATA_KEYS.INJECTABLE,
      true,
      target
    );

    // 如果提供了token，则存储token信息
    if (token) {
      Reflect.defineMetadata(
        METADATA_KEYS.INJECTABLE,
        token,
        target
      );
    }

    return target;
  };
}
