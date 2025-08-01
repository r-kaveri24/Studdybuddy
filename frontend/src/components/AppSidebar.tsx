import {
    BarChart3,
    FileText,
    Home,
    PlusCircle,
    Settings,
    User
} from "lucide-react"
import { NavLink, useLocation } from "react-router-dom"

import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from "./ui/sidebar"

const items = [
    { title: "Overview", url: "/dashboard", icon: Home, exactMatch: true },
    { title: "Generate Paper", url: "/dashboard/generate", icon: PlusCircle },
    { title: "Usage", url: "/dashboard/usage", icon: BarChart3 },
    { title: "Previous Papers", url: "/dashboard/papers", icon: FileText },
    { title: "Profile Settings", url: "/dashboard/settings", icon: Settings },
]

export function AppSidebar() {
    const { state } = useSidebar()
    const location = useLocation()
    const currentPath = location.pathname

    const isActive = (path: string, exactMatch?: boolean) => {
        if (exactMatch) {
            return currentPath === path
        }
        return currentPath.startsWith(path)
    }

    const isExpanded = items.some((i) => isActive(i.url, i.exactMatch))

    const getNavCls = ({ isActive }: { isActive: boolean }) =>
        isActive
            ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
            : "hover:bg-sidebar-accent/50"

    return (
        <Sidebar
            className={state === "collapsed" ? "w-14" : "w-64"}
            collapsible="icon"
        >
            <SidebarContent>
                <div className="p-4">
                    <div className="flex items-center gap-2">
                        {state !== "collapsed" && (
                            <>
                                <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
                                    <User className="w-4 h-4 text-sidebar-primary-foreground" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-sm font-semibold text-sidebar-foreground">Dashboard</span>
                                    <span className="text-xs text-sidebar-foreground/60">Your workspace</span>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                <SidebarGroup>
                    <SidebarGroupLabel>Navigation</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {items.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild>
                                        <NavLink
                                            to={item.url}
                                            end={item.exactMatch}
                                            className={({ isActive }) => getNavCls({ isActive })}
                                        >
                                            <item.icon className="mr-2 h-4 w-4" />
                                            {state !== "collapsed" && <span>{item.title}</span>}
                                        </NavLink>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    )
}