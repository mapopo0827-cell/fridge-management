import React, { useCallback, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useCamera } from '@/features/camera/useCamera';
import { imageAnalysisApi } from '@/services/api';
import { useImageAnalysisStore } from '@/store';

export default function CameraScreen() {
    const router = useRouter();
    const { takePhoto, pickImage } = useCamera();
    const [uploading, setUploading] = useState(false);
    const setJobId = useImageAnalysisStore((s) => s.setJobId);

    const handleCapture = useCallback(async (getImage: () => Promise<string | null>) => {
        const uri = await getImage();
        if (!uri) return;

        setUploading(true);
        try {
            const response = await imageAnalysisApi.uploadImage(uri);
            setJobId(response.id);
            router.replace(`/processing/${response.id}`);
        } catch {
            Alert.alert('エラー', '画像のアップロードに失敗しました');
        } finally {
            setUploading(false);
        }
    }, [router, setJobId]);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>食材を撮影してください</Text>

            <View style={styles.buttonGroup}>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleCapture(takePhoto)}
                    disabled={uploading}
                >
                    <Text style={styles.buttonText}>📷 カメラで撮影</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleCapture(pickImage)}
                    disabled={uploading}
                >
                    <Text style={styles.buttonText}>🖼️ ライブラリから選択</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, styles.manualButton]}
                    onPress={() => router.push('/food-manual-entry')}
                    disabled={uploading}
                >
                    <Text style={styles.buttonText}>✏️ 手動で入力</Text>
                </TouchableOpacity>
            </View>

            {uploading && (
                <View style={styles.overlay}>
                    <ActivityIndicator size="large" color="#ffffff" />
                    <Text style={styles.overlayText}>アップロード中...</Text>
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
    title: {
        fontSize: 20,
        fontWeight: '600',
        marginBottom: 40,
        color: '#333',
    },
    buttonGroup: {
        width: '100%',
        gap: 16,
    },
    button: {
        backgroundColor: '#4CAF50',
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 12,
        alignItems: 'center',
    },
    manualButton: {
        backgroundColor: '#2196F3',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    overlayText: {
        color: '#fff',
        marginTop: 12,
        fontSize: 16,
    },
});
