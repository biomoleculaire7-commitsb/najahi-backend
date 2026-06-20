import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  SAVED_EXAMS:  'najahi_saved_exams',
  SAVED_TESTS:  'najahi_saved_tests',
  USER_PREFS:   'najahi_user_prefs',
};

// ========== حفظ فرض ==========
export async function saveExam(exam, solution = null) {
  const all = await getSavedExams();
  const item = {
    ...exam,
    solution,
    savedAt: new Date().toISOString(),
    id: Date.now().toString(),
  };
  all.unshift(item);
  await AsyncStorage.setItem(KEYS.SAVED_EXAMS, JSON.stringify(all));
  return item;
}

export async function getSavedExams() {
  const raw = await AsyncStorage.getItem(KEYS.SAVED_EXAMS);
  return raw ? JSON.parse(raw) : [];
}

export async function deleteExam(id) {
  const all = await getSavedExams();
  const filtered = all.filter(e => e.id !== id);
  await AsyncStorage.setItem(KEYS.SAVED_EXAMS, JSON.stringify(filtered));
}

// ========== حفظ اختبار ==========
export async function saveTest(test, solution = null) {
  const all = await getSavedTests();
  const item = {
    ...test,
    solution,
    savedAt: new Date().toISOString(),
    id: Date.now().toString(),
  };
  all.unshift(item);
  await AsyncStorage.setItem(KEYS.SAVED_TESTS, JSON.stringify(all));
  return item;
}

export async function getSavedTests() {
  const raw = await AsyncStorage.getItem(KEYS.SAVED_TESTS);
  return raw ? JSON.parse(raw) : [];
}

// ========== تفضيلات المستخدم ==========
export async function saveUserPrefs(prefs) {
  await AsyncStorage.setItem(KEYS.USER_PREFS, JSON.stringify(prefs));
}

export async function getUserPrefs() {
  const raw = await AsyncStorage.getItem(KEYS.USER_PREFS);
  return raw ? JSON.parse(raw) : { stage: null, grade: null, isPremium: false };
}
