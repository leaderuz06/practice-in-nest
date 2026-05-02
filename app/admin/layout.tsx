import AdminNav from "@/components/admin/admin-nav";
import Sidebar from "@/components/admin/admin-sidebar";


type LayoutProps = {
  children: React.ReactNode;
};

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
    <AdminNav />
      <div className="flex h-screen bg-gray-100">
      {/* Sidebar chapda */}
      <Sidebar />

      {/* Kontent o‘ngda */}
      <main className="flex-1 p-6 overflow-y-auto">
        {children}
      </main>
    </div>
    </>
    
  );
};

export default Layout;
