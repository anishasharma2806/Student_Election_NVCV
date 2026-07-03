export type Candidate = {
  id: string;
  serial: number;
  name: string;
  photo: string;
  emblem: EmblemKey;
  accent: string;
  gender: "M" | "F";
};

export type EmblemKey =
  | "sunflower"
  | "clock"
  | "bell"
  | "crown"
  | "dart"
  | "flames"
  | "mic"
  | "open-book"
  | "rose"
  | "school"
  | "star"
  | "pen"
  | "sword"
  | "trophy"
  | "tulip"
  | "sun"
  | "unity"
  | "lion"
  | "eagle";

export const CANDIDATES: Candidate[] = [
  {
    id: "student1",
    serial: 1,
    name: "HITESH KASLIWAL",
    photo: "/candidates/student1.jpg",
    emblem: "sunflower",
    accent: "#d4af37", // Gold
    gender: "F",
  },
  {
    id: "student2",
    serial: 2,
    name: "HRUTUJA SABLE",
    photo: "/candidates/student2.jpg",
    emblem: "clock",
    accent: "#e879a6", // Soft Pink
    gender: "F",
  },
  {
    id: "student3",
    serial: 3,
    name: "AARYA KATHOLE",
    photo: "/candidates/student3.jpg",
    emblem: "star",
    accent: "#f0a23b", // Orange-Yellow
    gender: "F",
  },
  {
    id: "student4",
    serial: 4,
    name: "MANVI SANGHAVI",
    photo: "/candidates/student4.jpg",
    emblem: "trophy",
    accent: "#ff8c42", // Bright Orange
    gender: "F",
  },
  {
    id: "student5",
    serial: 5,
    name: "AARUSHI AGRAWAL",
    photo: "/candidates/student5.jpg",
    emblem: "dart",
    accent: "#f5d442", // Yellow
    gender: "F",
  },
  {
    id: "student6",
    serial: 6,
    name: "ANVI SURATKAR",
    photo: "/candidates/student6.jpg",
    emblem: "sun",
    accent: "#2dd4bf", // Teal
    gender: "F",
  },
  {
    id: "student7",
    serial: 7,
    name: "SHAMBHAVI JOSHI",
    photo: "/candidates/student7.jpg",
    emblem: "crown",
    accent: "#5b8def", // Soft Blue
    gender: "F",
  },
  {
    id: "student8",
    serial: 8,
    name: "LAVANYA GADODIYA",
    photo: "/candidates/student8.jpg",
    emblem: "tulip",
    accent: "#8B5CF6", // Purple
    gender: "F",
  },
  {
    id: "student9",
    serial: 9,
    name: "SHUBHADA LOKHANDE",
    photo: "/candidates/student9.jpg",
    emblem: "unity",
    accent: "#ef4444", // Red
    gender: "F",
  },
  {
    id: "student10",
    serial: 10,
    name: "ANANYA CHAHAKAR",
    photo: "/candidates/student10.jpg",
    emblem: "pen",
    accent: "#10b981", // Emerald Green
    gender: "F",
  },
  {
    id: "student11",
    serial: 11,
    name: "ANUSHREE BAWANE",
    photo: "/candidates/student11.jpg",
    emblem: "eagle",
    accent: "#1d4ed8", // Royal Blue
    gender: "F",
  },
  {
    id: "student12",
    serial: 12,
    name: "DEVYANI GOMASE",
    photo: "/candidates/student12.jpg",
    emblem: "school",
    accent: "#f43f5e", // Rose Red
    gender: "F",
  },
  {
    id: "student13",
    serial: 1,
    name: "RITWIK CHAUDHARI",
    photo: "/candidates/student13.jpg",
    emblem: "rose",
    accent: "#84cc16", // Lime Green
    gender: "M",
  },
  {
    id: "student14",
    serial: 2,
    name: "ASMIT DOLAS",
    photo: "/candidates/student14.jpg",
    emblem: "flames",
    accent: "#06b6d4", // Cyan
    gender: "M",
  },
  {
    id: "student15",
    serial: 3,
    name: "PRIYANSHU MASNE",
    photo: "/candidates/student15.jpg",
    emblem: "sword",
    accent: "#d946ef", // Fuchsia
    gender: "M",
  },
  {
    id: "student16",
    serial: 4,
    name: "GAURANK RATHI",
    photo: "/candidates/student16.jpg",
    emblem: "open-book",
    accent: "#f97316", // Burnt Orange
    gender: "M",
  },
  {
    id: "student17",
    serial: 5,
    name: "PARTH PALIWAL",
    photo: "/candidates/student17.jpg",
    emblem: "mic",
    accent: "#4338ca", // Indigo
    gender: "M",
  },
  {
    id: "student18",
    serial: 6,
    name: "SANCHIT GHATOL",
    photo: "/candidates/student18.jpg",
    emblem: "bell",
    accent: "#14b8a6", // Dark Teal
    gender: "M",
  },
  {
    id: "student19",
    serial: 7,
    name: "LIKHIT RATHI",
    photo: "/candidates/student19.jpg",
    emblem: "lion",
    accent: "#be185d", // Dark Pink
    gender: "M",
  },
];
