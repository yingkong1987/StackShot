const translations = {
  "zh-Hans": {
    "home": "主页",
    "support": "支持",
    "privacy": "隐私政策",
    "langLabel": "语言",
    "footer": "StackShot 是一款面向 macOS 的本地优先截图工具，覆盖捕获、标注与 OCR 工作流。"
  },
  "zh-Hant": {
    "home": "首頁",
    "support": "支援",
    "privacy": "隱私政策",
    "langLabel": "語言",
    "footer": "StackShot 是一款面向 macOS 的本機優先截圖工具，涵蓋擷取、標註與 OCR 工作流。"
  },
  "en": {
    "home": "Home",
    "support": "Support",
    "privacy": "Privacy",
    "langLabel": "Language",
    "footer": "StackShot is a local-first macOS screenshot tool for capture, annotation, and OCR workflows."
  },
  "es-ES": {
    "home": "Inicio",
    "support": "Soporte",
    "privacy": "Privacidad",
    "langLabel": "Idioma",
    "footer": "StackShot es una herramienta de capturas para macOS centrada en el procesamiento local."
  },
  "hi": {
    "home": "मुख्य पृष्ठ",
    "support": "सहायता",
    "privacy": "गोपनीयता",
    "langLabel": "भाषा",
    "footer": "StackShot macOS के लिए एक लोकल-फर्स्ट स्क्रीनशॉट टूल है।"
  },
  "ar": {
    "home": "الرئيسية",
    "support": "الدعم",
    "privacy": "الخصوصية",
    "langLabel": "اللغة",
    "footer": "StackShot أداة لقطات شاشة محلية أولًا على macOS."
  },
  "pt-BR": {
    "home": "Início",
    "support": "Suporte",
    "privacy": "Privacidade",
    "langLabel": "Idioma",
    "footer": "StackShot é uma ferramenta de captura de tela para macOS com abordagem local-first."
  },
  "fr": {
    "home": "Accueil",
    "support": "Assistance",
    "privacy": "Confidentialité",
    "langLabel": "Langue",
    "footer": "StackShot est un outil de capture d'écran macOS orienté local."
  },
  "ru": {
    "home": "Главная",
    "support": "Поддержка",
    "privacy": "Конфиденциальность",
    "langLabel": "Язык",
    "footer": "StackShot — локальный инструмент macOS для снимков экрана и OCR."
  },
  "de": {
    "home": "Startseite",
    "support": "Support",
    "privacy": "Datenschutz",
    "langLabel": "Sprache",
    "footer": "StackShot ist ein lokal orientiertes macOS-Screenshot-Tool."
  },
  "ja": {
    "home": "ホーム",
    "support": "サポート",
    "privacy": "プライバシー",
    "langLabel": "言語",
    "footer": "StackShot はキャプチャ、注釈、OCR をひとつにまとめた macOS 向けローカル優先ツールです。"
  },
  "ko": {
    "home": "홈",
    "support": "지원",
    "privacy": "개인정보",
    "langLabel": "언어",
    "footer": "StackShot은 캡처, 주석, OCR 작업을 위한 로컬 우선 macOS 스크린샷 도구입니다."
  },
  "id": {
    "home": "Beranda",
    "support": "Dukungan",
    "privacy": "Privasi",
    "langLabel": "Bahasa",
    "footer": "StackShot adalah alat tangkapan layar macOS yang mengutamakan lokal."
  },
  "it": {
    "home": "Home",
    "support": "Supporto",
    "privacy": "Privacy",
    "langLabel": "Lingua",
    "footer": "StackShot è uno strumento screenshot per macOS con elaborazione locale."
  },
  "nl": {
    "home": "Home",
    "support": "Ondersteuning",
    "privacy": "Privacybeleid",
    "langLabel": "Taal",
    "footer": "StackShot is een lokaal-first screenshot-tool voor macOS."
  }
};

const languageKey = 'stackshot-site-language';
const picker = document.querySelector('#site-language');
const panels = [...document.querySelectorAll('[data-lang-panel]')];
const links = [...document.querySelectorAll('[data-lang-link]')].map(link => ({
  link,
  target: new URL(link.getAttribute('href'), location.href)
}));

function supportedLanguage(locale) {
  if (!locale) return undefined;
  const value = locale.toLowerCase();
  if (value.startsWith('zh')) {
    return /-(hant|tw|hk|mo)(-|$)/.test(value) ? 'zh-Hant' : 'zh-Hans';
  }
  const base = value.split('-')[0];
  if (base === 'es') return 'es-ES';
  if (base === 'pt') return 'pt-BR';
  return Object.hasOwn(translations, base) ? base : undefined;
}

function rememberedLanguage() {
  try {
    return supportedLanguage(localStorage.getItem(languageKey));
  } catch {
    return undefined;
  }
}

function showLanguage(code) {
  const copy = translations[code];
  picker.value = code;
  document.documentElement.lang = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  document.title = document.body.getAttribute(`data-title-${code}`);

  for (const panel of panels) panel.hidden = panel.dataset.langPanel !== code;
  for (const label of document.querySelectorAll('[data-copy-key]')) {
    label.textContent = copy[label.dataset.copyKey];
  }
  for (const { link, target } of links) {
    target.searchParams.set('lang', code);
    link.href = target.href;
  }
  const url = new URL(location.href);
  url.searchParams.set('lang', code);
  history.replaceState(null, '', url);

  try {
    localStorage.setItem(languageKey, code);
  } catch {
    // The current page and its links still work when storage is unavailable.
  }
}

const requested = new URLSearchParams(location.search).get('lang');
const browserLanguage = (navigator.languages || [navigator.language]).map(supportedLanguage).find(Boolean);
showLanguage(supportedLanguage(requested) || rememberedLanguage() || browserLanguage || 'en');
picker.addEventListener('change', () => showLanguage(picker.value));
