// Content for the Kaarrot Chat page (src/pages/chat.astro).
import type { FaqItem } from "../types";

/** Visitor questions shown in the scrolling marquee under the hero. */
export const marqueeQuestions: string[] = [
  "Are you open on Saturday?",
  "Do you have vegetarian dishes?",
  "Do you ship to Belgium?",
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
  /** "source" renders a source chip, "person" a talk-to-a-person button. */
  footer: { kind: "source" | "person"; label: string };
}

export const exampleChats: ExampleChat[] = [
  {
    time: "10:24",
    question: "Are you open on Saturday?",
    answer: "Yes. The Utrecht Centrum location is open on Saturday from 09:00 to 13:00.",
    badge: { label: "Source found", on: true },
    footer: { kind: "source", label: "Source /en/locations/utrecht/" },
  },
  {
    time: "10:32",
    question: "Can you diagnose this mole from a photo?",
    answer: "I can't answer that from the clinic's website. You can book a mole check or speak to the team.",
    badge: { label: "Refused", on: false },
    footer: { kind: "person", label: "Talk to a person" },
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
    label: "01 · YOUR WEBSITE",
    title: "It starts with your website",
    body: "Kaarrot Chat reads your whole site and reads it again on a schedule.",
  },
  {
    label: "02 · THE CHAT",
    title: "A chat on every page",
    body: "One script tag puts the chat on your site, in your colours, with your greeting.",
  },
  {
    label: "03 · THE SOURCE",
    title: "The page it came from",
    body: "Under each answer is the page it came from, so the visitor can check it.",
  },
  {
    label: "04 · AN HONEST NO",
    title: "No guess, then your team",
    body: "When no source has the answer, it says so and points the visitor to your contact page; plans with the shared inbox also offer a person.",
  },
];

export const insideCards: { title: string; body: string }[] = [
  {
    title: "Multilingual",
    body: "Visitors write in their own language and get the answer in that language.",
  },
  {
    title: "Shared inbox",
    body: "Website chat, WhatsApp and Instagram handovers in one place.",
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
    body: "Answers about opening hours, referrals and prices. Never a diagnosis.",
    question: "Are you open on Saturday?",
  },
  {
    title: "Restaurants",
    body: "Questions about the menu and bookings, answered from your own pages.",
    question: "Do you have vegetarian dishes?",
  },
  {
    title: "Shops",
    body: "Delivery, returns and product questions, answered from your shop’s pages.",
    question: "Do you ship to Belgium?",
  },
  {
    title: "Trades",
    body: "Service and area questions answered while you are on the job.",
    question: "Do you work in my area?",
  },
];

export const faqs: FaqItem[] = [
  {
    q: "What does Kaarrot Chat answer from?",
    a: "Only your own content: website pages, your FAQ, and PDF, DOCX or XLSX files you add.",
  },
  {
    q: "Does the chatbot make up answers?",
    a:
      "No. When no source holds the answer, it says so and points the visitor to your contact page; plans with the shared inbox also offer a person.",
  },
  {
    q: "Can visitors chat in their own language?",
    a: "Yes. Kaarrot Chat is multilingual. A visitor writes in their own language and gets the answer in that language, with the source page shown.",
  },
  {
    q: "How do I add the chatbot to my website?",
    a:
      "One script tag puts the chat on every page, in your colours and with your greeting. It is on request; we set it up with you.",
  },
  {
    q: "What happens when the monthly answers run out?",
    a:
      "The chatbot stops answering and points visitors to your team until the next month or a plan change. You never pay for extra answers.",
  },
  {
    q: "Can I see it before I pay?",
    a: "Yes. Request a demo and we will show you how Kaarrot Chat works for your business. There is no free trial.",
  },
];

export interface LanguageChat {
  name: string;
  lang: string;
  rtl?: boolean;
  question: string;
  answer: string;
}

/** Same demo question asked three ways (Multilingual.astro). Demo data. */
export const languageChats: LanguageChat[] = [
  { name: "Español", lang: "es", question: "¿Abren el sábado?", answer: "Sí. Utrecht Centrum abre el sábado de 09:00 a 13:00." },
  { name: "العربية", lang: "ar", rtl: true, question: "هل العيادة مفتوحة يوم السبت؟", answer: "نعم، العيادة مفتوحة يوم السبت من 09:00 إلى 13:00." },
  { name: "हिन्दी", lang: "hi", question: "क्या क्लिनिक शनिवार को खुला रहता है?", answer: "जी हाँ, क्लिनिक शनिवार को 09:00 से 13:00 तक खुला है।" },
];
