import {StyleSheet, View, ViewStyle} from 'react-native';
import React from 'react';
import {WIDTH} from '@/theme';

export default function AuthCard(props: authCardType) {
  /*
   ** Props
   */
  const {containerStyle, children} = props;
  return <View style={[styles.conatiner, containerStyle]}>{children}</View>;
}

const styles = StyleSheet.create({
  conatiner: {
    width: WIDTH - 40,
    // marginTop: HEIGHT * 0.1,
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 24,
    marginTop: 40,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,

    elevation: 4,
  },
});

interface authCardType {
  /*
   ** container styles
   */
  containerStyle?: ViewStyle;
  /**
   * Children components.
   */
  children?: React.ReactNode;
}
