import { User } from '../types';

const MOCK_USERS: User[] = [
  { id: 'buyer1', name: 'John Buyer', email: 'buyer@test.com', role: 'buyer', themePreference: 'dark', registrationDate: '2024-01-25', status: 'Active' },
  { id: 'seller1', name: 'Jane Seller', email: 'seller@test.com', role: 'seller', themePreference: 'dark', registrationDate: '2023-08-20', status: 'Active' },
  { id: 'admin1', name: 'Super Admin', email: 'admin@test.com', role: 'admin', themePreference: 'light', registrationDate: '2023-01-15', status: 'Active' },
];

interface UserCredentials {
    name: string;
    email: string;
    role: 'buyer' | 'seller';
    password: string;
}

export const authService = {
  login: async (email: string, password: string): Promise<{ user: User; token: string }> => {
    console.log(`Attempting login for: ${email}`);
    
    // In a real app, you'd never have a plaintext password check like this.
    // This is purely for demonstration purposes.
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Trim and normalize the email to handle accidental whitespace from user input.
        const trimmedEmail = email.trim().toLowerCase();
        const user = MOCK_USERS.find(u => u.email.toLowerCase() === trimmedEmail);
        
        if (user && password === 'password') {
          console.log('Login successful for:', user.name);
          const token = `mock-jwt-token-for-${user.id}`;
          resolve({ user, token });
        } else {
          console.error('Login failed: Invalid credentials');
          reject(new Error('Invalid email or password.'));
        }
      }, 700);
    });
  },
  
  register: async (credentials: UserCredentials): Promise<{ user: User; token: string }> => {
    console.log(`Attempting registration for: ${credentials.email}`);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const trimmedEmail = credentials.email.trim().toLowerCase();
        const existingUser = MOCK_USERS.find(u => u.email.toLowerCase() === trimmedEmail);

        if (existingUser) {
          console.error('Registration failed: Email already exists');
          reject(new Error('An account with this email already exists.'));
          return;
        }

        const newUser: User = {
          id: `usr_${Date.now()}`,
          name: credentials.name,
          email: trimmedEmail,
          role: credentials.role,
          themePreference: 'dark', // Default for new users
          registrationDate: new Date().toISOString().split('T')[0],
          status: credentials.role === 'seller' ? 'Pending Approval' : 'Active',
        };

        MOCK_USERS.push(newUser);
        const token = `mock-jwt-token-for-${newUser.id}`;
        console.log('Registration successful for:', newUser);
        resolve({ user: newUser, token });
      }, 700);
    });
  },
};