import { storage } from './storage';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  country: string;
  email: string;
  password: string; // Plain text for demo
  role: 'admin' | 'user';
}

export interface Session {
  token: string;
  userId: string;
  remember: boolean;
  lastActiveAt: number;
}

export const createAdminUser = (): void => {
  const users = storage.getUsers();
  
  // Create seed admin users if they don't exist
  const seedUsers = [
    {
      email: 'admin@demo.com',
      password: 'admin123',
      firstName: 'Admin',
      lastName: 'User',
      country: 'Global'
    },
    {
      email: 'admin@correo.com',
      password: '12345678',
      firstName: 'Admin',
      lastName: 'Demo',
      country: 'CO'
    }
  ];

  seedUsers.forEach((seedUser, index) => {
    const normalizedEmail = seedUser.email.trim().toLowerCase();
    const exists = users.find(u => u.email?.trim().toLowerCase() === normalizedEmail);
    if (!exists) {
      const adminUser: User = {
        id: `admin-${Date.now()}-${index}`,
        firstName: seedUser.firstName,
        lastName: seedUser.lastName,
        country: seedUser.country,
        email: normalizedEmail,
        password: seedUser.password,
        role: 'admin'
      };
      storage.saveUser(adminUser);
      console.log('Created admin user:', normalizedEmail);
    }
  });
};

export const validateCredentials = (email: string, password: string): User | null => {
  const users = storage.getUsers();
  const normalizedEmail = email.trim().toLowerCase();
  
  console.log('DEBUG - validateCredentials:');
  console.log('- Input email:', email);
  console.log('- Normalized email:', normalizedEmail);
  console.log('- Input password:', password);
  console.log('- Available users:', users.map(u => ({ email: u.email, password: u.password })));
  
  const foundUser = users.find(u => u.email?.trim().toLowerCase() === normalizedEmail && u.password === password);
  console.log('- Found user:', foundUser ? 'YES' : 'NO');
  
  return foundUser || null;
};

export const createUser = (userData: Omit<User, 'id' | 'role'>): boolean => {
  const users = storage.getUsers();
  const normalizedEmail = userData.email.trim().toLowerCase();
  const exists = users.find(u => u.email === normalizedEmail);
  
  if (exists) return false;
  
  const newUser: User = {
    ...userData,
    email: normalizedEmail,
    id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    role: 'user'
  };
  
  storage.saveUser(newUser);
  return true;
};

export const createSession = (user: User, remember: boolean): Session => {
  const session: Session = {
    token: `token-${user.id}-${Date.now()}`,
    userId: user.id,
    remember,
    lastActiveAt: Date.now()
  };
  
  storage.saveSession(session);
  return session;
};

export const getCurrentUser = (): User | null => {
  const session = storage.getSession();
  if (!session) return null;
  
  const users = storage.getUsers();
  return users.find(u => u.id === session.userId) || null;
};

export const updateLastActive = (): void => {
  const session = storage.getSession();
  if (session) {
    session.lastActiveAt = Date.now();
    storage.saveSession(session);
  }
};

export const isSessionExpired = (): boolean => {
  const session = storage.getSession();
  if (!session) return true;
  
  const now = Date.now();
  const fiveMinutes = 5 * 60 * 1000;
  return now - session.lastActiveAt > fiveMinutes;
};

export const logout = (): void => {
  storage.clearSession();
};