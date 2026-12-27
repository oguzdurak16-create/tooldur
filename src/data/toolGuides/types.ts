export interface GuideText {
  /** Araç sayfasında özgün bir giriş metni zaten varsa boş bırakılır. */
  title?: string;
  intro?: string[];
  example: { title: string; given: string[]; steps: string[]; result: string };
  check: string;
  limits: string;
  mistake: string;
  faq?: { question: string; answer: string }[];
}

export interface ToolGuide {
  tr: GuideText;
  en: Required<GuideText>;
  sources: { label: string; href?: string }[];
}
