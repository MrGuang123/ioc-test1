import 'reflect-metadata';
import { Container, ModuleLoader } from '../container';
import { AppModule } from './modules/app.module';
import { UserController } from './controllers/user.controller';
import { EmailService } from './services/email.service';

/**
 * Demo应用主入口
 * 演示简易IOC框架的使用
 */
async function main() {
  console.log('🚀 启动简易IOC框架Demo...\n');

  // 创建IOC容器
  const container = new Container();
  const moduleLoader = new ModuleLoader(container);

  // 加载应用模块
  console.log('📦 加载应用模块...');
  moduleLoader.loadModule(AppModule);

  // 显示已注册的服务
  console.log('📋 已注册的服务:', container.getRegisteredTokens().map(token => 
    typeof token === 'function' ? token.name : String(token)
  ));
  console.log('');

  // 解析用户控制器
  console.log('🔧 解析用户控制器...');
  const userController = container.resolve<UserController>(UserController);
  console.log('✅ 用户控制器解析成功\n');

  // 演示用户管理功能
  console.log('=== 用户管理功能演示 ===\n');

  // 1. 获取所有用户
  await userController.getAllUsers();
  console.log('');

  // 2. 根据ID获取用户
  await userController.getUserById(1);
  await userController.getUserById(999); // 不存在的用户
  console.log('');

  // 3. 创建新用户
  await userController.createUser('赵六', 'zhaoliu@example.com');
  console.log('');

  // 4. 更新用户信息
  await userController.updateUser(1, { name: '张三（已更新）' });
  await userController.updateUser(2, { email: 'lisi_new@example.com' });
  console.log('');

  // 5. 删除用户
  await userController.deleteUser(3);
  console.log('');

  // 6. 再次获取所有用户，查看变化
  await userController.getAllUsers();
  console.log('');

  // 演示单例模式
  console.log('=== 单例模式演示 ===');
  const emailService1 = container.resolve<EmailService>(EmailService);
  const emailService2 = container.resolve<EmailService>(EmailService);
  console.log('📧 邮件服务实例是否相同:', emailService1 === emailService2);
  console.log('📧 已发送邮件数量:', emailService1.getSentEmails().length);
  console.log('');

  // 演示依赖注入
  console.log('=== 依赖注入演示 ===');
  console.log('🔗 UserService 自动注入了 EmailService');
  console.log('🔗 UserController 自动注入了 UserService');
  console.log('🔗 所有依赖都通过IOC容器自动解析');
  console.log('');

  console.log('🎉 Demo演示完成！');
}

// 运行demo
main().catch(error => {
  console.error('❌ Demo运行失败:', error);
  process.exit(1);
});
