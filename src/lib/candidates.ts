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
  | "book"
  | "clock"
  | "key"
  | "om"
  | "pen"
  | "pencil"
  | "scale"
  | "sun";

export const CANDIDATES: Candidate[] = [
  {
    id: "student1",
    serial: 1,
    name: "Aarushi Chandak",
    photo: "/candidates/student1.png",
    emblem: "key",
    accent: "#d4af37",
    gender: "F",
  },
  {
    id: "student2",
    serial: 2,
    name: "Ananya Sharma",
    photo: "/candidates/student2.png",
    emblem: "scale",
    accent: "#e879a6",
    gender: "F",
  },
  {
    id: "student3",
    serial: 3,
    name: "Siddhi Vyas",
    photo: "/candidates/student3.png",
    emblem: "om",
    accent: "#f0a23b",
    gender: "F",
  },
  {
    id: "student4",
    serial: 4,
    name: "Siya Didwania",
    photo: "/candidates/student4.png",
    emblem: "pencil",
    accent: "#ff8c42",
    gender: "F",
  },
  {
    id: "student5",
    serial: 5,
    name: "Ajit Jadhao",
    photo: "/candidates/student5.png",
    emblem: "clock",
    accent: "#f5d442",
    gender: "M",
  },
  {
    id: "student6",
    serial: 6,
    name: "Kamal Sanghani",
    photo: "/candidates/student6.jpg",
    emblem: "book",
    accent: "#2dd4bf",
    gender: "M",
  },
  {
    id: "student7",
    serial: 7,
    name: "Laksh Moona",
    photo: "/candidates/student7.png",
    emblem: "pen",
    accent: "#5b8def",
    gender: "M",
  },
  {
    id: "student8",
    serial: 8,
    name: "Vedant Wankhade",
    photo: "/candidates/student8.png",
    emblem: "sun",
    accent: "#8B5CF6",
    gender: "M",
  },
];
