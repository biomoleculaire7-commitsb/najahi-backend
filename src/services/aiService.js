import axios from 'axios';

// ضع مفتاحك في ملف .env
const CLAUDE_API_KEY = process.env.ANTHROPIC_API_KEY || 'YOUR_API_KEY';
const API_URL = 'https://api.anthropic.com/v1/messages';

const claudeClient = axios.create({
  baseURL: API_URL,
  headers: {
    'x-api-key': CLAUDE_API_KEY,
    'anthropic-version': '2023-06-01',
    'content-type': 'application/json',
  },
});

// ========== توليد فرض ==========
export async function generateExam({ stage, grade, subject, term, difficulty }) {
  const prompt = `أنت أستاذ خبير في المناهج الجزائرية.
قم بإنشاء فرض مدرسي كامل باللغة العربية للمعطيات التالية:
- المرحلة: ${stage}
- السنة: ${grade}
- المادة: ${subject}
- الفصل: ${term}
- مستوى الصعوبة: ${difficulty}

قواعد:
- اكتب من 3 إلى 5 أسئلة متنوعة
- كل سؤال له نقطة محددة والمجموع 20
- ابدأ بسؤال سهل ثم تدرّج في الصعوبة
- اتبع المنهاج الجزائري الرسمي
- أجب بصيغة JSON فقط بهذا الشكل:
{
  "title": "عنوان الفرض",
  "subject": "${subject}",
  "grade": "${grade}",
  "term": "${term}",
  "totalPoints": 20,
  "duration": "45 دقيقة",
  "questions": [
    {
      "id": 1,
      "type": "comprehension|grammar|math|fill|write",
      "question": "نص السؤال",
      "points": 5,
      "hint": "تلميح للإجابة"
    }
  ]
}`;

  const response = await claudeClient.post('', {
    model: 'claude-sonnet-4-6',
    max_tokens: 2000,
    messages: [{ role: 'user', content: prompt }],
  });

  const text = response.data.content[0].text;
  const clean = text.replace(/```json|```/g, '').trim();
  return JSON.parse(clean);
}

// ========== توليد اختبار ==========
export async function generateTest({ stage, grade, subject, examType, questionCount, duration }) {
  const prompt = `أنت أستاذ خبير في المناهج الجزائرية.
قم بإنشاء اختبار من نوع ${examType === 'mcq' ? 'اختيار متعدد (MCQ)' : 'إجابة مفتوحة'} للمعطيات التالية:
- المرحلة: ${stage}
- السنة: ${grade}
- المادة: ${subject}
- عدد الأسئلة: ${questionCount}
- المدة: ${duration} دقيقة

${examType === 'mcq' ? `كل سؤال له 4 خيارات (أ، ب، ج، د) وإجابة واحدة صحيحة.` : `كل سؤال مقالي واضح ومحدد.`}

أجب بصيغة JSON فقط:
{
  "title": "عنوان الاختبار",
  "type": "${examType}",
  "subject": "${subject}",
  "grade": "${grade}",
  "duration": ${duration},
  "totalPoints": 20,
  "questions": [
    {
      "id": 1,
      "question": "نص السؤال",
      "points": 2,
      ${examType === 'mcq' ? `"options": ["أ) ...", "ب) ...", "ج) ...", "د) ..."],
      "correctAnswer": 1,` : `"expectedLength": "3-4 جمل",`}
      "explanation": "شرح الإجابة الصحيحة"
    }
  ]
}`;

  const response = await claudeClient.post('', {
    model: 'claude-sonnet-4-6',
    max_tokens: 3000,
    messages: [{ role: 'user', content: prompt }],
  });

  const text = response.data.content[0].text;
  const clean = text.replace(/```json|```/g, '').trim();
  return JSON.parse(clean);
}

// ========== حل الفرض بالذكاء الاصطناعي ==========
export async function solveExam(exam) {
  const questionsText = exam.questions
    .map((q, i) => `السؤال ${i + 1} (${q.points} نقاط): ${q.question}`)
    .join('\n\n');

  const prompt = `أنت مصحح خبير في المناهج الجزائرية.
قدّم حلاً نموذجياً كاملاً لهذا الفرض:

المادة: ${exam.subject} — السنة: ${exam.grade}

${questionsText}

أجب بصيغة JSON فقط:
{
  "solutions": [
    {
      "questionId": 1,
      "answer": "الإجابة الكاملة والمفصلة",
      "points": 5,
      "note": "ملاحظة للتلميذ إن وجدت"
    }
  ],
  "totalScore": 20,
  "teacherNote": "ملاحظة عامة للمصحح"
}`;

  const response = await claudeClient.post('', {
    model: 'claude-sonnet-4-6',
    max_tokens: 2000,
    messages: [{ role: 'user', content: prompt }],
  });

  const text = response.data.content[0].text;
  const clean = text.replace(/```json|```/g, '').trim();
  return JSON.parse(clean);
}

// ========== جلب مواضيع عبر Bright Data ==========
export async function fetchFromSource({ sourceUrl, stage, grade, subject }) {
  // هذا يُستدعى من الباكند فقط — لا تضع بيانات Bright Data في التطبيق مباشرة
  const backendUrl = process.env.API_BASE_URL || 'https://your-backend.com';
  const response = await axios.post(`${backendUrl}/api/scrape`, {
    sourceUrl,
    stage,
    grade,
    subject,
  });
  return response.data;
}
