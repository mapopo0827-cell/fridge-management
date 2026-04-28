import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
    return (
        <SafeAreaProvider>
            <Stack screenOptions={{ headerShown: true }}>
                <Stack.Screen name="index" options={{ title: '食材撮影' }} />
                <Stack.Screen
                    name="processing/[jobId]"
                    options={{ title: '解析中', headerBackVisible: false }}
                />
                <Stack.Screen name="food-confirm" options={{ title: '食材確認' }} />
                <Stack.Screen name="food-manual-entry" options={{ title: '手動登録' }} />
            </Stack>
            <StatusBar style="auto" />
        </SafeAreaProvider>
    );
}
