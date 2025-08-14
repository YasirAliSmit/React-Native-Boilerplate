import { Stack } from "expo-router";

const AuthLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="OnBoardingScreen"
        options={{ title: "OnBoarding Screen" }}
      />
      <Stack.Screen
        name="ForgotPasswordScreen"
        options={{ title: "Forgot Password Screen" }}
      />
      <Stack.Screen name="SignInScreen" />
      <Stack.Screen name="SignUpScreen" options={{ title: "Signup Screen" }} />
      <Stack.Screen
        name="ConfirmSignUpScreen"
        options={{ title: "Confirm SignUp Screen" }}
      />
      <Stack.Screen
        name="ResetPasswordScreen"
        options={{ title: "Reset Password Screen" }}
      />
    </Stack>
  );
};

export default AuthLayout;
