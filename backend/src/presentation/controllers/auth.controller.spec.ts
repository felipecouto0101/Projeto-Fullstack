import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthUseCase } from '../../application/use-cases/auth.use-case';
import { LoginDto, RegisterDto } from '../../application/dtos/auth.dto';
import { UnauthorizedException, ConflictException } from '@nestjs/common';

describe('AuthController', () => {
  let controller: AuthController;
  let authUseCase: jest.Mocked<AuthUseCase>;

  const mockAuthResponse = {
    access_token: 'jwt-token',
    user: {
      id: '1',
      name: 'Test User',
      email: 'test@example.com',
      role: 'user',
    },
  };

  beforeEach(async () => {
    const mockAuthUseCase = {
      login: jest.fn(),
      register: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthUseCase,
          useValue: mockAuthUseCase,
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    authUseCase = module.get(AuthUseCase);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('login', () => {
    const loginDto: LoginDto = {
      email: 'test@example.com',
      password: 'password123',
    };

    it('should login successfully', async () => {
      // Arrange
      authUseCase.login.mockResolvedValue(mockAuthResponse);

      // Act
      const result = await controller.login(loginDto);

      // Assert
      expect(authUseCase.login).toHaveBeenCalledWith(loginDto);
      expect(result).toEqual(mockAuthResponse);
    });

    it('should throw UnauthorizedException for invalid credentials', async () => {
      // Arrange
      authUseCase.login.mockRejectedValue(new UnauthorizedException('Invalid credentials'));

      // Act & Assert
      await expect(controller.login(loginDto)).rejects.toThrow(UnauthorizedException);
      expect(authUseCase.login).toHaveBeenCalledWith(loginDto);
    });
  });

  describe('register', () => {
    const registerDto: RegisterDto = {
      name: 'New User',
      email: 'new@example.com',
      password: 'password123',
    };

    it('should register successfully', async () => {
      // Arrange
      authUseCase.register.mockResolvedValue(mockAuthResponse);

      // Act
      const result = await controller.register(registerDto);

      // Assert
      expect(authUseCase.register).toHaveBeenCalledWith(registerDto);
      expect(result).toEqual(mockAuthResponse);
    });

    it('should throw ConflictException when user already exists', async () => {
      // Arrange
      authUseCase.register.mockRejectedValue(new ConflictException('User already exists'));

      // Act & Assert
      await expect(controller.register(registerDto)).rejects.toThrow(ConflictException);
      expect(authUseCase.register).toHaveBeenCalledWith(registerDto);
    });
  });

  describe('getProfile', () => {
    const mockRequest = {
      user: {
        id: '1',
        name: 'Test User',
        email: 'test@example.com',
        role: 'user',
      },
    };

    it('should return user profile', () => {
      // Act
      const result = controller.getProfile(mockRequest);

      // Assert
      expect(result).toEqual(mockRequest.user);
    });
  });
});