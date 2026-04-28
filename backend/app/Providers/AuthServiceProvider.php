<?php

declare(strict_types=1);

namespace App\Providers;

use Illuminate\Foundation\Support\Providers\AuthServiceProvider as ServiceProvider;
use App\Models\Container;
use App\Models\Food;
use App\Models\Inventory;
use App\Models\User;
use App\Policies\ContainerPolicy;
use App\Policies\FoodPolicy;
use App\Policies\InventoryPolicy;
use App\Policies\UserPolicy;

/**
 * 認可ポリシーを登録するサービスプロバイダー
 */
class AuthServiceProvider extends ServiceProvider
{
    /**
     * ポリシーのマッピング
     *
     * @var array<class-string, class-string>
     */
    protected $policies = [
        User::class => UserPolicy::class,
        Container::class => ContainerPolicy::class,
        Food::class => FoodPolicy::class,
        Inventory::class => InventoryPolicy::class,
    ];

    /**
     * 認可の登録
     */
    public function boot(): void
    {
        $this->registerPolicies();
    }
}
