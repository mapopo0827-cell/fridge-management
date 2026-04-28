<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AnalysisResult extends BaseModel
{
    protected $table = 't_analysis_results';

    protected $fillable = [
        'user_id',
        'image_path',
        'status',
        'result_json',
        'error_message',
    ];

    protected function casts(): array
    {
        return [
            'result_json' => 'array',
            'created_at' => 'datetime',
            'updated_at' => 'datetime',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
