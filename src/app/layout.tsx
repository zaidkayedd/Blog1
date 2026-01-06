import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevBlog - Insights for Modern Developers",
  description: "Explore the latest in web development, design, and technology. Expert articles, tutorials, and best practices for modern developers.",
  keywords: ["DevBlog", "Web Development", "React", "TypeScript", "CSS", "Design", "Technology", "Programming", "Tutorials"],
  authors: [{ name: "DevBlog Team" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "DevBlog - Insights for Modern Developers",
    description: "Explore the latest in web development, design, and technology",
    url: "https://chat.z.ai",
    siteName: "DevBlog",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevBlog - Insights for Modern Developers",
    description: "Explore the latest in web development, design, and technology",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
