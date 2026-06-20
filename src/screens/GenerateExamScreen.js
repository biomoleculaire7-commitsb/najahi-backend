import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, Alert, TouchableOpacity,
} from 'react-native';
import { COLORS, RADIUS, SHADOW } from '../constants/theme';
import { STAGES, TERMS, DIFFICULTIES } from '../constants/data';
import { PillSelector, SubjectGrid, PrimaryBtn, Card, SectionHead } from '../components/UI';
import { generateExam } from '../services/aiService';
import { saveExam } from '../services/storageService';

export default function GenerateExamScreen({ navigation, route }) {
  const initialStage = route.params?.stage || STAGES[0];

  const [stage,      setStageId]  = useState(initialStage);
  const [gradeId,    setGradeId]  = useState(initialStage.grades[0].id);
  const [subjectId,  setSubject]  = useState(initialStage.subjects[0].id);
  const [termId,     setTerm]     = useState('t1');
  const [diffId,     setDiff]     = useState('medium');
  const [loading,    setLoading]  = useState(false);

  function selectStage(id) {
    const s = STAGES.find(x => x.id === id);
    setStageId(s);
    setGradeId(s.grades[0].id);
    setSubject(s.subjects[0].id);
  }

  async function handleGenerate() {
    setLoading(true);
    try {
      const grade   = stage.grades.find(g => g.id === gradeId);
      const subject = stage.subjects.find(s => s.id === subjectId);
      const term    = TERMS.find(t => t.id === termId);
      const diff    = DIFFICULTIES.find(d => d.id === diffId);

      const exam = await generateExam({
        stage:      stage.name,
        grade:      grade.label,
        subject:    subject.name,
        term:       term.label,
        difficulty: diff.label,
      });

      const saved = await saveExam(exam);
      navigation.navigate('ExamResult', { exam: saved, solution: null });
    } catch (err) {
      Alert.alert('خطأ', 'تعذّر توليد الفرض. تحقق من اتصالك بالإنترنت.');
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
        <Text style={styles.headerTitle}>توليد فرض</Text>
        <Text style={styles.headerSub}>
          {grade?.label} {stage.name} — {subject?.name}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>

        <SectionHead label="المرحلة" />
        <PillSelector
          items={STAGES.map(s => ({ id: s.id, label: s.name }))}
          selected={stage.id}
          onSelect={selectStage}
          style={styles.pills}
        />

        <SectionHead label="السنة الدراسية" />
        <PillSelector
          items={stage.grades}
          selected={gradeId}
          onSelect={setGradeId}
          style={styles.pills}
        />

        <SectionHead label="المادة" />
        <SubjectGrid
          subjects={stage.subjects}
          selected={subjectId}
          onSelect={setSubject}
        />

        <View style={styles.row2}>
          <View style={{ flex: 1 }}>
            <SectionHead label="الفصل" />
            <PillSelector items={TERMS} selected={termId} onSelect={setTerm} style={styles.pills} />
          </View>
        </View>

        <SectionHead label="مستوى الصعوبة" />
        <View style={styles.diffRow}>
          {DIFFICULTIES.map(d => (
            <TouchableOpacity
              key={d.id}
              style={[
                styles.diffChip,
                { borderColor: COLORS.border, backgroundColor: COLORS.white },
                diffId === d.id && { backgroundColor: d.bg, borderColor: d.color },
              ]}
              onPress={() => setDiff(d.id)}
              accessibilityRole="button"
              accessibilityState={{ selected: diffId === d.id }}
            >
              <Text style={[styles.diffTxt, diffId === d.id && { color: d.color, fontWeight: '700' }]}>
                {d.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <PrimaryBtn
          label="⭐ توليد الفرض بالذكاء الاصطناعي"
          onPress={handleGenerate}
          loading={loading}
          style={styles.genBtn}
        />

        <Card style={styles.infoCard}>
          <Text style={styles.infoTxt}>
            سيقوم الذكاء الاصطناعي بإنشاء فرض كامل يتوافق مع{' '}
            <Text style={styles.infoBold}>المنهاج الجزائري الرسمي</Text>
            {' '}لـ {grade?.label} {stage.name} في مادة {subject?.name}.
          </Text>
        </Card>

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { backgroundColor: COLORS.primaryDark, padding: 14, paddingTop: 16, paddingBottom: 20 },
  backRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: 4, marginBottom: 8 },
  backArrow: { color: 'rgba(255,255,255,0.6)', fontSize: 20 },
  backTxt: { color: 'rgba(255,255,255,0.6)', fontSize: 12 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: COLORS.white, textAlign: 'right' },
  headerSub: { fontSize: 12, color: '#9fc0d8', textAlign: 'right', marginTop: 2 },
  body: { padding: 16 },
  pills: { marginBottom: 16 },
  row2: { flexDirection: 'row-reverse', gap: 12 },
  diffRow: { flexDirection: 'row-reverse', gap: 8, marginBottom: 20 },
  diffChip: { flex: 1, borderRadius: RADIUS.md, borderWidth: 0.5, padding: 10, alignItems: 'center' },
  diffTxt: { fontSize: 13, color: COLORS.textSub },
  genBtn: { marginBottom: 16 },
  infoCard: { backgroundColor: COLORS.primaryBg, borderColor: COLORS.primary },
  infoTxt: { fontSize: 13, color: COLORS.textMid, textAlign: 'right', lineHeight: 20 },
  infoBold: { fontWeight: '700', color: COLORS.primaryDark },
});
