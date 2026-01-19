import { Navigate, Route, Routes, Link } from "react-router-dom";
import { AnnouncementsListPage } from "../features/announcements/pages/AnnouncementsListPage";
import { AnnouncementEditPage } from "../features/announcements/pages/AnnouncementEditPage";
import { AnnouncementCreatePage } from "../features/announcements/pages/AnnouncementCreatePage";

function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", minHeight: "100vh" }}>
            <aside style={{ borderRight: "1px solid #2a2a2a", padding: 16 }}>
                <h2 style={{ marginTop: 0 }}>Test city</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <Link to="/announcements">Announcements</Link>
                </div>
            </aside>

            <main className="container">{children}</main>
        </div>
    );
}

export default function App() {
    return (
        <Layout>
            <Routes>
                <Route path="/" element={<Navigate to="/announcements" replace />} />
                <Route path="/announcements" element={<AnnouncementsListPage />} />
                <Route path="/announcements/:id" element={<AnnouncementEditPage />} />
                <Route path="/announcements/create" element={<AnnouncementCreatePage />} />
                <Route path="*" element={<div className="card">Not found.</div>} />
            </Routes>
        </Layout>
    );
}
