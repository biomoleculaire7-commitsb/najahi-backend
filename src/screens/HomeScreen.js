import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, StatusBar,
} from 'react-native';
import { COLORS, RADIUS, SHADOW } from '../constants/theme';
import { STAGES } from '../constants/data';
import { getSavedExams } from '../services/storageService';

export default function HomeScreen({ navigation }) {
  const [recentExams, setRecentExams] = useState([]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadRecent);
    return unsubscribe;
  }, [navigation]);

  async function loadRecent() {
    const exams = await getSavedExams();
    setRecentExams(exams.slice(0, 3));
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryDark} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>مرحباً بك 👋</Text>
            <Text style={styles.headerTitle}>نجاحي</Text>
          </View>
          <View style={styles.logoSmall}>
            <Text style={styles.logoStar}>★</Text>
          </View>
        </View>
        <Text style={styles.headerSub}>اختر مرحلتك الدراسية وابدأ المراجعة</Text>
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>

        {/* Stages */}
        <Text style={styles.secHd}>المراحل الدراسية</Text>
        <View style={styles.stagesGrid}>
          {STAGES.map(stage => (
            <TouchableOpacity
              key={stage.id}
              style={[styles.stageCard, { backgroundColor: stage.bgColor }]}
              onPress={() => navigation.navigate('GenerateExam', { stage })}
              accessibilityRole="button"
              accessibilityLabel={`مرحلة ${stage.name}`}
            >
              <Text style={styles.stageIcon}>
                {stage.id === 'primary' ? '📚' : stage.id === 'middle' ? '📖' : '🎓'}
              </Text>
              <Text style={[styles.stageName, { color: stage.color }]}>{stage.name}</Text>
              <Text style={[styles.stageSub, { color: stage.color }]}>
                {stage.grades[0].short} ← {stage.grades[stage.grades.length - 1].short}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick actions */}
        <Text style={styles.secHd}>وصول سريع</Text>
        <View style={styles.quickGrid}>
          {[
            { label: 'توليد فرض',     sub: 'بالذكاء الاصطناعي', icon: '⭐', screen: 'GenerateExam', color: COLORS.primaryBg },
            { label: 'توليد اختبار',  sub: 'MCQ أو مقالي',      icon: '📝', screen: 'GenerateTest', color: COLORS.goldLight },
            { label: 'جلب مواضيع',    sub: 'من الإنترنت',       icon: '🌐', screen: 'FetchExams',   color: COLORS.successBg },
            { label: 'مواضيعي',       sub: 'المحفوظة',          icon: '📂', screen: 'SavedExams',   color: COLORS.purpleLight },
          ].map(item => (
            <TouchableOpacity
              key={item.label}
              style={[styles.quickCard, { backgroundColor: item.color }]}
              onPress={() => navigation.navigate(item.screen)}
              accessibilityRole="button"
            >
              <Text style={styles.quickIcon}>{item.icon}</Text>
              <Text style={styles.quickLabel}>{item.label}</Text>
              <Text style={styles.quickSub}>{item.sub}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recent */}
        {recentExams.length > 0 && (
          <>
            <Text style={styles.secHd}>آخر المواضيع</Text>
            {recentExams.map(exam => (
              <TouchableOpacity
                key={exam.id}
                style={styles.recentCard}
                onPress={() => navigation.navigate('ExamResult', { exam, solution: exam.solution })}
              >
                <View style={styles.recentLeft}>
                  <Text style={styles.recentTitle}>{exam.subject} — {exam.grade}</Text>
                  <Text style={styles.recentSub}>{exam.term} · {new Date(exam.savedAt).toLocaleDateString('ar-DZ')}</Text>
                </View>
                <Text style={styles.recentArrow}>‹</Text>
              </TouchableOpacity>
            ))}
          </>
        )}

        {/* Premium banner */}
        <View style={styles.banner}>
          <View>
            <Text style={styles.bannerTitle}>جرّب بريميوم مجاناً ⭐</Text>
            <Text style={styles.bannerSub}>7 أيام بدون قيود — توليد غير محدود</Text>
          </View>
          <TouchableOpacity style={styles.bannerBtn}>
            <Text style={styles.bannerBtnTxt}>ابدأ</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { backgroundColor: COLORS.primaryDark, padding: 16, paddingTop: 20, paddingBottom: 22 },
  headerRow: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  greeting: { fontSize: 12, color: '#9fc0d8', textAlign: 'right' },
  headerTitle: { fontSize: 24, fontWeight: '700', color: COLORS.white, textAlign: 'right' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.5)', textAlign: 'right' },
  logoSmall: { width: 44, height: 44, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  logoStar: { fontSize: 22, color: COLORS.gold },
  body: { padding: 16 },
  secHd: { fontSize: 14, fontWeight: '700', color: COLORS.text, marginBottom: 10, marginTop: 6, textAlign: 'right' },
  stagesGrid: { flexDirection: 'row-reverse', gap: 10, marginBottom: 20 },
  stageCard: { flex: 1, borderRadius: RADIUS.lg, padding: 14, alignItems: 'center', ...SHADOW.card },
  stageIcon: { fontSize: 24, marginBottom: 6 },
  stageName: { fontSize: 14, fontWeight: '700', marginBottom: 2 },
  stageSub: { fontSize: 11, opacity: 0.75 },
  quickGrid: { flexDirection: 'row-reverse', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  quickCard: { width: '47%', borderRadius: RADIUS.lg, padding: 14, ...SHADOW.card },
  quickIcon: { fontSize: 22, marginBottom: 6 },
  quickLabel: { fontSize: 13, fontWeight: '700', color: COLORS.text, textAlign: 'right' },
  quickSub: { fontSize: 11, color: COLORS.textMuted, textAlign: 'right', marginTop: 2 },
  recentCard: {
    backgroundColor: COLORS.white, borderRadius: RADIUS.lg,
    padding: 14, marginBottom: 8,
    flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-between',
    borderWidth: 0.5, borderColor: COLORS.border, ...SHADOW.card,
  },
  recentLeft: { flex: 1 },
  recentTitle: { fontSize: 13, fontWeight: '600', color: COLORS.text, textAlign: 'right' },
  recentSub: { fontSize: 11, color: COLORS.textMuted, textAlign: 'right', marginTop: 2 },
  recentArrow: { fontSize: 20, color: COLORS.textLight, marginLeft: 8 },
  banner: {
    backgroundColor: COLORS.primaryDark, borderRadius: RADIUS.lg,
    padding: 16, flexDirection: 'row-reverse',
    alignItems: 'center', justifyContent: 'space-between',
    marginBottom: 8,
  },
  bannerTitle: { fontSize: 14, fontWeight: '700', color: COLORS.white, textAlign: 'right', marginBottom: 2 },
  bannerSub: { fontSize: 11, color: '#9fc0d8', textAlign: 'right' },
  bannerBtn: { backgroundColor: COLORS.gold, borderRadius: RADIUS.md, paddingHorizontal: 16, paddingVertical: 8 },
  bannerBtnTxt: { color: COLORS.primaryDark, fontWeight: '700', fontSize: 13 },
});
