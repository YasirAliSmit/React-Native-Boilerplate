import { Splash } from "@/components";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import i18n from "i18next";
import { useEffect, useState } from "react";
import { initReactI18next } from "react-i18next";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { FALL_BACK_LANG } from "../constants";
import { resources } from "../i18n/resources";

// Initialize React Query client
const queryClient = new QueryClient();

// Prevent the native splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  // Flag to check if i18n has been initialized
  const [isI18nInitialized, setIsI18nInitialized] = useState(false);

  // Flag to control custom splash screen visibility
  const [splashScreen, setSplashScreen] = useState(false);

  // Initialize i18n configuration
  useEffect(() => {
    i18n
      .use(initReactI18next)
      .init({
        resources,
        lng: "en", // Default language
        fallbackLng: FALL_BACK_LANG, // Fallback if chosen lang not available
        interpolation: {
          escapeValue: false, // React already protects from XSS
        },
      })
      .then(() => {
        console.log("Internationalization initialized");
        setIsI18nInitialized(true);
      });
  }, []);

  // Handle splash screen display duration
  useEffect(() => {
    // Hide the native splash screen immediately
    SplashScreen.hideAsync();

    // Show custom splash screen for 4 seconds
    const timer = setTimeout(() => setSplashScreen(true), 4000);

    // Clear timer on unmount to prevent memory leaks
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        {/* Render Stack navigator only after splash screen */}
        {splashScreen ? (
          <Stack screenOptions={{ headerShown: false }} />
        ) : (
          <Splash />
        )}
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}

/**
 * TODOs:
 * - Handle MMKV issue for new architecture
 * - Fix eslint-related issues
 * - Investigate and resolve AI code completion issue
 */
