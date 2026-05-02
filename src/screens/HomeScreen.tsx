import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from 'react-native-vector-icons/MaterialIcons';
import { LinearGradient } from 'react-native-linear-gradient';
import tw from '../theme/tailwind';

import TopAppBar from '../components/TopAppBar';

export default function HomeScreen() {
  const navigation = useNavigation<any>();

  const subjects = [
    { name: 'Mathematics', lessons: 24, icon: 'calculate', color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Science', lessons: 18, icon: 'biotech', color: 'text-green-600', bg: 'bg-green-50' },
    { name: 'Literature', lessons: 12, icon: 'menu-book', color: 'text-purple-600', bg: 'bg-purple-50' },
    { name: 'History', lessons: 30, icon: 'history-edu', color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  return (
    <View style={tw`flex-1 bg-surface`}>
      <TopAppBar showBack={false} />
      
      <ScrollView contentContainerStyle={tw`pb-32`}>
        <View style={tw`px-4 md:px-8 pt-6`}>
          
          {/* Welcome Greeting */}
          <View style={tw`mb-8`}>
            <Text style={tw`font-headline-lg text-3xl text-on-surface mb-1`}>Hello, Alexander!</Text>
            <Text style={tw`font-body-md text-on-surface-variant`}>Ready to pick up where you left off?</Text>
          </View>

          {/* Search Bar */}
          <View style={tw`mb-8`}>
            <View style={tw`relative flex-row items-center bg-[#F1F5F9] rounded-2xl h-14 px-4`}>
              <MaterialIcons name="search" size={24} color={tw.color('outline')} style={tw`mr-3`} />
              <TextInput 
                placeholder="Search for lessons, topics, or educators..."
                placeholderTextColor={tw.color('outline')}
                style={tw`flex-1 font-body-md text-base`}
              />
            </View>
          </View>

          {/* Bento Highlight Section */}
          <View style={tw`mb-8`}>
            <TouchableOpacity 
              activeOpacity={0.9} 
              onPress={() => navigation.navigate('SubjectDetail')}
            >
              <LinearGradient
                colors={[tw.color('primary') || '#004ac6', tw.color('secondary') || '#831ada']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={tw`rounded-3xl p-6 shadow-xl min-h-[200px] justify-between mb-4`}
              >
                <View>
                  <View style={tw`self-start bg-white/20 px-3 py-1 rounded-full mb-4`}>
                    <Text style={tw`text-white text-xs font-medium`}>Current Goal</Text>
                  </View>
                  <Text style={tw`font-headline-md text-2xl text-white mb-1`}>Mastering Calculus II</Text>
                  <Text style={tw`font-body-md text-white/90`}>You're 75% through the semester. Complete 2 more modules to stay on track!</Text>
                </View>

                <View style={tw`mt-6`}>
                  <View style={tw`flex-row justify-between items-end mb-2`}>
                    <Text style={tw`text-white text-sm font-bold`}>Progress</Text>
                    <Text style={tw`text-white/80 text-xs`}>12/16 Lessons</Text>
                  </View>
                  <View style={tw`w-full bg-white/20 h-2 rounded-full overflow-hidden`}>
                    <View style={tw`bg-white h-full w-3/4 rounded-full`} />
                  </View>
                </View>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity 
              activeOpacity={0.9}
              style={tw`bg-surface-container-high rounded-3xl p-6 border border-outline-variant/30 items-center justify-center`}
            >
              <View style={tw`w-16 h-16 rounded-2xl bg-white items-center justify-center mb-4 shadow-sm`}>
                <MaterialIcons name="auto-awesome" size={32} color={tw.color('primary')} />
              </View>
              <Text style={tw`font-headline-md text-xl text-primary mb-1`}>Quiz Day</Text>
              <Text style={tw`font-body-md text-on-surface-variant text-center mb-4`}>Weekly recap available now</Text>
              <View style={tw`flex-row items-center gap-1`}>
                <Text style={tw`font-label-lg text-primary`}>Start Now</Text>
                <MaterialIcons name="chevron-right" size={18} color={tw.color('primary')} />
              </View>
            </TouchableOpacity>
          </View>

          {/* Subject Grid */}
          <View style={tw`mb-8`}>
            <View style={tw`flex-row justify-between items-center mb-6`}>
              <Text style={tw`font-headline-md text-xl text-on-surface`}>Your Subjects</Text>
              <TouchableOpacity style={tw`px-3 py-1 rounded-xl bg-primary/5`}>
                <Text style={tw`text-primary font-label-lg`}>See All</Text>
              </TouchableOpacity>
            </View>

            <View style={tw`flex-row flex-wrap justify-between`}>
              {subjects.map((subject, index) => (
                <TouchableOpacity 
                  key={index}
                  activeOpacity={0.7}
                  onPress={() => navigation.navigate('SubjectDetail')}
                  style={tw`w-[48%] bg-white rounded-3xl p-5 border border-slate-100 shadow-sm mb-4`}
                >
                  <View style={[tw`w-12 h-12 rounded-2xl items-center justify-center mb-4`, tw`${subject.bg}`]}>
                    <MaterialIcons name={subject.icon as any} size={24} color={tw.color(subject.color.replace('text-', ''))} />
                  </View>
                  <Text style={tw`font-headline-md text-lg mb-1`}>{subject.name}</Text>
                  <Text style={tw`font-label-sm text-slate-500`}>{subject.lessons} Lessons</Text>
                </TouchableOpacity>
              ))}

              {/* Discover Card */}
              <TouchableOpacity 
                activeOpacity={0.7}
                style={tw`w-[48%] bg-slate-50/50 rounded-3xl p-5 border-2 border-dashed border-slate-200 items-center justify-center`}
              >
                <View style={tw`w-12 h-12 rounded-full border border-slate-200 items-center justify-center mb-2`}>
                  <MaterialIcons name="add" size={24} color={tw.color('slate-400')} />
                </View>
                <Text style={tw`font-label-lg text-slate-500`}>Discover More</Text>
              </TouchableOpacity>
            </View>
          </View>

        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity 
        onPress={() => navigation.navigate('PdfViewer')}
        style={tw`absolute bottom-24 right-6 w-14 h-14 rounded-2xl shadow-lg items-center justify-center bg-primary`}
      >
        <LinearGradient
          colors={[tw.color('primary') || '#004ac6', tw.color('secondary') || '#831ada']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={tw`w-full h-full rounded-2xl items-center justify-center`}
        >
          <MaterialIcons name="smart-toy" size={24} color="white" />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}
