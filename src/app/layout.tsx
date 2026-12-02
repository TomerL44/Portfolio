import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tomer Levy — Software Engineering Student",
  description:
    "Portfolio of Tomer Levy — Software Engineering student at Braude College with solid foundations in C++, Java, Python, client-server architectures and agentic AI.",
  openGraph: {
    title: "Tomer Levy — Software Engineering Student",
    description:
      "Software Engineering student experienced in C++, Java, Python and AI systems. From cycle-accurate emulators to autonomous agents.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0d",
  colorScheme: "dark",
};

/**
 * Runs before first paint:
 * - marks the document as JS-enabled (reveal animations only hide content when JS runs)
 * - shows the boot screen only on the first visit of this tab session
 */
const prePaint = `(function(){var d=document.documentElement;d.classList.add("js");try{if(!sessionStorage.getItem("booted"))d.classList.add("booting")}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={mono.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: prePaint }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
