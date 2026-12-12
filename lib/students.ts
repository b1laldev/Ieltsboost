export type Student = {
  id: string; // image key
  overall: string;
  l: string; r: string; w: string; s: string;
  date: string;
  note?: string;
};

// Scores read from the students' IELTS Test Report Forms. Names, IDs, dates of birth and form numbers are masked in the images.
export const STUDENTS: Student[] = [
  { id: "s12", overall: "8.0", l: "8.5", r: "8.5", w: "7.0", s: "7.0", date: "Aug 2026" },
  { id: "s11", overall: "7.5", l: "8.0", r: "7.5", w: "7.0", s: "6.5", date: "Aug 2026" },
  { id: "s8", overall: "7.0", l: "8.0", r: "7.0", w: "7.0", s: "6.0", date: "Nov 2026" },
  { id: "s9", overall: "7.0", l: "8.0", r: "9.0", w: "6.0", s: "5.5", date: "Sep 2026", note: "Reading: One Skill Retake" },
  { id: "s3", overall: "7.0", l: "7.5", r: "7.0", w: "7.5", s: "6.5", date: "Jul 2026" },
  { id: "s5", overall: "7.0", l: "7.5", r: "6.5", w: "6.5", s: "6.5", date: "Sep 2026" },
  { id: "s10", overall: "6.5", l: "7.5", r: "7.0", w: "6.0", s: "6.0", date: "Jul 2026" },
  { id: "s6", overall: "6.0", l: "6.5", r: "6.0", w: "6.0", s: "6.0", date: "Sep 2026" },
  { id: "s7", overall: "6.0", l: "8.0", r: "4.5", w: "6.0", s: "6.0", date: "Aug 2026" },
  { id: "s4", overall: "6.0", l: "6.0", r: "5.5", w: "5.5", s: "6.0", date: "Jul 2026" },
];
