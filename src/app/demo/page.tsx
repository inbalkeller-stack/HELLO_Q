import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Demo — Q" };

export default function Page() {
  return <ComingSoon title="Demo" />;
}
