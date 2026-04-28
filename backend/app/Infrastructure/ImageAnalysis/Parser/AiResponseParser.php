<?php

declare(strict_types=1);

namespace App\Infrastructure\ImageAnalysis\Parser;

use App\Infrastructure\ImageAnalysis\Exceptions\AiServiceException;
use App\ValueObjects\FoodItem;
use Illuminate\Support\Facades\Log;

final class AiResponseParser
{
    /**
     * @param array<string, mixed> $response
     * @return FoodItem[]
     */
    public function parse(array $response): array
    {
        $text = $this->extractText($response);

        $decoded = json_decode($text, true);

        if (!is_array($decoded)) {
            Log::channel('ai-service')->warning('AIレスポンスのJSONデコード失敗', [
                'text' => $text,
            ]);
            throw AiServiceException::invalidResponse();
        }

        if (!isset($decoded['foods']) || !is_array($decoded['foods'])) {
            Log::channel('ai-service')->warning('AIレスポンスにfoodsが含まれていません', [
                'decoded_keys' => array_keys($decoded),
            ]);
            throw AiServiceException::invalidResponse();
        }

        $foods = [];
        foreach ($decoded['foods'] as $index => $item) {
            if (!is_array($item)) {
                $this->warn("itemが配列ではない", $index, $item);
                continue;
            }

            $name = $item['name'] ?? null;
            $quantity = $item['quantity'] ?? 1;

            if (!is_string($name) || trim($name) === '') {
                $this->warn("nameが不正", $index, $item);
                continue;
            }

            if (!is_numeric($quantity)) {
                $this->warn("quantityが不正", $index, $item);
                continue;
            }

            try {
                $foods[] = new FoodItem(
                    name: trim($name),
                    quantity: max(1, (int) $quantity)
                );
            } catch (\Throwable $e) {
                $this->warn("VO生成失敗", $index, $item, $e->getMessage());
                continue;
            }
        }

        return $foods;
    }

    /**
     * OpenAIレスポンスからテキスト抽出
     */
    private function extractText(array $response): string
    {
        $text = $response['output'][0]['content'][0]['text'] ?? null;

        if (!is_string($text)) {
            Log::channel('ai-service')->error('AIレスポンス構造が不正', [
                'response' => $response,
            ]);

            throw AiServiceException::invalidResponse();
        }

        return $text;
    }

    /**
     * Warningログ統一
     */
    private function warn(string $message, int $index, mixed $item, ?string $error = null): void
    {
        Log::channel('ai-service')->warning("AIレスポンス異常: {$message}", [
            'index' => $index,
            'item' => $item,
            'error' => $error,
        ]);
    }
}
