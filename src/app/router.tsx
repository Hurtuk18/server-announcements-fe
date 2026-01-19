import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import { AnnouncementsListPage } from "../features/announcements/pages/AnnouncementsListPage";
import { AnnouncementEditPage } from "../features/announcements/pages/AnnouncementEditPage";
import { AnnouncementCreatePage } from "../features/announcements/pages/AnnouncementCreatePage";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            { index: true, element: <AnnouncementsListPage /> },
            { path: "announcements/:id", element: <AnnouncementEditPage /> },
            { path: "announcements/create", element: <AnnouncementCreatePage /> },
        ]
    }
]);
