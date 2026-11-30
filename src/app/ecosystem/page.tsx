import type { Metadata } from "next";

import { EcosystemPage } from "@/modules/ecosystem/EcosystemPage";

export const metadata: Metadata = {
  title: "Ecosystem",
  description: "An overview of Gemi G. Irong’s SoftWorks application projects.",
  alternates: { canonical: "/ecosystem" },
};

export default function Ecosystem() {
  return <EcosystemPage />;
}
