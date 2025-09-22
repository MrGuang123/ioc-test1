import { Module } from '../../decorators';
import { EmailService } from '../services/email.service';
import { UserService } from '../services/user.service';
import { UserController } from '../controllers/user.controller';

/**
 * 应用模块
 * 配置所有服务和控制器
 */
@Module({
  providers: [
    EmailService,
    UserService,
    UserController
  ]
})
export class AppModule {}
