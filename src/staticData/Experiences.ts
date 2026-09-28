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
  key: string;
  company: string;
  link?: string;
  startDate: string;
  endDate: string;
  logo?: string;
  logoDarkInvert?: boolean;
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
    key: "thecompanyland",
    company: "The Company Land",
    link: "https://thecompanyland.ai/",
    startDate: "Dec 2025",
    endDate: "Present",
    logo: "TheCompanyLandLogo.png",
    technos: [
      { url: NextLogo, name: "Next.js", darkInvert: true },
      { url: TypeScriptLogo, name: "TypeScript" },
      { url: NestLogo, name: "Nest" },
      { url: PostgreSQLLogo, name: "PostgreSQL" },
    ],
  },
  {
    key: "treefrog",
    company: "Treefrog Therapeutics",
    link: "https://treefrog.fr/",
    startDate: "Apr 2025",
    endDate: "Oct 2025",
    logo: "TreefrogLogo.webp",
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
    key: "yalink2",
    company: "Yalink",
    link: "https://yalink.fr/",
    startDate: "Sep 2024",
    endDate: "Feb 2025",
    logo: "YalinkLogo.svg",
    logoDarkInvert: true,
    technos: [
      { url: NextLogo, name: "Next.js", darkInvert: true },
      { url: TypeScriptLogo, name: "TypeScript" },
      { url: GraphQLLogo, name: "GraphQL" },
      { url: FigmaLogo, name: "Figma" },
    ],
  },
  {
    key: "keimyung",
    company: "Keimyung University",
    link: "https://www.kmu.ac.kr/uni/eng/main.jsp",
    startDate: "Aug 2023",
    endDate: "Jun 2024",
    logo: "KeimyungLogo.webp",
    technos: [
      { url: UnityLogo, name: "Unity", darkInvert: true },
      { url: CSharpLogo, name: "CSharp" },
      { url: CppLogo, name: "C++" },
      { url: JiraLogo, name: "Jira" },
      { url: GitHubLogo, name: "GitHub", darkInvert: true },
    ],
  },
  {
    key: "yalink1",
    company: "Yalink",
    link: "https://yalink.fr/",
    startDate: "Apr 2023",
    endDate: "Aug 2023",
    logo: "YalinkLogo.svg",
    logoDarkInvert: true,
    technos: [
      { url: NextLogo, name: "Next.js", darkInvert: true },
      { url: TypeScriptLogo, name: "TypeScript" },
      { url: GraphQLLogo, name: "GraphQL" },
      { url: FigmaLogo, name: "Figma" },
    ],
  },
  {
    key: "medali",
    company: "Medali",
    link: "https://medali.fr/",
    startDate: "Sep 2023",
    endDate: "Present",
    logo: "MedaliLogo.webp",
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
    key: "innovationHub",
    company: "Epitech - Innovation Hub",
    link: "https://www.epitech.eu/",
    startDate: "Jan 2022",
    endDate: "Jul 2022",
    logo: "EpitechLogo.webp",
    tags: ["Project management", "Arduino", "3D Printing"],
  },
  {
    key: "premierTech",
    company: "Premier Tech Digital",
    link: "https://www.ptdigital.com/",
    startDate: "Jul 2021",
    endDate: "Dec 2021",
    logo: "PremierTechLogo.webp",
    logoDarkInvert: true,
    tags: ["C#", "Ignition", "Operations Hub"],
  },
  {
    key: "epitech",
    company: "Epitech",
    link: "https://www.epitech.eu/",
    startDate: "Sep 2020",
    endDate: "Sep 2025",
    logo: "EpitechLogo.webp",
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
