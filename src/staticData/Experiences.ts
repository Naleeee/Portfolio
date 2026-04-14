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
  title: string;
  description: string;
  technos?: { url: string; name: string }[];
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
    company: "Treefrog Therapeutics",
    link: "https://treefrog.fr/",
    startDate: "Apr 2025",
    endDate: "Present",
    logo: "TreefrogLogo.png",
    title: "Fullstack web developer",
    description: `
      Creation of an app to visualize, compare and organize data. Multiple chart generation
      through many available formulas types. Uses Prime Vue components for a better user experience and prisma ORM for database management.
      Easily import and centralize data throughout many teams.
    `,
    technos: [
      { url: VueLogo, name: "Vue.js" },
      { url: TypeScriptLogo, name: "TypeScript" },
      { url: ExpressLogo, name: "Express" },
      { url: CypressLogo, name: "Cypress" },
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
    title: "Fullstack web AI developer",
    description:
      "Development of a web application to help freelancers find jobs and manage their projects. Uses nhost and hasura for simple backend and database management. Integration of AI features to enhance salesman experience and productivity.",
    technos: [
      { url: NextLogo, name: "Next.js" },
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
    logo: "KeimyungLogo.png",
    title: "Game designer and developer",
    description:
      "Exchange program in South Korea. Development of multiple 2D and 3D games using Unity and C#. IA bosses, level design multiplayer and game mechanics implementation.",
    technos: [
      { url: UnityLogo, name: "Unity" },
      { url: CSharpLogo, name: "CSharp" },
      { url: CppLogo, name: "C++" },
      { url: JiraLogo, name: "Jira" },
      { url: GitHubLogo, name: "GitHub" },
    ],
  },
  {
    company: "Yalink",
    link: "https://yalink.fr/",
    startDate: "Apr 2023",
    endDate: "Aug 2023",
    logo: "YalinkLogo.svg",
    title: "Fullstack web developer",
    description:
      "Creation of a web application to help freelancers find jobs and manage their projects. UI design and improvement of existing project.",
    technos: [
      { url: NextLogo, name: "Next.js" },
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
    logo: "MedaliLogo.png",
    title: "Frontend app and web developer",
    description:
      "Creation of a hospital bed management software to simplify and optimize hospital's patients workflow, and improve healthcare professionals in their day to day tasks. Working with a team of 8 students, with large timezone differences.",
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
      { url: CypressLogo, name: "Cypress" },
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
    logo: "EpitechLogo.png",
    title: "Innovation Hub coordinator",
    description:
      "Coordinator of the innovation section of Epitech at Bordeaux. Mentoring and assisting students on their personal innovative projects. Coordinated events, talks and workshops featuring guest speakers from external organizations.",
    tags: ["Project management", "Arduino", "3D Printing"],
  },
  {
    company: "Premier Tech Digital",
    link: "https://www.ptdigital.com/",
    startDate: "Jul 2021",
    endDate: "Dec 2021",
    logo: "PremierTechLogo.png",
    title: "Industrial application developer",
    description:
      "Creation of multiple tools to manage production lines. Development of integrated programs to manage calculations and sensors.",
    tags: ["C#", "Ignition", "Operations Hub"],
  },
  {
    company: "Epitech",
    link: "https://www.epitech.eu/",
    startDate: "Sep 2020",
    endDate: "Sep 2025",
    logo: "EpitechLogo.png",
    title: "Informatic developer student",
    description:
      "5 years diploma including multiple IT sectors like low-level programming, object oriented, web, devops,  cybersecurity...",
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
