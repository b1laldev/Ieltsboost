import Shell from "@/components/Shell";
import { buildMetadata } from "@/lib/meta";

export const metadata = buildMetadata("uz");
export { viewport } from "@/lib/viewport";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell locale="uz">{children}</Shell>;
}
