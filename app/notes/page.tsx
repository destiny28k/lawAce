import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Placeholder for LawAce's own notes. Kept out of search until it has content.
export const metadata: Metadata = {
  title: "Notes · LawAce",
  robots: { index: false, follow: true },
};

export default function NotesPage() {
  return (
    <>
      <Header />
      <main className="wrap" style={{ minHeight: "60vh" }} />
      <Footer />
    </>
  );
}
