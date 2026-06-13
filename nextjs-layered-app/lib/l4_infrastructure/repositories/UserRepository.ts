// L4 - Infrastructure Layer: Data Access
import { UserData } from '../../l5_models/UserData';
import fs from 'fs/promises';
import path from 'path';

export class UserRepository {
  private readonly dataPath: string;

  constructor(dataPath: string = './data/users.json') {
    this.dataPath = path.resolve(dataPath);
  }

  async ensureDataFile(): Promise<void> {
    try {
      await fs.access(this.dataPath);
    } catch {
      const dir = path.dirname(this.dataPath);
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(this.dataPath, JSON.stringify([], null, 2));
    }
  }

  async save(user: UserData): Promise<UserData> {
    await this.ensureDataFile();
    const users = await this.findAll();
    const existingIndex = users.findIndex(u => u.id === user.id);
    
    if (existingIndex >= 0) {
      users[existingIndex] = user;
    } else {
      users.push(user);
    }
    
    await fs.writeFile(this.dataPath, JSON.stringify(users, null, 2));
    return user;
  }

  async findById(id: string): Promise<UserData | null> {
    await this.ensureDataFile();
    const users = await this.findAll();
    return users.find(u => u.id === id) || null;
  }

  async findByEmail(email: string): Promise<UserData | null> {
    await this.ensureDataFile();
    const users = await this.findAll();
    return users.find(u => u.email === email) || null;
  }

  async findAll(): Promise<UserData[]> {
    await this.ensureDataFile();
    const data = await fs.readFile(this.dataPath, 'utf-8');
    return JSON.parse(data);
  }

  async delete(id: string): Promise<boolean> {
    await this.ensureDataFile();
    const users = await this.findAll();
    const filteredUsers = users.filter(u => u.id !== id);
    
    if (filteredUsers.length === users.length) {
      return false;
    }
    
    await fs.writeFile(this.dataPath, JSON.stringify(filteredUsers, null, 2));
    return true;
  }
}
