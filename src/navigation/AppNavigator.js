import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import SplashScreen               from '../screens/SplashScreen';
import HomeScreen                 from '../screens/HomeScreen';
import GenerateExamScreen         from '../screens/GenerateExamScreen';
import GenerateTestScreen         from '../screens/GenerateTestScreen';
import ExamResultScreen           from '../screens/ExamResultScreen';
import { SavedExamsScreen, FetchExamsScreen } from '../screens/SavedAndFetchScreens';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
      >
        <Stack.Screen name="Splash"        component={SplashScreen} />
        <Stack.Screen name="Home"          component={HomeScreen} />
        <Stack.Screen name="GenerateExam"  component={GenerateExamScreen} />
        <Stack.Screen name="GenerateTest"  component={GenerateTestScreen} />
        <Stack.Screen name="ExamResult"    component={ExamResultScreen} />
        <Stack.Screen name="SavedExams"    component={SavedExamsScreen} />
        <Stack.Screen name="FetchExams"    component={FetchExamsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
