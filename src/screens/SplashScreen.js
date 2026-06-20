import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, StatusBar } from 'react-native';
import { COLORS } from '../constants/theme';

export default function SplashScreen({ navigation }) {
  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const barAnim   = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, tension: 60, friction: 8, useNativeDriver: true }),
    ]).start(() => {
      Animated.timing(barAnim, { toValue: 1, duration: 1200, useNativeDriver: false }).start();
      setTimeout(() => navigation.replace('Home'), 2500);
    });
  }, []);

  const barWidth = barAnim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryDark} />
      <Animated.View style={[styles.logoWrap, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
        <View style={styles.logoBox}>
          <Text style={styles.star}>★</Text>
        </View>
        <Text style={styles.name}>نجاحي</Text>
        <Text style={styles.nameEn}>N A J A H I</Text>
        <Text style={styles.tagline}>منصة المراجعة الجزائرية</Text>
      </Animated.View>

      <View style={styles.loaderWrap}>
        <View style={styles.loaderBg}>
          <Animated.View style={[styles.loaderFill, { width: barWidth }]} />
        </View>
      </View>

      <Text style={styles.version}>v1.0.0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrap: { alignItems: 'center' },
  logoBox: {
    width: 80, height: 80,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  star: { fontSize: 40, color: COLORS.gold },
  name: { fontSize: 40, fontWeight: '700', color: COLORS.white, marginBottom: 4 },
  nameEn: { fontSize: 13, color: '#9fc0d8', letterSpacing: 4, marginBottom: 10 },
  tagline: { fontSize: 14, color: 'rgba(255,255,255,0.5)' },
  loaderWrap: { position: 'absolute', bottom: 100, width: '40%' },
  loaderBg: { height: 3, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 2, overflow: 'hidden' },
  loaderFill: { height: '100%', backgroundColor: COLORS.gold, borderRadius: 2 },
  version: { position: 'absolute', bottom: 30, color: 'rgba(255,255,255,0.25)', fontSize: 12 },
});
