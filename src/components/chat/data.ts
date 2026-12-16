// Content for the Kaarrot Chat page (src/pages/chat.astro).
import type { FaqItem } from "../types";

/** Visitor questions shown in the scrolling marquee under the hero. */
export const marqueeQuestions: string[] = [
  "Are you open on Saturday?",
  "Do you have vegetarian dishes?",
  "Do you ship abroad?",
  "Do you work in my area?",
  "Do I need a referral?",
  "Can I book a table for six?",
  "Can I return an item?",
  "Can you give me a quote?",
];

export interface ExampleChat {
  time: string;
  question: string;
  answer: string;
  badge: { label: string; on: boolean };
  /** "source" renders a source chip, "contact" a button to the contact page. */
  footer: { kind: "source" | "contact"; label: string };
}

export const exampleChats: ExampleChat[] = [
  {
    time: "10:24",
    question: "Are you open on Saturday?",
    answer: "Yes. The clinic is open on Saturday from 09:00 to 13:00.",
    badge: { label: "Source found", on: true },
    footer: { kind: "source", label: "Source /opening-hours/" },
  },
  {
    time: "10:32",
    question: "Can you diagnose this mole from a photo?",
    answer: "I can't answer that from the clinic's website. Please use the clinic's contact page.",
    badge: { label: "Refused", on: false },
    footer: { kind: "contact", label: "Go to the contact page" },
  },
];

export interface Step {
  label: string;
  title: string;
  body: string;
}

/** "How it works" captions; each step's highlight is delayed by 3s. */
export const steps: Step[] = [
  {
    label: "01 · YOUR CONTENT",
    title: "It reads your website",
    body: "Kaarrot Chat reads your website pages and FAQ, plus the PDF, DOCX or XLSX files you add. It re-reads your website on a schedule.",
  },
  {
    label: "02 · THE CHAT",
    title: "One script tag",
    body: "One script tag adds the chat to your site, in your colours and with your greeting.",
  },
  {
    label: "03 · THE SOURCE",
    title: "The page it came from",
    body: "Under each answer is the page it came from, so the visitor can check it.",
  },
  {
    label: "04 · NO SOURCE",
    title: "When no source has the answer",
    body: "Kaarrot Chat says so and points the visitor to your contact page.",
  },
];

export interface Audience {
  title: string;
  body: string;
  question: string;
}

/** Order matches the icon components in Audiences.astro. */
export const audiences: Audience[] = [
  {
    title: "Clinics",
    body: "Answers questions about opening hours, referrals and prices, and declines to diagnose.",
    question: "Are you open on Saturday?",
  },
  {
    title: "Restaurants",
    body: "Answers menu and booking questions from your own pages.",
    question: "Do you have vegetarian dishes?",
  },
  {
    title: "Shops",
    body: "Answers delivery, returns and product questions from your shop’s pages.",
    question: "Do you ship abroad?",
  },
  {
    title: "Trades",
    body: "Answers service and area questions from your pages while you are on a job.",
    question: "Do you work in my area?",
  },
];

export const faqs: FaqItem[] = [
  {
    q: "What does Kaarrot Chat answer from?",
    a: "Only your own content: website pages, your FAQ, and PDF, DOCX or XLSX files you add.",
  },
  {
    q: "How does Kaarrot Chat avoid made-up answers?",
    a:
      "It is restricted to your content and shows the source page under each answer. When no source holds the answer, it says so.",
  },
  {
    q: "Can visitors chat in their own language?",
    a: "Yes. Kaarrot Chat is multilingual. A visitor writes in their own language and gets the answer in that language, with the source page shown.",
  },
  {
    q: "How do I add the chatbot to my website?",
    a:
      "One script tag adds the chat to your site, in your colours and with your greeting. Kaarrot Chat is available by request and is set up with you.",
  },
  {
    q: "What happens when the monthly answers run out?",
    a:
      "The chatbot stops answering and points the visitor to your contact page until the next month or a plan change. You never pay for extra answers.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes: 14 days or 100 answers, whichever comes first, with no card needed.",
  },
];

export interface LanguageChat {
  name: string;
  lang: string;
  rtl?: boolean;
  question: string;
  answer: string;
}

/** Same demo question in three demo chats (Multilingual.astro). Demo data. */
export const languageChats: LanguageChat[] = [
  { name: "Español", lang: "es", question: "¿Abren el sábado?", answer: "Sí. La clínica abre el sábado de 09:00 a 13:00." },
  { name: "العربية", lang: "ar", rtl: true, question: "هل العيادة مفتوحة يوم السبت؟", answer: "نعم، العيادة مفتوحة يوم السبت من 09:00 إلى 13:00." },
  { name: "हिन्दी", lang: "hi", question: "क्या क्लिनिक शनिवार को खुला रहता है?", answer: "जी हाँ, क्लिनिक शनिवार को 09:00 से 13:00 तक खुला है।" },
];
