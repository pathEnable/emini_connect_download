import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Emini Connect | Corporate Communication Simplified",
  description: "Download Emini Connect for secure corporate communication, VoIP calls, and team collaboration. The next generation of professional messaging.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className={`${poppins.variable} font-sans antialiased bg-background text-foreground min-h-screen flex flex-col transition-colors duration-300`}>
        {children}
      </body>
    </html>
  );
}
