/**
 * نجاحي — منصة المراجعة الجزائرية
 * تطبيق React Native
 *
 * الملفات الرئيسية:
 *   src/constants/theme.js        — الألوان والأنماط
 *   src/constants/data.js         — بيانات المراحل والمواد
 *   src/services/aiService.js     — Claude API (توليد + حل)
 *   src/services/storageService.js— حفظ محلي AsyncStorage
 *   src/components/UI.js          — مكونات مشتركة
 *   src/screens/SplashScreen.js   — شاشة الإطلاق
 *   src/screens/HomeScreen.js     — الشاشة الرئيسية
 *   src/screens/GenerateExamScreen.js  — توليد الفرض
 *   src/screens/GenerateTestScreen.js  — توليد الاختبار
 *   src/screens/ExamResultScreen.js    — النتيجة + الحل + الطباعة
 *   src/screens/SavedAndFetchScreens.js— المحفوظات + الجلب
 *   src/navigation/AppNavigator.js     — التنقل
 */

import React from 'react';
import { StatusBar } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <>
      <StatusBar barStyle="light-content" />
      <AppNavigator />
    </>
  );
}
