# 简易 IOC 框架

一个基于 NestJS IOC 原理的简易依赖注入框架，使用 TypeScript 实现。

## 特性

- 🎯 **依赖注入**: 自动解析和注入服务依赖
- 🏗️ **装饰器支持**: 使用 `@Injectable`、`@Inject`、`@Module` 装饰器
- 📦 **模块系统**: 支持模块化组织服务
- 🔄 **单例模式**: 默认所有服务都是单例
- 🚫 **循环依赖检测**: 自动检测并防止循环依赖
- 🎨 **TypeScript 支持**: 完整的类型安全

## 核心概念

### 1. 容器 (Container)

IOC 容器负责管理所有服务的注册、解析和生命周期。

### 2. 服务提供者 (Providers)

可注入的服务类，使用 `@Injectable` 装饰器标记。

### 3. 依赖注入

通过构造函数参数自动注入依赖的服务。

### 4. 模块系统

使用 `@Module` 装饰器组织相关的服务。

## 快速开始

### 安装依赖

```bash
npm install
```

### 编译项目

```bash
npm run build
```

### 运行 Demo

```bash
npm start
# 或者直接运行TypeScript
npm run dev
```

## 使用示例

### 1. 创建服务

```typescript
import { Injectable } from "./decorators";

@Injectable()
export class EmailService {
  async sendEmail(
    to: string,
    subject: string,
    content: string
  ) {
    console.log(`发送邮件到: ${to}`);
    // 发送邮件逻辑...
  }
}
```

### 2. 注入依赖

```typescript
import { Injectable, Inject } from "./decorators";
import { EmailService } from "./email.service";

@Injectable()
export class UserService {
  constructor(
    @Inject(EmailService) private emailService: EmailService
  ) {}

  async createUser(name: string, email: string) {
    // 使用注入的邮件服务
    await this.emailService.sendEmail(
      email,
      "欢迎",
      "欢迎注册！"
    );
    return { name, email };
  }
}
```

### 3. 配置模块

```typescript
import { Module } from "./decorators";
import { EmailService } from "./email.service";
import { UserService } from "./user.service";

@Module({
  providers: [EmailService, UserService],
})
export class AppModule {}
```

### 4. 使用容器

```typescript
import { Container, ModuleLoader } from "./container";
import { AppModule } from "./app.module";

// 创建容器
const container = new Container();
const moduleLoader = new ModuleLoader(container);

// 加载模块
moduleLoader.loadModule(AppModule);

// 解析服务
const userService = container.resolve(UserService);
```

## API 参考

### 装饰器

#### @Injectable(token?)

标记一个类为可注入的服务。

```typescript
@Injectable()
export class MyService {}

// 使用自定义token
@Injectable("MY_SERVICE")
export class MyService {}
```

#### @Inject(token)

标记构造函数参数需要注入特定的服务。

```typescript
constructor(
  @Inject(EmailService) private emailService: EmailService
) {}
```

#### @Module(config)

标记一个类为模块，并配置其提供者和导入。

```typescript
@Module({
  providers: [Service1, Service2],
  imports: [OtherModule],
})
export class MyModule {}
```

### 容器方法

#### register(provider)

注册服务提供者。

```typescript
container.register({
  token: "MY_SERVICE",
  useClass: MyService,
});
```

#### resolve<T>(token)

解析服务实例。

```typescript
const service = container.resolve<MyService>(MyService);
```

#### has(token)

检查服务是否已注册。

```typescript
if (container.has(MyService)) {
  // 服务已注册
}
```

## 项目结构

```
src/
├── container/           # IOC容器实现
│   ├── container.ts    # 核心容器类
│   ├── module-loader.ts # 模块加载器
│   └── index.ts        # 导出
├── decorators/         # 装饰器实现
│   ├── injectable.ts   # @Injectable装饰器
│   ├── inject.ts       # @Inject装饰器
│   ├── module.ts       # @Module装饰器
│   └── index.ts        # 导出
├── types/              # 类型定义
│   └── index.ts        # 类型导出
├── demo/               # Demo应用
│   ├── services/       # 服务类
│   ├── controllers/    # 控制器
│   ├── modules/        # 模块
│   └── main.ts         # 主入口
└── index.ts            # 框架主入口
```

## 实现原理

### 1. 元数据存储

使用 `reflect-metadata` 库存储装饰器元数据：

- 构造函数参数类型
- 注入 token 信息
- 模块配置

### 2. 依赖解析

容器通过以下步骤解析依赖：

1. 检查是否已有实例（单例模式）
2. 获取构造函数参数类型
3. 递归解析每个依赖
4. 创建服务实例

### 3. 循环依赖检测

使用 `resolving` Set 跟踪正在解析的服务，防止循环依赖。

### 4. 模块加载

模块加载器负责：

- 加载模块配置
- 注册服务提供者
- 处理模块导入

## 与 NestJS 的对比

| 特性         | 本框架 | NestJS |
| ------------ | ------ | ------ |
| 依赖注入     | ✅     | ✅     |
| 装饰器支持   | ✅     | ✅     |
| 模块系统     | ✅     | ✅     |
| 单例模式     | ✅     | ✅     |
| 循环依赖检测 | ✅     | ✅     |
| 中间件       | ❌     | ✅     |
| 守卫         | ❌     | ✅     |
| 拦截器       | ❌     | ✅     |
| 管道         | ❌     | ✅     |
| 异常过滤器   | ❌     | ✅     |
| Web 框架集成 | ❌     | ✅     |

## 扩展建议

1. **作用域支持**: 添加请求作用域、瞬态作用域
2. **工厂提供者**: 支持更复杂的服务创建逻辑
3. **配置管理**: 添加配置服务
4. **生命周期钩子**: 支持服务初始化/销毁钩子
5. **条件注入**: 支持基于条件的服务注入

## 许可证

MIT License
