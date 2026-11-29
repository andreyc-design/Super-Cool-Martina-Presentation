export const dipExamples = {
  component: `class DatabaseUserRepository {
  async findByEmail(email: string) {
    // Search for a user in the database
  }
}

class AuthService {
  private userRepository = new DatabaseUserRepository();

  async login(email: string, password: string) {
    const user = await this.userRepository.findByEmail(email);

    // Authentication rules
  }
}`,

  abstraction: `interface User {
  email: string;
  password: string;
  isBlocked: boolean;
}

interface UserRepository {
  findByEmail(email: string): Promise<User | null>;
}`,

  authService: `class AuthService {
  constructor(private userRepository: UserRepository) {}

  async login(email: string, password: string) {
    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw new Error('User not found');
    }

    if (user.isBlocked) {
      throw new Error('Account is blocked');
    }

    if (user.password !== password) {
      throw new Error('Invalid password');
    }

    return user;
  }
}`,

  repository: `class DatabaseUserRepository implements UserRepository {
  async findByEmail(email: string): Promise<User | null> {
    // Search for a user in the database
  }
}`,

  injection: `const userRepository = new DatabaseUserRepository();

const authService = new AuthService(userRepository);`,

  alternative: `class ApiUserRepository implements UserRepository {
  async findByEmail(email: string): Promise<User | null> {
    // Fetch a user from an external API
  }
}

const userRepository = new ApiUserRepository();

const authService = new AuthService(userRepository);`,
};
