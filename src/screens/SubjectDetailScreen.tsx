import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from 'react-native-vector-icons/MaterialIcons';
import { LinearGradient } from 'react-native-linear-gradient';
import tw from '../theme/tailwind';

import TopAppBar from '../components/TopAppBar';

export default function SubjectDetailScreen() {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={tw`flex-1 bg-surface`}>
      <TopAppBar showBack />

      <ScrollView contentContainerStyle={tw`pb-20 px-4 md:px-8 py-6`}>
        {/* Video Player Mockup */}
        <View style={tw`relative w-full aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border border-slate-800 mb-6`}>
          <Image 
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCH4Krk7pN8ikjBaO_NhqUJo-OqNAMaO1zr17PdSMew7S4HyxWOKCc0w4ld1rgyDbI-EXZvb1hPYb8D0M9l6ac1_bSJgcndys8jbNjAH8qRY-pt27-27mHfDxT71AyMZeKUGw9PGmKmENa3ALWq4-sq2MHtXfhnDSM4wvWZtzRgkSl4Gy6OgzczMkgNn-7z-9lOkK5Gj_dwQIFCzoAes0-6MuEMaz3y2vZo5phIRHIWcXcfF2JwD_NYl7p9vJo0NZ5_-sZ68Kplg8RB' }}
            style={tw`w-full h-full opacity-60`}
            resizeMode="cover"
          />
          {/* Centered Play Toggle */}
          <View style={tw`absolute inset-0 flex items-center justify-center`}>
            <View style={tw`w-16 h-16 bg-white/20 rounded-full flex items-center justify-center border border-white/20`}>
              <MaterialIcons name="play-arrow" size={36} color="white" />
            </View>
          </View>
          
          {/* Progress Bar & Controls */}
          <View style={tw`absolute bottom-0 w-full p-4`}>
            <View style={tw`h-1.5 w-full bg-white/30 rounded-full mb-3 overflow-hidden`}>
              <View style={tw`h-full w-2/3 bg-blue-500 rounded-full`} />
            </View>
            <View style={tw`flex-row justify-between items-center`}>
              <View style={tw`flex-row items-center gap-4`}>
                <MaterialIcons name="play-arrow" size={20} color="white" />
                <MaterialIcons name="volume-up" size={20} color="white" />
                <Text style={tw`text-white font-label-sm text-xs`}>12:45 / 18:20</Text>
              </View>
              <View style={tw`flex-row items-center gap-3`}>
                <MaterialIcons name="settings" size={20} color="white" />
                <MaterialIcons name="fullscreen" size={20} color="white" />
              </View>
            </View>
          </View>
        </View>

        {/* Video Info Section */}
        <View style={tw`bg-white rounded-2xl p-5 shadow-sm border border-slate-100 mb-6`}>
          <Text style={tw`font-headline-lg text-2xl text-on-surface mb-2`}>Mastering Advanced UI Architectures with EduFlow</Text>
          <View style={tw`flex-row items-center gap-2 mb-4`}>
            <Text style={tw`text-slate-500 font-label-sm`}>124,502 views</Text>
            <View style={tw`w-1 h-1 bg-slate-300 rounded-full`} />
            <Text style={tw`text-slate-500 font-label-sm`}>Oct 24, 2023</Text>
          </View>

          <View style={tw`flex-row gap-3 mb-6`}>
            <TouchableOpacity style={tw`flex-row items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100`}>
              <MaterialIcons name="thumb-up" size={18} color={tw.color('on-surface')} />
              <Text style={tw`font-label-lg`}>12k</Text>
            </TouchableOpacity>
            <TouchableOpacity style={tw`flex-row items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100`}>
              <MaterialIcons name="share" size={18} color={tw.color('on-surface')} />
              <Text style={tw`font-label-lg`}>Share</Text>
            </TouchableOpacity>
            <TouchableOpacity style={tw`p-2 bg-slate-50 rounded-xl border border-slate-100`}>
              <MaterialIcons name="more-horiz" size={18} color={tw.color('on-surface')} />
            </TouchableOpacity>
          </View>

          <View style={tw`h-px bg-slate-100 mb-6`} />

          {/* Creator Info */}
          <View style={tw`flex-row items-center justify-between mb-6`}>
            <View style={tw`flex-row items-center gap-3`}>
              <Image 
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvDvCU9y2UJnQ-JUts-ZUhXRYYX220sqCKAytKK43lPRgquZ_bafuhqCJYA9cEqOQJZa12ep7X-bbJDWo2Th2Z2rdTjkm48Z0ApbGyA8-hUTAC73epRHukLuBR2eCSZDt2h2XWNKwVeOFIuU8fomYdssmL0U7UUI1CHAkHINvGEo_C7m6k-JNDbo6UEPOZHIxj8o10Jf9W3geQoKOLDCNwD4K0k1k9sQ213jUnEA6-74RzncDeiqo7s3RIXa35Z37I1D_EjyV2dAUB' }}
                style={tw`w-12 h-12 rounded-xl border-2 border-blue-50`}
              />
              <View>
                <Text style={tw`font-headline-md text-base text-on-surface`}>Prof. Sarah Jenkins</Text>
                <Text style={tw`font-label-sm text-slate-500`}>2.4M Course Graduates</Text>
              </View>
            </View>
            <TouchableOpacity style={tw`bg-primary px-4 py-2 rounded-xl`}>
              <Text style={tw`text-white font-label-lg`}>Follow</Text>
            </TouchableOpacity>
          </View>

          {/* Description */}
          <View style={tw`bg-surface-container-low rounded-xl p-4`}>
            <Text style={tw`font-body-md text-on-surface-variant leading-relaxed`}>
              Dive deep into the mechanics of modern educational platforms. In this session, we explore how cognitive load theory informs UI design, the importance of spatial rhythm in layout, and why fluid grid systems are the backbone of accessible learning interfaces.
            </Text>
          </View>
        </View>

        {/* Modules List */}
        <View style={tw`mb-6`}>
          <Text style={tw`font-headline-md text-xl mb-4`}>Learning Modules</Text>
          
          <TouchableOpacity 
            activeOpacity={0.8}
            onPress={() => navigation.navigate('PdfViewer')}
            style={tw`flex-row items-center gap-4 p-4 bg-white rounded-xl mb-3 shadow-sm`}
          >
            <View style={tw`w-12 h-12 rounded-xl bg-red-50 items-center justify-center`}>
              <MaterialIcons name="picture-as-pdf" size={24} color="#dc2626" />
            </View>
            <View style={tw`flex-1`}>
              <Text style={tw`font-lexend font-semibold text-base mb-1`}>Introduction to Wave Mechanics</Text>
              <Text style={tw`text-xs text-outline`}>Updated 2 days ago • 4.2 MB • 24 Pages</Text>
            </View>
            <MaterialIcons name="download" size={20} color={tw.color('primary')} />
          </TouchableOpacity>

          <TouchableOpacity 
            activeOpacity={0.8}
            onPress={() => navigation.navigate('PdfViewer')}
            style={tw`flex-row items-center gap-4 p-4 bg-white rounded-xl mb-3 shadow-sm`}
          >
            <View style={tw`w-12 h-12 rounded-xl bg-red-50 items-center justify-center`}>
              <MaterialIcons name="picture-as-pdf" size={24} color="#dc2626" />
            </View>
            <View style={tw`flex-1`}>
              <Text style={tw`font-lexend font-semibold text-base mb-1`}>The Schrodinger Equation & Applications</Text>
              <Text style={tw`text-xs text-outline`}>Updated 1 week ago • 12.8 MB • 56 Pages</Text>
            </View>
            <MaterialIcons name="download" size={20} color={tw.color('primary')} />
          </TouchableOpacity>

        </View>

        {/* Exam Booster Pack Promo */}
        <LinearGradient
          colors={[tw.color('primary') || '#004ac6', tw.color('secondary') || '#831ada']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={tw`rounded-xl p-6 relative overflow-hidden mt-4 mb-4`}
        >
          <View style={tw`absolute -right-4 -bottom-4 opacity-10`}>
            <MaterialIcons name="rocket-launch" size={100} color="white" />
          </View>
          <Text style={tw`font-lexend font-bold text-lg text-white mb-2`}>Exam Booster Pack</Text>
          <Text style={tw`text-white/80 text-sm mb-6`}>Unlock access to interactive simulations and 500+ additional practice questions.</Text>
          <TouchableOpacity style={tw`w-full py-3 bg-white rounded-xl shadow-lg items-center`}>
            <Text style={tw`text-primary font-bold`}>Upgrade Access</Text>
          </TouchableOpacity>
        </LinearGradient>

      </ScrollView>
    </SafeAreaView>
  );
}
