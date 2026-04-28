<?php

declare(strict_types=1);

namespace App\Data\ImageAnalysis;

use App\Models\AnalysisResult;
use App\ValueObjects\FoodItem;

/**
 * 画像解析結果のDTO
 */
final readonly class AnalysisResultData
{
    /**
     * @param string $id 解析結果ID
     * @param string $status ステータス
     * @param FoodItem[] $foods 食材リスト
     * @param string|null $errorMessage エラーメッセージ
     */
    public function __construct(
        public string $id,
        public string $status,
        public array $foods,
        public ?string $errorMessage = null,
    ) {}

    public static function fromModel(AnalysisResult $model): self
    {
        $foods = [];

        if (is_array($model->result_json)) {
            foreach ($model->result_json as $item) {
                if (!isset($item['name'], $item['quantity'])) {
                    continue;
                }

                try {
                    $foods[] = new FoodItem(
                        name: (string) $item['name'],
                        quantity: (int) $item['quantity'],
                    );
                } catch (\Throwable) {
                    // DBに保存済みの不正データはスキップ
                }
            }
        }

        return new self(
            id: $model->id,
            status: $model->status,
            foods: $foods,
            errorMessage: $model->error_message,
        );
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'status' => $this->status,
            'foods' => array_map(
                fn(FoodItem $food) => $food->jsonSerialize(),
                $this->foods,
            ),
            'error_message' => $this->errorMessage,
        ];
    }
}
