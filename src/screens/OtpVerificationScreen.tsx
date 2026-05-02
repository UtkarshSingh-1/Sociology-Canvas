import React, { useRef, useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from 'react-native-vector-icons/MaterialIcons';
import { LinearGradient } from 'react-native-linear-gradient';
import tw from '../theme/tailwind';

import TopAppBar from '../components/TopAppBar';
import GradientButton from '../components/GradientButton';

export default function OtpVerificationScreen() {
  const navigation = useNavigation<any>();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputs = useRef<Array<TextInput | null>>([]);

  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    // Auto-advance
    if (text && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleBackspace = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <SafeAreaView style={tw`flex-1 bg-surface`}>
      <TopAppBar showBack />
      
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={tw`flex-1`}
      >
        <ScrollView contentContainerStyle={tw`flex-grow px-4 md:px-8 py-8 justify-center items-center`}>
          <View style={tw`w-full max-w-[480px]`}>
            
            <View style={tw`bg-surface-container-lowest rounded-xl p-6 md:p-8 shadow-sm border border-white overflow-hidden`}>
              
              <View style={tw`items-center text-center mb-8`}>
                <View style={tw`w-16 h-16 rounded-full bg-primary-fixed mb-4 items-center justify-center`}>
                  <MaterialIcons name="lock-person" size={32} color={tw.color('primary')} />
                </View>
                <Text style={tw`font-headline-md text-2xl text-on-surface mb-2`}>Verification Required</Text>
                <Text style={tw`text-on-surface-variant font-body-md text-center`}>
                  We've sent a 6-digit code to your registered email <Text style={tw`font-semibold text-on-surface`}>j***@eduflow.com</Text>
                </Text>
              </View>

              {/* OTP Input Grid */}
              <View style={tw`flex-row justify-between mb-8`}>
                {otp.map((digit, index) => (
                  <TextInput
                    key={index}
                    ref={(ref) => { inputs.current[index] = ref; }}
                    style={[
                      tw`w-12 h-12 text-center font-headline-md text-2xl bg-surface-container-low rounded-lg text-primary`,
                      digit ? tw`border-2 border-primary-container bg-white` : tw`border border-transparent`
                    ]}
                    maxLength={1}
                    keyboardType="number-pad"
                    value={digit}
                    onChangeText={(text) => handleChange(text, index)}
                    onKeyPress={(e) => handleBackspace(e, index)}
                  />
                ))}
              </View>

              {/* Verification Progress / Timer */}
              <View style={tw`items-center gap-4 mb-8`}>
                <View style={tw`flex-row items-center gap-2`}>
                  <MaterialIcons name="schedule" size={18} color={tw.color('on-surface-variant')} />
                  <Text style={tw`font-label-lg text-on-surface-variant`}>
                    Resend code in <Text style={tw`text-primary font-bold`}>00:45</Text>
                  </Text>
                </View>
                {/* Linear Progress Bar */}
                <View style={tw`w-full bg-surface-container-high h-2 rounded-full overflow-hidden`}>
                  <LinearGradient
                    colors={[tw.color('primary') || '#004ac6', tw.color('secondary') || '#831ada']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={tw`h-full w-3/4`}
                  />
                </View>
              </View>

              {/* Action Button */}
              <GradientButton 
                title="Verify Identity" 
                icon={<MaterialIcons name="arrow-forward" size={20} color="white" />}
                onPress={() => navigation.replace('Main')} 
              />

              {/* Help Link */}
              <View style={tw`mt-6 items-center`}>
                <TouchableOpacity style={tw`flex-row items-center justify-center gap-1`}>
                  <MaterialIcons name="help-outline" size={18} color={tw.color('on-surface-variant')} />
                  <Text style={tw`text-label-lg text-on-surface-variant`}>Having trouble? Contact Support</Text>
                </TouchableOpacity>
              </View>

            </View>

            {/* Asymmetric Decorative Element */}
            <View style={tw`mt-8 flex-row items-center justify-center gap-4 opacity-60 px-4`}>
              <View style={tw`flex-1 h-px bg-outline-variant opacity-50`} />
              <View style={tw`flex-row gap-2 items-center`}>
                <MaterialIcons name="verified" size={16} color={tw.color('outline')} />
                <Text style={tw`text-[10px] text-outline font-medium tracking-widest uppercase`}>Encrypted Session</Text>
                <MaterialIcons name="shield" size={16} color={tw.color('outline')} />
              </View>
              <View style={tw`flex-1 h-px bg-outline-variant opacity-50`} />
            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
