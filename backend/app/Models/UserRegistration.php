<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;

/**
 * ユーザー登録フローの一時データ
 */
final class UserRegistration extends BaseModel
{
    public const STATUS_PENDING_EMAIL = 'pending_email';
    public const STATUS_EMAIL_VERIFIED = 'email_verified';
    public const STATUS_COMPLETED = 'completed';
    public const STATUS_EXPIRED = 'expired';

    protected $table = 't_user_registrations';

    protected $fillable = [
        'email',
        'status',
        'verification_token_hash',
        'verification_expires_at',
        'email_verified_at',
        'completed_at',
    ];

    protected function casts(): array
    {
        return [
            'status' => 'string',
            'verification_expires_at' => 'datetime',
            'email_verified_at' => 'datetime',
            'completed_at' => 'datetime',
            'created_at' => 'datetime',
            'updated_at' => 'datetime',
        ];
    }

    protected function email(): Attribute
    {
        return Attribute::make(
            set: static fn(string $value): string => mb_strtolower(trim($value)),
        );
    }

    public function isPendingEmail(): bool
    {
        return $this->status === self::STATUS_PENDING_EMAIL;
    }

    public function isEmailVerified(): bool
    {
        return $this->status === self::STATUS_EMAIL_VERIFIED;
    }

    public function isCompleted(): bool
    {
        return $this->status === self::STATUS_COMPLETED;
    }

    public function isExpired(): bool
    {
        return $this->status === self::STATUS_EXPIRED;
    }
}
