<?php

declare(strict_types=1);

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Auth\UserRegistrationController;
use App\Http\Controllers\Auth\PasswordResetController;
use App\Http\Controllers\Auth\MeController;
use App\Http\Controllers\Category\CategoryController;
use App\Http\Controllers\Food\FoodController;
use App\Http\Controllers\Container\ContainerController;
use App\Http\Controllers\Inventory\InventoryController;
use App\Http\Controllers\User\UserController;
use App\Http\Controllers\User\UserProfileController;
use App\Http\Controllers\Rbac\RbacController;
use App\Http\Controllers\History\HistoryController;
use App\Http\Controllers\ImageAnalysis\ImageAnalysisController;

// --- 認証不要 ---
Route::prefix('auth')->group(function () {
    Route::post('/login', [AuthController::class, 'login'])
        ->middleware('throttle:login');

    Route::post('/register/email', [UserRegistrationController::class, 'registerEmail'])
        ->middleware('throttle:register-email');

    Route::post('/register/verify', [UserRegistrationController::class, 'verifyRegisterEmail'])
        ->middleware('throttle:register-verify');

    Route::post('/register/password', [UserRegistrationController::class, 'registerPassword'])
        ->middleware('throttle:register-password');

    Route::post('/password-reset/request', [PasswordResetController::class, 'request'])
        ->middleware('throttle:password-reset-email');

    Route::post('/password-reset/execute', [PasswordResetController::class, 'execute'])
        ->middleware('throttle:password-reset-execute');
});


// --- 認証必須 ---
Route::middleware(['auth:api', 'throttle:60,1'])->group(function () {

    // 認証
    Route::prefix('auth')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::post('/refresh', [AuthController::class, 'refresh']);
        Route::get('/me', MeController::class);
    });

    // ユーザー
    Route::get('/user', [UserProfileController::class, 'show']);
    Route::put('/user', [UserProfileController::class, 'update']);
    // TODO:これから使う
    Route::get('/users', [UserController::class, 'index']);
    Route::get('/users/{user}', [UserController::class, 'show']);

    // 食材
    Route::get('/foods', [FoodController::class, 'index']);
    Route::post('/foods', [FoodController::class, 'store']);
    Route::patch('/foods/{food}', [FoodController::class, 'update']);
    Route::delete('/foods/{food}', [FoodController::class, 'destroy']);

    // カテゴリ
    Route::get('/categories', [CategoryController::class, 'index']);
    Route::post('/categories', [CategoryController::class, 'store']);
    Route::patch('/categories/{category}', [CategoryController::class, 'update']);
    Route::delete('/categories/{category}', [CategoryController::class, 'destroy']);

    // 保管場所
    Route::get('/containers', [ContainerController::class, 'index']);
    Route::post('/containers', [ContainerController::class, 'store']);
    Route::patch('/containers/{container}', [ContainerController::class, 'update']);
    Route::delete('/containers/{container}', [ContainerController::class, 'destroy']);

    // 在庫
    Route::get('/inventories', [InventoryController::class, 'index']);
    Route::post('/inventories', [InventoryController::class, 'store']);
    Route::get('/inventories/{inventory}', [InventoryController::class, 'show']);
    Route::patch('/inventories/{inventory}', [InventoryController::class, 'update']);
    Route::delete('/inventories/{inventory}', [InventoryController::class, 'destroy']);
    Route::post('/inventories/{inventory}/consume', [InventoryController::class, 'consume']);
    Route::post('/inventories/{inventory}/move', [InventoryController::class, 'move']);
    Route::post('/inventories/{inventory}/expire', [InventoryController::class, 'expire']);
    Route::post('/inventories/{inventory}/discard', [InventoryController::class, 'discard']);

    // 在庫履歴
    Route::get('/inventories/{inventory}/histories', [HistoryController::class, 'index']);

    // RBAC
    Route::get('/roles', [RbacController::class, 'roles']);
    Route::get('/permissions', [RbacController::class, 'permissions']);
    Route::post('/users/{user}/roles', [RbacController::class, 'assignRole']);

    // 画像解析
    Route::post('/image-analyze', [ImageAnalysisController::class, 'upload']);
    Route::get('/image-analyze/{analysisId}', [ImageAnalysisController::class, 'result']);
});
