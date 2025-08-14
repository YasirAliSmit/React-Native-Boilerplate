import { COLORS } from "@/theme";
import { Redirect, Stack } from "expo-router";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ProtectedLayout = () => {
  const userLoggedIn = false;

  return (
    <SafeAreaView edges={["top"]} style={styles.protectedLayoutContainer}>
      {userLoggedIn ? (
        <Stack screenOptions={{ headerShown: false, gestureEnabled: false }}>
          <Stack.Screen name="/index" />
        </Stack>
      ) : (
        <Redirect href="/SignInScreen" />
      )}
    </SafeAreaView>
  );
};

export default ProtectedLayout;

const styles = StyleSheet.create({
  protectedLayoutContainer: {
    flex: 1,
    backgroundColor: COLORS.background, // Match your app's background color
  },
});
