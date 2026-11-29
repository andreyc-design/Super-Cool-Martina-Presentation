export const yagniCodeExamples = {
    bad: `// Порушення YAGNI: створюємо складну архітектуру «на майбутнє»,
// хоча зараз потрібна лише відправка email
interface NotificationChannel {
  send(recipient: string, message: string): Promise<void>;
}

class EmailChannel implements NotificationChannel {
  async send(recipient: string, message: string) {
    console.log(\`Email to \${recipient}: \${message}\`);
  }
}

class SmsChannel implements NotificationChannel {
  async send(recipient: string, message: string) {
    // Поки не використовується, але «може знадобитися»
  }
}

class NotificationDispatcher {
  constructor(private channels: Record<string, NotificationChannel>) {}

  async dispatch(type: string, recipient: string, message: string) {
    await this.channels[type]?.send(recipient, message);
  }
}`,

    good: `// Дотримання YAGNI: реалізуємо лише те, що потрібно зараз
async function sendWelcomeEmail(email: string, userName: string): Promise<void> {
  const message = \`Вітаємо у Clean Code Academy, \${userName}!\`;
  console.log(\`Email to \${email}: \${message}\`);
}`,
};