import React, {useState} from 'react';
import {KeyboardTypeOptions, StyleSheet, TextInput, TextStyle, TouchableOpacity, View, ViewStyle} from 'react-native';
import {SVG} from '../../assets';
import {TxKeyPath} from '../../i18n/types';
import {COLORS, Globaltypography, SPACING, WIDTH} from '../../theme';
import AppText from './AppText';

interface inputTextLabelType {
  textLable?: TxKeyPath;
  textInputStyle?: ViewStyle;
  textLabelStyle?: TextStyle;
  editable?: boolean;
  viewStyle?: ViewStyle;
  onChangeText?: (text: string) => void;
  rightIconPress?: () => void;
  leftIconPress?: () => void;
  children?: React.JSX.Element;
  leftIcon?: boolean;
  rightIcon?: boolean;
  keyType?: KeyboardTypeOptions;
  placeHolder?: string;
  value: string | undefined;
  disableAutoCapitalize?: boolean;
  isPassword?: boolean;
  errorMsg?: string;
}

export default function InputTextLabel(props: inputTextLabelType): React.JSX.Element {
  /*
   ** Props
   */
  const {
    textLable,
    textInputStyle = {},
    textLabelStyle = {},
    editable = true,
    viewStyle = {},
    onChangeText,
    rightIconPress,
    leftIconPress,
    children,
    leftIcon = false,
    rightIcon = false,
    keyType = 'default',
    placeHolder = '',
    value = '',
    disableAutoCapitalize = false,
    isPassword = false,
    errorMsg = '',
  } = props;
  /*
   ** States
   */
  const [passSecure, setPassSecure] = useState<boolean>(true);
  /*
   ** Hooks
   */

  return (
    <View style={[styles.mainContStyle, viewStyle]}>
      <AppText
        transText={textLable}
        presetStyle={'textInputHeading'}
        style={[styles.inputLabelStyle, textLabelStyle]}
      />

      <View style={[styles.inputStyle2, textInputStyle]}>
        {leftIcon ? (
          <TouchableOpacity style={styles.leftButtonStyle} onPress={leftIconPress}>
            {Array.isArray(children) ? children[0] : children}
          </TouchableOpacity>
        ) : null}
        <TextInput
          style={styles.textInput2}
          editable={editable}
          secureTextEntry={isPassword ? passSecure : false}
          keyboardType={keyType}
          placeholderTextColor={'rgba(137, 137, 137, 1)'}
          placeholder={placeHolder}
          value={value}
          onChangeText={onChangeText}
          autoCapitalize={disableAutoCapitalize ? 'none' : 'sentences'}
          autoCorrect={false}
        />
        {isPassword && (
          <TouchableOpacity style={styles.rightButtonStyle} onPress={() => setPassSecure(!passSecure)}>
            {passSecure ? (
              <SVG.EyeOffIcon fill={COLORS.palette.black} />
            ) : (
              <SVG.EyeOnIcon fill={COLORS.palette.black} />
            )}
          </TouchableOpacity>
        )}
        {rightIcon && !isPassword ? (
          <TouchableOpacity style={styles.rightButtonStyle} onPress={rightIconPress}>
            {Array.isArray(children) ? children[1] : children}
          </TouchableOpacity>
        ) : null}
      </View>
      <AppText style={styles.errorText}>{errorMsg}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  inputStyle2: {
    alignItems: 'center',
    alignSelf: 'center',
    borderColor: COLORS.border,
    borderRadius: 10,
    borderWidth: 1,
    flexDirection: 'row',
    height: 45,
    marginTop: 5,
    width: '100%',
    shadowColor: 'rgba(228, 229, 231, 1)',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.24,
    shadowRadius: 2,
    elevation: 1, // Android support
  },
  leftButtonStyle: {marginRight: 10},
  mainContStyle: {
    alignSelf: 'center',
    width: '100%',
  },

  rightButtonStyle: {
    alignItems: 'flex-end',
    height: 40,
    justifyContent: 'center',
    position: 'absolute',
    right: 10,
    width: 50,
  },

  textInput2: {
    height: '100%',
    paddingLeft: 10,
    width: '95%',
  },
  errorText: {
    color: '#ff0000',
    fontSize: 12,
    marginTop: 5,
    marginLeft: 5,
  },
  inputLabelStyle: {
    ...Globaltypography.smallLabel,
    color: COLORS.textTransparent,
  },
});
