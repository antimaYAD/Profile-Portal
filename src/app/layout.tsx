import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Backend Engineer | Scalable Systems & API Engineering",
  description:
    "Python Backend Developer specializing in Django, FastAPI, Microservices, PostgreSQL, AWS and Cloud Infrastructure.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
