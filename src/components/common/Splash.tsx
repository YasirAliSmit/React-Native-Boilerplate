import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Image} from 'expo-image';
import {ANIMATION} from '@/assets/animations';
import {COLORS, HEIGHT, WIDTH} from '@/theme';
import FocusAwareStatusBar from './FocusAwareStatusBar';


/* 
** This created for Splash Screen
*/

const Splash = () => {
  return (
    <View style={styles.animationContainer}>
      <FocusAwareStatusBar />
      <Image contentFit='cover' transition={1000} source={ANIMATION.splashAnimation} style={styles.animation} />
    </View>
  );
};

export default Splash;

const styles = StyleSheet.create({
  animationContainer: {
    flex: 1,
    width: WIDTH,
    height: HEIGHT,
    backgroundColor: COLORS.background,
  },
  animation: {
    flex: 1,
    width: WIDTH,
    height: HEIGHT,
    resizeMode: 'cover',
  },
});
