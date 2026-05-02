import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from 'react-native-vector-icons/MaterialIcons';
import { LinearGradient } from 'react-native-linear-gradient';
import tw from '../theme/tailwind';

export default function PdfViewerScreen() {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={tw`flex-1 bg-surface`}>
      {/* Custom Header */}
      <View style={tw`flex-row justify-between items-center w-full px-4 h-16 bg-white/90 border-b border-slate-100 shadow-sm z-50`}>
        <View style={tw`flex-row items-center gap-4 flex-1`}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={tw`p-2 rounded-full hover:bg-slate-50`}>
            <MaterialIcons name="arrow-back" size={24} color={tw.color('slate-600')} />
          </TouchableOpacity>
          <View style={tw`flex-col flex-1 mr-4`}>
            <Text style={tw`font-lexend font-semibold text-slate-900 text-base`} numberOfLines={1}>
              Quantum Mechanics - Lecture 04.pdf
            </Text>
            <Text style={tw`font-inter text-xs text-slate-500`}>Subject: Theoretical Physics</Text>
          </View>
        </View>
        <TouchableOpacity style={tw`flex-row items-center gap-2 px-4 py-2 rounded-xl bg-primary shadow-sm`}>
          <MaterialIcons name="download" size={18} color="white" />
          <Text style={tw`hidden sm:flex text-white font-lexend font-semibold`}>Download</Text>
        </TouchableOpacity>
      </View>

      {/* Main Content Area */}
      <View style={tw`flex-1 bg-slate-100/50 flex-row`}>
        
        {/* PDF Reader Scroll Area */}
        <ScrollView contentContainerStyle={tw`flex-grow p-4 md:p-8 items-center gap-8`}>
          {/* Mock Page 1 */}
          <View style={tw`relative bg-white rounded-sm w-full max-w-[800px] aspect-[1/1.41] flex-col overflow-hidden shadow-sm border border-slate-200`}>
            {/* Left Accent */}
            <View style={tw`absolute top-0 left-0 w-1.5 h-full bg-blue-600`} />
            
            <View style={tw`p-8 md:p-16 flex-col flex-1`}>
              <View style={tw`flex-row justify-between items-start`}>
                <View style={tw`flex-col flex-1 mr-4`}>
                  <Text style={tw`font-headline-lg text-slate-900 text-3xl leading-tight`}>Advanced Quantum Mechanics</Text>
                  <Text style={tw`font-body-md text-blue-600 font-medium mt-2`}>Lecture 04: The Schrödinger Equation</Text>
                </View>
                <Image 
                  source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBADw-kHRntuMCfSvzgqKu_NHydT0yHYkK-74DJCBsNt1C0WLQUHVQrHqzuPEuIigb8al-gaaxb9uUcx6Bmn-o7-0DrqU7_yLjh_5728DXp13YFW5xIxlAVBakh2Xle3g46QukM7T7T_tdVzmsNsOCsRwL1I3JrDlypRwUJpmFg7EKVOYD9BvJ-ae5amBkR5mzxrvFdBb4ZihYWpHfgI3j4PeLucl0ZK5qWelNR2oiUc89YjhTerKHkIYRerQBS-gYMOfJ2fdxFYfFX' }}
                  style={[tw`w-16 h-16 opacity-20`, { tintColor: 'gray' }]} 
                />
              </View>

              <View style={tw`mt-12 space-y-4`}>
                <View style={tw`h-4 bg-slate-100 rounded w-full`} />
                <View style={tw`h-4 bg-slate-100 rounded w-[95%]`} />
                <View style={tw`h-4 bg-slate-100 rounded w-[98%]`} />
                <View style={tw`h-4 bg-slate-100 rounded w-[92%]`} />
              </View>

              <View style={tw`my-12 items-center`}>
                <Image 
                  source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-KOey1BwLDsrNz32JE3o8FsWaMK4QJfwYid449t45GCfG05ablBKQEVoOpJe-SUWcASlej_6BcuMk9JH1LSHXWtRB02bTKbDvyjJEJVTeWZW94WAngbUptmvO_qIgSMFucfk03Z7NtsuAU1Wb39zFqUlWEPY90jSZJAssv2f6HA0v_RyR0CCsouiSYiOxXwT66iA0BoqpXsu5oc0HE60IJpyxP9gUaD-jFZcQCli_wpLKeIlkOjHTvZUFDZKIuIKRVvzuEfsVLKjO' }}
                  style={tw`w-full aspect-[2/1] rounded-lg`}
                  resizeMode="contain"
                />
              </View>

              <View style={tw`space-y-4`}>
                <View style={tw`h-4 bg-slate-100 rounded w-[85%]`} />
                <View style={tw`h-4 bg-slate-100 rounded w-full`} />
                <View style={tw`h-4 bg-slate-100 rounded w-[90%]`} />
              </View>
            </View>

            <View style={tw`p-4 border-t border-slate-50 flex-row justify-between items-center`}>
              <Text style={tw`text-xs text-slate-400`}>EduFlow Digital Library</Text>
              <Text style={tw`text-xs font-medium text-slate-600`}>Page 1 of 12</Text>
            </View>
          </View>
          <View style={tw`pb-20`} />
        </ScrollView>
      </View>

      {/* Floating Controls for Zoom & Page Navigation */}
      <View style={tw`absolute bottom-10 self-center flex-row items-center gap-2 bg-white/95 px-6 py-3 rounded-full shadow-xl border border-slate-200 z-50`}>
        <TouchableOpacity style={tw`p-1`}>
          <MaterialIcons name="chevron-left" size={24} color={tw.color('slate-500')} />
        </TouchableOpacity>
        <View style={tw`flex-row items-center gap-2 px-4`}>
          <Text style={tw`font-bold text-slate-900`}>1</Text>
          <Text style={tw`text-slate-400 font-medium`}>/ 12</Text>
        </View>
        <TouchableOpacity style={tw`p-1`}>
          <MaterialIcons name="chevron-right" size={24} color={tw.color('slate-500')} />
        </TouchableOpacity>
        <View style={tw`w-px h-6 bg-slate-200 mx-2`} />
        <TouchableOpacity style={tw`p-1`}>
          <MaterialIcons name="fit-screen" size={24} color={tw.color('slate-500')} />
        </TouchableOpacity>
      </View>

      {/* FAB for quick notes */}
      <TouchableOpacity style={tw`absolute bottom-24 right-6 w-14 h-14 rounded-full shadow-xl items-center justify-center bg-primary z-50`}>
        <LinearGradient
            colors={[tw.color('primary') || '#004ac6', tw.color('secondary') || '#831ada']}
            style={tw`w-full h-full rounded-full items-center justify-center`}
        >
          <MaterialIcons name="note-add" size={24} color="white" />
        </LinearGradient>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
