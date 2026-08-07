export type Project = {
  role: string;
  title: string;
  period: string;
  stack: string[];
  points: string[];
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type Achievement = {
  year: string;
  title: string;
  place: string;
};

export const profile = {
  name: "Kelvin",
  role: "Web Developer / Cyber Security Enthusiast",
  location: "Batam, Kepulauan Riau",
  phone: "082174668257",
  email: "nivlzk050306@gmail.com",
  tagline:
    "Lulusan RPL yang senang membongkar cara kerja web — dari merapikan tampilan sampai mencari celah keamanannya.",
};

export const projects: Project[] = [
  {
    role: "Personal Project",
    title: "Website Portofolio",
    period: "2024 — 2025",
    stack: ["React", "Next.js", "Tailwind CSS"],
    points: [
      "Membangun antarmuka responsif untuk berbagai ukuran perangkat.",
      "Menyusun komponen modern dengan perhatian pada performa loading.",
      "Deployment dan pemeliharaan dikerjakan mandiri dari awal sampai akhir.",
    ],
  },
  {
    role: "Frontend Developer",
    title: "Project Website Sekolah",
    period: "2024 — 2025",
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap / Tailwind"],
    points: [
      "Mengembangkan antarmuka website sekolah bersama tim.",
      "Tampilan disesuaikan untuk desktop maupun mobile.",
      "Ikut menguji dan memperbaiki bug sebelum rilis.",
    ],
  },
  {
    role: "Website Developer",
    title: "Situs Berbasis WordPress",
    period: "2024 — 2025",
    stack: ["WordPress", "PHP", "MySQL"],
    points: [
      "Mengelola tema, plugin, dan struktur halaman.",
      "Mengoptimalkan tampilan agar lebih ringan dan responsif.",
      "Pemeliharaan konten dilakukan secara berkala.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Bahasa & Framework",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "Python",
      "PHP",
      "Laravel",
      "React.js",
      "Next.js",
      "Bootstrap",
      "WordPress",
    ],
  },
  {
    label: "Tools & Keamanan",
    items: [
      "Git / GitHub",
      "Burp Suite",
      "Nmap",
      "Wireshark",
      "XAMPP",
      "MySQL",
      "Vibe Coder",
      "VS Code",
    ],
  },
  {
    label: "Sistem Operasi",
    items: ["Windows", "Linux Ubuntu"],
  },
];

export const achievements: Achievement[] = [
  {
    year: "2025",
    title: "2nd Place — LKS Cyber Security",
    place: "Fokus Capture The Flag (CTF), Administrasi Linux & Keamanan Jaringan",
  },
  {
    year: "2023",
    title: "1st Place — Innovation Technology Competition",
    place: "Festival Sumpah Pemuda Kepulauan Riau",
  },
];

export const certifications = [
  {
    year: "2025",
    title: "Software Engineering Competency Assessment (UKK)",
    note: "Predikat: Sangat Kompeten",
  },
];

export const education = {
  school: "SMK Negeri 4 Tanjungpinang",
  major: "Rekayasa Perangkat Lunak (RPL)",
  period: "2022 — 2025",
  focus: "Fokus pada Web Development & Database",
};
