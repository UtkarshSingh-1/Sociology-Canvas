import React, { useState } from 'react';
import { View, TextInput, TextInputProps, Text } from 'react-native';
import { MaterialIcons } from 'react-native-vector-icons/MaterialIcons';
import tw from '../theme/tailwind';

interface InputProps extends TextInputProps {
  iconName: any;
  label: string;
}

export default function Input({ iconName, label, ...props }: InputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={tw`mb-4`}>
      <Text style={tw`font-label-lg text-on-surface-variant mb-1 ml-1`}>{label}</Text>
      <View
        style={[
          tw`flex-row items-center bg-surface-container-low rounded-xl px-4 h-14 border border-transparent`,
          isFocused && tw`bg-white border-primary shadow-sm`,
        ]}
      >
        <MaterialIcons
          name={iconName}
          size={24}
          color={isFocused ? tw.color('primary') : tw.color('outline')}
          style={tw`mr-3`}
        />
        <TextInput
          style={tw`flex-1 text-base font-body-md text-on-surface`}
          placeholderTextColor={tw.color('outline')}
          onFocus={(e) => {
            setIsFocused(true);
            props.onFocus && props.onFocus(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            props.onBlur && props.onBlur(e);
          }}
          {...props}
        />
      </View>
    </View>
  );
}
