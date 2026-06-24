export type Candidate = {
  id: string;
  serial: number;
  name: string;
  classInfo: string;
  position: string;
 photo: string;
  emblem: EmblemKey;
  accent: string;
};

export type EmblemKey =
  | "eagle"
  | "lotus"
  | "lion"
  | "sun"
  | "star"
  | "peacock"
  | "shield"
  | "dove";

export const CANDIDATES: Candidate[] = [
  {
    id: "c1",
    serial: 1,
    name: "Aarav Singh Rathod",
    classInfo: "Class XII — A",
    position: "Head Boy",
    photo: "/candidates/c1.jpg",
    emblem: "eagle",
    accent: "#d4af37",
  },
  {
    id: "c2",
    serial: 2,
    name: "Priya Nair",
    classInfo: "Class XII — B",
    position: "Head Girl",
    photo: "/candidates/c2.jpg",
    emblem: "lotus",
    accent: "#e879a6",
  },
  {
    id: "c3",
    serial: 3,
    name: "Rohan Deshmukh",
    classInfo: "Class XI — A",
    position: "Sports Captain",
    photo: "/candidates/c3.jpg",
    emblem: "lion",
    accent: "#f0a23b",
  },
  {
    id: "c4",
    serial: 4,
    name: "Ananya Iyer",
    classInfo: "Class XI — B",
    position: "Cultural Secretary",
    photo: "/candidates/c4.jpg",
    emblem: "sun",
    accent: "#ff8c42",
  },
  {
    id: "c5",
    serial: 5,
    name: "Kabir Singh Rathod",
    classInfo: "Class XII — C",
    position: "Vice Head Boy",
    photo: "/candidates/c5.jpg",
    emblem: "star",
    accent: "#f5d442",
  },
  {
    id: "c6",
    serial: 6,
    name: "Diya Joshi",
    classInfo: "Class XI — C",
    position: "Vice Head Girl",
    photo: "/candidates/c6.jpg",
    emblem: "peacock",
    accent: "#2dd4bf",
  },
  {
    id: "c7",
    serial: 7,
    name: "Arjun Singh Chauhan",
    classInfo: "Class XII — A",
    position: "Discipline Captain",
    photo: "/candidates/c7.jpg",
    emblem: "shield",
    accent: "#5b8def",
  },
  {
    id: "c8",
    serial: 8,
    name: "Sara Singh Rajput",
    classInfo: "Class XI — A",
    position: "Eco Club Head",
    photo: "/candidates/c8.jpg",
    emblem: "dove",
    accent: "#c7d2e0",
  },
];
