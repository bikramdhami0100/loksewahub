import type { SectionKey, SectionResource } from "@/types/youtube";

export const sectionResources: Record<SectionKey, SectionResource> = {
  notices: {
    youtubeQuery: "loksewa notice vacancy Nepal",
    pdfs: [
      { title: "Loksewa Notice Collection", url: "/pdfs/loksewa-notices.pdf", description: "Compilation of recent Loksewa notices" },
      { title: "PSC Vacancy Calendar", url: "/pdfs/psc-vacancy-calendar.pdf", description: "Annual PSC vacancy schedule" },
    ],
  },
  syllabus: {
    youtubeQuery: "loksewa syllabus Nepal",
    pdfs: [
      { title: "Loksewa Syllabus Guide", url: "/pdfs/loksewa-syllabus.pdf", description: "Complete syllabus for all levels" },
    ],
  },
  notes: {
    youtubeQuery: "loksewa preparation notes Nepal",
    pdfs: [
      { title: "Loksewa Handwritten Notes", url: "/pdfs/loksewa-notes.pdf", description: "Comprehensive study notes" },
      { title: "GK Notes Nepal", url: "/pdfs/gk-notes-nepal.pdf", description: "General knowledge for Loksewa" },
    ],
  },
  oldQuestions: {
    youtubeQuery: "loksewa old question solution",
    pdfs: [
      { title: "Old Questions Compilation", url: "/pdfs/old-questions.pdf", description: "Previous year question papers" },
    ],
  },
  currentAffairs: {
    youtubeQuery: "nepal current affairs 2026",
    pdfs: [
      { title: "Monthly Current Affairs PDF", url: "/pdfs/current-affairs-monthly.pdf", description: "Monthly compilation of current events" },
    ],
  },
  mockTests: {
    youtubeQuery: "loksewa mock test practice",
    pdfs: [
      { title: "Mock Test Practice Set", url: "/pdfs/mock-test-set.pdf", description: "Practice questions for Loksewa" },
    ],
  },
  aiTutor: {
    youtubeQuery: "ai tutor study tips nepal",
    pdfs: [
      { title: "AI Study Guide", url: "/pdfs/ai-study-guide.pdf", description: "How to use AI for exam preparation" },
    ],
  },
  psc: {
    youtubeQuery: "loksewa aayog psc nepal preparation",
    pdfs: [
      { title: "PSC Exam Guide", url: "/pdfs/psc-guide.pdf", description: "Complete PSC exam preparation guide" },
      { title: "PSC Previous Questions", url: "/pdfs/psc-old-questions.pdf", description: "PSC past question papers" },
    ],
    websiteUrl: "https://psc.gov.np",
    websiteLabel: "psc.gov.np",
  },
  nrb: {
    youtubeQuery: "nepal rastra bank preparation",
    pdfs: [
      { title: "NRB Exam Guide", url: "/pdfs/nrb-guide.pdf", description: "NRB exam preparation material" },
      { title: "NRB Model Questions", url: "/pdfs/nrb-model-questions.pdf", description: "NRB model question papers" },
    ],
    websiteUrl: "https://www.nrb.org.np",
    websiteLabel: "nrb.org.np",
  },
  nepalPolice: {
    youtubeQuery: "nepal police exam preparation",
    pdfs: [
      { title: "Nepal Police Exam Guide", url: "/pdfs/police-guide.pdf", description: "Police service exam preparation" },
    ],
    websiteUrl: "https://www.nepalpolice.gov.np",
    websiteLabel: "nepalpolice.gov.np",
  },
};
