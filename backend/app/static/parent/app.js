/* Parent app: plain JavaScript, no build step. Talks to /parent/* on the same server. */
(function () {
  "use strict";

  // ------------------------------------------------------------ text in both languages
  var T = {
    ur: {
      clinic: "کلینک",
      switchLang: "English",
      logout: "لاگ آؤٹ",
      loading: "لوڈ ہو رہا ہے...",
      back: "واپس",
      phoneTitle: "خوش آمدید",
      phoneIntro: "وہ موبائل نمبر لکھیں جو آپ نے کلینک میں دیا تھا۔ ہم اس پر 6 ہندسوں کا کوڈ بھیجیں گے۔",
      phoneLabel: "موبائل نمبر",
      sendCode: "کوڈ بھیجیں",
      codeTitle: "کوڈ لکھیں",
      codeIntro: "آپ کے نمبر پر 6 ہندسوں کا کوڈ بھیجا گیا ہے۔",
      codeLabel: "کوڈ",
      login: "لاگ ان",
      otherNumber: "دوسرا نمبر",
      noChildren: "آپ کے نمبر کے ساتھ کوئی بچہ درج نہیں۔ براہ مہربانی کلینک سے رابطہ کریں۔",
      hello: "السلام علیکم",
      emergencyLine: "ایمرجنسی؟",
      call1122: "1122 پر کال کریں",
      tileNow: "دورہ ابھی چل رہا ہے",
      tileNowSub: "ابھی کیا کریں",
      tileLog: "دورہ پڑا تھا",
      tileLogSub: "ڈاکٹر کو بتائیں",
      tileDoses: "آج کی دوائیاں",
      tileDosesSub: "دی یا نہیں دی",
      tileHelp: "سوال جواب",
      tileHelpSub: "ڈاکٹر کے جواب",
      tileSide: "کوئی اور مسئلہ",
      tileSideSub: "دوائی کا اثر",
      nowTitle: "دورہ ابھی چل رہا ہے",
      nowCall: "5 منٹ سے زیادہ ہو گئے؟ 1122 پر کال کریں",
      nowAfter: "دورہ ختم ہو جائے تو یہاں درج کریں",
      logTitle: "دورہ درج کریں",
      when: "کب ہوا؟",
      whenNow: "ابھی تھوڑی دیر پہلے",
      whenEarlier: "پہلے کسی وقت",
      whenPick: "تاریخ اور وقت",
      duration: "کتنی دیر چلا؟",
      dLt1: "1 منٹ سے کم",
      d1to2: "1 سے 2 منٹ",
      d2to5: "2 سے 5 منٹ",
      d5plus: "5 منٹ یا زیادہ",
      dUnknown: "پتہ نہیں",
      longHint: "اگر دورہ ابھی بھی چل رہا ہے تو فوراً 1122 پر کال کریں یا قریبی ایمرجنسی جائیں۔",
      unknownHint: "اندازہ لگانے کی کوشش کریں۔ اگر دورہ 5 منٹ یا اس سے زیادہ چلا ہو تو فوراً ایمرجنسی جائیں۔",
      kind: "کیسا تھا؟",
      kShaking: "جھٹکے",
      kStaring: "گم سم / گھورنا",
      kStiff: "جسم اکڑ گیا",
      kUnknown: "پتہ نہیں",
      fever: "بخار تھا؟",
      er: "ایمرجنسی گئے؟",
      yes: "ہاں",
      no: "نہیں",
      notes: "اور کچھ بتانا ہو (اختیاری)",
      save: "درج کریں",
      saving: "درج ہو رہا ہے...",
      chooseDuration: "براہ مہربانی بتائیں کہ دورہ کتنی دیر چلا۔",
      chooseTime: "براہ مہربانی تاریخ اور وقت لکھیں۔",
      savedTitle: "درج ہو گیا",
      savedBody: "ڈاکٹر صاحب اسے دیکھ لیں گے۔",
      alarmTitle: "فوراً ایمرجنسی جائیں",
      alarmOk: "ٹھیک ہے",
      home: "ہوم",
      dosesTitle: "آج کی دوائیاں",
      noMeds: "آج کے لیے کوئی دوائی درج نہیں۔",
      sTaken: "دی",
      sLate: "دیر سے دی",
      sMissed: "نہیں دی",
      sVomited: "الٹی ہو گئی",
      sNone: "ابھی درج نہیں",
      notYet: "ابھی وقت نہیں ہوا",
      helpTitle: "سوال جواب",
      helpIntro: "یہ جواب ڈاکٹر صاحب نے خود منظور کیے ہیں۔",
      noFaq: "ابھی کوئی جواب شامل نہیں کیا گیا۔",
      askTitle: "ڈاکٹر صاحب سے پوچھیں",
      askIntro: "اگر آپ کا سوال اوپر نہیں ہے تو یہاں لکھیں۔ جواب یہیں آئے گا۔ ایمرجنسی میں انتظار نہ کریں، 1122 پر کال کریں۔",
      askLabel: "آپ کا سوال",
      send: "بھیجیں",
      asked: "سوال بھیج دیا گیا۔",
      myQuestions: "آپ کے سوال",
      waiting: "جواب کا انتظار ہے",
      doctorSays: "ڈاکٹر:",
      sideTitle: "کوئی اور مسئلہ",
      sideIntro: "دوائی کے بعد جو تبدیلی دیکھیں وہ یہاں لکھیں، جیسے نیند، چڑچڑا پن، دانے۔",
      sideWhat: "کیا دیکھا؟",
      sideMed: "کس دوائی کے بعد؟ (اختیاری)",
      sideNoMed: "پتہ نہیں",
      sideDate: "کب سے؟",
      severity: "کتنا زیادہ؟",
      mild: "تھوڑا",
      moderate: "درمیانہ",
      severe: "بہت زیادہ",
      sideSaved: "درج ہو گیا۔ ڈاکٹر صاحب دیکھ لیں گے۔",
      sideUrgent: "اگر جلد پر دانے، منہ میں چھالے، آنکھیں پیلی، یا بار بار الٹی ہو تو آج ہی کلینک سے رابطہ کریں یا ایمرجنسی جائیں۔",
      error: "کچھ غلط ہو گیا۔ دوبارہ کوشش کریں۔",
      offline: "انٹرنیٹ یا سرور سے رابطہ نہیں ہو سکا۔",
      aiTitle: "اپنے الفاظ میں لکھیں",
      aiIntro: "جیسے: کل رات 3 منٹ دورہ پڑا، بخار بھی تھا۔ ہم فارم بھر دیں گے، آپ چیک کر کے محفوظ کریں۔",
      aiFill: "فارم بھریں",
      aiReading: "سمجھ رہے ہیں...",
      aiFilled: "ہم نے یہ سمجھا۔ نیچے چیک کریں اور ضرورت ہو تو بدلیں، پھر محفوظ کریں۔",
      aiMissing: "یہ نہیں سمجھ سکے، براہ مہربانی خود چنیں:",
      aiNotReport: "یہ دورے کی خبر نہیں لگتی۔ اگر سوال ہے تو 'سوال جواب' میں پوچھیں۔",
      aiRules: "(سادہ طریقے سے پڑھا گیا، AI استعمال نہیں ہوا)",
      fWhen: "کب",
      fDuration: "کتنی دیر",
      matchTitle: "شاید یہ آپ کا جواب ہے",
      matchNote: "یہ جواب ڈاکٹر صاحب کا منظور شدہ ہے۔",
      matchYes: "ہاں، جواب مل گیا",
      matchNo: "نہیں، ڈاکٹر سے پوچھیں",
      checking: "ڈھونڈ رہے ہیں...",
      generalLooking: "صحت کی معلومات میں ڈھونڈ رہے ہیں...",
      generalTitle: "انتظار کے دوران عام معلومات",
      generalNote: "یہ معلومات CDC، NHS اور NINDS کے صحت کے صفحات سے AI نے لکھی ہیں، ذرائع نیچے دیے گئے ہیں۔ یہ آپ کے ڈاکٹر کا جواب نہیں ہے۔",
      generalSources: "ذرائع",
      generalFirstAid: "جب تک مدد نہ پہنچے",
      generalSent: "آپ کا سوال ڈاکٹر صاحب کو بھی بھیج دیا گیا ہے۔ ان کا جواب نیچے آئے گا۔",
      tileSlip: "پرچی کی تصویر",
      tileSlipSub: "دوائیاں ڈاکٹر تک",
      slipTitle: "پرچی کی تصویر",
      slipIntro: "ڈاکٹر یا ہسپتال کی پرچی کی صاف تصویر لیں۔ ہم دوائیاں پڑھنے کی کوشش کریں گے، اور ڈاکٹر صاحب تصویر دیکھ کر منظور کریں گے۔",
      slipPick: "تصویر لیں یا چنیں",
      slipSending: "تصویر بھیج رہے ہیں...",
      slipRead: "ہم نے یہ دوائیاں پڑھیں:",
      slipUnclear: "صاف نہیں پڑھا گیا",
      slipConfirm: "ٹھیک ہے، ڈاکٹر کو بھیجیں",
      slipWrong: "کچھ غلط ہے، پھر بھی بھیجیں",
      slipSent: "بھیج دیا گیا۔ ڈاکٹر صاحب تصویر دیکھ کر منظور کریں گے۔",
      slipNone: "دوائیاں نہیں پڑھی جا سکیں۔ تصویر ڈاکٹر صاحب تک پہنچ گئی ہے۔",
      slipRecent: "پچھلی پرچیاں",
      stPending: "آپ کی تصدیق باقی",
      stConfirmed: "ڈاکٹر کے پاس",
      stVerified: "منظور",
      stRejected: "واپس",
      perDay: "دن میں",
      times: "بار",
      answerAlertTitle: "ڈاکٹر کا جواب آ گیا ہے",
      answerAlertBtn: "جواب دیکھیں",
      newOne: "نیا جواب",
      newMany: "نئے جواب",
      newLabel: "نیا",
      callShort: "کال کریں",
      theme: "رنگ",
      themeSystem: "فون کے مطابق",
      themeLight: "روشن",
      themeDark: "گہرا",
      dosesToday: "آج {total} میں سے {given} خوراکیں دی گئیں",
      dosesNone: "آج کوئی خوراک درج نہیں",
      retry: "دوبارہ کوشش کریں",
      askShort: "براہ مہربانی اپنا سوال لکھیں (کم از کم 3 حروف)۔",
      sideMissing: "براہ مہربانی لکھیں کہ کیا دیکھا۔",
      phoneMissing: "براہ مہربانی موبائل نمبر لکھیں۔",
      codeMissing: "براہ مہربانی 6 ہندسوں کا کوڈ لکھیں۔",
      secWhen: "کب اور کتنی دیر",
      secLook: "دورہ کیسا تھا",
      secAfter: "بخار اور ایمرجنسی",
      secNotes: "مزید تفصیل",
      secMed: "دوائی اور وقت",
    },
    en: {
      clinic: "Clinic",
      switchLang: "اردو",
      logout: "Log out",
      loading: "Loading...",
      back: "Back",
      phoneTitle: "Welcome",
      phoneIntro: "Enter the mobile number you gave the clinic. We will send a 6-digit code to it.",
      phoneLabel: "Mobile number",
      sendCode: "Send code",
      codeTitle: "Enter the code",
      codeIntro: "A 6-digit code has been sent to your number.",
      codeLabel: "Code",
      login: "Log in",
      otherNumber: "Use another number",
      noChildren: "No child is linked to your number. Please contact the clinic.",
      hello: "Hello",
      emergencyLine: "Emergency?",
      call1122: "Call 1122",
      tileNow: "Seizure happening now",
      tileNowSub: "What to do right now",
      tileLog: "There was a seizure",
      tileLogSub: "Tell the doctor",
      tileDoses: "Today's medicines",
      tileDosesSub: "Given or not",
      tileHelp: "Questions",
      tileHelpSub: "The doctor's answers",
      tileSide: "Another problem",
      tileSideSub: "Medicine side effects",
      nowTitle: "Seizure happening now",
      nowCall: "Longer than 5 minutes? Call 1122",
      nowAfter: "When it is over, record it here",
      logTitle: "Record a seizure",
      when: "When did it happen?",
      whenNow: "Just now",
      whenEarlier: "Earlier",
      whenPick: "Date and time",
      duration: "How long did it last?",
      dLt1: "Under 1 minute",
      d1to2: "1 to 2 minutes",
      d2to5: "2 to 5 minutes",
      d5plus: "5 minutes or more",
      dUnknown: "Not sure",
      longHint: "If the seizure is still going on, call 1122 now or go to the nearest emergency room.",
      unknownHint: "Please try to estimate. If it lasted 5 minutes or longer, go to the emergency room now.",
      kind: "What did it look like?",
      kShaking: "Shaking",
      kStaring: "Staring / blank",
      kStiff: "Body went stiff",
      kUnknown: "Not sure",
      fever: "Was there a fever?",
      er: "Did you go to the emergency room?",
      yes: "Yes",
      no: "No",
      notes: "Anything else (optional)",
      save: "Save",
      saving: "Saving...",
      chooseDuration: "Please tell us how long the seizure lasted.",
      chooseTime: "Please enter the date and time.",
      savedTitle: "Saved",
      savedBody: "The doctor will see it.",
      alarmTitle: "Go to the emergency room now",
      alarmOk: "OK",
      home: "Home",
      dosesTitle: "Today's medicines",
      noMeds: "No medicines for today.",
      sTaken: "Given",
      sLate: "Given late",
      sMissed: "Not given",
      sVomited: "Vomited",
      sNone: "Not recorded",
      notYet: "Not time yet",
      helpTitle: "Questions",
      helpIntro: "These answers were approved by the doctor.",
      noFaq: "No answers have been added yet.",
      askTitle: "Ask the doctor",
      askIntro: "If your question is not above, write it here. The answer will appear here. In an emergency do not wait: call 1122.",
      askLabel: "Your question",
      send: "Send",
      asked: "Question sent.",
      myQuestions: "Your questions",
      waiting: "Waiting for an answer",
      doctorSays: "Doctor:",
      sideTitle: "Another problem",
      sideIntro: "Write any change you notice after the medicine, such as sleepiness, irritability or a rash.",
      sideWhat: "What did you notice?",
      sideMed: "After which medicine? (optional)",
      sideNoMed: "Not sure",
      sideDate: "Since when?",
      severity: "How bad?",
      mild: "Mild",
      moderate: "Moderate",
      severe: "Severe",
      sideSaved: "Saved. The doctor will see it.",
      sideUrgent: "If there is a skin rash, mouth sores, yellow eyes, or repeated vomiting, contact the clinic today or go to the emergency room.",
      error: "Something went wrong. Please try again.",
      offline: "Could not reach the server. Check your internet.",
      aiTitle: "Write it in your own words",
      aiIntro: "For example: last night a 3 minute seizure, with fever. We fill the form; you check it and save.",
      aiFill: "Fill the form",
      aiReading: "Reading...",
      aiFilled: "This is what we understood. Check below, change anything that is wrong, then save.",
      aiMissing: "We could not tell these, please choose:",
      aiNotReport: "This does not look like a seizure report. For a question, use Questions.",
      aiRules: "(read with simple rules, no AI)",
      fWhen: "when",
      fDuration: "how long",
      matchTitle: "Is this your answer?",
      matchNote: "This answer was approved by the doctor.",
      matchYes: "Yes, that answers it",
      matchNo: "No, ask the doctor",
      checking: "Looking...",
      generalLooking: "Looking in health guides...",
      generalTitle: "General information while you wait",
      generalNote: "Written by AI from CDC, NHS and NINDS health pages, with the sources below. This is not your doctor's answer.",
      generalSources: "Sources",
      generalFirstAid: "Until help arrives",
      generalSent: "Your question has also been sent to the doctor. Their answer will appear below.",
      tileSlip: "Prescription photo",
      tileSlipSub: "Medicines to the doctor",
      slipTitle: "Prescription photo",
      slipIntro: "Take a clear photo of the doctor's or hospital's slip. We will try to read the medicines, and the doctor will check the photo and approve them.",
      slipPick: "Take or choose a photo",
      slipSending: "Sending the photo...",
      slipRead: "We read these medicines:",
      slipUnclear: "not clearly read",
      slipConfirm: "Correct, send to the doctor",
      slipWrong: "Something is wrong, send anyway",
      slipSent: "Sent. The doctor will check the photo and approve.",
      slipNone: "The medicines could not be read. The photo has reached the doctor.",
      slipRecent: "Earlier slips",
      stPending: "Waiting for you",
      stConfirmed: "With the doctor",
      stVerified: "Approved",
      stRejected: "Returned",
      perDay: "a day",
      times: "times",
      answerAlertTitle: "The doctor has answered",
      answerAlertBtn: "See the answer",
      newOne: "new answer",
      newMany: "new answers",
      newLabel: "New",
      callShort: "Call",
      theme: "Colours",
      themeSystem: "Same as phone",
      themeLight: "Light",
      themeDark: "Dark",
      dosesToday: "Today {given} of {total} doses given",
      dosesNone: "No doses due today",
      retry: "Try again",
      askShort: "Please write your question (at least 3 letters).",
      sideMissing: "Please write what you noticed.",
      phoneMissing: "Please enter your mobile number.",
      codeMissing: "Please enter the 6-digit code.",
      secWhen: "When and how long",
      secLook: "What it looked like",
      secAfter: "Fever and emergency",
      secNotes: "More detail",
      secMed: "Medicine and date",
    },
  };

  var DURATIONS = [
    { key: "dLt1", seconds: 30 },
    { key: "d1to2", seconds: 90 },
    { key: "d2to5", seconds: 180 },
    { key: "d5plus", seconds: 300 },
    { key: "dUnknown", seconds: null },
  ];
  var KINDS = [
    { key: "kShaking", value: "shaking" },
    { key: "kStaring", value: "staring" },
    { key: "kStiff", value: "stiffening" },
    { key: "kUnknown", value: "unknown" },
  ];
  var STATUS_KEY = { taken: "sTaken", late: "sLate", missed: "sMissed", vomited: "sVomited" };

  // Simple line icons (24x24, drawn with the text colour). Always next to words, never alone.
  var ICON_PATHS = {
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    note: '<path d="M9 3h6l1 2h3v16H5V5h3z"/><path d="M12 10v6M9 13h6"/>',
    pill: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7z"/><path d="m8.5 8.5 7 7"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M9 11h.01M12 11h.01M15 11h.01"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>',
    camera: '<path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>',
    bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    auto: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    inbox: '<path d="M3 13h5l1.5 3h5L16 13h5"/><path d="M5.5 5h13L21 13v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6z"/>',
    sparkle: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  };
  function icon(name, cls) {
    return '<svg class="icon' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + ICON_PATHS[name] + "</svg>";
  }
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ------------------------------------------------------------ state
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* private mode */ } },
    del: function (k) { try { window.localStorage.removeItem(k); } catch (e) { /* private mode */ } },
  };
  var state = {
    lang: store.get("lang") === "en" ? "en" : "ur",
    token: store.get("token"),
    phone: "",
    guardian: null,
    children: [],
    childId: store.get("childId"),
    newAnswers: {},  // patient id -> answers from the doctor this parent has not seen yet
  };
  var app = document.getElementById("app");

  function t(key) { return T[state.lang][key] || T.en[key] || key; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function child() {
    for (var i = 0; i < state.children.length; i++) if (state.children[i].id === state.childId) return state.children[i];
    return state.children[0] || null;
  }
  function fmtTime(iso) {
    var d = new Date(iso);
    return d.toLocaleTimeString(state.lang === "ur" ? "ur-PK" : "en-GB", { hour: "2-digit", minute: "2-digit" });
  }
  function fmtDate(iso) {
    return new Date(iso).toLocaleString(state.lang === "ur" ? "ur-PK" : "en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  }
  function todayLocal() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function num(v) { var n = Number(v); return isFinite(n) ? String(Number(n.toFixed(2))) : String(v); }

  // ------------------------------------------------------------ server calls
  function api(path, options) {
    options = options || {};
    var headers = { "Content-Type": "application/json" };
    if (state.token) headers.Authorization = "Bearer " + state.token;
    return fetch(path, {
      method: options.method || "GET",
      headers: headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
    }).then(
      function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          if (res.status === 401 && state.token) { signOut(); throw new Error("401"); }
          if (!res.ok) {
            var msg = typeof data.detail === "string" ? data.detail : t("error");
            var err = new Error(msg); err.status = res.status; throw err;
          }
          return data;
        });
      },
      function () { throw new Error(t("offline")); }
    );
  }

  // ------------------------------------------------------------ shell
  function applyLang() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ur" ? "rtl" : "ltr";
    document.getElementById("lang-toggle").textContent = t("switchLang");
    var logout = document.getElementById("logout");
    logout.textContent = t("logout");
    logout.hidden = !state.token;
    var c = state.token ? child() : null;
    document.getElementById("topbar-title").textContent = c ? c.full_name : t("clinic");
    document.title = t("clinic");
    applyThemePicker();
  }

  // ------------------------------------------------------------ colours (theme.js sets them before the first paint)
  var themeSelect = document.getElementById("theme-select");
  function applyThemePicker() {
    var theme = window.clinicTheme;
    if (!theme || !themeSelect) return;
    var names = { system: "themeSystem", light: "themeLight", dark: "themeDark" };
    Array.prototype.forEach.call(themeSelect.options, function (o) { o.textContent = t(names[o.value]); });
    themeSelect.value = theme.get();
    themeSelect.setAttribute("aria-label", t("theme") + ": " + t(names[theme.get()]));
    document.getElementById("theme-icon").innerHTML = icon(theme.get() === "system" ? "auto" : theme.get() === "dark" ? "moon" : "sun");
  }
  if (themeSelect) {
    themeSelect.addEventListener("change", function () {
      if (window.clinicTheme) window.clinicTheme.set(themeSelect.value);
      applyThemePicker();
    });
  }
  function show(html) {
    leaveHome();
    applyLang(); app.innerHTML = html; window.scrollTo(0, 0);
  }
  function loading() { show('<p class="loading" role="status">' + esc(t("loading")) + "</p>"); }
  function errorBox(msg) { return '<div class="error" role="alert">' + icon("alert") + "<span>" + esc(msg) + "</span></div>"; }
  function backButton() {
    return '<button type="button" class="back" data-go="home">' + icon("chevron", "back-arrow") + "<span>" + esc(t("back")) + "</span></button>";
  }
  // A whole screen that could not load: the reason, and a button to try again.
  function errorScreen(msg, retry) {
    show(backButton() + '<section class="card state">' + errorBox(msg) +
      '<button type="button" class="btn btn-secondary" id="retry-view">' + esc(t("retry")) + "</button></section>");
    document.getElementById("retry-view").addEventListener("click", function () { retry(); });
  }
  function emptyState(iconName, text) {
    return '<div class="empty-state">' + icon(iconName) + "<p>" + esc(text) + "</p></div>";
  }
  function doneCard(title, body, extra) {
    return '<section class="card done" role="status"><div class="done-head">' + icon("check") + "<h1>" + esc(title) + "</h1></div>" +
      (body ? '<p class="success">' + esc(body) + "</p>" : "") + (extra || "") +
      '<button type="button" class="btn" data-go="home">' + esc(t("home")) + "</button></section>";
  }
  // An error right under the field it is about, read out by screen readers.
  function fieldError(form, id, msg, focusEl) {
    var box = form.querySelector("#" + id);
    if (box) box.innerHTML = msg ? '<span class="field-error" role="alert">' + icon("alert") + "<span>" + esc(msg) + "</span></span>" : "";
    if (focusEl) {
      if (msg) { focusEl.setAttribute("aria-invalid", "true"); focusEl.setAttribute("aria-describedby", id); focusEl.focus(); }
      else { focusEl.removeAttribute("aria-invalid"); }
    }
  }
  function setBusy(form, busy, label) {
    var b = form.querySelector('button[type="submit"]');
    if (!b) return;
    if (busy) { b.dataset.label = b.textContent; b.textContent = label || t("saving"); b.disabled = true; }
    else { b.textContent = b.dataset.label || b.textContent; b.disabled = false; }
  }
  function showFormError(form, msg) {
    var box = form.querySelector(".form-error");
    if (box) box.innerHTML = errorBox(msg);
  }

  function signOut() {
    state.token = null; state.guardian = null; state.children = [];
    state.newAnswers = {}; answersSeq++;
    store.del("token");
    viewPhone();
  }

  // ------------------------------------------------------------ login
  function viewPhone(message) {
    show(
      '<section class="card">' +
        "<h1>" + esc(t("phoneTitle")) + "</h1>" +
        '<p class="muted">' + esc(t("phoneIntro")) + "</p>" +
        '<form id="phone-form" class="stack" novalidate>' +
          '<label for="phone">' + esc(t("phoneLabel")) + "</label>" +
          '<input id="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="0300 1234567" value="' + esc(state.phone) + '" required>' +
          '<div id="phone-error"></div>' +
          '<div class="form-error">' + (message ? errorBox(message) : "") + "</div>" +
          '<button type="submit" class="btn">' + esc(t("sendCode")) + "</button>" +
        "</form>" +
      "</section>"
    );
    document.getElementById("phone-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var form = e.target;
      state.phone = form.phone.value.trim();
      if (!state.phone) { fieldError(form, "phone-error", t("phoneMissing"), form.phone); return; }
      fieldError(form, "phone-error", "", form.phone);
      setBusy(form, true, t("loading"));
      api("/parent/auth/request-code", { method: "POST", body: { phone: state.phone } })
        .then(function () { viewCode(); })
        .catch(function (err) { setBusy(form, false); fieldError(form, "phone-error", err.message, form.phone); });
    });
  }

  function viewCode(message) {
    show(
      '<section class="card">' +
        "<h1>" + esc(t("codeTitle")) + "</h1>" +
        '<p class="muted">' + esc(t("codeIntro")) + ' <span class="ltr">' + esc(state.phone) + "</span></p>" +
        '<form id="code-form" class="stack" novalidate>' +
          '<label for="code">' + esc(t("codeLabel")) + "</label>" +
          '<input id="code" name="code" class="code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" required>' +
          '<div id="code-error"></div>' +
          '<div class="form-error">' + (message ? errorBox(message) : "") + "</div>" +
          '<button type="submit" class="btn">' + esc(t("login")) + "</button>" +
          '<button type="button" class="btn btn-ghost" id="other-number">' + esc(t("otherNumber")) + "</button>" +
        "</form>" +
      "</section>"
    );
    document.getElementById("code").focus();
    document.getElementById("other-number").addEventListener("click", function () { viewPhone(); });
    document.getElementById("code-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var form = e.target;
      var code = form.code.value.replace(/\D/g, "");
      if (code.length !== 6) { fieldError(form, "code-error", t("codeMissing"), form.code); return; }
      fieldError(form, "code-error", "", form.code);
      setBusy(form, true, t("loading"));
      api("/parent/auth/verify", { method: "POST", body: { phone: state.phone, code: code } })
        .then(function (data) {
          state.token = data.token;
          store.set("token", data.token);
          return loadMe();
        })
        .catch(function (err) { setBusy(form, false); fieldError(form, "code-error", err.message, form.code); });
    });
  }

  function loadMe() {
    loading();
    return api("/parent/me").then(function (data) {
      state.guardian = data.guardian;
      state.children = data.children || [];
      if (!child()) state.childId = null;
      if (!state.childId && state.children[0]) state.childId = state.children[0].id;
      if (state.childId) store.set("childId", state.childId);
      viewHome();
    }).catch(function (err) {
      if (err.message === "401") return;
      show('<section class="card state">' + errorBox(err.message) + '<button type="button" class="btn" id="retry">' + esc(t("retry")) + "</button></section>");
      document.getElementById("retry").addEventListener("click", loadMe);
    });
  }

  // ------------------------------------------------------------ home
  function viewHome() {
    var c = child();
    if (!c) { show('<section class="card"><p>' + esc(t("noChildren")) + "</p></section>"); return; }
    var switcher = "";
    if (state.children.length > 1) {
      switcher = '<div class="child-switch">' + state.children.map(function (k) {
        return '<button type="button" class="child-chip" aria-pressed="' + (k.id === c.id) + '" data-child="' + esc(k.id) + '">' +
          "<span>" + esc(k.full_name) + "</span></button>";
      }).join("") + "</div>";
    }
    show(
      // Emergency first, one tap each, in every mode.
      '<section class="sos" aria-labelledby="sos-title">' +
        '<span class="section-label" id="sos-title">' + esc(t("emergencyLine")) + "</span>" +
        '<div class="sos-buttons">' +
          '<button type="button" class="sos-now" data-go="now">' + icon("bolt") +
            '<span class="sos-text"><strong>' + esc(t("tileNow")) + "</strong><small>" + esc(t("tileNowSub")) + "</small></span></button>" +
          '<a class="sos-call" href="tel:1122" aria-label="' + esc(t("call1122")) + '">' + icon("phone") +
            '<span class="sos-text"><strong class="ltr">1122</strong><small>' + esc(t("callShort")) + "</small></span></a>" +
        "</div>" +
      "</section>" +
      '<div class="greet"><h1>' + esc(t("hello")) + (state.guardian ? (state.lang === "ur" ? "، " : ", ") + esc(state.guardian.full_name) : "") + "</h1></div>" +
      switcher +
      // Always on the page, so a screen reader hears the card when a check fills it in.
      '<div id="answer-alert" class="answer-slot" role="status" aria-live="polite"></div>' +
      '<nav class="menu" aria-label="' + esc(t("home")) + '">' +
        menuRow("log", "note", t("tileLog"), t("tileLogSub")) +
        menuRow("doses", "pill", t("tileDoses"), t("tileDosesSub"), "doses-summary") +
        menuRow("help", "chat", t("tileHelp"), t("tileHelpSub")) +
        menuRow("side", "alert", t("tileSide"), t("tileSideSub")) +
        menuRow("slip", "camera", t("tileSlip"), t("tileSlipSub")) +
      "</nav>"
    );
    Array.prototype.forEach.call(app.querySelectorAll("[data-child]"), function (b) {
      b.addEventListener("click", function () { state.childId = b.dataset.child; store.set("childId", state.childId); viewHome(); });
    });
    onHome = true;
    renderAnswerHighlights();  // last known counts at once, then a fresh check
    checkNewAnswers();
    startPolling();
    loadDoseSummary(c.id);
  }
  function menuRow(go, iconName, title, sub, subId) {
    return '<button type="button" class="menu-row" data-go="' + go + '">' +
      '<span class="menu-icon">' + icon(iconName) + "</span>" +
      '<span class="menu-text"><strong>' + esc(title) + '</strong><span class="menu-sub"' + (subId ? ' id="' + subId + '"' : "") + ">" + esc(sub) + "</span></span>" +
      '<span class="menu-end">' + icon("chevron", "chev") + "</span></button>";
  }

  // Today's doses in one line under "Today's medicines". If /today fails the usual words stay.
  var doseSeq = 0;
  function loadDoseSummary(patientId) {
    var mine = ++doseSeq;
    api("/parent/children/" + patientId + "/today").then(function (data) {
      var line = document.getElementById("doses-summary");
      if (mine !== doseSeq || !onHome || !line) return;
      var total = 0, given = 0;
      (data.medicines || []).forEach(function (m) {
        (m.slots || []).forEach(function (s) { total++; if (s.status === "taken" || s.status === "late") given++; });
      });
      line.textContent = total ? t("dosesToday").replace("{total}", total).replace("{given}", given) : t("dosesNone");
    }).catch(function () { /* keep "Given or not" */ });
  }

  // ------------------------------------------------------------ new answers from the doctor
  // While the home page is on screen the app asks every 30 seconds, and at once when the
  // parent comes back to it. Only the card and the badges change, never the whole page.
  var POLL_MS = 30000;
  var pollTimer = null;
  var onHome = false;
  var answersSeq = 0;      // a reply to an older check never overwrites a newer one
  var seenObserver = null;

  function countText(n) { return n + " " + t(n === 1 ? "newOne" : "newMany"); }

  function setBadge(el, n) {
    var badge = el.querySelector(".count-badge");
    if (!n) { if (badge) badge.parentNode.removeChild(badge); return; }
    if (!badge) {
      badge = document.createElement("span"); badge.className = "count-badge";
      var end = el.querySelector(".menu-end");
      if (end) end.insertBefore(badge, end.firstChild); else el.appendChild(badge);
    }
    badge.textContent = countText(n);
  }

  function renderAnswerHighlights() {
    if (!onHome) return;
    var c = child();
    if (!c) return;
    var n = state.newAnswers[c.id] || 0;
    var slot = document.getElementById("answer-alert");
    // Rewritten only when the number changes, so the screen reader does not repeat it every 30 seconds.
    if (slot && slot.getAttribute("data-n") !== String(n) + state.lang) {
      slot.setAttribute("data-n", String(n) + state.lang);
      // Only that an answer came: the answer itself is read on the Questions page.
      slot.innerHTML = !n ? "" :
        '<div class="answer-alert"><div class="answer-alert-head">' + icon("bell") + '<div class="answer-alert-text"><strong>' + esc(t("answerAlertTitle")) + "</strong>" +
        "<span>" + esc(countText(n)) + "</span></div></div>" +
        '<button type="button" class="btn" data-go="help">' + esc(t("answerAlertBtn")) + "</button></div>";
    }
    var helpRow = app.querySelector('.menu-row[data-go="help"]');
    if (helpRow) { helpRow.classList.toggle("row-new", n > 0); setBadge(helpRow, n); }
    Array.prototype.forEach.call(app.querySelectorAll("[data-child]"), function (b) {
      setBadge(b, state.newAnswers[b.dataset.child] || 0);
    });
  }

  function checkNewAnswers() {
    if (!state.token) return;
    var mine = ++answersSeq;
    api("/parent/new-answers").then(function (r) {
      if (mine !== answersSeq) return;
      state.newAnswers = r.counts || {};
      renderAnswerHighlights();
    }).catch(function () { /* quietly try again at the next check */ });
  }

  function stopPolling() { if (pollTimer) { window.clearInterval(pollTimer); pollTimer = null; } }
  function startPolling() {
    stopPolling();
    if (onHome && state.token && !document.hidden) pollTimer = window.setInterval(checkNewAnswers, POLL_MS);
  }
  function leaveHome() {
    onHome = false;
    stopPolling();
    if (seenObserver) { seenObserver.disconnect(); seenObserver = null; }
  }
  function comeBack() {
    if (document.hidden) { stopPolling(); return; }
    if (onHome) { checkNewAnswers(); startPolling(); }
  }
  document.addEventListener("visibilitychange", comeBack);
  window.addEventListener("pageshow", function (e) { if (e.persisted) comeBack(); });

  // The later of two answered_at strings. The string itself is sent back, so its microseconds survive.
  function laterOf(a, b) {
    if (!a) return b;
    if (!b) return a;
    var x = Date.parse(a), y = Date.parse(b);
    return x !== y ? (x > y ? a : b) : (a > b ? a : b);
  }

  // Tell the server only about answers that have really been on screen. An answer that came
  // while the page was open is later than anything shown, so it stays new.
  function watchNewAnswers(patientId) {
    var items = app.querySelectorAll(".question-new");
    if (!items.length) return;
    var left = items.length;
    var send = function (at) {
      api("/parent/children/" + patientId + "/answers-seen", { method: "POST", body: { answered_at: at } })
        .then(function () { answersSeq++; state.newAnswers[patientId] = left; })
        .catch(function () { /* stays new; the next visit sends it again */ });
    };
    if (!("IntersectionObserver" in window)) {
      var all = null;
      Array.prototype.forEach.call(items, function (el) { all = laterOf(all, el.getAttribute("data-answered-at")); });
      left = 0; send(all);
      return;
    }
    seenObserver = new IntersectionObserver(function (entries, observer) {
      var best = null;
      entries.forEach(function (e) {
        var enough = e.intersectionRatio >= 0.5 || e.intersectionRect.height >= window.innerHeight / 2;
        if (!e.isIntersecting || !enough) return;
        best = laterOf(best, e.target.getAttribute("data-answered-at"));
        observer.unobserve(e.target);
        left--;
      });
      if (best) send(best);
    }, { threshold: [0, 0.25, 0.5] });
    Array.prototype.forEach.call(items, function (el) { seenObserver.observe(el); });
  }

  // ------------------------------------------------------------ seizure happening now
  function viewNow() {
    loading();
    api("/parent/children/" + child().id + "/faq").then(function (faq) {
      var steps = faq.filter(function (f) { return f.topic === "first-aid" || f.topic === "emergency"; });
      var body = steps.map(function (f) {
        return '<section class="card"><h2>' + esc(state.lang === "ur" ? f.question_ur : f.question_en) + '</h2><p class="answer" style="padding:0">' +
          esc(state.lang === "ur" ? f.answer_ur : f.answer_en) + "</p></section>";
      }).join("");
      show(
        backButton() +
        nowAlarm() +
        body +
        '<button type="button" class="btn btn-secondary" data-go="log">' + esc(t("nowAfter")) + "</button>"
      );
    }).catch(function (err) {
      if (err.message === "401") return;
      show(backButton() + nowAlarm());
    });
  }

  function nowAlarm() {
    return '<div class="alarm"><div class="alarm-head">' + icon("bolt") + "<h1>" + esc(t("nowTitle")) + "</h1></div>" +
      '<a class="btn" href="tel:1122">' + icon("phone") + "<span>" + esc(t("nowCall")) + "</span></a></div>";
  }

  // ------------------------------------------------------------ record a seizure
  function choice(name, value, label, extraClass, checked) {
    return '<label class="choice ' + (extraClass || "") + '"><input type="radio" name="' + name + '" value="' + esc(value) + '"' + (checked ? " checked" : "") + "><span>" + esc(label) + "</span></label>";
  }

  function setRadio(form, name, value) {
    var el = form.querySelector('input[name="' + name + '"][value="' + value + '"]');
    if (el) el.checked = true;
  }
  function bucketFor(seconds) {
    return seconds < 60 ? "dLt1" : seconds <= 120 ? "d1to2" : seconds < 300 ? "d2to5" : "d5plus";
  }
  function localInput(iso) {
    var d = new Date(iso);
    var p = function (n) { return String(n).padStart(2, "0"); };
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + "T" + p(d.getHours()) + ":" + p(d.getMinutes());
  }

  function viewLog() {
    show(
      backButton() +
      '<section class="card">' +
        "<h1>" + esc(t("logTitle")) + "</h1>" +
        '<div class="ai-box stack"><label for="ai-text">' + esc(t("aiTitle")) + '</label>' +
          '<p class="muted small">' + esc(t("aiIntro")) + '</p>' +
          '<textarea dir="auto" id="ai-text" maxlength="2000"></textarea>' +
          '<button type="button" class="btn btn-secondary" id="ai-fill">' + icon("sparkle") + "<span>" + esc(t("aiFill")) + '</span></button>' +
          '<div id="ai-result"></div></div>' +
      "</section>" +
      '<form id="seizure-form" class="form-steps" novalidate>' +
        formSection(1, t("secWhen"),
          "<fieldset><legend>" + esc(t("when")) + '</legend><div class="choices">' +
            choice("when", "now", t("whenNow"), "", true) + choice("when", "earlier", t("whenEarlier")) +
          '</div><div id="when-pick" class="stack" hidden><label for="occurred">' + esc(t("whenPick")) + '</label><input id="occurred" type="datetime-local"><div id="occurred-error"></div></div></fieldset>' +
          '<fieldset id="duration-set"><legend>' + esc(t("duration")) + '</legend><div class="choices">' +
            DURATIONS.map(function (d) { return choice("duration", d.key, t(d.key), d.key === "d5plus" ? "choice-danger" : ""); }).join("") +
          '</div><div id="duration-error"></div><div id="duration-hint"></div></fieldset>') +
        formSection(2, t("secLook"),
          "<fieldset><legend>" + esc(t("kind")) + '</legend><div class="choices">' +
            KINDS.map(function (k) { return choice("kind", k.value, t(k.key)); }).join("") +
          "</div></fieldset>") +
        formSection(3, t("secAfter"),
          "<fieldset><legend>" + esc(t("fever")) + '</legend><div class="choices">' +
            choice("fever", "yes", t("yes")) + choice("fever", "no", t("no")) +
          "</div></fieldset>" +
          "<fieldset><legend>" + esc(t("er")) + '</legend><div class="choices">' +
            choice("er", "yes", t("yes")) + choice("er", "no", t("no"), "", true) +
          "</div></fieldset>") +
        formSection(4, t("secNotes"),
          '<label for="notes">' + esc(t("notes")) + '</label><textarea dir="auto" id="notes" maxlength="2000"></textarea>') +
        '<div class="form-error"></div>' +
        '<button type="submit" class="btn">' + esc(t("save")) + "</button>" +
      "</form>"
    );
    var form = document.getElementById("seizure-form");
    var aiSeconds = null, aiBucket = null;
    document.getElementById("ai-fill").addEventListener("click", function () {
      var btn = this, text = document.getElementById("ai-text").value.trim(), box = document.getElementById("ai-result");
      if (text.length < 3) return;
      btn.disabled = true; btn.textContent = t("aiReading");
      api("/parent/children/" + child().id + "/ai/seizure-draft", { method: "POST", body: { text: text } }).then(function (r) {
        btn.disabled = false; btn.textContent = t("aiFill");
        if (!r.is_seizure_report) { box.innerHTML = '<p class="hint">' + esc(t("aiNotReport")) + "</p>"; return; }
        var d = r.draft;
        if (d.occurred_at) { setRadio(form, "when", "earlier"); document.getElementById("when-pick").hidden = false; document.getElementById("occurred").value = localInput(d.occurred_at); }
        aiSeconds = d.duration_seconds; aiBucket = null;
        if (d.duration_seconds !== null) { aiBucket = bucketFor(d.duration_seconds); setRadio(form, "duration", aiBucket); showDurationHint(aiBucket); }
        if (d.seizure_type) setRadio(form, "kind", d.seizure_type);
        if (d.fever_present !== null) setRadio(form, "fever", d.fever_present ? "yes" : "no");
        if (d.went_to_er !== null) setRadio(form, "er", d.went_to_er ? "yes" : "no");
        document.getElementById("notes").value = text;
        var missing = (r.missing || []).map(function (m) { return m === "occurred_at" ? t("fWhen") : t("fDuration"); });
        box.innerHTML = '<p class="success" role="status">' + esc(t("aiFilled")) + (r.source === "rules" ? " " + esc(t("aiRules")) : "") + "</p>" +
          (missing.length ? '<p class="hint">' + esc(t("aiMissing")) + " " + esc(missing.join("، ")) + "</p>" : "");
      }).catch(function (err) {
        btn.disabled = false; btn.textContent = t("aiFill");
        if (err.message !== "401") box.innerHTML = errorBox(err.message);
      });
    });
    function showDurationHint(value) {
      var hint = document.getElementById("duration-hint");
      hint.innerHTML = value === "d5plus" ? '<p class="hint" role="alert">' + esc(t("longHint")) + "</p>"
        : value === "dUnknown" ? '<p class="hint">' + esc(t("unknownHint")) + "</p>" : "";
    }
    form.addEventListener("change", function (e) {
      form.querySelector(".form-error").innerHTML = "";
      if (e.target.name === "when") document.getElementById("when-pick").hidden = e.target.value !== "earlier";
      if (e.target.name === "duration") { fieldError(form, "duration-error", ""); showDurationHint(e.target.value); }
      if (e.target.id === "occurred") fieldError(form, "occurred-error", "", e.target);
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var picked = form.querySelector('input[name="duration"]:checked');
      if (!picked) { fieldError(form, "duration-error", t("chooseDuration"), form.querySelector('input[name="duration"]')); return; }
      var when = form.querySelector('input[name="when"]:checked').value;
      var occurred = new Date();
      if (when === "earlier") {
        var v = document.getElementById("occurred").value;
        if (!v) { fieldError(form, "occurred-error", t("chooseTime"), document.getElementById("occurred")); return; }
        occurred = new Date(v);
      }
      var duration = DURATIONS.filter(function (d) { return d.key === picked.value; })[0];
      var kind = form.querySelector('input[name="kind"]:checked');
      var fever = form.querySelector('input[name="fever"]:checked');
      var er = form.querySelector('input[name="er"]:checked');
      var notes = document.getElementById("notes").value.trim();
      // Keep the exact seconds the parent wrote, unless they changed the choice.
      var seconds = picked.value === aiBucket && aiSeconds !== null ? aiSeconds : duration.seconds;
      var body = {
        occurred_at: occurred.toISOString(),
        duration_seconds: seconds,
        seizure_type: kind ? kind.value : null,
        fever_present: fever ? fever.value === "yes" : null,
        went_to_er: er ? er.value === "yes" : false,
        description: notes || null,
      };
      setBusy(form, true);
      api("/parent/children/" + child().id + "/seizures", { method: "POST", body: body })
        .then(function (res) { viewSeizureResult(res, seconds === null); })
        .catch(function (err) { if (err.message !== "401") { setBusy(form, false); showFormError(form, err.message); } });
    });
  }

  function formSection(n, title, body) {
    return '<section class="card form-section"><h2 class="step-title"><span class="step-num ltr">' + n + "</span>" + esc(title) + "</h2>" + body + "</section>";
  }

  function viewSeizureResult(res, durationUnknown) {
    if (res.emergency_advice) {
      var msgs = (res.red_flags || []).map(function (f) {
        return "<p>" + esc(state.lang === "ur" ? f.message_ur : f.message_en) + "</p>";
      }).join("");
      show(
        '<div class="alarm" role="alert"><div class="alarm-head">' + icon("alert") + "<h1>" + esc(t("alarmTitle")) + "</h1></div>" + msgs +
        '<a class="btn" href="tel:1122">' + icon("phone") + "<span>" + esc(t("call1122")) + "</span></a></div>" +
        '<button type="button" class="btn btn-ghost" data-go="home">' + esc(t("alarmOk")) + "</button>"
      );
      return;
    }
    show(doneCard(t("savedTitle"), t("savedBody"), durationUnknown ? '<p class="hint">' + esc(t("unknownHint")) + "</p>" : ""));
  }

  // ------------------------------------------------------------ today's doses
  function viewDoses() {
    loading();
    api("/parent/children/" + child().id + "/today").then(function (data) {
      var meds = data.medicines || [];
      var html = meds.length === 0 ? emptyState("pill", t("noMeds")) : meds.map(function (m) {
        return '<div class="med"><h2>' + esc(m.drug_name) + ' <span class="muted ltr">' + esc(num(m.dose_amount) + " " + m.dose_unit) + "</span></h2>" +
          m.slots.map(function (s) {
            var statusKey = s.status ? STATUS_KEY[s.status] : "sNone";
            var buttons = s.due
              ? '<div class="slot-buttons">' +
                  doseButton(m.id, s.at, "taken", "sTaken", "") + doseButton(m.id, s.at, "missed", "sMissed", "btn-ghost") +
                  doseButton(m.id, s.at, "late", "sLate", "btn-ghost") + doseButton(m.id, s.at, "vomited", "sVomited", "btn-ghost") +
                "</div>"
              : '<p class="muted small not-yet">' + icon("clock") + "<span>" + esc(t("notYet")) + "</span></p>";
            return '<div class="slot"><div class="slot-head"><span class="slot-time">' + esc(fmtTime(s.at)) + "</span>" +
              '<span class="status status-' + esc(s.status || "none") + '">' + esc(t(statusKey)) + "</span></div>" + buttons + "</div>";
          }).join("") + "</div>";
      }).join("");
      show(backButton() + '<section class="card"><h1>' + esc(t("dosesTitle")) + "</h1>" + html + '<div class="form-error"></div></section>');
      Array.prototype.forEach.call(app.querySelectorAll("[data-dose]"), function (b) {
        b.addEventListener("click", function () {
          b.disabled = true;
          api("/parent/children/" + child().id + "/doses", {
            method: "POST",
            body: { medication_id: b.dataset.med, scheduled_for: b.dataset.at, status: b.dataset.dose },
          }).then(viewDoses).catch(function (err) {
            b.disabled = false;
            var box = app.querySelector(".form-error"); if (box && err.message !== "401") box.innerHTML = errorBox(err.message);
          });
        });
      });
    }).catch(function (err) { if (err.message !== "401") errorScreen(err.message, viewDoses); });
  }
  function doseButton(medId, at, status, key, cls) {
    return '<button type="button" class="btn ' + cls + '" data-dose="' + status + '" data-med="' + esc(medId) + '" data-at="' + esc(at) + '">' + esc(t(key)) + "</button>";
  }

  // ------------------------------------------------------------ questions
  // General information from Neuro Care (CDC, NHS, NINDS), shown while the doctor's answer is
  // awaited. It is written in Roman Urdu or English, so it stays left-to-right inside the Urdu page.
  function plainText(s) {
    return String(s || "").replace(/\*\*/g, "").replace(/^\s*[-*]\s+/gm, "• ");
  }
  function generalCard(g) {
    if (!g) return "";
    var sent = '<p class="success" role="status">' + esc(t("generalSent")) + "</p>";
    var list = function (items) {
      return '<ul class="general-list" dir="ltr">' + items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    };
    if (g.decision === "emergency") {
      return '<div class="alarm" role="alert"><h1>' + esc(t("alarmTitle")) + "</h1>" +
        (g.red_flags.length ? list(g.red_flags) : "") +
        '<a class="btn" href="tel:1122">' + esc(t("call1122")) + "</a>" +
        (g.first_aid.length ? "<h2>" + esc(t("generalFirstAid")) + "</h2>" + list(g.first_aid) : "") +
        '<p class="small">' + esc(t("generalSent")) + "</p></div>";
    }
    if (g.decision === "refuse") {
      return '<section class="card general"><p class="answer general-text" dir="ltr">' + esc(g.message) + "</p>" + sent + "</section>";
    }
    var sources = g.sources.length === 0 ? "" :
      "<h2>" + esc(t("generalSources")) + '</h2><ol class="general-list small" dir="ltr">' + g.sources.map(function (s) {
        // The backend already drops other links; checked again here so a bad reply can never become a script link.
        var title = /^https?:\/\//i.test(s.url || "")
          ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.title) + "</a>"
          : esc(s.title);
        return '<li value="' + Number(s.n) + '">' + title +
          (s.publisher ? ", " + esc(s.publisher) : "") + (s.page ? ", page " + Number(s.page) : "") + "</li>";
      }).join("") + "</ol>";
    var credits = g.attributions.concat(g.disclaimer ? [g.disclaimer] : []).join(" ");
    return '<section class="card general"><h2>' + esc(t("generalTitle")) + '</h2><p class="muted small">' + esc(t("generalNote")) + "</p>" +
      '<p class="answer general-text" dir="ltr">' + esc(plainText(g.message)) + "</p>" +
      (g.when_to_call ? '<p class="hint" dir="ltr">' + esc(g.when_to_call) + "</p>" : "") +
      sources + (credits ? '<p class="muted small" dir="ltr">' + esc(credits) + "</p>" : "") + sent + "</section>";
  }

  function viewHelp(notice, general) {
    loading();
    var id = child().id;
    Promise.all([api("/parent/children/" + id + "/faq"), api("/parent/children/" + id + "/questions")]).then(function (r) {
      var faq = r[0], mine = r[1];
      var faqHtml = faq.length === 0 ? emptyState("inbox", t("noFaq")) : faq.map(function (f) {
        return '<details class="faq"><summary>' + esc(state.lang === "ur" ? f.question_ur : f.question_en) + "</summary>" +
          '<div class="answer">' + esc(state.lang === "ur" ? f.answer_ur : f.answer_en) + "</div></details>";
      }).join("");
      var mineHtml = mine.length === 0 ? "" : '<section class="card"><h2>' + esc(t("myQuestions")) + "</h2>" + mine.map(function (q) {
        var fresh = q.is_new && q.answered_at;
        return '<div class="question-item' + (fresh ? ' question-new" data-answered-at="' + esc(q.answered_at) : "") + '">' +
          '<span class="row"><span class="muted small">' + esc(fmtDate(q.asked_at)) + "</span>" +
          (fresh ? '<span class="count-badge">' + esc(t("newLabel")) + "</span>" : "") + "</span><p dir=\"auto\" class=\"user-text\">" + esc(q.question) + "</p>" +
          (q.answer ? '<div class="doctor-answer"><strong>' + esc(t("doctorSays")) + "</strong> <bdi dir=\"auto\">" + esc(q.answer) + "</bdi></div>"
                    : '<span class="status status-none">' + icon("clock") + esc(t("waiting")) + "</span>") + "</div>";
      }).join("") + "</section>";
      show(
        backButton() +
        generalCard(general) +
        '<section class="card"><h1>' + esc(t("helpTitle")) + '</h1><p class="muted small">' + esc(t("helpIntro")) + '</p><div class="stack">' + faqHtml + "</div></section>" +
        '<section class="card"><h2>' + esc(t("askTitle")) + '</h2><p class="muted small">' + esc(t("askIntro")) + "</p>" +
          (notice ? '<p class="success" role="status">' + esc(notice) + "</p>" : "") +
          '<form id="ask-form" class="stack" novalidate><label for="question">' + esc(t("askLabel")) + "</label>" +
          '<textarea dir="auto" id="question" minlength="3" maxlength="1000" required></textarea><div id="question-error"></div><div class="form-error"></div>' +
          '<button type="submit" class="btn">' + esc(t("send")) + '</button></form><div id="match-box"></div></section>' +
        mineHtml
      );
      // Opened to read the answers (not right after asking): go straight to the first new one.
      var firstNew = app.querySelector(".question-new");
      if (firstNew && !notice && !general) firstNew.scrollIntoView({ block: "start" });
      watchNewAnswers(id);
      document.getElementById("ask-form").addEventListener("submit", function (e) {
        e.preventDefault();
        var form = e.target;
        var text = document.getElementById("question").value.trim();
        if (text.length < 3) { fieldError(form, "question-error", t("askShort"), document.getElementById("question")); return; }
        fieldError(form, "question-error", "", document.getElementById("question"));
        // No approved answer: the question goes to the doctor first, so it always arrives.
        // Then general information (only if the clinic switched on Neuro Care) is shown while waiting.
        var send = function () {
          setBusy(form, true);
          api("/parent/children/" + id + "/questions", { method: "POST", body: { question: text } })
            .then(function () {
              setBusy(form, false);
              setBusy(form, true, t("generalLooking"));
              return api("/parent/children/" + id + "/ai/general-answer", { method: "POST", body: { question: text } })
                .then(function (r) { return r.general; }, function (err) { if (err.message === "401") throw err; return null; });
            })
            .then(function (general) { viewHelp(general ? null : t("asked"), general); })
            .catch(function (err) { if (err.message !== "401") { setBusy(form, false); showFormError(form, err.message); } });
        };
        setBusy(form, true, t("checking"));
        api("/parent/children/" + id + "/ai/match-question", { method: "POST", body: { question: text } }).then(function (r) {
          setBusy(form, false);
          if (!r.match) { send(); return; }
          var m = r.match;
          var box = document.getElementById("match-box");
          box.innerHTML = '<div class="match card"><h2>' + esc(t("matchTitle")) + "</h2>" +
            '<p class="label">' + esc(state.lang === "ur" ? m.question_ur : m.question_en) + "</p>" +
            '<p class="answer" style="padding:0">' + esc(state.lang === "ur" ? m.answer_ur : m.answer_en) + "</p>" +
            '<p class="muted small">' + esc(t("matchNote")) + "</p>" +
            '<div class="row"><button type="button" class="btn" id="match-yes">' + esc(t("matchYes")) + "</button>" +
            '<button type="button" class="btn btn-ghost" id="match-no">' + esc(t("matchNo")) + "</button></div></div>";
          box.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
          document.getElementById("match-yes").addEventListener("click", function () { box.innerHTML = ""; document.getElementById("question").value = ""; });
          document.getElementById("match-no").addEventListener("click", function () { box.innerHTML = ""; send(); });
        }).catch(function (err) {
          if (err.message === "401") return;
          setBusy(form, false);
          send();  // matching is a convenience; the question still reaches the doctor
        });
      });
    }).catch(function (err) { if (err.message !== "401") errorScreen(err.message, function () { viewHelp(notice, general); }); });
  }

  // ------------------------------------------------------------ side effects
  function viewSide() {
    loading();
    var id = child().id;
    api("/parent/children/" + id + "/today").then(function (data) {
      var meds = data.medicines || [];
      show(
        backButton() +
        '<section class="card"><h1>' + esc(t("sideTitle")) + '</h1><p class="muted">' + esc(t("sideIntro")) + "</p>" +
        '<p class="hint">' + esc(t("sideUrgent")) + "</p>" +
        "</section>" +
        '<form id="side-form" class="form-steps" novalidate>' +
          formSection(1, t("sideWhat"),
            '<label for="what" class="sr-only">' + esc(t("sideWhat")) + '</label><textarea dir="auto" id="what" maxlength="500" required></textarea><div id="what-error"></div>') +
          formSection(2, t("secMed"),
            '<label for="med">' + esc(t("sideMed")) + '</label><select id="med"><option value="">' + esc(t("sideNoMed")) + "</option>" +
              meds.map(function (m) { return '<option value="' + esc(m.id) + '">' + esc(m.drug_name) + "</option>"; }).join("") + "</select>" +
            '<label for="since">' + esc(t("sideDate")) + '</label><input id="since" type="date" max="' + todayLocal() + '" value="' + todayLocal() + '">') +
          formSection(3, t("severity"),
            '<fieldset><legend class="sr-only">' + esc(t("severity")) + '</legend><div class="choices">' +
              choice("severity", "mild", t("mild")) + choice("severity", "moderate", t("moderate")) + choice("severity", "severe", t("severe")) +
            "</div></fieldset>") +
          '<div class="form-error"></div><button type="submit" class="btn">' + esc(t("save")) + "</button>" +
        "</form>"
      );
      document.getElementById("side-form").addEventListener("submit", function (e) {
        e.preventDefault();
        var form = e.target;
        var what = document.getElementById("what").value.trim();
        if (!what) { fieldError(form, "what-error", t("sideMissing"), document.getElementById("what")); return; }
        var sev = form.querySelector('input[name="severity"]:checked');
        var body = {
          description: what,
          observed_on: document.getElementById("since").value || todayLocal(),
          medication_id: document.getElementById("med").value || null,
          severity: sev ? sev.value : null,
        };
        setBusy(form, true);
        api("/parent/children/" + id + "/side-effects", { method: "POST", body: body })
          .then(function () {
            show(doneCard(t("savedTitle"), t("sideSaved")));
          })
          .catch(function (err) { if (err.message !== "401") { setBusy(form, false); showFormError(form, err.message); } });
      });
    }).catch(function (err) { if (err.message !== "401") errorScreen(err.message, viewSide); });
  }

  // ------------------------------------------------------------ prescription photo
  var SLIP_STATUS = { pending: "stPending", parent_confirmed: "stConfirmed", doctor_verified: "stVerified", rejected: "stRejected" };

  function viewSlip(notice) {
    loading();
    var id = child().id;
    api("/parent/children/" + id + "/slips").then(function (slips) {
      var recent = slips.length === 0 ? "" : '<section class="card"><h2>' + esc(t("slipRecent")) + "</h2>" + slips.map(function (s) {
        var n = s.extracted_json && s.extracted_json.items ? s.extracted_json.items.length : 0;
        return '<div class="question-item"><span class="muted small">' + esc(fmtDate(s.uploaded_at)) + "</span>" +
          '<span class="row"><span class="status status-' + (s.status === "doctor_verified" ? "taken" : s.status === "rejected" ? "missed" : "none") + '">' +
          esc(t(SLIP_STATUS[s.status] || "stPending")) + "</span>" + (n ? '<span class="muted small with-icon">' + icon("pill") + '<span class="ltr">' + n + "</span></span>" : "") + "</span>" +
          (s.reviewer_note ? '<div class="doctor-answer">' + esc(s.reviewer_note) + "</div>" : "") + "</div>";
      }).join("") + "</section>";
      show(
        backButton() +
        '<section class="card"><h1>' + esc(t("slipTitle")) + '</h1><p class="muted">' + esc(t("slipIntro")) + "</p>" +
        (notice ? '<p class="success with-icon" role="status">' + icon("check") + "<span>" + esc(notice) + "</span></p>" : "") +
        '<label class="btn" for="slip-file">' + icon("camera") + "<span>" + esc(t("slipPick")) + "</span></label>" +
        '<input id="slip-file" type="file" accept="image/*" capture="environment" class="sr-only">' +
        '<div id="slip-result"></div></section>' + recent
      );
      document.getElementById("slip-file").addEventListener("change", function (e) {
        var file = e.target.files && e.target.files[0];
        if (!file) return;
        var out = document.getElementById("slip-result");
        out.innerHTML = '<p class="loading">' + esc(t("slipSending")) + "</p>";
        shrinkPhoto(file).then(function (b64) {
          return api("/parent/children/" + id + "/slips", { method: "POST", body: { mime_type: "image/jpeg", image_base64: b64 } });
        }).then(function (r) {
          var items = r.reading && r.reading.items ? r.reading.items : [];
          if (!items.length) { viewSlip(t("slipNone")); return; }
          out.innerHTML = '<div class="stack"><p class="label">' + esc(t("slipRead")) + '</p><ul class="slip-items">' + items.map(function (it) {
            var dose = [it.dose_amount !== null ? num(it.dose_amount) : "", it.dose_unit || ""].join(" ").trim();
            var times = it.times_per_day ? it.times_per_day + " " + t("times") + " " + t("perDay") : "";
            return "<li><strong><bdi>" + esc(it.drug_name) + "</bdi></strong> " + '<span class="ltr">' + esc(dose) + "</span>" +
              (times ? " · " + esc(times) : "") + (it.instructions ? '<br><bdi dir="auto" class="muted small">' + esc(it.instructions) + "</bdi>" : "") +
              (it.legible ? "" : ' <span class="status status-missed">' + esc(t("slipUnclear")) + "</span>") + "</li>";
          }).join("") + "</ul>" +
            '<button type="button" class="btn" id="slip-ok">' + esc(t("slipConfirm")) + "</button>" +
            '<button type="button" class="btn btn-ghost" id="slip-wrong">' + esc(t("slipWrong")) + "</button></div>";
          var confirm = function () {
            api("/parent/children/" + id + "/slips/" + r.id + "/confirm", { method: "POST" })
              .then(function () { viewSlip(t("slipSent")); })
              .catch(function (err) { if (err.message !== "401") out.innerHTML = errorBox(err.message); });
          };
          document.getElementById("slip-ok").addEventListener("click", confirm);
          document.getElementById("slip-wrong").addEventListener("click", confirm);
        }).catch(function (err) { if (err.message !== "401") out.innerHTML = errorBox(err.message); });
      });
    }).catch(function (err) { if (err.message !== "401") errorScreen(err.message, function () { viewSlip(notice); }); });
  }

  // Phone photos are large; send at most 1600 px on the long side as JPEG.
  function shrinkPhoto(file) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      var url = URL.createObjectURL(file);
      img.onload = function () {
        var scale = Math.min(1, 1600 / Math.max(img.width, img.height));
        var c = document.createElement("canvas");
        c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        resolve(c.toDataURL("image/jpeg", 0.85).split(",")[1]);
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error(t("error"))); };
      img.src = url;
    });
  }

  // ------------------------------------------------------------ navigation
  var VIEWS = { home: viewHome, now: viewNow, log: viewLog, doses: viewDoses, help: viewHelp, side: viewSide, slip: viewSlip };
  app.addEventListener("click", function (e) {
    var target = e.target.closest("[data-go]");
    if (!target) return;
    var view = VIEWS[target.dataset.go];
    if (view) view();
  });
  document.getElementById("lang-toggle").addEventListener("click", function () {
    state.lang = state.lang === "ur" ? "en" : "ur";
    store.set("lang", state.lang);
    if (!state.token) viewPhone(); else if (state.children.length) viewHome(); else loadMe();
  });
  document.getElementById("logout").addEventListener("click", function () {
    var done = function () { signOut(); };
    api("/parent/auth/logout", { method: "POST" }).then(done, done);
  });

  if (state.token) loadMe(); else viewPhone();
})();
