import React from 'react';
import { TouchableOpacity, Text, TouchableOpacityProps, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { LinearGradient } from 'react-native-linear-gradient';
import tw from '../theme/tailwind';

interface GradientButtonProps extends TouchableOpacityProps {
  title: string;
  icon?: React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export default function GradientButton({ title, icon, containerStyle, textStyle, ...props }: GradientButtonProps) {
  return (
    <TouchableOpacity activeOpacity={0.8} style={[tw`w-full`, containerStyle]} {...props}>
      <LinearGradient
        colors={[tw.color('primary') || '#004ac6', tw.color('secondary') || '#831ada']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={tw`w-full py-4 px-6 rounded-xl shadow-lg flex-row items-center justify-center gap-2`}
      >
        <Text style={[tw`text-white font-headline-md text-lg`, textStyle]}>{title}</Text>
        {icon}
      </LinearGradient>
    </TouchableOpacity>
  );
}
