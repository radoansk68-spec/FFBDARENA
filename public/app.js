const dictionary = {
  en: {
    badge: '🔥 Esports Tournament + Top-Up',
    title: 'Compete. Top-Up. Dominate.',
    subtitle:
      "Bangladesh's complete Free Fire platform for tournaments, UID top-up, and admin-managed results.",
    joinNow: 'Join Tournament',
    topupNow: 'Top-Up Now',
    tournaments: 'Live Tournaments',
    entryFee: 'Entry Fee: ৳100',
    slots: 'Slots: 48/50',
    entryFee2: 'Entry Fee: ৳150',
    slots2: 'Slots: 32/50',
    topup: 'Diamond Top-Up',
    topupDesc: 'Select package, pay via bKash/Nagad, and get fast UID delivery confirmation.',
    langLabel: 'বাংলা',
  },
  bn: {
    badge: '🔥 ইস্পোর্টস টুর্নামেন্ট + টপ-আপ',
    title: 'খেলুন। টপ-আপ করুন। জিতুন।',
    subtitle:
      'বাংলাদেশের সম্পূর্ণ Free Fire প্ল্যাটফর্ম—টুর্নামেন্ট, UID টপ-আপ এবং অ্যাডমিন-ম্যানেজড রেজাল্ট।',
    joinNow: 'টুর্নামেন্টে যোগ দিন',
    topupNow: 'এখনই টপ-আপ',
    tournaments: 'চলমান টুর্নামেন্ট',
    entryFee: 'এন্ট্রি ফি: ৳১০০',
    slots: 'স্লট: ৪৮/৫০',
    entryFee2: 'এন্ট্রি ফি: ৳১৫০',
    slots2: 'স্লট: ৩২/৫০',
    topup: 'ডায়মন্ড টপ-আপ',
    topupDesc: 'প্যাকেজ বাছাই করুন, bKash/Nagad দিয়ে পেমেন্ট করুন, দ্রুত কনফার্মেশন পান।',
    langLabel: 'English',
  },
};

let currentLang = 'en';
const langButton = document.getElementById('langToggle');

function applyLanguage(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = dictionary[lang][key] || node.textContent;
  });
  langButton.textContent = dictionary[lang].langLabel;
}

langButton.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'bn' : 'en';
  applyLanguage(currentLang);
});
