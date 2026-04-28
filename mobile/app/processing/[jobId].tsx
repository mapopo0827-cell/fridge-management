import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { usePolling } from '@/features/processing/usePolling';
import { isCompletedStatus, isFailedStatus } from '@/shared';

export default function ProcessingScreen() {
    const router = useRouter();
    const { jobId } = useLocalSearchParams<{ jobId: string }>();
    const { result, error } = usePolling(jobId!);

    useEffect(() => {
        if (!result) return;

        if (isCompletedStatus(result.status) && result.resultJson) {
            router.replace('/food-confirm');
        }
    }, [result, router]);

    const isFailed = result ? isFailedStatus(result.status) : false;

    return (
        <View style={styles.container}>
            {error ? (
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>通信エラーが発生しました</Text>
                    <Text style={styles.errorDetail}>{error}</Text>
                </View>
            ) : isFailed ? (
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>解析に失敗しました</Text>
                    {result?.errorMessage && (
                        <Text style={styles.errorDetail}>{result.errorMessage}</Text>
                    )}
                    <TouchableOpacity
                        style={styles.manualButton}
                        onPress={() => router.replace('/food-manual-entry')}
                    >
                        <Text style={styles.manualButtonText}>手動で入力する</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.retryButton}
                        onPress={() => router.replace('/')}
                    >
                        <Text style={styles.retryButtonText}>再撮影する</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#4CAF50" />
                    <Text style={styles.loadingText}>食材を解析中...</Text>
                    <Text style={styles.subText}>しばらくお待ちください</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        padding: 20,
    },
    loadingContainer: {
        alignItems: 'center',
    },
    loadingText: {
        fontSize: 18,
        fontWeight: '600',
        marginTop: 20,
        color: '#333',
    },
    subText: {
        fontSize: 14,
        color: '#666',
        marginTop: 8,
    },
    errorContainer: {
        alignItems: 'center',
        gap: 12,
    },
    errorText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#d32f2f',
    },
    errorDetail: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
    },
    manualButton: {
        backgroundColor: '#2196F3',
        paddingVertical: 14,
        paddingHorizontal: 32,
        borderRadius: 12,
        marginTop: 16,
    },
    manualButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    retryButton: {
        backgroundColor: '#4CAF50',
        paddingVertical: 14,
        paddingHorizontal: 32,
        borderRadius: 12,
    },
    retryButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});
