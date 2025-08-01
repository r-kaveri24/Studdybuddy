import { useLocation } from "react-router-dom";


export const usePageTitle = () => {
    const location = useLocation();

    const pathToTitle: Record<string, string> = {
        "/dashboard": "Overview",
        "/dashboard/generate": "Generate Paper",
        "/dashboard/usage": "Usage",
        "/dashboard/papers": "Previous Papers",
        "/dashboard/settings": "Profile Settings"
    };

    return pathToTitle[location.pathname] || "Dashboard";
};
