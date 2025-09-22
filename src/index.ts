/**
 * 简易IOC框架主入口
 */

// 导入reflect-metadata以支持装饰器元数据
import "reflect-metadata";

// 导出核心类
export { Container, ModuleLoader } from "./container";

// 导出装饰器
export { Injectable, Inject, Module } from "./decorators";

// 导出类型
export * from "./types";
