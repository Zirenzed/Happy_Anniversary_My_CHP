// All words live here. Presentation lives in scenes/ and components/.

export const gate = {
  mark: '17 · 05 · 23',
  title1: 'Our story,',
  title2: 'just for us.',
  blurb: 'A little film about the moments, memories, and everything in between.',
  label: 'ENTER OUR PRIVATE ACCESS CODE',
  placeholder: 'DDMMYYYY',
  button: 'Enter our story',
  error: 'That doesn’t seem to be the right code. Try again.',
  foot: 'A STORY THAT BEGAN ON 17 MAY 2023'
};

export const scenes = {
  opening: {
    kicker: 'SCENE 01 · THE OPENING',
    title: 'Every story has a beginning.',
    subtitle: 'Ours began on the seventeenth of May, 2023.',
    date: '17 MAY 2023',
    button: 'Begin the film'
  },
  beginning: {
    kicker: 'SCENE 02 · THE BEGINNING',
    title: 'The day our paths crossed.',
    date: '17 May 2023',
    body: [
      'วันหนึ่งที่กลายเป็นจุดเริ่มต้นของคำว่าเรา',
      'ไม่รู้เลยว่าเรื่องราวหลังจากวันนั้นจะพาเราไปเจออะไรบ้าง',
      'แต่เค้าดีใจนะ ที่วันนั้นมีคำว่าเราเกิดขึ้น'
    ]
  },
  moments: {
    kicker: 'SCENE 03 · LITTLE MOMENTS',
    title: 'The little things became everything.',
    subtitle: 'Not every beautiful moment needs a camera.',
    body: [
      'บางความทรงจำอาจไม่ได้อยู่ในรูปถ่าย',
      'แต่อยู่ในบทสนทนา เสียงหัวเราะ และช่วงเวลาธรรมดา ๆ',
      'ที่พอนึกย้อนกลับไป ก็ยังทำให้ยิ้มได้'
    ]
  },
  years: {
    kicker: 'SCENE 04 · THROUGH THE YEARS',
    title: 'Growing through every season.',
    subtitle: 'Every chapter taught us something.',
    body: [
      'ระหว่างทางอาจมีทั้งวันที่สดใสและวันที่ไม่ง่าย',
      'แต่ทุกช่วงเวลาล้วนเป็นส่วนหนึ่งของเรื่องราวนี้',
      'ขอบคุณที่มาเป็นส่วนหนึ่งของการเดินทางนะคะ'
    ]
  },
  letter: {
    kicker: 'SCENE 05 · A LETTER',
    title: 'There are things I want you to know.',
    subtitle: 'A letter, from me to you.',
    openHint: 'Tap the envelope to open it',
    closeLabel: 'Fold the letter',
    skipLabel: 'Show all',
    lines: [
      'ถึงชมพู่,',
      '',
      'ขอบคุณที่เข้ามาเป็นส่วนหนึ่งในชีวิตเค้านะ',
      'ขอบคุณสำหรับช่วงเวลาดี ๆ ความทรงจำ และเรื่องราวเล็ก ๆ ที่เราได้แบ่งปันกัน',
      '',
      'เค้าอาจไม่ได้พูดทุกอย่างออกไปได้เก่งเสมอ',
      'แต่เค้าอยากให้รู้ว่าเค้าเห็นคุณค่าของทุกเรื่องราวที่เรามี',
      'และทุกช่วงเวลาที่ได้ใช้ร่วมกัน',
      '',
      'ไม่ว่าข้างหน้าจะมีบทไหนหรืออะไรรออยู่',
      'เค้าก็หวังว่าเราจะยังได้สร้างความทรงจำดี ๆ เพิ่มขึ้นไปอีก',
      '',
      'ด้วยความรู้สึกดี ๆ เสมอ'
    ]
  },
  future: {
    kicker: 'SCENE 06 · THE NEXT CHAPTER',
    title: 'The best parts are still unwritten.',
    subtitle: 'A future with room for more memories.',
    body: [
      'เราอาจยังไม่รู้ว่าหนังสือหน้าถัดไปจะเป็นอย่างไร',
      'แต่ยังมีสถานที่ให้ไป เพลงให้ฟัง เรื่องให้หัวเราะ',
      'และความทรงจำอีกมากมายที่รอให้เราได้พบ'
    ]
  },
  final: {
    kicker: 'SCENE 07 · TO BE CONTINUED',
    title: 'To be continued.',
    subtitle: 'Happy anniversary, Chompoo.',
    body: [
      'สุขสันต์วันครบรอบนะคะ',
      'ขอบคุณสำหรับเรื่องราวตั้งแต่ 17 May 2023 จนถึงวันนี้'
    ],
    english: ['Our story isn’t finished yet.', 'There’s still so much more to come.'],
    date: '17 MAY 2023',
    tagline: 'And the story continues…',
    replay: 'Watch our story again'
  }
};

// ─── Gallery (Scene 03) ───────────────────────────────────────────
// `image` = base name of a file in src/assets/images (see images.js).
// Placeholder captions are clearly marked. Replace with your real ones.
export const gallery = [
  { image: 'gallery-1', caption: '' },
  { image: 'gallery-2', caption: '' },
  { image: 'gallery-3', caption: '' },
  { image: 'gallery-4', caption: '' },
  { image: 'gallery-5', caption: '' },
  { image: 'gallery-6', caption: '' }
];

// ─── Timeline (Scene 04) — all editable ────────────────────────────
// No real events are invented. Every item below is a marked placeholder.
export const timeline = [
  { date: '17 May 2023', title: 'Where it began', text: 'The day our paths crossed.', image: 'timeline-1' },
  { date: 'The Day of หมูกระทะ', title: 'Where it belong', text: 'เธอน่ารักเท่าหมูกระทะะ', image: 'timeline-2' },
  { date: 'My Little Princess', title: 'Where it become', text: 'เจ้าชายน้อยกับเธอ น่ารักสุดๆ', image: 'timeline-3' },
  { date: 'Happy Birthday My Princess', title: 'Where it will be', text: 'วันเกิดเธอปีนี้ เค้าพาเธอไปเป็นเจ้าหญิงได้แล้วนะ', image: 'timeline-4' }
];
