import React, { useCallback } from 'react';
import {
    View,
    Text,
    FlatList,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useImageAnalysisStore } from '@/store';
import { foodApi } from '@/services/api';
import type { AnalysisResultItem } from '@/shared/types';

export default function FoodConfirmScreen() {
    const router = useRouter();
    const {
        analysisResult,
        editableItems,
        setEditableItems,
        updateEditableItem,
        removeEditableItem,
        reset,
    } = useImageAnalysisStore();

    // 初回マウント時にstoreの解析結果をeditableItemsへ格納
    React.useEffect(() => {
        if (analysisResult?.resultJson) {
            setEditableItems(analysisResult.resultJson);
        }
    }, [analysisResult, setEditableItems]);

    const handleUpdateName = useCallback(
        (index: number, name: string) => {
            const item = editableItems[index];
            if (item) {
                updateEditableItem(index, { ...item, name });
            }
        },
        [editableItems, updateEditableItem],
    );

    const handleUpdateCategory = useCallback(
        (index: number, category: string) => {
            const item = editableItems[index];
            if (item) {
                updateEditableItem(index, { ...item, category: category || undefined });
            }
        },
        [editableItems, updateEditableItem],
    );

    const handleRemove = useCallback(
        (index: number) => {
            removeEditableItem(index);
        },
        [removeEditableItem],
    );

    const handleConfirm = useCallback(async () => {
        if (editableItems.length === 0) {
            Alert.alert('確認', '登録する食材がありません');
            return;
        }

        try {
            await Promise.all(
                editableItems.map((item) =>
                    foodApi.storeFood({
                        name: item.name,
                        category: item.category,
                    }),
                ),
            );
            Alert.alert('完了', `${editableItems.length}件の食材を登録しました`, [
                {
                    text: 'OK',
                    onPress: () => {
                        reset();
                        router.replace('/');
                    },
                },
            ]);
        } catch {
            Alert.alert('エラー', '食材の登録に失敗しました');
        }
    }, [editableItems, router, reset]);

    const renderItem = useCallback(
        ({ item, index }: { item: AnalysisResultItem; index: number }) => (
            <View style={styles.card}>
                <View style={styles.cardHeader}>
                    <Text style={styles.cardIndex}>#{index + 1}</Text>
                    <TouchableOpacity onPress={() => handleRemove(index)}>
                        <Text style={styles.removeButton}>✕</Text>
                    </TouchableOpacity>
                </View>
                <Text style={styles.label}>食材名</Text>
                <TextInput
                    style={styles.input}
                    value={item.name}
                    onChangeText={(text) => handleUpdateName(index, text)}
                    placeholder="食材名を入力"
                />
                <Text style={styles.label}>カテゴリ</Text>
                <TextInput
                    style={styles.input}
                    value={item.category ?? ''}
                    onChangeText={(text) => handleUpdateCategory(index, text)}
                    placeholder="カテゴリ（任意）"
                />
                {item.quantity != null && (
                    <Text style={styles.meta}>
                        数量: {item.quantity} {item.unit ?? ''}
                    </Text>
                )}
                {item.expiredAt && (
                    <Text style={styles.meta}>賞味期限: {item.expiredAt}</Text>
                )}
            </View>
        ),
        [handleUpdateName, handleUpdateCategory, handleRemove],
    );

    return (
        <View style={styles.container}>
            <Text style={styles.header}>
                検出された食材（{editableItems.length}件）
            </Text>
            <FlatList
                data={editableItems}
                renderItem={renderItem}
                keyExtractor={(_, index) => String(index)}
                contentContainerStyle={styles.list}
            />
            <View style={styles.footer}>
                <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
                    <Text style={styles.confirmButtonText}>登録する</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => {
                        reset();
                        router.replace('/');
                    }}
                >
                    <Text style={styles.cancelButtonText}>キャンセル</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        fontSize: 16,
        fontWeight: '600',
        padding: 16,
        color: '#333',
    },
    list: {
        paddingHorizontal: 16,
        paddingBottom: 16,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    cardIndex: {
        fontSize: 14,
        fontWeight: '600',
        color: '#4CAF50',
    },
    removeButton: {
        fontSize: 18,
        color: '#d32f2f',
        padding: 4,
    },
    label: {
        fontSize: 12,
        color: '#666',
        marginBottom: 4,
        marginTop: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 16,
        backgroundColor: '#fafafa',
    },
    meta: {
        fontSize: 13,
        color: '#888',
        marginTop: 8,
    },
    footer: {
        padding: 16,
        gap: 8,
        borderTopWidth: 1,
        borderTopColor: '#eee',
        backgroundColor: '#fff',
    },
    confirmButton: {
        backgroundColor: '#4CAF50',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    confirmButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    cancelButton: {
        paddingVertical: 12,
        alignItems: 'center',
    },
    cancelButtonText: {
        color: '#666',
        fontSize: 14,
    },
});
