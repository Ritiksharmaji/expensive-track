import { Stack } from "expo-router";
import { KindeAuthProvider } from "@kinde/expo";

export default function RootLayout() {
  return (
    <KindeAuthProvider
      config={{
        domain: "https://goodskills.kinde.com",
        clientId: "a39e0c114eee45caa2aec673e2252029",
      }}
    >
      <Stack screenOptions={{ headerShown: false }} />
    </KindeAuthProvider>
  );
}
