# نجاحي — Najahi 🌟
## منصة المراجعة للمدرسة الجزائرية

---

## 🗂️ هيكل المشروع

```
najahi/
├── App.js                          ← نقطة الدخول
├── package.json
├── .env.example                    ← انسخ إلى .env وضع مفاتيحك
└── src/
    ├── constants/
    │   ├── theme.js                ← الألوان والأنماط
    │   └── data.js                 ← المراحل والمواد والبيانات
    ├── services/
    │   ├── aiService.js            ← Claude API (توليد + حل)
    │   └── storageService.js       ← حفظ محلي
    ├── components/
    │   └── UI.js                   ← مكونات مشتركة
    ├── screens/
    │   ├── SplashScreen.js         ← شاشة الإطلاق
    │   ├── HomeScreen.js           ← الشاشة الرئيسية
    │   ├── GenerateExamScreen.js   ← توليد فرض
    │   ├── GenerateTestScreen.js   ← توليد اختبار
    │   ├── ExamResultScreen.js     ← نتيجة + حل + طباعة
    │   └── SavedAndFetchScreens.js ← المحفوظات + الجلب
    └── navigation/
        └── AppNavigator.js         ← إعداد التنقل
```

---

## ⚙️ إعداد البيئة

### 1. المتطلبات
- Node.js 18+
- React Native CLI
- Android Studio (لـ Android) أو Xcode (لـ iOS)

### 2. التثبيت
```bash
npm install
cd android && ./gradlew clean && cd ..
```

### 3. ملف .env
انسخ `.env.example` إلى `.env` وضع مفاتيحك:
```
ANTHROPIC_API_KEY=sk-ant-...
BRIGHTDATA_USER=hl_xxxxxxxx-zone-dzexamen
BRIGHTDATA_PASS=xxxxxxxxxx
API_BASE_URL=https://your-backend.com
```

### 4. تشغيل على Android
```bash
npx react-native run-android
```

---

## 🔑 الخدمات الخارجية

### Claude API (الذكاء الاصطناعي)
- توليد الفروض والاختبارات
- حل الفروض بالنموذج النموذجي
- الحصول على المفتاح: https://console.anthropic.com

### Bright Data (جلب المواضيع)
- يُستخدم في الباكند فقط — لا تضعه في التطبيق مباشرة
- endpoint: `POST /api/scrape` في الباكند
- لوحة التحكم: https://brightdata.com

### Google AdMob (الإعلانات)
- أضف App ID في `android/app/src/main/AndroidManifest.xml`
- `com.google.android.gms.ads.APPLICATION_ID`

---

## 📱 الشاشات

| الشاشة | الوصف |
|--------|-------|
| Splash | شاشة الإطلاق مع الأنيميشن |
| Home | الرئيسية — اختيار المرحلة والوصول السريع |
| GenerateExam | توليد فرض بالذكاء الاصطناعي |
| GenerateTest | توليد اختبار MCQ أو مقالي |
| ExamResult | عرض الفرض + الحل + الطباعة |
| SavedExams | المواضيع المحفوظة محلياً |
| FetchExams | جلب مواضيع من dzxamen وغيره |

---

## 🎨 الهوية البصرية

```
اللون الأساسي:  #1a3a5c (أزرق داكن)
اللون الذهبي:   #F5C842
الخط:           Cairo (Google Fonts)
الاتجاه:        RTL (عربي)
```

---

## 🚀 نشر على Play Store

1. `cd android && ./gradlew bundleRelease`
2. رفع ملف `.aab` على Google Play Console
3. ضع وصف التطبيق بالعربية والفرنسية
4. أيقونة 512×512 — شعار نجاحي الذهبي على أزرق داكن

---

## 💡 ملاحظات التطوير

- الذكاء الاصطناعي يتصل مباشرة من التطبيق في النسخة الأولى
- للنسخة الإنتاجية: انقل استدعاءات Claude API إلى باكند Node.js
- Bright Data لا يُستدعى أبداً من التطبيق — فقط من الباكند
- AsyncStorage للحفظ المحلي — Firebase للمزامنة المستقبلية

---

صُنع بـ ❤️ للتلاميذ الجزائريين
