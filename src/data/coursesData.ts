type statusFormationCourse = "Cursando" | "Finalizado";

interface FormationCourse {
  id: string;
  title: string;
  institution: string;
  status: statusFormationCourse;
  date: string;
  img: string;
  certificate: string;
}

export const formation: FormationCourse[] = [
  {
    id: "1001",
    title: "Análise e desenvolvimento de sistemas",
    institution: "Faculdade Anhanguera de Piracicaba",
    status: "Finalizado",
    date: "2026",
    img: "https://i.imgur.com/bcAUFI8.png",
    certificate: "",
  },
];

export const courses: FormationCourse[] = [
  {
    id: "1",
    title: "Fullstack Pro",
    institution: "Sujeito Programador",
    status: "Cursando",
    date: "2026",
    img: "https://i.imgur.com/Nt263Qt.png",
    certificate: "",
  },
  {
    id: "2",
    title: "Desenvolvimento web completo",
    institution: "Udemy",
    status: "Finalizado",
    date: "2025",
    img: "https://i.imgur.com/LIHD4B7.jpeg",
    certificate:
      "https://www.udemy.com/certificate/UC-e293896e-fce6-4bad-817d-2db75025cc02/",
  },
  {
    id: "3",
    title: "Docker completo do zero ao avançado",
    institution: "Udemy",
    status: "Finalizado",
    date: "2025",
    img: "https://i.imgur.com/RKji5JE.jpeg",
    certificate:
      "https://www.udemy.com/certificate/UC-6d226802-6d5f-4862-aaa1-abf11665094f/",
  },
];
