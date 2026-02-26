import {
  Code2,
  Layout,
  Palette,
  GitBranch,
  Database,
  Terminal,
  Globe,
  Smartphone,
} from "lucide-react";

export const skills = [
  { name: "React", icon: Code2 },
  { name: "JavaScript", icon: Code2 },
  { name: "TypeScript", icon: Code2 },
  { name: "HTML и CSS", icon: Layout },
  { name: "Tailwind CSS", icon: Palette },
  { name: "Git", icon: GitBranch },
  { name: "REST API", icon: Database },
  { name: "Vite", icon: Terminal },
  { name: "Адаптивная вёрстка", icon: Smartphone },
  { name: "Веб-производительность", icon: Globe },
];

export const projects = [
  {
    id: "1",
    title: "Портфолио",
    shortDescription: "Современное портфолио с анимациями и тёмной темой.",
    fullDescription:
      "Одностраничное портфолио в стиле glassmorphism с плавными анимациями при скролле и адаптивной вёрсткой. React, Vite, Framer Motion и Tailwind.",
    image: "/previews/portfolio.png",
    tags: ["React", "Vite", "Framer Motion", "Tailwind"],
    link: "#",
    repo: "https://github.com/shqwz/portfolio4.0",
  },
  {
    id: "2",
    title: "AKMO",
    shortDescription: "Компания по производству жалюзийных дверок и деревообработке.",
    fullDescription:
      "Сайт ООО «АКМО» — производство жалюзийных дверок, мебельного щита, сращенной дверной коробки и наличника. Спецификация, цены, контакты. Тверская обл., Нелидово.",
    image: "/previews/akmo.png",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://akmo.ru",
    repo: "#",
  },
  {
    id: "3",
    title: "Оковский лес",
    shortDescription: "Бренд артезианской питьевой воды.",
    fullDescription:
      "Сайт предприятия «Оковский лес» — питьевая артезианская вода, сертификаты качества, процесс добычи и доставки. Продукция и цены. Тверская обл., Нелидово.",
    image: "/previews/okovskiy-les.png",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://okovskiy-les.ru",
    repo: "#",
  },
  {
    id: "4",
    title: "Бельские двери",
    shortDescription: "Производство межкомнатных дверей из массива и шпона.",
    fullDescription:
      "Сайт производителя межкомнатных дверей: 16 коллекций, 132 модели, нестандартные размеры, +2000 вариантов цвета. На рынке с 2005 года. Тверская обл., Белый. Стек: HTML5, CSS3, стили в общих файлах или в коде страниц; ванильный JavaScript или jQuery для интерактивности.",
    image: "/previews/beldveri.png",
    tags: ["HTML5", "CSS3", "JavaScript", "jQuery"],
    link: "https://www.beldveri.ru",
    repo: "#",
  },
];

export const experience = [
  {
    period: "2023 – н. в.",
    role: "Frontend-разработчик",
    company: "Технологическая компания",
    description:
      "Разработка отзывчивых веб-приложений на React, поддержка дизайн-систем и взаимодействие с UX и бэкенд-командами.",
  },
  {
    period: "2021 – 2023",
    role: "Младший Frontend-разработчик",
    company: "Стартап Inc",
    description:
      "Разработка UI-компонентов, исправление ошибок и участие в миграции с jQuery на React.",
  },
  {
    period: "2020 – 2021",
    role: "Стажёр веб-разработчика",
    company: "Цифровое агентство",
    description:
      "Вёрстка лендингов и небольших сайтов для клиентов на HTML, CSS и JavaScript.",
  },
];

export const contact = {
  name: "Портфолио",
  role: "Frontend Developer",
  telegram: "https://t.me/shqwlp",
  telegramHandle: "@shqwlp",
  instagram: "https://instagram.com/shqw___",
  instagramHandle: "shqw___",
  github: "https://github.com/shqwz",
  email: "anton_lazurin@mail.ru",
};
