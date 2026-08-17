import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vanshika Abrol | Full Stack Software Engineer",
  description:
    "Portfolio of Vanshika Abrol — Full Stack Software Engineer specializing in Java, Spring Boot, React, Next.js, Microservices and AI-powered automation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}