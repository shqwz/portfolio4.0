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
    title: "Дашборд интернет-магазина",
    shortDescription: "Админ-панель с аналитикой и управлением заказами.",
    fullDescription:
      "Полнофункциональная админ-панель для интернет-магазина на React и Tailwind. Аналитика в реальном времени, управление заказами, учёт товаров и адаптивный интерфейс.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    tags: ["React", "Tailwind", "Chart.js", "REST API"],
    link: "#",
    repo: "#",
  },
  {
    id: "2",
    title: "Приложение для задач",
    shortDescription: "Канбан-доска с перетаскиванием карточек.",
    fullDescription:
      "Приложение для управления задачами с канбан-досками, перетаскиванием карточек, обновлениями в реальном времени и совместной работой в команде.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=500&fit=crop",
    tags: ["React", "Framer Motion", "LocalStorage"],
    link: "#",
    repo: "#",
  },
  {
    id: "3",
    title: "Сайт-портфолио",
    shortDescription: "Современное портфолио с анимациями и тёмной темой.",
    fullDescription:
      "Одностраничное портфолио в стиле glassmorphism с плавными анимациями при скролле и адаптивной вёрсткой. React, Vite и Framer Motion.",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=500&fit=crop",
    tags: ["React", "Vite", "Framer Motion", "Tailwind"],
    link: "#",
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
