import { SidebarProvider, SidebarTrigger } from "../components/ui/sidebar"
import { AppSidebar } from "../components/AppSidebar"
import { Outlet } from "react-router-dom"
import { usePageTitle } from "../hooks/useLocation"

export default function Dashboard() {
    const title = usePageTitle();
    return (
        <SidebarProvider>
            <div className="min-h-screen flex w-full ">
                <AppSidebar />

                <div className="flex-1 flex flex-col">
                    <header className="h-16 border-b border-border bg-background flex items-center px-6 fixed top-0 w-full z-99">
                        <SidebarTrigger className="mr-4" />
                        <h1 className="text-lg font-semibold text-foreground">{title}</h1>
                    </header>

                    <main className="flex-1 p-6 bg-muted/30 mt-16">
                        <Outlet />
                    </main>
                </div>
            </div>
        </SidebarProvider>
    )
}