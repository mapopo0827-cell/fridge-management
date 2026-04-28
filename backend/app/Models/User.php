<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Notifications\Notifiable;
use PHPOpenSourceSaver\JWTAuth\Contracts\JWTSubject;

/**
 * ユーザーのモデル
 */
class User extends BaseAuthenticatable implements JWTSubject
{
    use Notifiable;

    protected $table = 'm_users';

    protected $fillable = [
        'name',
        'email',
        'password',
    ];

    protected $hidden = [
        'password',
    ];

    protected function casts(): array
    {
        return [
            'password' => 'hashed',
            'created_at' => 'datetime',
            'updated_at' => 'datetime',
        ];
    }

    /**
     * ユーザーに紐づく在庫
     */
    public function inventories(): HasMany
    {
        return $this->hasMany(Inventory::class);
    }

    /**
     * ユーザーに紐づく保管場所
     */
    public function containers(): HasMany
    {
        return $this->hasMany(Container::class);
    }

    /**
     * ユーザーに紐づくロール
     */
    public function roles(): BelongsToMany
    {
        return $this->belongsToMany(Role::class, 'r_user_roles')
            ->withTimestamps();
    }

    /**
     * ユーザーが操作した在庫履歴
     */
    public function operatedHistories(): HasMany
    {
        return $this->hasMany(InventoryHistory::class, 'operated_by');
    }

    /**
     * {@inheritdoc}
     */
    public function getJWTIdentifier(): string
    {
        return (string) $this->getKey();
    }

    /**
     * {@inheritdoc}
     */
    public function getJWTCustomClaims(): array
    {
        return [];
    }
}
