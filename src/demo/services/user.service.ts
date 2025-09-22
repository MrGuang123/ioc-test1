import { Injectable, Inject } from "../../decorators";
import { EmailService } from "./email.service";

/**
 * 用户服务
 * 演示依赖注入的使用
 */
@Injectable()
export class UserService {
  private users: Array<{
    id: number;
    name: string;
    email: string;
  }> = [
    { id: 1, name: "张三", email: "zhangsan@example.com" },
    { id: 2, name: "李四", email: "lisi@example.com" },
    { id: 3, name: "王五", email: "wangwu@example.com" },
  ];

  constructor(
    @Inject(EmailService) private emailService: EmailService
  ) {}

  /**
   * 获取所有用户
   */
  getAllUsers() {
    return this.users;
  }

  /**
   * 根据ID获取用户
   */
  getUserById(id: number) {
    return this.users.find((user) => user.id === id);
  }

  /**
   * 创建新用户
   */
  async createUser(name: string, email: string) {
    const newUser = {
      id: this.users.length + 1,
      name,
      email,
    };

    this.users.push(newUser);

    // 发送欢迎邮件
    await this.emailService.sendEmail(
      email,
      "欢迎注册",
      `亲爱的 ${name}，欢迎使用我们的服务！`
    );

    return newUser;
  }

  /**
   * 更新用户信息
   */
  async updateUser(
    id: number,
    updates: Partial<{ name: string; email: string }>
  ) {
    const userIndex = this.users.findIndex(
      (user) => user.id === id
    );
    if (userIndex === -1) {
      throw new Error(`用户 ID ${id} 不存在`);
    }

    const oldUser = this.users[userIndex];
    const updatedUser = { ...oldUser, ...updates };
    this.users[userIndex] = updatedUser;

    // 如果邮箱发生变化，发送通知邮件
    if (updates.email && updates.email !== oldUser.email) {
      await this.emailService.sendEmail(
        updates.email,
        "邮箱更新通知",
        `您的邮箱已更新为: ${updates.email}`
      );
    }

    return updatedUser;
  }

  /**
   * 删除用户
   */
  async deleteUser(id: number) {
    const userIndex = this.users.findIndex(
      (user) => user.id === id
    );
    if (userIndex === -1) {
      throw new Error(`用户 ID ${id} 不存在`);
    }

    const user = this.users[userIndex];
    this.users.splice(userIndex, 1);

    // 发送删除确认邮件
    await this.emailService.sendEmail(
      user.email,
      "账户删除确认",
      `您的账户已被删除，感谢您的使用。`
    );

    return user;
  }
}
