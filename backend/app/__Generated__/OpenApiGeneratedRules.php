<?php

declare(strict_types=1);

namespace App\__Generated__;

/**
 * OpenAPI から自動生成されたバリデーションルール。
 * 直接編集しないこと。
 */
final class OpenApiGeneratedRules
{
    /**
     * @return array<string, array<int, string>>
     */
    public static function schema(string $schema): array
    {
        return self::SCHEMA_RULES[$schema] ?? [];
    }

    /**
     * @return array<string, string>
     */
    public static function schemaAttributes(string $schema): array
    {
        return self::SCHEMA_ATTRIBUTES[$schema] ?? [];
    }

    /**
     * @var array<string, array<string, array<int, string>>>
     */
    private const SCHEMA_RULES = [
                'AnalysisCandidateItem' => [
            'name' => ['required', 'string'],
            'quantity' => ['required', 'integer', 'min:1'],
        ],
        'AnalysisResultResponse' => [
            'id' => ['required', 'string'],
            'status' => ['required', 'in:pending,processing,completed,failed'],
            'foods' => ['required', 'array'],
            'foods.*' => ['required', 'array'],
            'foods.*.name' => ['required', 'string'],
            'foods.*.quantity' => ['required', 'integer', 'min:1'],
            'errorMessage' => ['sometimes', 'nullable', 'string'],
        ],
        'AssignRoleRequest' => [
            'roleId' => ['required', 'string', 'min:26', 'max:26'],
        ],
        'AuthUserResponse' => [
            'id' => ['required', 'string'],
            'name' => ['required', 'string'],
            'email' => ['required', 'string', 'email'],
            'roles' => ['sometimes', 'array'],
            'roles.*' => ['sometimes', 'string'],
            'createdAt' => ['sometimes', 'string'],
            'updatedAt' => ['sometimes', 'string'],
        ],
        'CategoryResponse' => [
            'id' => ['required', 'string'],
            'name' => ['required', 'string'],
            'createdAt' => ['required', 'string'],
            'updatedAt' => ['required', 'string'],
        ],
        'CategoryStoreRequest' => [
            'name' => ['required', 'string', 'min:1', 'max:255'],
        ],
        'ContainerResponse' => [
            'id' => ['required', 'string'],
            'userId' => ['required', 'string'],
            'name' => ['required', 'string'],
            'type' => ['required', 'in:fridge,freezer,room'],
            'createdAt' => ['required', 'string'],
            'updatedAt' => ['required', 'string'],
        ],
        'ContainerStoreRequest' => [
            'name' => ['required', 'string', 'min:1', 'max:255'],
            'type' => ['required', 'in:fridge,freezer,room'],
        ],
        'ContainerUpdateRequest' => [
            'name' => ['required', 'string', 'min:1', 'max:255'],
            'type' => ['required', 'in:fridge,freezer,room'],
        ],
        'ErrorResponse' => [
            'message' => ['sometimes', 'string'],
        ],
        'FoodResponse' => [
            'id' => ['required', 'string'],
            'name' => ['required', 'string'],
            'categoryId' => ['required', 'nullable', 'string'],
            'categoryName' => ['sometimes', 'nullable', 'string'],
            'createdAt' => ['required', 'string'],
            'updatedAt' => ['required', 'string'],
        ],
        'FoodStoreRequest' => [
            'name' => ['required', 'string', 'min:1', 'max:255'],
            'categoryId' => ['required', 'string', 'min:26', 'max:26'],
        ],
        'FoodUpdateRequest' => [
            'name' => ['required', 'string', 'min:1', 'max:255'],
            'categoryId' => ['required', 'string', 'min:26', 'max:26'],
        ],
        'ImageUploadRequest' => [
            'image' => ['required', 'file', 'mimes:jpeg,jpg,png,gif,webp', 'max:5120'],
        ],
        'ImageUploadResponse' => [
            'id' => ['required', 'string'],
            'status' => ['required', 'in:pending,processing,completed,failed'],
        ],
        'InventoryConsumeRequest' => [
            'quantity' => ['required', 'integer', 'min:1'],
        ],
        'InventoryHistoryResponse' => [
            'id' => ['required', 'string'],
            'inventoryId' => ['required', 'string'],
            'eventType' => ['required', 'in:created,consumed,moved,expired,discarded,deleted'],
            'payload' => ['required', 'array'],
            'operatedBy' => ['required', 'string'],
            'createdAt' => ['required', 'string'],
        ],
        'InventoryMoveRequest' => [
            'containerId' => ['required', 'string', 'min:26', 'max:26'],
        ],
        'InventoryResponse' => [
            'id' => ['required', 'string'],
            'userId' => ['required', 'string'],
            'foodId' => ['required', 'string'],
            'containerId' => ['required', 'string'],
            'unitId' => ['required', 'string'],
            'quantity' => ['required', 'integer', 'min:0'],
            'expiredAt' => ['sometimes', 'nullable', 'string'],
            'lotNo' => ['sometimes', 'nullable', 'string'],
            'food' => ['sometimes', 'array'],
            'food.id' => ['required', 'string'],
            'food.name' => ['required', 'string'],
            'food.categoryId' => ['required', 'nullable', 'string'],
            'food.categoryName' => ['sometimes', 'nullable', 'string'],
            'food.createdAt' => ['required', 'string'],
            'food.updatedAt' => ['required', 'string'],
            'container' => ['sometimes', 'array'],
            'container.id' => ['required', 'string'],
            'container.userId' => ['required', 'string'],
            'container.name' => ['required', 'string'],
            'container.type' => ['required', 'in:fridge,freezer,room'],
            'container.createdAt' => ['required', 'string'],
            'container.updatedAt' => ['required', 'string'],
            'createdAt' => ['required', 'string'],
            'updatedAt' => ['required', 'string'],
        ],
        'InventoryStoreRequest' => [
            'foodId' => ['required', 'string', 'min:26', 'max:26'],
        ],
        'LoginRequest' => [
            'email' => ['required', 'string', 'min:1', 'max:255', 'email'],
            'password' => ['required', 'string', 'min:8', 'max:255', 'regex:/[A-Za-z]/', 'regex:/\\d/'],
        ],
        'LoginResponse' => [
            'token' => ['sometimes', 'string'],
        ],
        'LogoutResponse' => [
            'message' => ['sometimes', 'string'],
        ],
        'PageInfo' => [
            'currentPage' => ['required', 'integer', 'min:1'],
            'perPage' => ['required', 'integer', 'min:1'],
            'totalItems' => ['required', 'integer', 'min:0'],
            'totalPages' => ['required', 'integer', 'min:0'],
        ],
        'PermissionResponse' => [
            'id' => ['required', 'string'],
            'name' => ['required', 'string'],
            'createdAt' => ['required', 'string'],
            'updatedAt' => ['required', 'string'],
        ],
        'RegisterEmailRequest' => [
            'email' => ['required', 'string', 'min:1', 'max:255', 'email'],
        ],
        'RegisterEmailResponse' => [
            'success' => ['required', 'in:true'],
            'data' => ['sometimes', 'array'],
            'data.message' => ['sometimes', 'string'],
            'data.expiresIn' => ['required', 'integer', 'min:1'],
            'data.registrationId' => ['required', 'string'],
            'error' => ['required', 'nullable', 'array'],
        ],
        'RegisterPasswordRequest' => [
            'registrationId' => ['required', 'string', 'min:1', 'max:255'],
            'password' => ['required', 'string', 'min:8', 'max:255', 'regex:/^(?=.*[A-Za-z])(?=.*\\d).+$/', 'regex:/[A-Za-z]/', 'regex:/\\d/'],
            'password_confirmation' => ['required', 'string', 'min:8', 'max:255', 'regex:/^(?=.*[A-Za-z])(?=.*\\d).+$/', 'regex:/[A-Za-z]/', 'regex:/\\d/'],
        ],
        'RegisterPasswordResponse' => [
            'success' => ['required', 'in:true'],
            'data' => ['sometimes', 'array'],
            'data.message' => ['sometimes', 'string'],
            'data.token' => ['sometimes', 'string'],
            'data.token_type' => ['required', 'string'],
            'data.expires_in' => ['required', 'integer', 'min:1'],
            'error' => ['required', 'nullable', 'array'],
        ],
        'RegisterRequest' => [
            'name' => ['required', 'string', 'min:1', 'max:255'],
            'email' => ['required', 'string', 'min:1', 'max:255', 'email'],
            'password' => ['required', 'string', 'min:8', 'max:255', 'regex:/[A-Za-z]/', 'regex:/\\d/'],
            'password_confirmation' => ['required', 'string', 'min:8', 'max:255', 'regex:/[A-Za-z]/', 'regex:/\\d/'],
        ],
        'RegisterVerifyRequest' => [
            'registrationId' => ['required', 'string', 'min:1', 'max:255'],
            'token' => ['sometimes', 'string', 'min:32', 'max:255'],
        ],
        'RegisterVerifyResponse' => [
            'success' => ['required', 'in:true'],
            'data' => ['sometimes', 'array'],
            'data.message' => ['sometimes', 'string'],
            'error' => ['required', 'nullable', 'array'],
        ],
        'RoleResponse' => [
            'id' => ['required', 'string'],
            'name' => ['required', 'string'],
            'createdAt' => ['required', 'string'],
            'updatedAt' => ['required', 'string'],
        ],
        'UserResponse' => [
            'id' => ['required', 'string'],
            'name' => ['required', 'string'],
            'email' => ['required', 'string', 'email'],
            'roles' => ['sometimes', 'array'],
            'roles.*' => ['sometimes', 'string'],
            'createdAt' => ['required', 'string'],
            'updatedAt' => ['required', 'string'],
        ],
        'ValidationErrorResponse' => [
            'message' => ['sometimes', 'string'],
            'errors' => ['sometimes', 'array'],
            'errors.*' => ['sometimes', 'array'],
            'errors.*.*' => ['sometimes', 'string'],
        ],
    ];

    /**
     * @var array<string, array<string, string>>
     */
    private const SCHEMA_ATTRIBUTES = [
                'AnalysisCandidateItem' => [
            'name' => '権限名',
            'quantity' => '数量',
        ],
        'AnalysisResultResponse' => [
            'id' => '権限ID',
            'status' => 'ステータス',
            'foods' => 'foods',
            'foods.*' => 'foods',
            'foods.*.name' => '権限名',
            'foods.*.quantity' => '数量',
            'errorMessage' => 'エラーメッセージ',
        ],
        'AssignRoleRequest' => [
            'roleId' => 'roleId',
        ],
        'AuthUserResponse' => [
            'id' => '権限ID',
            'name' => '権限名',
            'email' => 'メールアドレス',
            'roles' => 'ロール一覧',
            'roles.*' => 'ロール一覧',
            'createdAt' => 'createdAt',
            'updatedAt' => 'updatedAt',
        ],
        'CategoryResponse' => [
            'id' => '権限ID',
            'name' => '権限名',
            'createdAt' => 'createdAt',
            'updatedAt' => 'updatedAt',
        ],
        'CategoryStoreRequest' => [
            'name' => '権限名',
        ],
        'ContainerResponse' => [
            'id' => '権限ID',
            'userId' => 'userId',
            'name' => '権限名',
            'type' => '保管場所種別',
            'createdAt' => 'createdAt',
            'updatedAt' => 'updatedAt',
        ],
        'ContainerStoreRequest' => [
            'name' => '権限名',
            'type' => '保管場所種別',
        ],
        'ContainerUpdateRequest' => [
            'name' => '権限名',
            'type' => '保管場所種別',
        ],
        'ErrorResponse' => [
            'message' => 'メッセージ',
        ],
        'FoodResponse' => [
            'id' => '権限ID',
            'name' => '権限名',
            'categoryId' => 'categoryId',
            'categoryName' => 'categoryName',
            'createdAt' => 'createdAt',
            'updatedAt' => 'updatedAt',
        ],
        'FoodStoreRequest' => [
            'name' => '権限名',
            'categoryId' => 'categoryId',
        ],
        'FoodUpdateRequest' => [
            'name' => '権限名',
            'categoryId' => 'categoryId',
        ],
        'ImageUploadRequest' => [
            'image' => '画像',
        ],
        'ImageUploadResponse' => [
            'id' => '権限ID',
            'status' => 'ステータス',
        ],
        'InventoryConsumeRequest' => [
            'quantity' => '数量',
        ],
        'InventoryHistoryResponse' => [
            'id' => '権限ID',
            'inventoryId' => 'inventoryId',
            'eventType' => 'eventType',
            'payload' => '変更内容',
            'operatedBy' => 'operatedBy',
            'createdAt' => 'createdAt',
        ],
        'InventoryMoveRequest' => [
            'containerId' => 'containerId',
        ],
        'InventoryResponse' => [
            'id' => '権限ID',
            'userId' => 'userId',
            'foodId' => 'foodId',
            'containerId' => 'containerId',
            'unitId' => 'unitId',
            'quantity' => '数量',
            'expiredAt' => 'expiredAt',
            'lotNo' => 'lotNo',
            'food' => 'food',
            'food.id' => '権限ID',
            'food.name' => '権限名',
            'food.categoryId' => 'categoryId',
            'food.categoryName' => 'categoryName',
            'food.createdAt' => 'createdAt',
            'food.updatedAt' => 'updatedAt',
            'container' => 'container',
            'container.id' => '権限ID',
            'container.userId' => 'userId',
            'container.name' => '権限名',
            'container.type' => '保管場所種別',
            'container.createdAt' => 'createdAt',
            'container.updatedAt' => 'updatedAt',
            'createdAt' => 'createdAt',
            'updatedAt' => 'updatedAt',
        ],
        'InventoryStoreRequest' => [
            'foodId' => 'foodId',
        ],
        'LoginRequest' => [
            'email' => 'メールアドレス',
            'password' => 'パスワード',
        ],
        'LoginResponse' => [
            'token' => '認証トークン',
        ],
        'LogoutResponse' => [
            'message' => 'メッセージ',
        ],
        'PageInfo' => [
            'currentPage' => 'currentPage',
            'perPage' => 'perPage',
            'totalItems' => 'totalItems',
            'totalPages' => 'totalPages',
        ],
        'PermissionResponse' => [
            'id' => '権限ID',
            'name' => '権限名',
            'createdAt' => 'createdAt',
            'updatedAt' => 'updatedAt',
        ],
        'RegisterEmailRequest' => [
            'email' => 'メールアドレス',
        ],
        'RegisterEmailResponse' => [
            'success' => '成功フラグ',
            'data' => 'データ',
            'data.message' => 'メッセージ',
            'data.expiresIn' => 'expiresIn',
            'data.registrationId' => 'registrationId',
            'error' => 'error',
        ],
        'RegisterPasswordRequest' => [
            'registrationId' => 'registrationId',
            'password' => 'パスワード',
            'password_confirmation' => 'password_confirmation',
        ],
        'RegisterPasswordResponse' => [
            'success' => '成功フラグ',
            'data' => 'データ',
            'data.message' => 'メッセージ',
            'data.token' => '認証トークン',
            'data.token_type' => 'token_type',
            'data.expires_in' => 'expires_in',
            'error' => 'error',
        ],
        'RegisterRequest' => [
            'name' => '権限名',
            'email' => 'メールアドレス',
            'password' => 'パスワード',
            'password_confirmation' => 'password_confirmation',
        ],
        'RegisterVerifyRequest' => [
            'registrationId' => 'registrationId',
            'token' => '認証トークン',
        ],
        'RegisterVerifyResponse' => [
            'success' => '成功フラグ',
            'data' => 'データ',
            'data.message' => 'メッセージ',
            'error' => 'error',
        ],
        'RoleResponse' => [
            'id' => '権限ID',
            'name' => '権限名',
            'createdAt' => 'createdAt',
            'updatedAt' => 'updatedAt',
        ],
        'UserResponse' => [
            'id' => '権限ID',
            'name' => '権限名',
            'email' => 'メールアドレス',
            'roles' => 'ロール一覧',
            'roles.*' => 'ロール一覧',
            'createdAt' => 'createdAt',
            'updatedAt' => 'updatedAt',
        ],
        'ValidationErrorResponse' => [
            'message' => 'メッセージ',
            'errors' => 'エラー詳細',
            'errors.*' => 'エラー詳細',
            'errors.*.*' => 'エラー詳細',
        ],
    ];
}
