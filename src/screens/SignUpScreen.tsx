import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from 'react-native-vector-icons/MaterialIcons';
import tw from '../theme/tailwind';

import Input from '../components/Input';
import GradientButton from '../components/GradientButton';

export default function SignUpScreen() {
  const navigation = useNavigation<any>();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <SafeAreaView style={tw`flex-1 bg-surface`}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={tw`flex-1`}
      >
        <ScrollView contentContainerStyle={tw`flex-grow px-4 md:px-8 py-8 md:py-16 justify-center bg-white m-4 rounded-3xl border border-slate-100 shadow-sm`}>
          
          <View style={tw`mb-8`}>
            <Text style={tw`font-headline-lg text-on-surface mb-2 text-3xl`}>Join the flow</Text>
            <Text style={tw`font-body-md text-on-surface-variant`}>Start your personalized learning journey today.</Text>
          </View>

          {/* Form */}
          <View style={tw`space-y-4`}>
            <Input 
              label="Full Name" 
              iconName="person" 
              placeholder="John Doe"
              value={name}
              onChangeText={setName}
            />

            <Input 
              label="Email" 
              iconName="mail" 
              placeholder="name@example.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <View style={tw`flex-row gap-4`}>
              <View style={tw`flex-1`}>
                <Input 
                  label="Password"
                  iconName="lock" 
                  placeholder="••••••••"
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                />
              </View>
              <View style={tw`flex-1`}>
                <Input 
                  label="Confirm"
                  iconName="verified-user" 
                  placeholder="••••••••"
                  secureTextEntry
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                />
              </View>
            </View>

            <GradientButton 
              title="Sign Up" 
              onPress={() => navigation.replace('Main')} 
              containerStyle={tw`mt-4 mb-4`}
            />

            {/* Divider */}
            <View style={tw`flex-row items-center py-2`}>
              <View style={tw`flex-1 h-[1px] bg-outline-variant`} />
              <Text style={tw`px-4 text-outline font-label-sm`}>OR</Text>
              <View style={tw`flex-1 h-[1px] bg-outline-variant`} />
            </View>

            {/* Social Button */}
            <TouchableOpacity 
              activeOpacity={0.8}
              style={tw`w-full py-4 px-6 bg-white border border-outline-variant rounded-xl flex-row items-center justify-center gap-3 shadow-sm`}
            >
              <MaterialIcons name="g-translate" size={24} color="#4285F4" />
              <Text style={tw`font-label-lg text-on-surface`}>Sign up with Google</Text>
            </TouchableOpacity>

          </View>

          {/* Footer */}
          <View style={tw`mt-10 items-center`}>
            <Text style={tw`font-body-md text-on-surface-variant`}>
              Already have an account?{' '}
              <Text 
                style={tw`text-primary font-bold`} 
                onPress={() => navigation.navigate('Login')}
              >
                Login
              </Text>
            </Text>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
