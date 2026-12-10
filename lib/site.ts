export const SITE = {
  name: "Sir Wasif Tuition Center",
  phone: "0345-2377176",
  tel: "+923452377176",
  wa: "923452377176",
  address: "SB-16, Block “M”, North Nazimabad, Karachi",
  timing: "2:30 PM to 7 PM",
  facebook: "https://www.facebook.com/wasifkhan2022",
  instagram: "https://www.instagram.com/wasif_khan7176/",
  maps: "https://www.google.com/maps/search/?api=1&query=SB-16+Block+M+North+Nazimabad+Karachi",
};

export const waLink = (text?: string) =>
  `https://wa.me/${SITE.wa}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export type Cat = "admissions" | "english" | "events" | "classroom";

export const categories: { id: "all" | Cat; label: string }[] = [
  { id: "all", label: "All" },
  { id: "admissions", label: "Admissions" },
  { id: "english", label: "English course" },
  { id: "events", label: "Events and camps" },
  { id: "classroom", label: "Classroom" },
];

export const gallery: { src: string; alt: string; cat: Cat; caption: string }[] = [
  { src: "/gallery/g01.jpg", cat: "admissions", caption: "Admissions open", alt: "Sir Wasif Tuition Center poster for classes I to X, Science and General group, with graduates" },
  { src: "/gallery/g02.jpg", cat: "admissions", caption: "Classes I–X, XI–XII (Commerce)", alt: "Poster showing classes I to X and XI to XII Commerce with three graduates" },
  { src: "/gallery/g08.jpg", cat: "admissions", caption: "Science & General Group", alt: "Admissions poster for classes V till X, Science and General group, boards BSEK, AKUEB, ZUEB and CAIE" },
  { src: "/gallery/g12.jpg", cat: "admissions", caption: "Admissions open", alt: "Tilted admissions open banner for classes V till X" },
  { src: "/gallery/g14.jpg", cat: "admissions", caption: "Admissions open", alt: "Admissions open banner for Science and General group" },
  { src: "/gallery/g06.jpg", cat: "english", caption: "English Language Course", alt: "English Language Course poster with books and Big Ben" },
  { src: "/gallery/g04.jpg", cat: "english", caption: "English with Confidence", alt: "English with Confidence poster featuring instructor Miss Wajiha Hussain" },
  { src: "/gallery/g05.jpg", cat: "english", caption: "Speak English with Confidence", alt: "Speak English with Confidence poster with course schedule" },
  { src: "/gallery/g09.jpg", cat: "english", caption: "English Learning — online & physical", alt: "English learning poster, physical and online classes, instructor Ms Wajiha Hussain" },
  { src: "/gallery/g03.jpg", cat: "events", caption: "Summer Camp", alt: "Summer Camp poster with colouring, painting, games and clay art activities" },
  { src: "/gallery/g15.jpg", cat: "events", caption: "Kids Summer Camp", alt: "Collage of the admissions banner and Kids Summer Camp photos" },
  { src: "/gallery/g07.jpg", cat: "events", caption: "Happy Teachers’ Day", alt: "Teachers’ Day greeting with a child climbing wooden steps" },
  { src: "/gallery/g10.jpg", cat: "classroom", caption: "Learning together", alt: "Students working at tables with admission and summer camp posters on the wall" },
  { src: "/gallery/g11.jpg", cat: "classroom", caption: "Creative activity", alt: "A girl doing a craft activity at a table" },
  { src: "/gallery/g13.jpg", cat: "classroom", caption: "Group study", alt: "Students writing together around a table" },
];
