import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Support — Q" };

export default function Page() {
  return <ComingSoon title="Support" />;
}
