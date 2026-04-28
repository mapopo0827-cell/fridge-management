import * as SecureStore from 'expo-secure-store';
import { apiClient, TOKEN_KEY } from './client';
import type {
    ApiSuccessResponse,
    LoginRequest,
    LoginResponse,
    RegisterRequest,
    AuthUser,
} from '@/shared/types';

export async function login(data: LoginRequest): Promise<LoginResponse> {
    const res = await apiClient.post<ApiSuccessResponse<LoginResponse>>('/auth/login', data);
    const token = res.data.data.token;
    await SecureStore.setItemAsync(TOKEN_KEY, token);
    return res.data.data;
}

export async function register(data: RegisterRequest): Promise<LoginResponse> {
    const res = await apiClient.post<ApiSuccessResponse<LoginResponse>>('/auth/register', data);
    const token = res.data.data.token;
    await SecureStore.setItemAsync(TOKEN_KEY, token);
    return res.data.data;
}

export async function logout(): Promise<void> {
    await apiClient.post('/auth/logout');
    await SecureStore.deleteItemAsync(TOKEN_KEY);
}

export async function refreshToken(): Promise<LoginResponse> {
    const res = await apiClient.post<ApiSuccessResponse<LoginResponse>>('/auth/refresh');
    const token = res.data.data.token;
    await SecureStore.setItemAsync(TOKEN_KEY, token);
    return res.data.data;
}

export async function getMe(): Promise<AuthUser> {
    const res = await apiClient.get<ApiSuccessResponse<AuthUser>>('/auth/me');
    return res.data.data;
}
