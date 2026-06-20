// ============================================================
// SavedExamsScreen.js
// ============================================================
import React, { useEffect, useState, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, Alert,
} from 'react-native';
import { COLORS, RADIUS, SHADOW } from '../constants/theme';
import { getSavedExams, deleteExam } from '../services/storageService';
import { EmptyState } from '../components/UI';

export function SavedExamsScreen({ navigation }) {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const data = await getSavedExams();
    setExams(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', load);
    return unsubscribe;
  }, [navigation, load]);

  async function handleDelete(id) {
    Alert.alert('حذف', 'هل تريد حذف هذا الموضوع؟', [
      { text: 'إلغاء', style: 'cancel' },
      {
        text: 'حذف', style: 'destructive',
        onPress: async () => {
          await deleteExam(id);
          load();
        },
      },
    ]);
  }

  if (!loading && exams.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>مواضيعي المحفوظة</Text>
        </View>
        <EmptyState
          title="لا توجد مواضيع بعد"
          subtitle="ولّد فرضاً أو اختباراً وسيظهر هنا تلقائياً"
          action="توليد فرض جديد"
          onAction={() => navigation.navigate('GenerateExam')}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>مواضيعي المحفوظة</Text>
        <Text style={styles.headerSub}>{exams.length} موضوع</Text>
      </View>
      <FlatList
        data={exams}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('ExamResult', { exam: item, solution: item.solution })}
          >
            <View style={styles.cardLeft}>
              <Text style={styles.cardTitle}>{item.subject} — {item.grade}</Text>
              <Text style={styles.cardSub}>
                {item.term || ''} · {new Date(item.savedAt).toLocaleDateString('ar-DZ')}
              </Text>
              {item.solution && (
                <View style={styles.solvedBadge}>
                  <Text style={styles.solvedTxt}>✦ مع الحل</Text>
                </View>
              )}
            </View>
            <View style={styles.cardActions}>
              <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.deleteBtn}>
                <Text style={styles.deleteTxt}>🗑</Text>
              </TouchableOpacity>
              <Text style={styles.arrow}>‹</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

// ============================================================
// FetchExamsScreen.js
// ============================================================
import { TextInput, ActivityIndicator } from 'react-native';
import { SOURCES } from '../constants/data';
import { Card } from '../components/UI';

export function FetchExamsScreen({ navigation }) {
  const [sourceId, setSource] = useState('dzxamen');
  const [query,    setQuery]  = useState('');
  const [results,  setResults] = useState([]);
  const [loading,  setLoading] = useState(false);

  async function handleFetch() {
    if (!query.trim()) return;
    setLoading(true);
    try {
      // استدعاء الباكند الذي يستخدم Bright Data
      const res = await fetch(
        `${process.env.API_BASE_URL || 'https://your-backend.com'}/api/scrape`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sourceId, query }),
        }
      );
      const data = await res.json();
      setResults(data.results || []);
    } catch (e) {
      Alert.alert('خطأ', 'تعذّر جلب المواضيع. تحقق من الاتصال.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={fStyles.container}>
      <View style={fStyles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={fStyles.backRow}>
          <Text style={fStyles.backArrow}>‹</Text>
          <Text style={fStyles.backTxt}>الرئيسية</Text>
        </TouchableOpacity>
        <Text style={fStyles.headerTitle}>جلب مواضيع من الإنترنت</Text>
      </View>

      <View style={fStyles.body}>
        {/* Source selector */}
        <Text style={fStyles.secHd}>المصدر</Text>
        <View style={fStyles.sourceRow}>
          {SOURCES.map(s => (
            <TouchableOpacity
              key={s.id}
              style={[fStyles.sourceChip, sourceId === s.id && fStyles.sourceChipActive]}
              onPress={() => setSource(s.id)}
            >
              <Text style={[fStyles.sourceTxt, sourceId === s.id && fStyles.sourceTxtActive]}>
                {s.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Search */}
        <Text style={fStyles.secHd}>ابحث</Text>
        <View style={fStyles.searchRow}>
          <TextInput
            style={fStyles.input}
            placeholder="مثال: رياضيات، السنة 4 متوسط..."
            placeholderTextColor={COLORS.textLight}
            value={query}
            onChangeText={setQuery}
            textAlign="right"
          />
          <TouchableOpacity style={fStyles.searchBtn} onPress={handleFetch}>
            {loading
              ? <ActivityIndicator color={COLORS.white} size="small" />
              : <Text style={fStyles.searchBtnTxt}>جلب</Text>
            }
          </TouchableOpacity>
        </View>

        {/* Results */}
        <FlatList
          data={results}
          keyExtractor={(_, i) => i.toString()}
          contentContainerStyle={{ paddingBottom: 32 }}
          ListEmptyComponent={
            !loading ? (
              <View style={fStyles.emptyWrap}>
                <Text style={fStyles.emptyTxt}>
                  {query ? 'لا نتائج — جرّب كلمات أخرى' : 'ابحث عن موضوع للبدء'}
                </Text>
              </View>
            ) : null
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              style={fStyles.resultCard}
              onPress={() => navigation.navigate('ExamResult', { exam: item, solution: null })}
            >
              <View style={fStyles.resultLeft}>
                <Text style={fStyles.resultTitle}>{item.title}</Text>
                <Text style={fStyles.resultSub}>{item.source} · {item.grade}</Text>
              </View>
              <Text style={fStyles.arrow}>‹</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { backgroundColor: COLORS.primaryDark, padding: 14, paddingTop: 20, paddingBottom: 18 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: COLORS.white, textAlign: 'right' },
  headerSub: { fontSize: 12, color: '#9fc0d8', textAlign: 'right', marginTop: 2 },
  list: { padding: 16 },
  card: {
    backgroundColor: COLORS.white, borderRadius: RADIUS.lg,
    padding: 14, marginBottom: 10,
    flexDirection: 'row-reverse', alignItems: 'center',
    borderWidth: 0.5, borderColor: COLORS.border, ...SHADOW.card,
  },
  cardLeft: { flex: 1 },
  cardTitle: { fontSize: 14, fontWeight: '600', color: COLORS.text, textAlign: 'right' },
  cardSub: { fontSize: 11, color: COLORS.textMuted, textAlign: 'right', marginTop: 2 },
  solvedBadge: { marginTop: 6, alignSelf: 'flex-end' },
  solvedTxt: { fontSize: 10, color: COLORS.purple, fontWeight: '600' },
  cardActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  deleteBtn: { padding: 4 },
  deleteTxt: { fontSize: 16 },
  arrow: { fontSize: 20, color: COLORS.textLight },
});

const fStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { backgroundColor: COLORS.primaryDark, padding: 14, paddingTop: 16, paddingBottom: 18 },
  backRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: 4, marginBottom: 8 },
  backArrow: { color: 'rgba(255,255,255,0.6)', fontSize: 20 },
  backTxt: { color: 'rgba(255,255,255,0.6)', fontSize: 12 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: COLORS.white, textAlign: 'right' },
  body: { flex: 1, padding: 16 },
  secHd: { fontSize: 13, fontWeight: '700', color: COLORS.text, textAlign: 'right', marginBottom: 8 },
  sourceRow: { flexDirection: 'row-reverse', gap: 8, flexWrap: 'wrap', marginBottom: 16 },
  sourceChip: {
    paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 20, borderWidth: 0.5,
    borderColor: COLORS.border, backgroundColor: COLORS.white,
  },
  sourceChipActive: { backgroundColor: COLORS.primaryBg, borderColor: COLORS.primaryDark },
  sourceTxt: { fontSize: 12, color: COLORS.textSub },
  sourceTxtActive: { color: COLORS.primaryDark, fontWeight: '700' },
  searchRow: { flexDirection: 'row-reverse', gap: 8, marginBottom: 16 },
  input: {
    flex: 1, backgroundColor: COLORS.white, borderRadius: RADIUS.md,
    borderWidth: 0.5, borderColor: COLORS.border,
    paddingHorizontal: 12, paddingVertical: 10,
    fontSize: 13, color: COLORS.text,
  },
  searchBtn: {
    backgroundColor: COLORS.primaryDark, borderRadius: RADIUS.md,
    paddingHorizontal: 16, justifyContent: 'center',
  },
  searchBtnTxt: { color: COLORS.white, fontWeight: '700', fontSize: 14 },
  resultCard: {
    backgroundColor: COLORS.white, borderRadius: RADIUS.lg,
    padding: 14, marginBottom: 8,
    flexDirection: 'row-reverse', alignItems: 'center',
    borderWidth: 0.5, borderColor: COLORS.border, ...SHADOW.card,
  },
  resultLeft: { flex: 1 },
  resultTitle: { fontSize: 13, fontWeight: '600', color: COLORS.text, textAlign: 'right' },
  resultSub: { fontSize: 11, color: COLORS.textMuted, textAlign: 'right', marginTop: 2 },
  arrow: { fontSize: 20, color: COLORS.textLight },
  emptyWrap: { paddingVertical: 48, alignItems: 'center' },
  emptyTxt: { fontSize: 14, color: COLORS.textMuted, textAlign: 'center' },
});
