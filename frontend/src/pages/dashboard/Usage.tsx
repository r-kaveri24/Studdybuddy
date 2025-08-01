import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card"
import { Badge } from "../../components/ui/badge"
import { BarChart3, TrendingUp, CreditCard, Calendar } from "lucide-react"

export default function Usage() {
    const usageData = [
        { month: "Jan", credits: 45, papers: 3 },
        { month: "Feb", credits: 78, papers: 5 },
        { month: "Mar", credits: 120, papers: 8 },
        { month: "Apr", credits: 95, papers: 6 },
        { month: "May", credits: 150, papers: 10 },
        { month: "Jun", credits: 240, papers: 12 },
    ]

    const recentActivity = [
        { date: "2024-01-15", action: "Paper Generated", credits: 25, status: "success" },
        { date: "2024-01-14", action: "Paper Generated", credits: 30, status: "success" },
        { date: "2024-01-12", action: "Paper Generated", credits: 20, status: "success" },
        { date: "2024-01-10", action: "Paper Generated", credits: 35, status: "success" },
        { date: "2024-01-08", action: "Paper Generated", credits: 25, status: "failed" },
    ]

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-foreground">Usage Analytics</h2>
                <p className="text-muted-foreground">Monitor your credit consumption and usage patterns.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="border-border bg-card">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Credits Used</CardTitle>
                        <CreditCard className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-primary">240</div>
                        <p className="text-xs text-muted-foreground">This month</p>
                    </CardContent>
                </Card>

                <Card className="border-border bg-card">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Credits Remaining</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">260</div>
                        <p className="text-xs text-muted-foreground">Out of 500</p>
                    </CardContent>
                </Card>

                <Card className="border-border bg-card">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Papers Generated</CardTitle>
                        <BarChart3 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-600">12</div>
                        <p className="text-xs text-muted-foreground">This month</p>
                    </CardContent>
                </Card>

                <Card className="border-border bg-card">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Avg. Credits/Paper</CardTitle>
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-purple-600">20</div>
                        <p className="text-xs text-muted-foreground">Per paper</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="border-border bg-card">
                    <CardHeader>
                        <CardTitle>Monthly Usage Trend</CardTitle>
                        <CardDescription>Your credit consumption over the last 6 months</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {usageData.map((data, index) => (
                                <div key={data.month} className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-12 text-sm font-medium text-muted-foreground">{data.month}</div>
                                        <div className="flex-1">
                                            <div className="flex items-center space-x-2">
                                                <div className="w-32 bg-muted rounded-full h-2">
                                                    <div
                                                        className="bg-primary h-2 rounded-full transition-all duration-300"
                                                        style={{ width: `${(data.credits / 250) * 100}%` }}
                                                    ></div>
                                                </div>
                                                <span className="text-sm font-medium">{data.credits} credits</span>
                                            </div>
                                        </div>
                                    </div>
                                    <Badge variant="secondary">{data.papers} papers</Badge>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-border bg-card">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                        <CardDescription>Your latest credit usage transactions</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {recentActivity.map((activity, index) => (
                                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                                    <div className="flex items-center space-x-3">
                                        <div className={`w-2 h-2 rounded-full ${activity.status === 'success' ? 'bg-green-500' : 'bg-red-500'
                                            }`}></div>
                                        <div>
                                            <p className="text-sm font-medium text-foreground">{activity.action}</p>
                                            <p className="text-xs text-muted-foreground">{activity.date}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm font-medium text-foreground">-{activity.credits}</div>
                                        <Badge
                                            variant={activity.status === 'success' ? 'default' : 'destructive'}
                                            className="text-xs"
                                        >
                                            {activity.status}
                                        </Badge>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card className="border-border bg-card">
                <CardHeader>
                    <CardTitle>Usage Insights</CardTitle>
                    <CardDescription>Key metrics and recommendations</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/20">
                            <h4 className="font-medium text-blue-900 dark:text-blue-100">Peak Usage</h4>
                            <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                                You typically use more credits during weekdays (Mon-Fri)
                            </p>
                        </div>
                        <div className="p-4 rounded-lg bg-green-50 dark:bg-green-950/20">
                            <h4 className="font-medium text-green-900 dark:text-green-100">Efficiency</h4>
                            <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                                Your average credits per paper is below the typical range
                            </p>
                        </div>
                        <div className="p-4 rounded-lg bg-purple-50 dark:bg-purple-950/20">
                            <h4 className="font-medium text-purple-900 dark:text-purple-100">Projection</h4>
                            <p className="text-sm text-purple-700 dark:text-purple-300 mt-1">
                                At current usage, you'll use ~400 credits this month
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}