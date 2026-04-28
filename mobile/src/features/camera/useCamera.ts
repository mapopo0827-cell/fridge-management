import { useCallback } from 'react';
import * as ImagePicker from 'expo-image-picker';

/**
 * カメラ / ライブラリからの画像取得UI補助hook
 * 撮影・選択のみ。API通信やデータ加工は行わない。
 */
export function useCamera() {
  const takePhoto = useCallback(async (): Promise<string | null> => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) return null;

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      quality: 0.8,
      allowsEditing: false,
    });

    if (result.canceled || result.assets.length === 0) return null;
    return result.assets[0].uri;
  }, []);

  const pickImage = useCallback(async (): Promise<string | null> => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return null;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
      allowsEditing: false,
    });

    if (result.canceled || result.assets.length === 0) return null;
    return result.assets[0].uri;
  }, []);

  return { takePhoto, pickImage };
}
