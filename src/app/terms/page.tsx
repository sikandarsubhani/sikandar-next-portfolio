import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { TERMS } from "@/data/legal";

export const metadata: Metadata = {
  title: TERMS.title,
  description: TERMS.summary,
  alternates: { canonical: "/terms" },
};

function TermsPage() {
  return <LegalPage doc={TERMS} />;
}

export default TermsPage;
