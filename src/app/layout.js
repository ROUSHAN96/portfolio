import { Outfit } from "next/font/google";
import "./globals.css";
import MotionProvider from "./component/MotionProvider";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const description =
  "Portfolio of Roushan Raj, a Computer Science student at NIT Arunachal Pradesh, full-stack developer and former Software Engineering Intern at Accenture. Builds scalable web apps with React, Next.js, Node.js, PostgreSQL and Docker, plus deep learning projects.";

export const metadata = {
  title: {
    default: "Roushan Raj | Full-Stack Developer & Software Engineer",
    template: "%s | Roushan Raj",
  },
  description,
  applicationName: "Roushan Raj Portfolio",
  authors: [{ name: "Roushan Raj", url: "https://github.com/ROUSHAN96" }],
  creator: "Roushan Raj",
  keywords: [
    "Roushan Raj",
    "Full-Stack Developer",
    "Software Engineer",
    "Web Developer",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "TypeScript",
    "Machine Learning",
    "Accenture",
    "Software Engineering Intern",
    "NIT Arunachal Pradesh",
    "Portfolio",
  ],
  openGraph: {
    type: "website",
    title: "Roushan Raj | Full-Stack Developer & Software Engineer",
    description,
    siteName: "Roushan Raj",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "Roushan Raj | Full-Stack Developer & Software Engineer",
    description,
    creator: "@ROUSHAN_RAJ_17",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fb" },
    { media: "(prefers-color-scheme: dark)", color: "#050a16" },
  ],
};

// Applies the saved (or system) colour theme before the first paint to avoid a flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={outfit.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen overflow-x-hidden font-sans leading-relaxed">
        <a
          href="#main"
          className="sr-only z-[100] rounded-lg bg-accent px-4 py-2 font-medium text-background focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <div className="page-backdrop" aria-hidden="true" />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
