import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "antimaYAD (Antima Yadav) · Backend Engineer",
  description:
    "Python backend developer specializing in Django, FastAPI, microservices, PostgreSQL, and AWS infrastructure.",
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
