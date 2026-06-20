import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  TouchableOpacity, Alert, Share,
} from 'react-native';
import Print from 'react-native-print';
import { COLORS, RADIUS, SHADOW } from '../constants/theme';
import { Card, Badge, PrimaryBtn, SectionHead } from '../components/UI';
import { solveExam } from '../services/aiService';
import { saveExam } from '../services/storageService';

const MODES = [
  { id: 'both',  label: 'الفرض والحل' },
  { id: 'exam',  label: 'الفرض فقط' },
  { id: 'sol',   label: 'الحل فقط' },
];

export default function ExamResultScreen({ navigation, route }) {
  const { exam, isTest } = route.params;
  const [solution,   setSolution]   = useState(route.params.solution || null);
  const [solving,    setSolving]    = useState(false);
  const [printMode,  setPrintMode]  = useState('both');  // both | exam | sol
  const [viewMode,   setViewMode]   = useState('both');

  async function handleSolve() {
    setSolving(true);
    try {
      const sol = await solveExam(exam);
      setSolution(sol);
      await saveExam(exam, sol);
    } catch (e) {
      Alert.alert('خطأ', 'تعذّر توليد الحل. تحقق من اتصالك.');
    } finally {
      setSolving(false);
    }
  }

  async function handlePrint() {
    const html = buildPrintHTML(exam, solution, printMode);
    await Print.print({ html });
  }

  async function handleShare() {
    const text = buildShareText(exam, solution, printMode);
    await Share.share({ message: text, title: exam.title });
  }

  function buildPrintHTML(exam, sol, mode) {
    const showExam = mode !== 'sol';
    const showSol  = mode !== 'exam' && sol;

    const questionsHTML = exam.questions?.map((q, i) => {
      const s = sol?.solutions?.find(x => x.questionId === q.id);
      return `
        <div style="margin-bottom:18px; border:1px solid #D0DCEA; border-radius:8px; padding:12px; page-break-inside:avoid;">
          ${showExam ? `
            <p style="font-weight:700; color:#1a3a5c; margin-bottom:6px;">
              السؤال ${i + 1} — (${q.points} نقاط)
            </p>
            <p style="line-height:1.7;">${q.question}</p>
            ${q.options ? q.options.map(o => `<p style="padding:4px 8px; background:#F4F7FA; border-radius:4px; margin:4px 0;">${o}</p>`).join('') : ''}
          ` : ''}
          ${showSol && s ? `
            <div style="margin-top:10px; background:#EEEDFE; border-right:3px solid #534AB7; padding:10px; border-radius:6px;">
              <p style="font-weight:700; color:#534AB7; margin-bottom:4px;">✦ الحل</p>
              <p style="color:#26215C; line-height:1.7;">${s.answer}</p>
            </div>
          ` : ''}
        </div>
      `;
    }).join('') || '';

    return `
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="UTF-8"/>
        <style>
          body { font-family: Arial, sans-serif; direction: rtl; padding: 24px; color: #1a3a5c; }
          .header { background: #1a3a5c; color: white; padding: 16px; border-radius: 8px; margin-bottom: 20px; }
          h1 { margin: 0 0 4px; font-size: 20px; }
          .meta { font-size: 13px; opacity: 0.8; }
          .stats { display: flex; gap: 16px; margin-bottom: 20px; }
          .stat { background: #F4F7FA; border-radius: 6px; padding: 8px 14px; text-align: center; }
          .stat-v { font-size: 18px; font-weight: 700; }
          .stat-l { font-size: 11px; color: #7a9ab8; }
          .footer { text-align: center; font-size: 11px; color: #9ab0c4; margin-top: 24px; border-top: 1px solid #D0DCEA; padding-top: 12px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>${exam.title || `فرض في ${exam.subject}`}</h1>
          <div class="meta">${exam.grade || ''} · ${exam.term || ''} · المدة: ${exam.duration || '45 دقيقة'}</div>
        </div>
        <div class="stats">
          <div class="stat"><div class="stat-v">${exam.questions?.length || 0}</div><div class="stat-l">سؤال</div></div>
          <div class="stat"><div class="stat-v">${exam.totalPoints || 20}</div><div class="stat-l">نقطة</div></div>
          <div class="stat"><div class="stat-v">${exam.duration || '45د'}</div><div class="stat-l">مدة</div></div>
        </div>
        ${questionsHTML}
        <div class="footer">نجاحي — منصة المراجعة الجزائرية · najahi.app</div>
      </body>
      </html>
    `;
  }

  function buildShareText(exam, sol, mode) {
    let text = `📚 ${exam.title || exam.subject}\n`;
    text += `${exam.grade || ''} · ${exam.term || ''}\n\n`;
    if (mode !== 'sol') {
      exam.questions?.forEach((q, i) => {
        text += `س${i + 1}: ${q.question}\n\n`;
      });
    }
    if (mode !== 'exam' && sol) {
      text += '--- الحل ---\n';
      sol.solutions?.forEach((s, i) => {
        text += `ج${i + 1}: ${s.answer}\n\n`;
      });
    }
    text += '\n🌟 من تطبيق نجاحي';
    return text;
  }

  const showExam = viewMode !== 'sol';
  const showSol  = viewMode !== 'exam' && solution;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backRow}>
          <Text style={styles.backArrow}>‹</Text>
          <Text style={styles.backTxt}>رجوع</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {isTest ? 'نتيجة الاختبار' : 'الفرض'}
        </Text>
        <Text style={styles.headerSub}>{exam.subject} — {exam.grade}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>

        {/* Score banner */}
        <View style={styles.scoreBanner}>
          <View>
            <Text style={styles.scoreMain}>{exam.totalPoints || 20} <Text style={styles.scoreSub}>/ 20</Text></Text>
            <Text style={styles.scoreLbl}>نقطة إجمالية</Text>
          </View>
          <View style={styles.starsRow}>
            {[1,2,3,4,5].map(i => (
              <Text key={i} style={[styles.star, i <= 4 && styles.starFilled]}>★</Text>
            ))}
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { v: exam.questions?.length || 0, l: 'سؤال' },
            { v: exam.duration || '45د',       l: 'مدة' },
            { v: exam.term || 'الفصل',         l: 'الفصل' },
          ].map(s => (
            <View key={s.l} style={styles.statCard}>
              <Text style={styles.statVal}>{s.v}</Text>
              <Text style={styles.statLbl}>{s.l}</Text>
            </View>
          ))}
        </View>

        {/* View mode toggle */}
        <View style={styles.toggleRow}>
          {MODES.map(m => (
            <TouchableOpacity
              key={m.id}
              style={[styles.toggleBtn, viewMode === m.id && styles.toggleBtnActive]}
              onPress={() => setViewMode(m.id)}
            >
              <Text style={[styles.toggleTxt, viewMode === m.id && styles.toggleTxtActive]}>
                {m.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Questions */}
        <SectionHead label="الأسئلة" badge={solution ? 'حل AI' : null} />
        {exam.questions?.map((q, i) => {
          const sol = solution?.solutions?.find(s => s.questionId === q.id);
          return (
            <Card key={q.id} style={styles.qCard}>
              <View style={styles.qHeader}>
                <Text style={styles.qNum}>السؤال {i + 1}</Text>
                <Badge label={`${q.points} ن`} color={COLORS.primary} bg={COLORS.primaryBg} />
              </View>

              {showExam && (
                <View style={styles.qTextBox}>
                  <Text style={styles.qText}>{q.question}</Text>
                  {q.options?.map((opt, oi) => (
                    <View
                      key={oi}
                      style={[styles.optRow, oi === q.correctAnswer && styles.optCorrect]}
                    >
                      <Text style={[styles.optTxt, oi === q.correctAnswer && styles.optTxtCorrect]}>
                        {opt}
                      </Text>
                    </View>
                  ))}
                </View>
              )}

              {showSol && sol && (
                <View style={styles.aiAnswer}>
                  <View style={styles.aiHd}>
                    <Text style={styles.aiDot}>✦</Text>
                    <Text style={styles.aiLbl}>الحل بالذكاء الاصطناعي</Text>
                  </View>
                  <Text style={styles.aiTxt}>{sol.answer}</Text>
                  {sol.note && <Text style={styles.aiNote}>{sol.note}</Text>}
                </View>
              )}
            </Card>
          );
        })}

        {/* Solve button */}
        {!solution && (
          <PrimaryBtn
            label="⭐ حل الفرض بالذكاء الاصطناعي"
            onPress={handleSolve}
            loading={solving}
            style={styles.solveBtn}
          />
        )}

        {/* Print section */}
        <Card style={styles.printCard}>
          <Text style={styles.printHd}>خيارات الطباعة</Text>
          <View style={styles.printModes}>
            {[
              { id: 'both', label: 'مع الحل',    sub: 'للأستاذ' },
              { id: 'exam', label: 'بدون حل',    sub: 'للتلميذ' },
            ].map(m => (
              <TouchableOpacity
                key={m.id}
                style={[styles.printOpt, printMode === m.id && styles.printOptActive]}
                onPress={() => setPrintMode(m.id)}
              >
                <Text style={styles.printOptLabel}>{m.label}</Text>
                <Text style={styles.printOptSub}>{m.sub}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <PrimaryBtn label="🖨️ طباعة PDF" onPress={handlePrint} style={{ marginBottom: 8 }} />

          <View style={styles.shareRow}>
            {[
              { label: '💾 حفظ',      fn: () => saveExam(exam, solution) },
              { label: '📤 واتساب',   fn: handleShare },
              { label: '↗ مشاركة',   fn: handleShare },
            ].map(btn => (
              <TouchableOpacity key={btn.label} style={styles.shareBtn} onPress={btn.fn}>
                <Text style={styles.shareTxt}>{btn.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        <TouchableOpacity
          style={styles.regenBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.regenTxt}>🔄 توليد فرض جديد في نفس المادة</Text>
        </TouchableOpacity>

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

  scoreBanner: {
    backgroundColor: COLORS.gold, borderRadius: RADIUS.lg,
    padding: 16, flexDirection: 'row-reverse',
    justifyContent: 'space-between', alignItems: 'center',
    marginBottom: 10, ...SHADOW.card,
  },
  scoreMain: { fontSize: 32, fontWeight: '700', color: COLORS.primaryDark },
  scoreSub: { fontSize: 16, color: COLORS.goldDark },
  scoreLbl: { fontSize: 11, color: COLORS.goldDark, marginTop: 2 },
  starsRow: { flexDirection: 'row-reverse', gap: 2 },
  star: { fontSize: 20, color: 'rgba(26,58,92,0.2)' },
  starFilled: { color: COLORS.primaryDark },

  statsRow: { flexDirection: 'row-reverse', gap: 8, marginBottom: 14 },
  statCard: {
    flex: 1, backgroundColor: COLORS.white, borderRadius: RADIUS.lg,
    padding: 10, alignItems: 'center', borderWidth: 0.5, borderColor: COLORS.border,
  },
  statVal: { fontSize: 16, fontWeight: '700', color: COLORS.primaryDark },
  statLbl: { fontSize: 10, color: COLORS.textMuted, marginTop: 2 },

  toggleRow: { flexDirection: 'row-reverse', gap: 6, marginBottom: 14 },
  toggleBtn: {
    flex: 1, paddingVertical: 7, borderRadius: RADIUS.md,
    borderWidth: 0.5, borderColor: COLORS.border,
    backgroundColor: COLORS.white, alignItems: 'center',
  },
  toggleBtnActive: { backgroundColor: COLORS.primaryDark, borderColor: COLORS.primaryDark },
  toggleTxt: { fontSize: 11, color: COLORS.textSub },
  toggleTxtActive: { color: COLORS.white, fontWeight: '700' },

  qCard: { marginBottom: 10 },
  qHeader: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  qNum: { fontSize: 12, fontWeight: '700', color: COLORS.primaryDark },
  qTextBox: { backgroundColor: COLORS.bg, borderRadius: RADIUS.md, padding: 10, marginBottom: 6 },
  qText: { fontSize: 13, color: COLORS.textMid, lineHeight: 20, textAlign: 'right' },
  optRow: { padding: 6, borderRadius: RADIUS.sm, marginTop: 4, backgroundColor: COLORS.white, borderWidth: 0.5, borderColor: COLORS.border },
  optCorrect: { backgroundColor: COLORS.successBg, borderColor: COLORS.success },
  optTxt: { fontSize: 12, color: COLORS.textMid, textAlign: 'right' },
  optTxtCorrect: { color: COLORS.success, fontWeight: '700' },

  aiAnswer: {
    backgroundColor: COLORS.purpleLight, borderRadius: RADIUS.md,
    padding: 10, borderRightWidth: 3, borderRightColor: COLORS.purple, marginTop: 6,
  },
  aiHd: { flexDirection: 'row-reverse', alignItems: 'center', gap: 6, marginBottom: 4 },
  aiDot: { color: COLORS.purple, fontSize: 14 },
  aiLbl: { fontSize: 11, fontWeight: '700', color: COLORS.purpleDark || COLORS.purple },
  aiTxt: { fontSize: 12, color: '#26215C', lineHeight: 18, textAlign: 'right' },
  aiNote: { fontSize: 11, color: COLORS.purple, marginTop: 6, fontStyle: 'italic', textAlign: 'right' },

  solveBtn: { marginBottom: 14 },

  printCard: { marginBottom: 10 },
  printHd: { fontSize: 13, fontWeight: '700', color: COLORS.text, textAlign: 'right', marginBottom: 10 },
  printModes: { flexDirection: 'row-reverse', gap: 8, marginBottom: 12 },
  printOpt: {
    flex: 1, borderRadius: RADIUS.md, padding: 10,
    borderWidth: 0.5, borderColor: COLORS.border,
    backgroundColor: COLORS.white, alignItems: 'center',
  },
  printOptActive: { borderColor: COLORS.primaryDark, backgroundColor: COLORS.primaryBg },
  printOptLabel: { fontSize: 12, fontWeight: '700', color: COLORS.primaryDark },
  printOptSub: { fontSize: 10, color: COLORS.textMuted, marginTop: 2 },

  shareRow: { flexDirection: 'row-reverse', gap: 8, marginTop: 6 },
  shareBtn: {
    flex: 1, backgroundColor: COLORS.bg, borderRadius: RADIUS.md,
    padding: 8, alignItems: 'center', borderWidth: 0.5, borderColor: COLORS.border,
  },
  shareTxt: { fontSize: 11, color: COLORS.textSub },

  regenBtn: {
    borderWidth: 1.5, borderColor: COLORS.primaryDark, borderRadius: RADIUS.lg,
    padding: 14, alignItems: 'center', marginBottom: 8,
  },
  regenTxt: { fontSize: 13, color: COLORS.primaryDark, fontWeight: '700' },
});
