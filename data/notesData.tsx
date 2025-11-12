import { ImageSourcePropType } from "react-native";

export const notes: Note[] = [
  {
    id: 1,
    image: require("@/assets/images/img-01.png"),
    title: "Belajar Mobile App",
    description: "Belajar membuat aplikasi mobile app",
    date: "29 Oktober 2025",
  },
  {
    id: 2,
    image: require("@/assets/images/img-02.png"),
    title: "Belajar baclkend",
    description: "Belajar membuat website api",
    date: "30 Oktober 2025",
  },
  {
    id: 3,
    image: require("@/assets/images/img-03.png"),
    title: "Belajar baclkend",
    description: "Belajar membuat website api",
    date: "30 Oktober 2025",
  },
  {
    id: 4,
    image: require("@/assets/images/img-04.png"),
    title: "Belajar baclkend",
    description: "Belajar membuat website api",
    date: "30 Oktober 2025",
  },
  {
    id: 5,
    image: require("@/assets/images/img-02.png"),
    title: "Belajar baclkend",
    description: "Belajar membuat website api",
    date: "30 Oktober 2025",
  },
  {
    id: 6,
    image: require("@/assets/images/img-03.png"),
    title: "Belajar baclkend",
    description: "Belajar membuat website api",
    date: "30 Oktober 2025",
  },
  {
    id: 7,
    image: require("@/assets/images/img-04.png"),
    title: "Belajar baclkend",
    description: "Belajar membuat website api",
    date: "30 Oktober 2025",
  },
  {
    id: 8,
    image: require("@/assets/images/img-04.png"),
    title: "Belajar baclkend",
    description: "Belajar membuat website api",
    date: "30 Oktober 2025",
  },
];

type Note = {
  id: number;
  image: ImageSourcePropType | { uri: string };
  title: string;
  description: string;
  date: string;
};