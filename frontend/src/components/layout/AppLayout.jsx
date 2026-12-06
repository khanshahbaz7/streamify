import Header from "./Header";
import MobileNav from "./MobileNav";
import Sidebar from "./Sidebar";

const AppLayout = ({ children, contentClassName = "" }) => (
  <div className="min-h-dvh bg-background">
    <div className="lg:flex">
      <Sidebar />
      <div className="flex min-h-dvh flex-1 flex-col">
        <Header />
        <main className={`flex-1 pb-20 lg:pb-0 ${contentClassName}`}>
          {children}
        </main>
      </div>
    </div>
    <MobileNav />
  </div>
);

export default AppLayout;
