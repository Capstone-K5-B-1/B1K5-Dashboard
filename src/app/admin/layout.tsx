import LayoutWrapper from "@/src/context/LayoutWrapper";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <LayoutWrapper>{children}</LayoutWrapper>;
}
