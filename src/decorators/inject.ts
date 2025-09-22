import "reflect-metadata";
import { METADATA_KEYS } from "../types";

/**
 * @Inject 装饰器
 * 标记构造函数参数需要注入特定的服务
 */
export function Inject(token: string | symbol | Function) {
  return function (
    target: any,
    propertyKey: string | symbol | undefined,
    parameterIndex: number
  ) {
    // 获取现有的参数元数据
    const existingTokens =
      Reflect.getMetadata(
        METADATA_KEYS.PARAM_METADATA,
        target
      ) || [];

    // 设置当前参数的注入token
    existingTokens[parameterIndex] = token;

    // 保存参数元数据
    Reflect.defineMetadata(
      METADATA_KEYS.PARAM_METADATA,
      existingTokens,
      target
    );
  };
}
