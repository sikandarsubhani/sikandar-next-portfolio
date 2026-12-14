import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { PRIVACY } from "@/data/legal";

export const metadata: Metadata = {
  title: PRIVACY.title,
  description: PRIVACY.summary,
  alternates: { canonical: "/privacy" },
};

function PrivacyPage() {
  return <LegalPage doc={PRIVACY} />;
}

export default PrivacyPage;
