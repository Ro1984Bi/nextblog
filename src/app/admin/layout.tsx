import Sidebar from "@/components/admin/Sidebar";
import { getCurrentUser } from "../server/getCurrentUser";

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await getCurrentUser();
  return (
    <div>
      <Sidebar />
      {children}
    </div>
  );
}
