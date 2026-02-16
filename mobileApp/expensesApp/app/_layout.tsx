import { Stack } from "expo-router";
import { KindeAuthProvider } from "@kinde/expo";
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from "react";
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    'outfit': require('../assets/fonts/Outfit-Regular.ttf'),
    'outfit-medium': require('../assets/fonts/Outfit-Medium.ttf'),
    'outfit-bold': require('../assets/fonts/Outfit-Bold.ttf'),
  });

    useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <KindeAuthProvider
      config={{
        domain: "https://goodskills.kinde.com",
        clientId: "a39e0c114eee45caa2aec673e2252029",
      }}
    >
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }}/>
        <Stack.Screen name="add-new-category" 
            options={
              {presentation:'modal',  headerShown: true, headerTitle:'Add New Category' }}/>
        <Stack.Screen
          name='add-new-category-item'
          options={{
            presentation:'modal',
            headerShown:true,
            headerTitle:'Add New Item'
          }}
      />
      </Stack>
    </KindeAuthProvider>
  );
}
