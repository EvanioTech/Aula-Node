import { describe, it, expect, jest } from '@jest/globals';
import UserService from './UserService';

describe('UserService', () => {
  const mockDb = [];
  const userService = new UserService(mockDb);

  it('deve adicionar um usuário', () => {
    const mockConsole = jest
      .spyOn(global.console, 'log')
      .mockImplementation(() => {});

    userService.createUser('Jane Doe', 'j@example.com');

    expect(mockConsole).toHaveBeenCalled();
    expect(userService.getAllUsers()).toEqual([
      { name: 'Jane Doe', email: 'j@example.com' }
    ]);

    mockConsole.mockRestore();
  });
});