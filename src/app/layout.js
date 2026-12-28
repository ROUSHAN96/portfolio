import { Outfit, Ovo } from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "./globals.css";

// Font Awesome CSS is imported above, so stop it from injecting its own at runtime.
config.autoAddCss = false;

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const ovo = Ovo({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-ovo",
  display: "swap",
});

const description =
  "Portfolio of Roushan Raj, a full-stack web developer from India building responsive web applications with React, Next.js, Node.js and Tailwind CSS, with a strong interest in machine learning.";

export const metadata = {
  title: {
    default: "Roushan Raj | Full-Stack Web Developer",
    template: "%s | Roushan Raj",
  },
  description,
  applicationName: "Roushan Raj Portfolio",
  authors: [{ name: "Roushan Raj", url: "https://github.com/ROUSHAN96" }],
  creator: "Roushan Raj",
  keywords: [
    "Roushan Raj",
    "Full-Stack Developer",
    "Web Developer",
    "React",
    "Next.js",
    "Node.js",
    "Tailwind CSS",
    "Machine Learning",
    "Portfolio",
  ],
  openGraph: {
    type: "website",
    title: "Roushan Raj | Full-Stack Web Developer",
    description,
    siteName: "Roushan Raj",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "Roushan Raj | Full-Stack Web Developer",
    description,
    creator: "@ROUSHAN_RAJ_17",
  },
};

export const viewport = {
  themeColor: "#0f766e",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${ovo.variable} scroll-smooth bg-[linear-gradient(60deg,_rgb(247,_149,_51),_rgb(243,_112,_85),_rgb(239,_78,_123),_rgb(161,_102,_171),_rgb(80,_115,_184),_rgb(16,_152,_173),_rgb(7,_179,_155),_rgb(111,_186,_130))]`}
    >
      <body className="font-sans antialiased leading-8 overflow-x-hidden text-gray-900">
        <video
          src="/vid2.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          className="pointer-events-none fixed inset-0 -z-10 h-full w-full object-cover opacity-40 contrast-75 motion-reduce:hidden"
        />
        {children}
      </body>
    </html>
  );
}
