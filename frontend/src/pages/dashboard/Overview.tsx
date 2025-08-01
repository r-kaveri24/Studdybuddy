import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card"
import { BarChart3, FileText, CreditCard, TrendingUp } from "lucide-react"

export default function Overview() {
    const stats = [
        {
            title: "Total Papers",
            value: "12",
            description: "Generated this month",
            icon: FileText,
            trend: "+20%"
        },
        {
            title: "Credits Used",
            value: "240",
            description: "Out of 500 available",
            icon: CreditCard,
            trend: "+15%"
        },
        {
            title: "Success Rate",
            value: "98.5%",
            description: "Paper generation success",
            icon: TrendingUp,
            trend: "+2.1%"
        },
        {
            title: "Analytics",
            value: "View Details",
            description: "Usage insights",
            icon: BarChart3,
            trend: ""
        }
    ]

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-foreground">Overview</h2>
                <p className="text-muted-foreground">Welcome back! Here's what's happening with your account.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <Card key={stat.title} className="border-border bg-card hover:shadow-md transition-shadow">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-card-foreground">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-card-foreground">{stat.value}</div>
                            <div className="flex items-center justify-between">
                                <p className="text-xs text-muted-foreground">{stat.description}</p>
                                {stat.trend && (
                                    <span className="text-xs text-green-600 font-medium">{stat.trend}</span>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-border bg-card">
                    <CardHeader>
                        <CardTitle className="text-card-foreground">Recent Activity</CardTitle>
                        <CardDescription>Your latest paper generations</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[1, 2, 3].map((item) => (
                                <div key={item} className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50">
                                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                                        <FileText className="w-4 h-4 text-primary-foreground" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-foreground">Research Paper #{item}</p>
                                        <p className="text-xs text-muted-foreground">Generated 2 hours ago</p>
                                    </div>
                                    <div className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-md">
                                        Success
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-border bg-card">
                    <CardHeader>
                        <CardTitle className="text-card-foreground">Quick Actions</CardTitle>
                        <CardDescription>Common tasks you might want to perform</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {[
                                { title: "Generate New Paper", desc: "Start creating a new research paper" },
                                { title: "View Usage Analytics", desc: "Check your credit consumption" },
                                { title: "Download Papers", desc: "Access your generated papers" },
                                { title: "Manage Settings", desc: "Update your profile preferences" }
                            ].map((action, index) => (
                                <div key={index} className="p-3 rounded-lg bg-muted/50 hover:bg-muted cursor-pointer transition-colors">
                                    <p className="text-sm font-medium text-foreground">{action.title}</p>
                                    <p className="text-xs text-muted-foreground">{action.desc}</p>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}