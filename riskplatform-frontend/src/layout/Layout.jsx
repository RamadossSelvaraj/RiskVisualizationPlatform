import Navbar from "./Navbar";

function Layout({ children }) {
  return (
    <div className="app-layout">
      {/* ✅ Premium Top Navigation */}
      <Navbar />

      {/* ✅ Page Content Wrapper (motion + depth) */}
      <main className="main-content">
        <div className="page-surface">
          {children}
        </div>
      </main>
    </div>
  );
}

export default Layout;
