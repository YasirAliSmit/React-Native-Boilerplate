import React, {useState} from 'react';
import {ImageBackground, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import {IMAGES, SVG} from '@/assets';
import {AppButton, AppScreen, AppText, AuthCard, InputTextLabel} from '@/components';
import {COLORS, Globaltypography, HEIGHT, SPACING, WIDTH} from '@/theme';
import {useRouter} from 'expo-router';
import {z, ZodError} from 'zod';

export default function SignInScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({email: '', password: ''});
  const loginSchema = z.object({
    email: z.string().min(1, {message: 'email required'}).email({message: 'invalid email'}).trim().toLowerCase(),

    password: z
      .string()
      .min(8, {message: 'password must be at least 8 characters'})
      .regex(/[A-Z]/, {message: 'password must contain at least 1 uppercase letter'})
      .regex(/[a-z]/, {message: 'password must contain at least 1 lowercase letter'})
      .regex(/[!@#$%^&*(),.?":{}|<>]/, {
        message: 'password must contain at least 1 special character',
      }),
  });
  // working....

  const handleSignIn = () => {
    try {
      loginSchema?.parse({email, password});
      // if (email && password) {
      //   router.replace("/(protected)/(tabs)");
      // }
    } catch (error) {
      console.log('🚀 ~ handleSignIn ~ error:', error);
      if (error instanceof ZodError) {
        console.log('🚀 ~ handleSignIn ~ error:', error?.issues);
        const newErrors: Record<string, string> = {};
        error.issues.forEach(issue => {
          const path = issue.path[0] as string;
          console.log('🚀 ~ error.issues.forEach ~ path:', path, newErrors[path]);
          console.log('🚀 ~ error.issues.forEach ~ issue:', !newErrors[path]);
          if (!newErrors[path]) {
            newErrors[path] = issue.message;
          }
        });
        console.log('🚀 ~ newErrors ~ newErrors:', newErrors);
        setErrors(newErrors as {email: string; password: string});
      }
    }
  };

  return (
    <AppScreen isSafeAreaView={false}>
      <ImageBackground
        source={IMAGES.authBackground}
        resizeMode='cover'
        style={{
          flex: 1,
          width: '100%',
          height: HEIGHT * 0.5,
          alignItems: 'center',
          paddingTop: HEIGHT * 0.1,
        }}>
        <SVG.AppLogo />

        <AppText style={styles.headingTextStyle} transText={'signInTitle'} />
        <AppText style={styles.headingLabelTextStyle} transText={'signUpLabel'} />

        <AuthCard>
          <InputTextLabel onChangeText={setEmail} textLable={'email'} value={email} errorMsg={errors.email} />

          <InputTextLabel
            textLable={'password'}
            onChangeText={setPassword}
            value={password}
            isPassword={true}
            errorMsg={errors.password}
          />
          <TouchableOpacity style={styles.buttonStyle} onPress={() => router.push('/SignUpScreen')}>
            <AppText
              transText={'forgotPassword'}
              presetStyle={'default'}
              style={{...Globaltypography?.smallLabelBold}}
            />
          </TouchableOpacity>
          <AppButton title={'signin'} onPress={handleSignIn} loading={loading} />

          <AppText style={styles.dontHaveAccountStyle}>
            {`Don't have an account? `}
            <AppText onPress={() => router.push('/SignUpScreen')} style={styles.signUpStyle}>
              {'Sign Up'}
            </AppText>
          </AppText>
        </AuthCard>
      </ImageBackground>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    gap: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  inputContainer: {
    width: '100%',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#EDF1F3',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    backgroundColor: '#ffffff',
  },
  passwordContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  passwordInput: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#EDF1F3',
    borderRadius: 10,
    paddingHorizontal: 15,
    backgroundColor: '#ffffff',
  },
  eyeIcon: {
    position: 'absolute',
    right: 15,
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#007AFF',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  inputWrapper: {
    width: '100%',
    marginVertical: 15,
  },
  inputError: {
    borderColor: '#ff0000',
  },
  errorText: {
    color: '#ff0000',
    fontSize: 12,
    marginTop: 5,
    marginLeft: 5,
  },
  dontHaveAccountStyle: {
    ...Globaltypography.smallLabel,
    color: COLORS.textTransparent,
    marginTop: 20,
    // alignSelf: 'center',
    // marginTop: SPACING.sm,
  },
  signUpStyle: {
    ...Globaltypography.smallLabelBold,
    // color: COLORS.primary,
  },
  buttonStyle: {
    alignSelf: 'flex-end',
    // marginTop: 10,
    // backgroundColor: 'red',
    paddingLeft: 20,
  },
  // box-shadow: 0px 1px 2px 0px rgba(228, 229, 231, 0.24);

  headingTextStyle: {
    ...Globaltypography.heading,
    color: COLORS.background,
    marginTop: 24,
  },
  headingLabelTextStyle: {
    ...Globaltypography.headingDescription,
    marginVertical: 12,
  },
});
