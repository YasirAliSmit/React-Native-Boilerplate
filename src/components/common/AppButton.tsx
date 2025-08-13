import {useTheme} from '@react-navigation/native';
import React from 'react';
import {ActivityIndicator, StyleSheet, TextStyle, TouchableOpacity, View, ViewStyle} from 'react-native';
import {TxKeyPath} from '../../i18n/types';
import {Colors, COLORS, CustomTheme, Globaltypography, HEIGHT, SPACING, WIDTH} from '../../theme';
import AppText from './AppText';

export default function AppButton(props: appBtnType) {
  /*
   ** Props
   */
  const {
    title = '',
    onPress,
    disabled = false,
    loading = false,
    loadingColor,
    btnStyle = {},
    textStyle = {},
    activeOpacity = 0.8,
    RightChild = null,
    leftChild = null,
    smallBtn = false,
  } = props;
  /*
   ** Hooks
   */
  const {colors} = useTheme() as CustomTheme;

  return (
    <TouchableOpacity
      disabled={disabled}
      activeOpacity={activeOpacity}
      onPress={onPress}
      style={[styles.defaultBtnStyle, smallBtn ? $smallBtnStyle(colors) : $largeBtnStyle(colors), btnStyle]}>
      {RightChild && <View style={styles.childrenViewStyle}>{RightChild}</View>}
      {title && (
        <AppText
          style={[$textStyle(colors), textStyle]}
          numberOfLines={1}
          presetStyle={'button'}
          transText={title}
          textColor={COLORS.background}
        />
      )}
      {leftChild && <View style={styles.childrenViewStyle}>{leftChild}</View>}

      {loading && <ActivityIndicator color={loadingColor || colors.background} style={styles.loading} size={'small'} />}
    </TouchableOpacity>
  );
}
/*
 ** This style approach is used for synamic styles
 */
const $largeBtnStyle = (colors: Colors): ViewStyle => {
  return {
    backgroundColor: COLORS.button,
    borderColor: COLORS.button,
    width: '100%',
  };
};
/*
 ** This style approach is used for synamic styles
 */
const $textStyle = (colors: Colors): ViewStyle => {
  return {
    alignSelf: 'center',
    ...Globaltypography.button,
  };
};

const $smallBtnStyle = (colors: Colors): ViewStyle => {
  return {
    backgroundColor: colors.button,
    borderColor: colors.buttonBorder,
    width: WIDTH * 0.4,
  };
};

const styles = StyleSheet.create({
  childrenViewStyle: {
    marginRight: SPACING.md,
  },
  defaultBtnStyle: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: COLORS.button,
    borderColor: COLORS.buttonBorder,
    borderWidth: 0.5,
    borderRadius: SPACING.sm - 2,
    flexDirection: 'row',
    height: HEIGHT * 0.053,
    justifyContent: 'center',
    marginTop: SPACING.md,
    width: '100%',
    shadowColor: 'rgba(37, 62, 167, 0.48)',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.48,
    shadowRadius: 2,

    elevation: 2, // For Android
  },
  loading: {
    marginLeft: SPACING.xs,
  },
});

interface appBtnType {
  title: TxKeyPath;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  loadingColor?: string;
  btnStyle?: ViewStyle;
  textStyle?: TextStyle;
  activeOpacity?: number;
  RightChild?: React.JSX.Element | null;
  leftChild?: React.JSX.Element | null;
  smallBtn?: boolean;
}
