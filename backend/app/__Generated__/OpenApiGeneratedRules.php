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
            'containerId' => ['required', 'string', 'min:26', 'max:26'],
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
            'eventType' => ['required', 'in:created,consumed,moved,expired,discarded,deleted,updated'],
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
            'quantity' => ['required', 'integer', 'min:0'],
            'expiredAt' => ['sometimes', 'nullable', 'string'],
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
        'InventoryUpdateRequest' => [
            'containerId' => ['required', 'string', 'min:26', 'max:26'],
            'quantity' => ['required', 'integer', 'min:0'],
            'expiredAt' => ['sometimes', 'string'],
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
        'PasswordResetExecuteRequest' => [
            'token' => ['sometimes', 'string', 'min:1', 'max:255'],
            'email' => ['required', 'string', 'min:1', 'max:255', 'email'],
            'password' => ['required', 'string', 'min:8', 'max:255', 'regex:/^(?=.*[A-Za-z])(?=.*\\d).+$/', 'regex:/[A-Za-z]/', 'regex:/\\d/'],
            'password_confirmation' => ['required', 'string', 'min:8', 'max:255', 'regex:/^(?=.*[A-Za-z])(?=.*\\d).+$/', 'regex:/[A-Za-z]/', 'regex:/\\d/'],
        ],
        'PasswordResetExecuteResponse' => [
            'success' => ['required', 'in:true'],
            'data' => ['sometimes', 'array'],
            'data.message' => ['sometimes', 'string'],
            'error' => ['required', 'nullable', 'array'],
        ],
        'PasswordResetRequest' => [
            'email' => ['required', 'string', 'min:1', 'max:255', 'email'],
        ],
        'PasswordResetResponse' => [
            'success' => ['required', 'in:true'],
            'data' => ['sometimes', 'array'],
            'data.message' => ['sometimes', 'string'],
            'data.expiresIn' => ['required', 'integer', 'min:1'],
            'error' => ['required', 'nullable', 'array'],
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
            'name' => '名前',
            'quantity' => '数量',
        ],
        'AnalysisResultResponse' => [
            'id' => 'ID',
            'status' => 'ステータス',
            'foods' => '食材',
            'foods.*' => '食材',
            'foods.*.name' => '名前',
            'foods.*.quantity' => '数量',
            'errorMessage' => 'エラーメッセージ',
        ],
        'AssignRoleRequest' => [
            'roleId' => '権限ID',
        ],
        'AuthUserResponse' => [
            'id' => 'ID',
            'name' => '名前',
            'email' => 'メールアドレス',
            'roles' => 'ロール一覧',
            'roles.*' => 'ロール一覧',
            'createdAt' => '作成日',
            'updatedAt' => '更新日',
        ],
        'CategoryResponse' => [
            'id' => 'ID',
            'name' => '名前',
            'createdAt' => '作成日',
            'updatedAt' => '更新日',
        ],
        'CategoryStoreRequest' => [
            'name' => '名前',
        ],
        'ContainerResponse' => [
            'id' => 'ID',
            'userId' => 'ユーザーID',
            'name' => '名前',
            'type' => '保管場所種別',
            'createdAt' => '作成日',
            'updatedAt' => '更新日',
        ],
        'ContainerStoreRequest' => [
            'name' => '名前',
            'type' => '保管場所種別',
        ],
        'ContainerUpdateRequest' => [
            'name' => '名前',
            'type' => '保管場所種別',
        ],
        'ErrorResponse' => [
            'message' => 'メッセージ',
        ],
        'FoodResponse' => [
            'id' => 'ID',
            'name' => '名前',
            'categoryId' => 'カテゴリID',
            'categoryName' => 'カテゴリ名',
            'createdAt' => '作成日',
            'updatedAt' => '更新日',
        ],
        'FoodStoreRequest' => [
            'name' => '名前',
            'categoryId' => 'カテゴリID',
            'containerId' => 'コンテナID',
        ],
        'FoodUpdateRequest' => [
            'name' => '名前',
            'categoryId' => 'カテゴリID',
        ],
        'ImageUploadRequest' => [
            'image' => '画像',
        ],
        'ImageUploadResponse' => [
            'id' => 'ID',
            'status' => 'ステータス',
        ],
        'InventoryConsumeRequest' => [
            'quantity' => '数量',
        ],
        'InventoryHistoryResponse' => [
            'id' => 'ID',
            'inventoryId' => '在庫ID',
            'eventType' => 'イベント種別',
            'payload' => '変更内容',
            'operatedBy' => '操作者',
            'createdAt' => '作成日',
        ],
        'InventoryMoveRequest' => [
            'containerId' => 'コンテナID',
        ],
        'InventoryResponse' => [
            'id' => 'ID',
            'userId' => 'ユーザーID',
            'foodId' => '食材ID',
            'containerId' => 'コンテナID',
            'quantity' => '数量',
            'expiredAt' => '有効期限',
            'food' => '食材',
            'food.id' => 'ID',
            'food.name' => '名前',
            'food.categoryId' => 'カテゴリID',
            'food.categoryName' => 'カテゴリ名',
            'food.createdAt' => '作成日',
            'food.updatedAt' => '更新日',
            'container' => 'コンテナ',
            'container.id' => 'ID',
            'container.userId' => 'ユーザーID',
            'container.name' => '名前',
            'container.type' => '保管場所種別',
            'container.createdAt' => '作成日',
            'container.updatedAt' => '更新日',
            'createdAt' => '作成日',
            'updatedAt' => '更新日',
        ],
        'InventoryStoreRequest' => [
            'foodId' => '食材ID',
        ],
        'InventoryUpdateRequest' => [
            'containerId' => 'コンテナID',
            'quantity' => '数量',
            'expiredAt' => '有効期限',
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
            'currentPage' => '現在のページ',
            'perPage' => '1ページあたりの件数',
            'totalItems' => '合計件数',
            'totalPages' => '総ページ数',
        ],
        'PasswordResetExecuteRequest' => [
            'token' => '認証トークン',
            'email' => 'メールアドレス',
            'password' => 'パスワード',
            'password_confirmation' => 'パスワード確認',
        ],
        'PasswordResetExecuteResponse' => [
            'success' => '成功フラグ',
            'data' => 'データ',
            'data.message' => 'メッセージ',
            'error' => 'エラー',
        ],
        'PasswordResetRequest' => [
            'email' => 'メールアドレス',
        ],
        'PasswordResetResponse' => [
            'success' => '成功フラグ',
            'data' => 'データ',
            'data.message' => 'メッセージ',
            'data.expiresIn' => '有効期限',
            'error' => 'エラー',
        ],
        'PermissionResponse' => [
            'id' => 'ID',
            'name' => '名前',
            'createdAt' => '作成日',
            'updatedAt' => '更新日',
        ],
        'RegisterEmailRequest' => [
            'email' => 'メールアドレス',
        ],
        'RegisterEmailResponse' => [
            'success' => '成功フラグ',
            'data' => 'データ',
            'data.message' => 'メッセージ',
            'data.expiresIn' => '有効期限',
            'data.registrationId' => '登録ID',
            'error' => 'エラー',
        ],
        'RegisterPasswordRequest' => [
            'registrationId' => '登録ID',
            'password' => 'パスワード',
            'password_confirmation' => 'パスワード確認',
        ],
        'RegisterPasswordResponse' => [
            'success' => '成功フラグ',
            'data' => 'データ',
            'data.message' => 'メッセージ',
            'data.token' => '認証トークン',
            'data.token_type' => 'トークン種別',
            'data.expires_in' => '有効期限',
            'error' => 'エラー',
        ],
        'RegisterRequest' => [
            'name' => '名前',
            'email' => 'メールアドレス',
            'password' => 'パスワード',
            'password_confirmation' => 'パスワード確認',
        ],
        'RegisterVerifyRequest' => [
            'registrationId' => '登録ID',
            'token' => '認証トークン',
        ],
        'RegisterVerifyResponse' => [
            'success' => '成功フラグ',
            'data' => 'データ',
            'data.message' => 'メッセージ',
            'error' => 'エラー',
        ],
        'RoleResponse' => [
            'id' => 'ID',
            'name' => '名前',
            'createdAt' => '作成日',
            'updatedAt' => '更新日',
        ],
        'UserResponse' => [
            'id' => 'ID',
            'name' => '名前',
            'email' => 'メールアドレス',
            'roles' => 'ロール一覧',
            'roles.*' => 'ロール一覧',
            'createdAt' => '作成日',
            'updatedAt' => '更新日',
        ],
        'ValidationErrorResponse' => [
            'message' => 'メッセージ',
            'errors' => 'エラー詳細',
            'errors.*' => 'エラー詳細',
            'errors.*.*' => 'エラー詳細',
        ],
    ];
}
