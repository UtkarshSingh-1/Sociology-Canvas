import React, { useEffect } from 'react';
import { View, Text, Animated, Easing } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'react-native-linear-gradient';
import { MaterialIcons } from 'react-native-vector-icons/MaterialIcons';
import tw from '../theme/tailwind';

export default function WelcomeScreen() {
  const navigation = useNavigation<any>();
  const progress = new Animated.Value(0);

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 100,
      duration: 2000,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: false,
    }).start(() => {
      // Navigate to Login after splash completes
      navigation.replace('Login');
    });
  }, []);

  const progressWidth = progress.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={tw`flex-1 bg-surface items-center justify-center p-4`}>
      {/* Logo Section */}
      <View style={tw`items-center mb-10`}>
        <View style={tw`relative mb-8`}>
          <View style={tw`w-24 h-24 rounded-3xl overflow-hidden shadow-xl`}>
            <LinearGradient
              colors={[tw.color('primary') || '#004ac6', tw.color('secondary') || '#831ada']}
              style={tw`w-full h-full items-center justify-center`}
            >
              <MaterialIcons name="menu-book" size={48} color="white" />
            </LinearGradient>
          </View>
        </View>
        
        {/* Brand Name */}
        <View style={tw`items-center gap-1`}>
          <Text style={tw`font-display-lg text-5xl text-primary tracking-tight`}>
            EduFlow
          </Text>
          <Text style={tw`font-label-lg text-outline uppercase tracking-[0.2em]`}>
            Intellectual Momentum
          </Text>
        </View>
      </View>

      {/* Progress / Loading Section */}
      <View style={tw`w-48 mt-10 items-center`}>
        <View style={tw`h-2 w-full bg-surface-container rounded-full overflow-hidden mb-4`}>
          <Animated.View style={[tw`h-full rounded-full`, { width: progressWidth }]}>
            <LinearGradient
              colors={[tw.color('primary') || '#004ac6', tw.color('secondary') || '#831ada']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={tw`w-full h-full`}
            />
          </Animated.View>
        </View>
        <Text style={tw`font-label-sm text-outline`}>
          Synchronizing your library...
        </Text>
      </View>

      {/* Footer */}
      <View style={tw`absolute bottom-8 w-full flex-row items-center justify-center gap-2 opacity-60`}>
        <MaterialIcons name="verified-user" size={16} color={tw.color('outline')} />
        <Text style={tw`font-label-sm text-outline`}>Secure Educational Environment</Text>
      </View>
    </View>
  );
}
