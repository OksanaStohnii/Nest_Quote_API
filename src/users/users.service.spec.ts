import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { v4 as uuidv4 } from 'uuid';
import { User } from './entity/users.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';

jest.mock('bcrypt', () => ({
  hash: jest.fn(),
}));

const userId = uuidv4();

const mockRepository = {
  find: jest.fn(),
  findOne: jest.fn(),
  create: jest.fn(),
  save: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
};

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('schould be defined', () => {
    expect(service).toBeDefined();
  });

  it('schould return an array of users', async () => {
    const mockUsers: User[] = [
      {
        id: userId,
        email: 'user1@test.com',
        password: '1234',
      },
      {
        id: userId,
        email: 'user2@test.com',
        password: '12345',
      },
    ];

    mockRepository.find.mockResolvedValue(mockUsers);

    const users: User[] = await service.findAll();
    expect(mockRepository.find).toHaveBeenCalledTimes(1);
    expect(users).toEqual(mockUsers);
  });

  it('schould return a simple user', async () => {
    const mockUser: User = {
      id: userId,
      email: 'test@test.com',
      password: '1234',
    };

    mockRepository.findOne.mockResolvedValue(mockUser);
    const user = await service.findOne(userId);
    expect(mockRepository.findOne).toHaveBeenCalledWith({
      where: { id: userId },
    });
    expect(user).toEqual(mockUser);
  });

  it('should create a user with hashed password', async () => {
    const mockUserDto = {
      email: 'test@test.com',
      password: '1234',
    };

    const hashedPassword: string = 'hashed_pw';
    (bcrypt.hash as jest.Mock).mockResolvedValue(hashedPassword);

    const createdUser: Partial<User> = {
      email: 'test@test.com',
      password: hashedPassword,
    };

    const savedUser: User = {
      id: userId,
      email: mockUserDto.email,
      password: hashedPassword,
    };

    mockRepository.create.mockReturnValue(createdUser);
    mockRepository.save.mockResolvedValue(savedUser);

    const result = await service.create(mockUserDto);

    expect(bcrypt.hash).toHaveBeenCalledWith(
      mockUserDto.password,
      expect.any(Number),
    );

    expect(mockRepository.create).toHaveBeenCalledWith({
      email: mockUserDto.email,
      password: hashedPassword,
    });
    expect(mockRepository.save).toHaveBeenCalledWith(createdUser);
    expect(result).toEqual(savedUser);
    expect(result.password).toBe(hashedPassword);
  });

  it('should update a user without changing password', async () => {
    const dto = {
      email: 'test@test.com',
    };

    const mockUpdateUser: User = {
      id: userId,
      email: dto.email,
      password: 'oldHashPassword',
    };

    mockRepository.findOne.mockResolvedValue(mockUpdateUser);
    const result = await service.update(userId, dto);

    expect(mockRepository.findOne).toHaveBeenCalledWith({
      where: { id: userId },
    });
    expect(result).toEqual(mockUpdateUser);
  });

  it('should update a user with new hashed password', async () => {
    const dto = {
      password: 'new-plain-password',
    };

    const newHashedPassword = 'new-hash-pass';
    (bcrypt.hash as jest.Mock).mockResolvedValue(newHashedPassword);

    const updatedUser: User = {
      id: userId,
      email: 'user@test.com',
      password: newHashedPassword,
    };

    mockRepository.update.mockResolvedValue(undefined);
    mockRepository.findOne.mockResolvedValue(updatedUser);

    const result = (await service.update(userId, dto)) as User;

    expect(bcrypt.hash).toHaveBeenCalledWith(dto.password, expect.any(Number));
    expect(mockRepository.update).toHaveBeenCalledWith(userId, {
      password: newHashedPassword,
    });
    expect(mockRepository.findOne).toHaveBeenCalledWith({
      where: { id: userId },
    });
    expect(result).toEqual(updatedUser);
    expect(result.password).toBe(newHashedPassword);
  });

  it('schould delete a user', async () => {
    await service.remove(userId);

    expect(mockRepository.delete).toHaveBeenCalledWith(userId);
    expect(mockRepository.delete).toHaveBeenCalledTimes(1);
  });
});
