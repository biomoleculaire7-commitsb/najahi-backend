export const STAGES = [
  {
    id: 'primary',
    name: 'ابتدائي',
    color: '#1a3a5c',
    bgColor: '#E8F0FB',
    grades: ['1','2','3','4','5'].map(n => ({ id: `p${n}`, label: `السنة ${n}`, short: n })),
    subjects: [
      { id: 'arabic',  name: 'اللغة العربية' },
      { id: 'math',    name: 'الرياضيات' },
      { id: 'science', name: 'العلوم' },
      { id: 'french',  name: 'اللغة الفرنسية' },
      { id: 'history', name: 'التاريخ والجغرافيا' },
      { id: 'islamic', name: 'التربية الإسلامية' },
      { id: 'civic',   name: 'التربية المدنية' },
    ],
  },
  {
    id: 'middle',
    name: 'متوسط',
    color: '#2557A7',
    bgColor: '#E8F0FB',
    grades: ['1','2','3','4'].map(n => ({ id: `m${n}`, label: `السنة ${n} م`, short: `${n}م` })),
    subjects: [
      { id: 'arabic',  name: 'اللغة العربية' },
      { id: 'math',    name: 'الرياضيات' },
      { id: 'physics', name: 'الفيزياء' },
      { id: 'science', name: 'العلوم الطبيعية' },
      { id: 'history', name: 'التاريخ والجغرافيا' },
      { id: 'french',  name: 'اللغة الفرنسية' },
      { id: 'english', name: 'اللغة الإنجليزية' },
      { id: 'islamic', name: 'التربية الإسلامية' },
    ],
  },
  {
    id: 'high',
    name: 'ثانوي',
    color: '#854F0B',
    bgColor: '#FFF3C4',
    grades: [
      { id: 'h1', label: 'السنة 1 ث',  short: '1ث' },
      { id: 'h2', label: 'السنة 2 ث',  short: '2ث' },
      { id: 'h3', label: 'بكالوريا',   short: 'باك' },
    ],
    subjects: [
      { id: 'arabic',     name: 'اللغة العربية' },
      { id: 'math',       name: 'الرياضيات' },
      { id: 'physics',    name: 'الفيزياء' },
      { id: 'chemistry',  name: 'الكيمياء' },
      { id: 'science',    name: 'العلوم الطبيعية' },
      { id: 'history',    name: 'التاريخ والجغرافيا' },
      { id: 'french',     name: 'اللغة الفرنسية' },
      { id: 'english',    name: 'اللغة الإنجليزية' },
      { id: 'philosophy', name: 'الفلسفة' },
    ],
  },
];

export const TERMS = [
  { id: 't1', label: 'الفصل 1' },
  { id: 't2', label: 'الفصل 2' },
  { id: 't3', label: 'الفصل 3' },
];

export const DIFFICULTIES = [
  { id: 'easy',   label: 'سهل',   color: '#0F6E56', bg: '#E8F5EE' },
  { id: 'medium', label: 'متوسط', color: '#BA7517', bg: '#FFF3C4' },
  { id: 'hard',   label: 'صعب',   color: '#A32D2D', bg: '#FCEAEA' },
];

export const EXAM_TYPES = [
  { id: 'mcq',  label: 'اختيار متعدد', sub: 'MCQ',   color: '#534AB7', bg: '#EEEDFE' },
  { id: 'open', label: 'إجابة مفتوحة', sub: 'مقالي', color: '#0F6E56', bg: '#E8F5EE' },
];

export const SOURCES = [
  { id: 'dzxamen',  label: 'dzxamen.com',  url: 'https://www.dzxamen.com' },
  { id: 'eddirasa', label: 'eddirasa.com', url: 'https://www.eddirasa.com' },
  { id: 'dzschool', label: 'dzschool.net', url: 'https://www.dzschool.net' },
];
