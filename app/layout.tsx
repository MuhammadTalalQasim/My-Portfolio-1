import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ParticlesBackground from "@/components/ParticlesBackground";
import LoadingScreen from "@/components/LoadingScreen";
import ScrollProgress from "@/components/ScrollProgress";
import CustomCursor from "@/components/CustomCursor";
import ThemeSwitcher from "@/components/ThemeSwitcher";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    variable: "--font-jetbrains-mono",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Portfolio | Full-Stack Developer",
    description: "Premium portfolio showcasing modern web development projects with React, Next.js, and cutting-edge technologies.",
    keywords: ["developer", "portfolio", "react", "nextjs", "typescript", "web development"],
    authors: [{ name: "Your Name" }],
    openGraph: {
        title: "Portfolio | Full-Stack Developer",
        description: "Premium portfolio showcasing modern web development projects",
        type: "website",
        locale: "en_US",
    },
    twitter: {
        card: "summary_large_image",
        title: "Portfolio | Full-Stack Developer",
        description: "Premium portfolio showcasing modern web development projects",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="scroll-smooth">
            <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans relative custom-cursor-active`}>
                <LoadingScreen />
                <ScrollProgress />
                <CustomCursor />
                <ThemeSwitcher />
                <ParticlesBackground />
                <div className="relative z-10">
                    {children}
                </div>
            </body>
        </html>
    );
}
