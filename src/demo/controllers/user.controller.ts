import { Injectable, Inject } from "../../decorators";
import { UserService } from "../services/user.service";

/**
 * 用户控制器
 * 演示控制器如何使用服务
 */
@Injectable()
export class UserController {
  constructor(
    @Inject(UserService) private userService: UserService
  ) {}

  /**
   * 获取所有用户
   */
  async getAllUsers() {
    console.log("🔍 获取所有用户...");
    const users = this.userService.getAllUsers();
    console.log("📋 用户列表:", users);
    return users;
  }

  /**
   * 根据ID获取用户
   */
  async getUserById(id: number) {
    console.log(`🔍 获取用户 ID: ${id}...`);
    const user = this.userService.getUserById(id);
    if (user) {
      console.log("👤 找到用户:", user);
    } else {
      console.log("❌ 用户不存在");
    }
    return user;
  }

  /**
   * 创建新用户
   */
  async createUser(name: string, email: string) {
    console.log(`➕ 创建新用户: ${name} (${email})...`);
    try {
      const newUser = await this.userService.createUser(
        name,
        email
      );
      console.log("✅ 用户创建成功:", newUser);
      return newUser;
    } catch (error) {
      console.error("❌ 创建用户失败:", error);
      throw error;
    }
  }

  /**
   * 更新用户信息
   */
  async updateUser(
    id: number,
    updates: { name?: string; email?: string }
  ) {
    console.log(`✏️ 更新用户 ID: ${id}...`);
    try {
      const updatedUser = await this.userService.updateUser(
        id,
        updates
      );
      console.log("✅ 用户更新成功:", updatedUser);
      return updatedUser;
    } catch (error) {
      console.error("❌ 更新用户失败:", error);
      throw error;
    }
  }

  /**
   * 删除用户
   */
  async deleteUser(id: number) {
    console.log(`🗑️ 删除用户 ID: ${id}...`);
    try {
      const deletedUser = await this.userService.deleteUser(
        id
      );
      console.log("✅ 用户删除成功:", deletedUser);
      return deletedUser;
    } catch (error) {
      console.error("❌ 删除用户失败:", error);
      throw error;
    }
  }
}
