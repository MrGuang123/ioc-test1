import { Injectable } from "../../decorators";

/**
 * 邮件服务
 * 演示基础的服务类
 */
@Injectable()
export class EmailService {
  private sentEmails: string[] = [];

  /**
   * 发送邮件
   */
  async sendEmail(
    to: string,
    subject: string,
    content: string
  ): Promise<boolean> {
    console.log(`📧 发送邮件到: ${to}`);
    console.log(`📋 主题: ${subject}`);
    console.log(`📄 内容: ${content}`);
    console.log("---");

    // 模拟发送邮件
    await new Promise((resolve) =>
      setTimeout(resolve, 100)
    );

    this.sentEmails.push(to);
    return true;
  }

  /**
   * 获取已发送的邮件列表
   */
  getSentEmails(): string[] {
    return [...this.sentEmails];
  }

  /**
   * 清空已发送邮件记录
   */
  clearSentEmails(): void {
    this.sentEmails = [];
  }
}
