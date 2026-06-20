import React from 'react';
import {
  View, Text, TouchableOpacity, ActivityIndicator,
  StyleSheet, ScrollView,
} from 'react-native';
import { COLORS, RADIUS, SHADOW } from '../constants/theme';

// ========== Header ==========
export function Header({ title, subtitle, onBack, rightElement, dark = true }) {
  return (
    <View style={[styles.header, { backgroundColor: dark ? COLORS.primaryDark : COLORS.white }]}>
      {onBack && (
        <TouchableOpacity onPress={onBack} style={styles.backBtn} accessibilityLabel="رجوع">
          <Text style={styles.backArrow}>‹</Text>
          <Text style={styles.backTxt}>رجوع</Text>
        </TouchableOpacity>
      )}
      <Text style={[styles.headerTitle, { color: dark ? COLORS.white : COLORS.text }]}>{title}</Text>
      {subtitle ? <Text style={styles.headerSub}>{subtitle}</Text> : null}
      {rightElement}
    </View>
  );
}

// ========== Pill selector ==========
export function PillSelector({ items, selected, onSelect, style }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={style}>
      <View style={styles.pillRow}>
        {items.map(item => {
          const active = selected === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.pill, active && styles.pillActive]}
              onPress={() => onSelect(item.id)}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
            >
              <Text style={[styles.pillTxt, active && styles.pillTxtActive]}>
                {item.label || item.short || item.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

// ========== Subject grid ==========
export function SubjectGrid({ subjects, selected, onSelect }) {
  return (
    <View style={styles.subjGrid}>
      {subjects.map(s => {
        const active = selected === s.id;
        return (
          <TouchableOpacity
            key={s.id}
            style={[styles.subjChip, active && styles.subjChipActive]}
            onPress={() => onSelect(s.id)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
          >
            <Text style={[styles.subjTxt, active && styles.subjTxtActive]}>{s.name}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// ========== Primary button ==========
export function PrimaryBtn({ label, onPress, loading, gold, disabled, style }) {
  return (
    <TouchableOpacity
      style={[
        styles.primaryBtn,
        gold && { backgroundColor: COLORS.gold },
        disabled && { opacity: 0.5 },
        style,
      ]}
      onPress={onPress}
      disabled={loading || disabled}
      accessibilityRole="button"
    >
      {loading
        ? <ActivityIndicator color={gold ? COLORS.primaryDark : COLORS.white} />
        : <Text style={[styles.primaryBtnTxt, gold && { color: COLORS.primaryDark }]}>{label}</Text>
      }
    </TouchableOpacity>
  );
}

// ========== Card ==========
export function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

// ========== Section heading ==========
export function SectionHead({ label, badge }) {
  return (
    <View style={styles.secRow}>
      <Text style={styles.secHd}>{label}</Text>
      {badge && (
        <View style={styles.aiBadge}>
          <Text style={styles.aiBadgeTxt}>{badge}</Text>
        </View>
      )}
    </View>
  );
}

// ========== Badge ==========
export function Badge({ label, color = COLORS.primary, bg = COLORS.primaryBg }) {
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.badgeTxt, { color }]}>{label}</Text>
    </View>
  );
}

// ========== Empty state ==========
export function EmptyState({ title, subtitle, action, onAction }) {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyIcon}>📂</Text>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptySub}>{subtitle}</Text>
      {action && (
        <TouchableOpacity style={styles.emptyBtn} onPress={onAction}>
          <Text style={styles.emptyBtnTxt}>{action}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  // Header
  header: { padding: 14, paddingTop: 16, paddingBottom: 18 },
  backBtn: { flexDirection: 'row-reverse', alignItems: 'center', gap: 4, marginBottom: 8 },
  backArrow: { color: 'rgba(255,255,255,0.6)', fontSize: 20, lineHeight: 20 },
  backTxt: { color: 'rgba(255,255,255,0.6)', fontSize: 12 },
  headerTitle: { fontSize: 18, fontWeight: '700', textAlign: 'right' },
  headerSub: { fontSize: 12, color: '#9fc0d8', textAlign: 'right', marginTop: 2 },

  // Pills
  pillRow: { flexDirection: 'row-reverse', gap: 6, paddingHorizontal: 2 },
  pill: {
    paddingHorizontal: 14, paddingVertical: 6,
    borderRadius: 20, borderWidth: 0.5,
    borderColor: COLORS.border, backgroundColor: COLORS.white,
  },
  pillActive: { backgroundColor: COLORS.primaryDark, borderColor: COLORS.primaryDark },
  pillTxt: { fontSize: 13, color: COLORS.textSub },
  pillTxtActive: { color: COLORS.white, fontWeight: '600' },

  // Subject grid
  subjGrid: { flexDirection: 'row-reverse', flexWrap: 'wrap', gap: 8 },
  subjChip: {
    paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: RADIUS.md, borderWidth: 0.5,
    borderColor: COLORS.border, backgroundColor: COLORS.white,
  },
  subjChipActive: { backgroundColor: COLORS.primaryBg, borderColor: COLORS.primaryDark },
  subjTxt: { fontSize: 13, color: COLORS.textMid },
  subjTxtActive: { color: COLORS.primaryDark, fontWeight: '700' },

  // Button
  primaryBtn: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: RADIUS.lg, padding: 14,
    alignItems: 'center', justifyContent: 'center',
  },
  primaryBtnTxt: { color: COLORS.white, fontSize: 15, fontWeight: '700' },

  // Card
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: 14,
    borderWidth: 0.5,
    borderColor: COLORS.border,
    ...SHADOW.card,
  },

  // Section head
  secRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: 8, marginBottom: 8 },
  secHd: { fontSize: 13, fontWeight: '700', color: COLORS.text },
  aiBadge: { backgroundColor: COLORS.purple, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2 },
  aiBadgeTxt: { color: COLORS.white, fontSize: 10, fontWeight: '600' },

  // Badge
  badge: { borderRadius: 10, paddingHorizontal: 10, paddingVertical: 3 },
  badgeTxt: { fontSize: 11, fontWeight: '600' },

  // Empty
  empty: { alignItems: 'center', paddingVertical: 48, paddingHorizontal: 24 },
  emptyIcon: { fontSize: 40, marginBottom: 12 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: COLORS.text, marginBottom: 6, textAlign: 'center' },
  emptySub: { fontSize: 13, color: COLORS.textMuted, textAlign: 'center', lineHeight: 20 },
  emptyBtn: {
    marginTop: 16, backgroundColor: COLORS.primaryDark,
    borderRadius: RADIUS.lg, paddingHorizontal: 24, paddingVertical: 10,
  },
  emptyBtnTxt: { color: COLORS.white, fontWeight: '700', fontSize: 14 },
});
