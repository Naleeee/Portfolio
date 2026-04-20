import BulmaLogo from "@/assets/images/Projects/TechIcons/Bulma.svg?url";
import CppLogo from "@/assets/images/Projects/TechIcons/C++.svg?url";
import CLogo from "@/assets/images/Projects/TechIcons/C.svg?url";
import ConfluenceLogo from "@/assets/images/Projects/TechIcons/Confluence.svg?url";
import CSharpLogo from "@/assets/images/Projects/TechIcons/CSharp.svg?url";
import CypressLogo from "@/assets/images/Projects/TechIcons/Cypress.svg?url";
import DockerLogo from "@/assets/images/Projects/TechIcons/Docker.svg?url";
import ExpressLogo from "@/assets/images/Projects/TechIcons/Express.svg?url";
import FigmaLogo from "@/assets/images/Projects/TechIcons/Figma.svg?url";
import GitHubLogo from "@/assets/images/Projects/TechIcons/GitHub.svg?url";
import GitLabLogo from "@/assets/images/Projects/TechIcons/GitLab.svg?url";
import GraphQLLogo from "@/assets/images/Projects/TechIcons/GraphQL.svg?url";
import JiraLogo from "@/assets/images/Projects/TechIcons/Jira.svg?url";
import KubernetesLogo from "@/assets/images/Projects/TechIcons/Kubernetes.svg?url";
import MySQLLogo from "@/assets/images/Projects/TechIcons/MySQL.svg?url";
import NestLogo from "@/assets/images/Projects/TechIcons/Nest.js.svg?url";
import DotNetLogo from "@/assets/images/Projects/TechIcons/NET core.svg?url";
import NextLogo from "@/assets/images/Projects/TechIcons/Next.js.svg?url";
import PostgreSQLLogo from "@/assets/images/Projects/TechIcons/PostgreSQL.svg?url";
import PythonLogo from "@/assets/images/Projects/TechIcons/Python.svg?url";
import ReactLogo from "@/assets/images/Projects/TechIcons/React.svg?url";
import SonarQubeLogo from "@/assets/images/Projects/TechIcons/SonarQube.svg?url";
import TypeScriptLogo from "@/assets/images/Projects/TechIcons/TypeScript.svg?url";
import UnityLogo from "@/assets/images/Projects/TechIcons/Unity.svg?url";
import ViteLogo from "@/assets/images/Projects/TechIcons/Vite.js.svg?url";
import VueLogo from "@/assets/images/Projects/TechIcons/Vue.js.svg?url";

export interface Experience {
  company: string;
  link: string;
  startDate: string;
  endDate: string;
  logo?: string;
  logoDarkInvert?: boolean;
  title: string;
  description: string;
  technos?: { url: string; name: string; darkInvert?: boolean }[];
  tags?: string[];
}

const experienceLogos = import.meta.glob<string>("/src/assets/images/Experiences/*", {
  eager: true,
  import: "default",
  query: "?url",
});

export function getExperienceLogo(filename: string): string {
  return experienceLogos[`/src/assets/images/Experiences/${filename}`] ?? "";
}

export const ExperiencesList: Experience[] = [
  {
    company: "Comptastar / Paystar",
    link: "https://comptastar.fr/",
    startDate: "Dec 2025",
    endDate: "Present",
    logo: "ComptastarLogo.svg",
    title: "Fullstack AI Developer",
    description:
      "Created an application for managing companies. From accounting to invoicing and managing OCR for documents analyses by AI, it streamlines operations and provides real-time insights by using AI to optimize results and user experience. Developed with Next.js, TypeScript, Nest.js and PostgreSQL for a seamless user experience.",
    technos: [
      { url: NextLogo, name: "Next.js", darkInvert: true },
      { url: TypeScriptLogo, name: "TypeScript" },
      { url: NestLogo, name: "Nest" },
      { url: PostgreSQLLogo, name: "PostgreSQL" },
    ],
  },
  {
    company: "Treefrog Therapeutics",
    link: "https://treefrog.fr/",
    startDate: "Apr 2025",
    endDate: "Oct 2025",
    logo: "TreefrogLogo.webp",
    title: "Fullstack Developer",
    description:
      "Built a data visualization app for comparing and organizing datasets. Implemented dynamic chart generation with multiple formula types, PrimeVue components for UX and Prisma ORM for database management. Enabled cross-team data import and centralization.",
    technos: [
      { url: VueLogo, name: "Vue.js" },
      { url: TypeScriptLogo, name: "TypeScript" },
      { url: ExpressLogo, name: "Express", darkInvert: true },
      { url: CypressLogo, name: "Cypress", darkInvert: true },
      { url: FigmaLogo, name: "Figma" },
      { url: PostgreSQLLogo, name: "PostgreSQL" },
    ],
  },
  {
    company: "Yalink",
    link: "https://yalink.fr/",
    startDate: "Sep 2024",
    endDate: "Feb 2025",
    logo: "YalinkLogo.svg",
    logoDarkInvert: true,
    title: "Fullstack AI Developer",
    description:
      "Developed a web platform connecting freelancers with job opportunities. Built on Nhost and Hasura for backend and database management. Integrated AI features to boost sales team efficiency and productivity.",
    technos: [
      { url: NextLogo, name: "Next.js", darkInvert: true },
      { url: TypeScriptLogo, name: "TypeScript" },
      { url: GraphQLLogo, name: "GraphQL" },
      { url: FigmaLogo, name: "Figma" },
    ],
  },
  {
    company: "Keimyung University",
    link: "https://www.kmu.ac.kr/uni/eng/main.jsp",
    startDate: "Aug 2023",
    endDate: "Jun 2024",
    logo: "KeimyungLogo.webp",
    title: "Game Designer & Developer",
    description:
      "Exchange year in South Korea. Developed multiple 2D and 3D games using Unity and C#, including AI boss behaviors, multiplayer level design and core game mechanics.",
    technos: [
      { url: UnityLogo, name: "Unity", darkInvert: true },
      { url: CSharpLogo, name: "CSharp" },
      { url: CppLogo, name: "C++" },
      { url: JiraLogo, name: "Jira" },
      { url: GitHubLogo, name: "GitHub", darkInvert: true },
    ],
  },
  {
    company: "Yalink",
    link: "https://yalink.fr/",
    startDate: "Apr 2023",
    endDate: "Aug 2023",
    logo: "YalinkLogo.svg",
    logoDarkInvert: true,
    title: "Fullstack Developer",
    description:
      "Built a web application helping freelancers find opportunities and manage projects. Designed UI components and improved the existing codebase.",
    technos: [
      { url: NextLogo, name: "Next.js", darkInvert: true },
      { url: TypeScriptLogo, name: "TypeScript" },
      { url: GraphQLLogo, name: "GraphQL" },
      { url: FigmaLogo, name: "Figma" },
    ],
  },
  {
    company: "Medali",
    link: "https://medali.fr/",
    startDate: "Sep 2023",
    endDate: "Present",
    logo: "MedaliLogo.webp",
    title: "Frontend Developer",
    description:
      "Built a hospital bed management platform to streamline patient flow and support healthcare professionals. Collaborated with a distributed team of 8 across multiple time zones.",
    technos: [
      { url: VueLogo, name: "Vue.js" },
      { url: TypeScriptLogo, name: "TypeScript" },
      { url: BulmaLogo, name: "Bulma" },
      { url: ViteLogo, name: "Vite.js" },
      { url: DotNetLogo, name: ".NET Core" },
      { url: DockerLogo, name: "Docker" },
      { url: JiraLogo, name: "Jira" },
      { url: GitLabLogo, name: "GitLab" },
      { url: FigmaLogo, name: "Figma" },
      { url: CypressLogo, name: "Cypress", darkInvert: true },
      { url: SonarQubeLogo, name: "SonarQube" },
      { url: MySQLLogo, name: "MySQL" },
      { url: ConfluenceLogo, name: "Confluence" },
    ],
  },
  {
    company: "Epitech - Innovation Hub",
    link: "https://www.epitech.eu/",
    startDate: "Jan 2022",
    endDate: "Jul 2022",
    logo: "EpitechLogo.webp",
    title: "Innovation Hub Coordinator",
    description:
      "Led Epitech Bordeaux's innovation program. Mentored students on personal innovative projects, organized events, talks and workshops with external industry speakers.",
    tags: ["Project management", "Arduino", "3D Printing"],
  },
  {
    company: "Premier Tech Digital",
    link: "https://www.ptdigital.com/",
    startDate: "Jul 2021",
    endDate: "Dec 2021",
    logo: "PremierTechLogo.webp",
    logoDarkInvert: true,
    title: "Industrial Application Developer",
    description:
      "Developed tools for production line management. Built integrated programs for automated calculations and sensor data processing.",
    tags: ["C#", "Ignition", "Operations Hub"],
  },
  {
    company: "Epitech",
    link: "https://www.epitech.eu/",
    startDate: "Sep 2020",
    endDate: "Sep 2025",
    logo: "EpitechLogo.webp",
    title: "Computer Science Student",
    description:
      "5-year degree covering low-level programming, object-oriented design, web development, DevOps and cybersecurity.",
    technos: [
      { url: CLogo, name: "C" },
      { url: CppLogo, name: "C++" },
      { url: ReactLogo, name: "React" },
      { url: TypeScriptLogo, name: "TypeScript" },
      { url: DockerLogo, name: "Docker" },
      { url: PythonLogo, name: "Python" },
      { url: KubernetesLogo, name: "Kubernetes" },
    ],
  },
];
