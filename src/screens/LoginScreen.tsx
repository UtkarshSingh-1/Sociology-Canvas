import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from 'react-native-vector-icons/MaterialIcons';
import { LinearGradient } from 'react-native-linear-gradient';
import tw from '../theme/tailwind';

import Input from '../components/Input';
import GradientButton from '../components/GradientButton';

export default function LoginScreen() {
  const navigation = useNavigation<any>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView style={tw`flex-1 bg-surface`}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={tw`flex-1`}
      >
        <ScrollView contentContainerStyle={tw`flex-grow px-4 md:px-8 py-8 md:py-16 justify-center bg-white m-4 rounded-3xl border border-slate-100 shadow-sm`}>
          
          {/* Logo / Header (Mobile) */}
          <View style={tw`flex-row items-center gap-2 mb-10`}>
            <LinearGradient
              colors={[tw.color('primary') || '#004ac6', tw.color('secondary') || '#831ada']}
              style={tw`w-10 h-10 rounded-xl items-center justify-center`}
            >
              <MaterialIcons name="menu-book" size={20} color="white" />
            </LinearGradient>
            <Text style={tw`font-headline-md text-primary text-xl tracking-tight`}>EduFlow</Text>
          </View>

          <View style={tw`mb-10`}>
            <Text style={tw`font-headline-lg text-on-surface mb-2 text-3xl`}>Welcome Back</Text>
            <Text style={tw`font-body-md text-on-surface-variant`}>Please enter your details to continue your learning.</Text>
          </View>

          {/* Form */}
          <View style={tw`space-y-6`}>
            <Input 
              label="Email Address" 
              iconName="mail" 
              placeholder="name@example.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <View style={tw`mb-6`}>
              <View style={tw`flex-row justify-between items-center mb-1 ml-1`}>
                <Text style={tw`font-label-lg text-on-surface-variant`}>Password</Text>
                <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
                  <Text style={tw`text-primary font-label-lg`}>Forgot Password?</Text>
                </TouchableOpacity>
              </View>
              <View style={tw`relative`}>
                <Input 
                  label=""
                  iconName="lock" 
                  placeholder="••••••••"
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity style={tw`absolute right-4 top-4 z-10`}>
                  <MaterialIcons name="visibility" size={24} color={tw.color('outline')} />
                </TouchableOpacity>
              </View>
            </View>

            <GradientButton 
              title="Login to Your Account" 
              onPress={() => navigation.replace('Main')} 
              containerStyle={tw`mb-4`}
            />

            {/* Divider */}
            <View style={tw`flex-row items-center py-4`}>
              <View style={tw`flex-1 h-[1px] bg-outline-variant`} />
              <Text style={tw`px-4 text-outline font-label-sm`}>OR CONTINUE WITH</Text>
              <View style={tw`flex-1 h-[1px] bg-outline-variant`} />
            </View>

            {/* Social Button */}
            <TouchableOpacity 
              activeOpacity={0.8}
              style={tw`w-full py-4 px-6 bg-white border border-outline-variant rounded-xl flex-row items-center justify-center gap-3`}
            >
              {/* Fake Google SVG icon replaced with Material icon for simplicity in mobile */}
              <MaterialIcons name="g-translate" size={24} color="#4285F4" />
              <Text style={tw`font-label-lg text-on-surface`}>Continue with Google</Text>
            </TouchableOpacity>

          </View>

          {/* Footer */}
          <View style={tw`mt-12 items-center`}>
            <Text style={tw`font-body-md text-on-surface-variant`}>
              Don't have an account yet?{' '}
              <Text 
                style={tw`text-primary font-bold`} 
                onPress={() => navigation.navigate('SignUp')}
              >
                Sign Up
              </Text>
            </Text>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
