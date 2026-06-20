import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, Alert,
  TouchableOpacity,
} from 'react-native';
import { COLORS, RADIUS, SHADOW } from '../constants/theme';
import { STAGES, EXAM_TYPES } from '../constants/data';
import { PillSelector, SubjectGrid, PrimaryBtn, SectionHead } from '../components/UI';
import { generateTest } from '../services/aiService';
import { saveTest } from '../services/storageService';

const Q_COUNTS  = [10, 15, 20, 30];
const DURATIONS = [30, 45, 60, 90];

export default function GenerateTestScreen({ navigation }) {
  const [stage,      setStageObj] = useState(STAGES[1]); // default: middle
  const [gradeId,    setGradeId]  = useState(STAGES[1].grades[0].id);
  const [subjectId,  setSubject]  = useState(STAGES[1].subjects[0].id);
  const [typeId,     setType]     = useState('mcq');
  const [qCount,     setQCount]   = useState(15);
  const [duration,   setDuration] = useState(45);
  const [loading,    setLoading]  = useState(false);

  function selectStage(id) {
    const s = STAGES.find(x => x.id === id);
    setStageObj(s);
    setGradeId(s.grades[0].id);
    setSubject(s.subjects[0].id);
  }

  async function handleGenerate() {
    setLoading(true);
    try {
      const grade   = stage.grades.find(g => g.id === gradeId);
      const subject = stage.subjects.find(s => s.id === subjectId);
      const type    = EXAM_TYPES.find(t => t.id === typeId);

      const test = await generateTest({
        stage:         stage.name,
        grade:         grade.label,
        subject:       subject.name,
        examType:      typeId,
        questionCount: qCount,
        duration,
      });

      const saved = await saveTest(test);
      navigation.navigate('ExamResult', { exam: saved, solution: null, isTest: true });
    } catch (err) {
      Alert.alert('خطأ', 'تعذّر توليد الاختبار. تحقق من اتصالك بالإنترنت.');
    } finally {
      setLoading(false);
    }
  }

  const grade   = stage.grades.find(g => g.id === gradeId);
  const subject = stage.subjects.find(s => s.id === subjectId);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backRow}>
          <Text style={styles.backArrow}>‹</Text>
          <Text style={styles.backTxt}>الرئيسية</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>توليد اختبار</Text>
        <Text style={styles.headerSub}>اختبار فصلي شامل</Text>
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>

        {/* Type selector */}
        <SectionHead label="نوع الاختبار" />
        <View style={styles.typeRow}>
          {EXAM_TYPES.map(t => (
            <TouchableOpacity
              key={t.id}
              style={[
                styles.typeCard,
                typeId === t.id && { borderColor: t.color, borderWidth: 2 },
                { backgroundColor: typeId === t.id ? t.bg : COLORS.white },
              ]}
              onPress={() => setType(t.id)}
              accessibilityRole="button"
              accessibilityState={{ selected: typeId === t.id }}
            >
              <Text style={styles.typeIcon}>{t.id === 'mcq' ? '☑️' : '✏️'}</Text>
              <Text style={[styles.typeName, { color: typeId === t.id ? t.color : COLORS.textMid }]}>
                {t.label}
              </Text>
              <Text style={[styles.typeSub, { color: typeId === t.id ? t.color : COLORS.textLight }]}>
                {t.sub}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <SectionHead label="المرحلة" />
        <PillSelector
          items={STAGES.map(s => ({ id: s.id, label: s.name }))}
          selected={stage.id}
          onSelect={selectStage}
          style={styles.pills}
        />

        <SectionHead label="السنة" />
        <PillSelector items={stage.grades} selected={gradeId} onSelect={setGradeId} style={styles.pills} />

        <SectionHead label="المادة" />
        <SubjectGrid subjects={stage.subjects} selected={subjectId} onSelect={setSubject} />

        <SectionHead label="عدد الأسئلة" />
        <View style={styles.optRow}>
          {Q_COUNTS.map(n => (
            <TouchableOpacity
              key={n}
              style={[styles.optChip, qCount === n && styles.optChipActive]}
              onPress={() => setQCount(n)}
            >
              <Text style={[styles.optTxt, qCount === n && styles.optTxtActive]}>{n}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <SectionHead label="المدة (دقيقة)" />
        <View style={styles.optRow}>
          {DURATIONS.map(d => (
            <TouchableOpacity
              key={d}
              style={[styles.optChip, duration === d && styles.optChipActive]}
              onPress={() => setDuration(d)}
            >
              <Text style={[styles.optTxt, duration === d && styles.optTxtActive]}>{d}د</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Summary */}
        <View style={styles.summaryRow}>
          {[
            { v: qCount,       l: 'سؤال' },
            { v: `${duration}د`, l: 'مدة' },
            { v: '20',         l: 'نقطة' },
          ].map(item => (
            <View key={item.l} style={styles.summaryCard}>
              <Text style={styles.summaryVal}>{item.v}</Text>
              <Text style={styles.summaryLbl}>{item.l}</Text>
            </View>
          ))}
        </View>

        <PrimaryBtn
          label="⭐ توليد الاختبار"
          onPress={handleGenerate}
          loading={loading}
          gold
        />

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { backgroundColor: COLORS.examPurple, padding: 14, paddingTop: 16, paddingBottom: 20 },
  backRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: 4, marginBottom: 8 },
  backArrow: { color: 'rgba(255,255,255,0.6)', fontSize: 20 },
  backTxt: { color: 'rgba(255,255,255,0.6)', fontSize: 12 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: COLORS.white, textAlign: 'right' },
  headerSub: { fontSize: 12, color: '#9fc0d8', textAlign: 'right', marginTop: 2 },
  body: { padding: 16 },
  pills: { marginBottom: 16 },
  typeRow: { flexDirection: 'row-reverse', gap: 10, marginBottom: 18 },
  typeCard: {
    flex: 1, borderRadius: RADIUS.lg, padding: 14,
    alignItems: 'center', borderWidth: 0.5, borderColor: COLORS.border,
  },
  typeIcon: { fontSize: 22, marginBottom: 6 },
  typeName: { fontSize: 13, fontWeight: '700', marginBottom: 2, textAlign: 'center' },
  typeSub: { fontSize: 11, textAlign: 'center' },
  optRow: { flexDirection: 'row-reverse', gap: 8, marginBottom: 16 },
  optChip: {
    flex: 1, paddingVertical: 8, borderRadius: RADIUS.md,
    borderWidth: 0.5, borderColor: COLORS.border,
    backgroundColor: COLORS.white, alignItems: 'center',
  },
  optChipActive: { backgroundColor: COLORS.primaryDark, borderColor: COLORS.primaryDark },
  optTxt: { fontSize: 13, color: COLORS.textSub },
  optTxtActive: { color: COLORS.white, fontWeight: '700' },
  summaryRow: { flexDirection: 'row-reverse', gap: 8, marginBottom: 16 },
  summaryCard: {
    flex: 1, backgroundColor: COLORS.white, borderRadius: RADIUS.lg,
    padding: 12, alignItems: 'center', borderWidth: 0.5, borderColor: COLORS.border,
  },
  summaryVal: { fontSize: 20, fontWeight: '700', color: COLORS.primaryDark },
  summaryLbl: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
});
