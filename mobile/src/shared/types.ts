// ─── API共通レスポンス ───
export interface ApiSuccessResponse<T> {
    success: true;
    message: string;
    data: T;
    meta: PageInfo | null;
}

export interface ApiErrorResponse {
    success: false;
    message: string;
    code: string;
    errors: Record<string, string[]>;
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

// ─── ページネーション ───
export interface PageInfo {
    currentPage: number;
    perPage: number;
    totalItems: number;
    totalPages: number;
}

// ─── 認証 ───
export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}

export interface LoginResponse {
    token: string;
}

export interface AuthUser {
    id: string;
    name: string;
    email: string;
    roles: string[];
    createdAt: string;
    updatedAt: string;
}

// ─── 食材 ───
export interface Food {
    id: string;
    name: string;
    category: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface FoodStoreRequest {
    name: string;
    category?: string;
}

export interface FoodUpdateRequest {
    name?: string;
    category?: string;
}

// ─── 保管場所 ───
export type ContainerType = 'fridge' | 'freezer' | 'room';

export interface Container {
    id: string;
    userId: string;
    name: string;
    type: ContainerType;
    createdAt: string;
    updatedAt: string;
}

export interface ContainerStoreRequest {
    name: string;
    type: ContainerType;
}

// ─── 在庫 ───
export interface Inventory {
    id: string;
    userId: string;
    foodId: string;
    containerId: string;
    unitId: string;
    quantity: number;
    expiredAt: string | null;
    lotNo: string | null;
    food?: Food;
    container?: Container;
    createdAt: string;
    updatedAt: string;
}

export interface InventoryStoreRequest {
    foodId: string;
    containerId: string;
    unitId: string;
    quantity: number;
    expiredAt?: string;
    lotNo?: string;
}

// ─── 在庫履歴 ───
export type EventType = 'created' | 'consumed' | 'moved' | 'expired' | 'discarded' | 'deleted';

export interface InventoryHistory {
    id: string;
    inventoryId: string;
    eventType: EventType;
    payload: {
        before?: Record<string, unknown>;
        after?: Record<string, unknown>;
    };
    operatedBy: string;
    createdAt: string;
}

// ─── 画像解析 ───
export interface ImageUploadResponse {
    id: string;
    status: string;
}

export interface AnalysisResultItem {
    name: string;
    category?: string;
    quantity?: number;
    unit?: string;
    expiredAt?: string;
}

export interface AnalysisResult {
    id: string;
    status: AnalysisJobStatus;
    resultJson: AnalysisResultItem[] | null;
    errorMessage: string | null;
}

// ─── 画像解析ステータス ───
export type AnalysisJobStatus =
    | 'created'
    | 'uploading'
    | 'processing'
    | 'ai_completed'
    | 'awaiting_confirmation'
    | 'confirmed'
    | 'failed';
