import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { MaterialIcons } from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import tw from '../theme/tailwind';

interface TopAppBarProps {
  title?: string;
  showBack?: boolean;
}

export default function TopAppBar({ title = "EduFlow", showBack = false }: TopAppBarProps) {
  const navigation = useNavigation();

  return (
    <View style={tw`flex-row justify-between items-center px-4 h-16 bg-white/90 border-b border-slate-100`}>
      <View style={tw`flex-row items-center gap-3`}>
        {showBack ? (
          <TouchableOpacity onPress={() => navigation.goBack()} style={tw`p-2 rounded-full`}>
            <MaterialIcons name="arrow-back" size={24} color={tw.color('on-surface-variant')} />
          </TouchableOpacity>
        ) : (
          <View style={tw`w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container`}>
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLT0esGiGTtPgZ8Cb7C4VuRp12fnlebU6Y2KZd-ocV23FhAK0FQUN1SE6xGcAT0Svk89E5BS6L6_ALf27NRFo8rh02TyTNkayuqP8w603y_ksvekUtahUQZBv5BTMLaCFRNTYjfAQnjcaR1NM8UqX5ddDBHk-DBc77qxbREoPbU1OgkLjfJQp7y5tExvZvixia69Vq4lb4NgK9k2pvRy3i-SjqoViN4Z2jZkOXlfX_E2CfHp1EzoB785qqI1wCFsQ5Gs8To3J5gkiL' }}
              style={tw`w-full h-full`}
            />
          </View>
        )}
        <Text style={tw`font-lexend font-extrabold text-xl text-primary`}>{title}</Text>
      </View>
      <TouchableOpacity style={tw`p-2 rounded-full`}>
        <MaterialIcons name="notifications" size={24} color={tw.color('slate-500')} />
      </TouchableOpacity>
    </View>
  );
}
