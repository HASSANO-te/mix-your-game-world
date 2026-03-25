import React from 'react';
import { Translation, FeatureItem } from './types';

const FEATURES_EN: FeatureItem[] = [
  {
    title: "Classic Match-3",
    description: "Discover unique game modes like Gummy Dragons and Bubblegum Pop. Create explosive combos to clear the board!",
    icon: "🍬"
  },
  {
    title: "Brain-Boosting Events",
    description: "Daily Rewards, Time-Limited Events, and Tournaments. Crush more candies than your friends to become the master!",
    icon: "🧠"
  },
  {
    title: "Play Anywhere",
    description: "No internet? No problem! Enjoy offline gameplay and keep the fun going wherever you are.",
    icon: "📱"
  },
  {
    title: "Connect & Compete",
    description: "Share lives, compare scores, and see who’s the match-3 master in your friends circle.",
    icon: "🏆"
  }
];

const FEATURES_AR: FeatureItem[] = [
  {
    title: "مطابقة 3 كلاسيكية",
    description: "اكتشف أنماط لعب فريدة مثل التنانين الصمغية. اصنع مجموعات متفجرة لتنظيف اللوحة!",
    icon: "🍬"
  },
  {
    title: "أحداث تنشيط العقل",
    description: "مكافآت يومية، أحداث محدودة الوقت، وبطولات. اسحق حلوى أكثر من أصدقائك لتصبح السيد!",
    icon: "🧠"
  },
  {
    title: "العب في أي مكان",
    description: "لا إنترنت؟ لا مشكلة! استمتع باللعب دون اتصال واستمر في المرح أينما كنت.",
    icon: "📱"
  },
  {
    title: "تواصل ونافس",
    description: "شارك الأرواح، وقارن النتائج، وانظر من هو سيد المطابقة بين أصدقائك.",
    icon: "🏆"
  }
];

export const translations: Record<'en' | 'ar', Translation> = {
  en: {
    heroTitle: React.createElement(React.Fragment, null,
      React.createElement("span", { className: "block xl:inline text-pink-500" }, "Match, Pop, &"),
      ' ',
      React.createElement("span", { className: "block text-blue-500 xl:inline" }, "Create!")
    ),
    heroDesc: "Blast through thousands of challenging levels in this timeless puzzle game. Match candies, conquer jelly, and uncover sweet surprises.",
    heroBtnEditor: "Try AI Editor",
    heroBtnFeatures: "Explore Features",
    heroLevel: "Level 135",

    navAiStudio: "AI Studio",
    navFeatures: "Features",
    navAbout: "About",
    navPlay: "Play Now",

    editorTitle: "AI Studio",
    editorSubtitle: "Remix Your World",
    editorDesc: React.createElement(React.Fragment, null,
      "Upload a game screenshot or any image, tell our AI what to change, and watch the magic happen!",
      React.createElement("br", null),
      React.createElement("span", { className: "text-sm text-pink-400 font-medium" }, "Powered by Gemini 2.5 Flash")
    ),
    editorUploadLabel: "1. Upload Image",
    editorUploadPlaceholder: "Click to upload screenshot",
    editorPromptLabel: "2. Describe Changes",
    editorPromptPlaceholder: "E.g., 'Turn the blue candies into diamonds' or 'Add a retro filter'",
    editorIdeasLabel: "Try these ideas:",
    editorBtn: "✨ Magic Edit",
    editorProcessing: "Magic Processing...",
    editorResultTitle: "Your Masterpiece",
    editorOriginal: "Original",
    editorRemixed: "Remixed",
    editorDownload: "Download",
    editorPresets: [
      "Turn all blue candies into sparkling diamonds",
      "Make the background a spooky halloween theme",
      "Add a cute gummy bear in the center",
      "Change the candies to healthy fruits"
    ],

    featuresTitle: "Game Features",
    featuresSubtitle: "Why You'll Love It",
    featuresDesc: "From classic match-3 mechanics to brain-boosting challenges, there is fun for everyone.",
    featureItems: FEATURES_EN,

    footerDesc: "Explore a world full of delicious match-3 puzzles and endless fun! Blast through thousands of challenging levels in this timeless puzzle game.",
    footerQuickLinks: "Quick Links",
    footerHome: "Home",
    footerSupport: "Support",
    footerGetGame: "Get the Game",
    footerDisclaimer: "Candy Crush Saga is free to play, but optional in-game items require payment."
  },
  ar: {
    heroTitle: React.createElement(React.Fragment, null,
      React.createElement("span", { className: "block xl:inline text-pink-500" }, "طابق، فجّر،"),
      ' ',
      React.createElement("span", { className: "block text-blue-500 xl:inline" }, "وأبدع!")
    ),
    heroDesc: "انطلق عبر آلاف المستويات الصعبة في لعبة الألغاز الخالدة هذه. طابق الحلوى، واقهر الجيلي، واكتشف مفاجآت حلوة.",
    heroBtnEditor: "جرب المحرر",
    heroBtnFeatures: "استكشف الميزات",
    heroLevel: "مستوى ١٣٥",

    navAiStudio: "استوديو الذكاء الاصطناعي",
    navFeatures: "الميزات",
    navAbout: "حول",
    navPlay: "العب الآن",

    editorTitle: "استوديو الذكاء الاصطناعي",
    editorSubtitle: "أعد مزج عالمك",
    editorDesc: React.createElement(React.Fragment, null,
      "ارفع لقطة شاشة للعبة أو أي صورة، أخبر الذكاء الاصطناعي بما يجب تغييره، وشاهد السحر!",
      React.createElement("br", null),
      React.createElement("span", { className: "text-sm text-pink-400 font-medium" }, "مشغل بواسطة Gemini 2.5 Flash")
    ),
    editorUploadLabel: "١. رفع صورة",
    editorUploadPlaceholder: "اضغط لرفع لقطة الشاشة",
    editorPromptLabel: "٢. صف التغييرات",
    editorPromptPlaceholder: "مثلاً، 'حول كل الحلوى الزرقاء إلى ماس' أو 'أضف دب غائر'",
    editorIdeasLabel: "جرب هذه الأفكار:",
    editorBtn: "✨ تعديل سحري",
    editorProcessing: "جار المعالجة...",
    editorResultTitle: "تحفتك الفنية",
    editorOriginal: "الأصل",
    editorRemixed: "معدلة",
    editorDownload: "تحميل",
    editorPresets: [
      "حول كل الحلوى الزرقاء إلى ماس",
      "اجعل الخلفية بنمط الهالوين المخيف",
      "أضف دب غائر لطيف في الوسط",
      "غير الحلوى إلى فواكه صحية"
    ],

    featuresTitle: "ميزات اللعبة",
    featuresSubtitle: "لماذا ستحبها",
    featuresDesc: "من آليات المطابقة الثلاثية الكلاسيكية إلى التحديات التي تعزز الدماغ، هناك متعة للجميع.",
    featureItems: FEATURES_AR,

    footerDesc: "استكشف عالماً مليئاً بألغاز المطابقة الثلاثية اللذيذة والمرح اللامتناهي! انطلق عبر آلاف المستويات.",
    footerQuickLinks: "روابط سريعة",
    footerHome: "الرئيسية",
    footerSupport: "الدعم",
    footerGetGame: "احصل على اللعبة",
    footerDisclaimer: "كاندي كراش ساجا مجانية للعب، ولكن العناصر الاختيارية داخل اللعبة تتطلب الدفع."
  }
};