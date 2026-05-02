import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from 'react-native-vector-icons/MaterialIcons';
import tw from '../theme/tailwind';

import TopAppBar from '../components/TopAppBar';
import Input from '../components/Input';
import GradientButton from '../components/GradientButton';

export default function ForgotPasswordScreen() {
  const navigation = useNavigation<any>();
  const [email, setEmail] = useState('');

  return (
    <SafeAreaView style={tw`flex-1 bg-surface`}>
      <TopAppBar showBack />
      
      <View style={tw`flex-1 px-4 py-8 md:px-8 justify-center items-center`}>
        <View style={tw`w-full max-w-[480px]`}>
          
          <View style={tw`bg-surface-container-lowest rounded-xl p-8 shadow-sm border border-surface-container`}>
            
            <View style={tw`items-center text-center mb-8`}>
              <View style={tw`w-16 h-16 rounded-2xl bg-primary-container/30 flex items-center justify-center mb-6`}>
                <MaterialIcons name="lock-reset" size={40} color={tw.color('primary')} />
              </View>
              <Text style={tw`font-headline-lg text-2xl text-on-surface mb-2`}>Forgot Password</Text>
              <Text style={tw`font-body-md text-on-surface-variant text-center max-w-[320px]`}>
                Don't worry, it happens. Enter your email below to receive a secure OTP to reset your account.
              </Text>
            </View>

            <View style={tw`space-y-6`}>
              <Input 
                label="Email Address" 
                iconName="mail" 
                placeholder="name@university.edu"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <GradientButton 
                title="Send OTP" 
                icon={<MaterialIcons name="send" size={20} color="white" />}
                onPress={() => navigation.navigate('OtpVerification')} 
              />
            </View>

            <View style={tw`mt-8 pt-6 border-t border-slate-100 flex items-center gap-2`}>
              <Text style={tw`font-label-lg text-on-surface-variant`}>Remember your password?</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={tw`font-label-lg text-primary`}>Back to Login</Text>
              </TouchableOpacity>
            </View>

          </View>

          <View style={tw`mt-6 p-6 bg-surface-container-high/30 rounded-xl flex-row items-start gap-4`}>
            <MaterialIcons name="info" size={24} color={tw.color('tertiary')} />
            <Text style={tw`flex-1 font-label-sm text-on-surface-variant leading-relaxed`}>
              If you don't receive an email within 5 minutes, please check your spam folder or ensure you've entered the correct institutional email.
            </Text>
          </View>

        </View>
      </View>
    </SafeAreaView>
  );
}
