import { renderHook, act } from '@testing-library/react'
import { useAuth } from './useAuth'
import { authService } from '../services/api'
import { vi } from 'vitest'

// Mock the API service
vi.mock('../services/api', () => ({
  authService: {
    login: vi.fn(),
    register: vi.fn(),
    getProfile: vi.fn(),
  },
}))

// Mock localStorage
const mockLocalStorage = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
}
Object.defineProperty(window, 'localStorage', {
  value: mockLocalStorage,
})

describe('useAuth Hook', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockLocalStorage.getItem.mockReturnValue(null)
  })

  it('should initialize with no user and loading false when no token', async () => {
    const { result } = renderHook(() => useAuth())

    await act(async () => {
      // Wait for useEffect to complete
    })

    expect(result.current.user).toBeNull()
    expect(result.current.loading).toBe(false)
  })

  it('should load user profile when token exists', async () => {
    const mockUser = { id: '1', name: 'Test User', email: 'test@example.com' }
    mockLocalStorage.getItem.mockReturnValue('valid-token')
    vi.mocked(authService.getProfile).mockResolvedValue({ data: mockUser })

    const { result } = renderHook(() => useAuth())

    await act(async () => {
      // Wait for useEffect to complete
    })

    expect(authService.getProfile).toHaveBeenCalled()
    expect(result.current.user).toEqual(mockUser)
    expect(result.current.loading).toBe(false)
  })

  it('should remove token and set loading false when profile fetch fails', async () => {
    mockLocalStorage.getItem.mockReturnValue('invalid-token')
    vi.mocked(authService.getProfile).mockRejectedValue(new Error('Unauthorized'))

    const { result } = renderHook(() => useAuth())

    await act(async () => {
      // Wait for useEffect to complete
    })

    expect(mockLocalStorage.removeItem).toHaveBeenCalledWith('token')
    expect(result.current.user).toBeNull()
    expect(result.current.loading).toBe(false)
  })

  it('should login successfully', async () => {
    const mockResponse = {
      data: {
        access_token: 'new-token',
        user: { id: '1', name: 'Test User', email: 'test@example.com' },
      },
    }
    vi.mocked(authService.login).mockResolvedValue(mockResponse)

    const { result } = renderHook(() => useAuth())

    await act(async () => {
      const response = await result.current.login('test@example.com', 'password123')
      expect(response).toEqual(mockResponse.data)
    })

    expect(authService.login).toHaveBeenCalledWith('test@example.com', 'password123')
    expect(mockLocalStorage.setItem).toHaveBeenCalledWith('token', 'new-token')
    expect(result.current.user).toEqual(mockResponse.data.user)
  })

  it('should register successfully', async () => {
    const mockResponse = {
      data: {
        access_token: 'new-token',
        user: { id: '1', name: 'New User', email: 'new@example.com' },
      },
    }
    vi.mocked(authService.register).mockResolvedValue(mockResponse)

    const { result } = renderHook(() => useAuth())

    await act(async () => {
      const response = await result.current.register('New User', 'new@example.com', 'password123')
      expect(response).toEqual(mockResponse.data)
    })

    expect(authService.register).toHaveBeenCalledWith('New User', 'new@example.com', 'password123')
    expect(mockLocalStorage.setItem).toHaveBeenCalledWith('token', 'new-token')
    expect(result.current.user).toEqual(mockResponse.data.user)
  })

  it('should logout successfully', async () => {
    // First login to set a user
    const mockResponse = {
      data: {
        access_token: 'token',
        user: { id: '1', name: 'Test User', email: 'test@example.com' },
      },
    }
    vi.mocked(authService.login).mockResolvedValue(mockResponse)

    const { result } = renderHook(() => useAuth())

    // Login first
    await act(async () => {
      await result.current.login('test@example.com', 'password123')
    })

    // Then logout
    act(() => {
      result.current.logout()
    })

    expect(mockLocalStorage.removeItem).toHaveBeenCalledWith('token')
    expect(result.current.user).toBeNull()
  })

  it('should handle login error', async () => {
    const error = new Error('Invalid credentials')
    vi.mocked(authService.login).mockRejectedValue(error)

    const { result } = renderHook(() => useAuth())

    await act(async () => {
      await expect(result.current.login('test@example.com', 'wrong-password')).rejects.toThrow('Invalid credentials')
    })

    expect(mockLocalStorage.setItem).not.toHaveBeenCalled()
    expect(result.current.user).toBeNull()
  })

  it('should handle register error', async () => {
    const error = new Error('User already exists')
    vi.mocked(authService.register).mockRejectedValue(error)

    const { result } = renderHook(() => useAuth())

    await act(async () => {
      await expect(result.current.register('Test User', 'existing@example.com', 'password123')).rejects.toThrow('User already exists')
    })

    expect(mockLocalStorage.setItem).not.toHaveBeenCalled()
    expect(result.current.user).toBeNull()
  })
})