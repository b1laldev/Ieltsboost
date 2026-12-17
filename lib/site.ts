export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ieltsboost.site"
).replace(/\/$/, "");

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (p: string) => `${BASE_PATH}${p}`;

export const NAME = "Anasxon Yunusov";
export const BRAND = "IELTS Boost";

export const TELEGRAM = "https://t.me/Yunusov_A1";
export const CHANNEL = "https://t.me/ieltsboost1";
export const MAPS = "https://maps.app.goo.gl/BWqTb2QsSezvQzsQ9";

export const FAQ = [
  {
    q: "Who is Anasxon Yunusov?",
    a: "Anasxon Yunusov is an English teacher with 10+ years of teaching experience who prepares students for IELTS. He holds a Cambridge CELTA (Pass, 2022), scored IELTS Academic 8.0, and completed British Council IELTS teacher training on Writing and Speaking.",
  },
  {
    q: "What is IELTS Boost?",
    a: "IELTS Boost is Anasxon Yunusov's IELTS preparation project: offline courses and a Telegram channel focused on Listening, Reading, Writing and Speaking.",
  },
  {
    q: "How can I join the IELTS Boost offline courses?",
    a: "Message @Yunusov_A1 on Telegram. You can also follow the IELTS Boost channel, @ieltsboost1, for updates.",
  },
  {
    q: "What results do IELTS Boost students get?",
    a: "Recent students scored IELTS Academic overall up to 8.5, with Listening up to 8.5 and Reading up to 9.0 (One Skill Retake). Their real certificates are shown on the site.",
  },
];

export const KEYWORDS = [
  "Anasxon Yunusov",
  "Anasxon Yunusov IELTS",
  "Anasxon Yunosov",
  "Anasxon Yunosov IELTS",
  "Anasxon Yunusov IELTS Boost",
  "Anasxon IELTS",
  "Yunusov Anasxon",
  "Anaskhon Yunusov",
  "Anaskhon Yunusov IELTS",
  "Anaskhon Yunusov IELTS Boost",
  "Anaskhan Yunusov",
  "Anas Yunusov IELTS",
  "Yunusov Anaskhon",
  "Анасхон Юнусов",
  "IELTS Boost",
  "IELTSBoost",
  "ielts boost uz",
  "IELTS teacher",
  "IELTS preparation",
  "IELTS offline courses",
  "IELTS kurslari",
  "IELTS kursi",
  "IELTS ustoz",
  "IELTS speaking",
  "IELTS writing",
  "CELTA teacher",
  "English teacher",
  "ingliz tili o'qituvchisi",
];
