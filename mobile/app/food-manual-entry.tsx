import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { foodApi } from '@/services/api';

export default function FoodManualEntryScreen() {
    const router = useRouter();
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = useCallback(async () => {
        const trimmedName = name.trim();
        if (!trimmedName) {
            Alert.alert('入力エラー', '食材名を入力してください');
            return;
        }

        setSubmitting(true);
        try {
            await foodApi.storeFood({
                name: trimmedName,
                category: category.trim() || undefined,
            });
            Alert.alert('完了', '食材を登録しました', [
                {
                    text: 'OK',
                    onPress: () => router.replace('/'),
                },
            ]);
        } catch {
            Alert.alert('エラー', '食材の登録に失敗しました');
        } finally {
            setSubmitting(false);
        }
    }, [name, category, router]);

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
        >
            <Text style={styles.title}>食材を手動で登録</Text>

            <Text style={styles.label}>食材名 *</Text>
            <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="例: トマト"
                autoFocus
            />

            <Text style={styles.label}>カテゴリ</Text>
            <TextInput
                style={styles.input}
                value={category}
                onChangeText={setCategory}
                placeholder="例: 野菜"
            />

            <TouchableOpacity
                style={[styles.submitButton, submitting && styles.disabledButton]}
                onPress={handleSubmit}
                disabled={submitting}
            >
                <Text style={styles.submitButtonText}>
                    {submitting ? '登録中...' : '登録する'}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.backButton}
                onPress={() => router.replace('/')}
                disabled={submitting}
            >
                <Text style={styles.backButtonText}>カメラに戻る</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    content: {
        padding: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: '600',
        marginBottom: 24,
        color: '#333',
    },
    label: {
        fontSize: 14,
        color: '#666',
        marginBottom: 6,
        marginTop: 16,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 16,
        backgroundColor: '#fff',
    },
    submitButton: {
        backgroundColor: '#4CAF50',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 32,
    },
    disabledButton: {
        opacity: 0.6,
    },
    submitButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    backButton: {
        paddingVertical: 12,
        alignItems: 'center',
        marginTop: 12,
    },
    backButtonText: {
        color: '#666',
        fontSize: 14,
    },
});
