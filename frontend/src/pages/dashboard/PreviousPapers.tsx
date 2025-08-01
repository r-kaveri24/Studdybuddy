import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card"
import { Button } from "../../components/ui/button"
import { Badge } from "../../components/ui/badge"
import { Input } from "../../components/ui/input"
import { FileText, Download, Eye, Search, Filter } from "lucide-react"

export default function PreviousPapers() {
    const papers = [
        {
            id: 1,
            title: "Machine Learning Applications in Healthcare",
            field: "Computer Science",
            date: "2024-01-15",
            pages: 15,
            status: "completed",
            credits: 25
        },
        {
            id: 2,
            title: "Climate Change Impact on Marine Ecosystems",
            field: "Environmental Science",
            date: "2024-01-12",
            pages: 22,
            status: "completed",
            credits: 30
        },
        {
            id: 3,
            title: "Quantum Computing and Cryptography",
            field: "Physics",
            date: "2024-01-10",
            pages: 18,
            status: "completed",
            credits: 28
        },
        {
            id: 4,
            title: "Behavioral Economics in Digital Markets",
            field: "Economics",
            date: "2024-01-08",
            pages: 12,
            status: "completed",
            credits: 20
        },
        {
            id: 5,
            title: "CRISPR Gene Editing Techniques",
            field: "Biology",
            date: "2024-01-05",
            pages: 0,
            status: "failed",
            credits: 25
        }
    ]

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed':
                return 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300'
            case 'failed':
                return 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
            default:
                return 'bg-gray-100 text-gray-800 dark:bg-gray-950 dark:text-gray-300'
        }
    }

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-foreground">Previous Papers</h2>
                <p className="text-muted-foreground">View and manage your generated research papers.</p>
            </div>

            <Card className="border-border bg-card">
                <CardHeader>
                    <CardTitle>Search & Filter</CardTitle>
                    <CardDescription>Find specific papers in your collection</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search papers by title, field, or date..."
                                className="pl-10"
                            />
                        </div>
                        <Button variant="outline" className="md:w-auto">
                            <Filter className="w-4 h-4 mr-2" />
                            Filter
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 gap-4">
                {papers.map((paper) => (
                    <Card key={paper.id} className="border-border bg-card hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                            <div className="flex items-start justify-between">
                                <div className="flex items-start space-x-4 flex-1">
                                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                                        <FileText className="w-6 h-6 text-primary" />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-lg font-semibold text-foreground mb-2">{paper.title}</h3>

                                        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-3">
                                            <span className="flex items-center gap-1">
                                                <Badge variant="secondary">{paper.field}</Badge>
                                            </span>
                                            <span>•</span>
                                            <span>{paper.date}</span>
                                            <span>•</span>
                                            <span>{paper.pages} pages</span>
                                            <span>•</span>
                                            <span>{paper.credits} credits</span>
                                        </div>

                                        <Badge className={getStatusColor(paper.status)}>
                                            {paper.status.charAt(0).toUpperCase() + paper.status.slice(1)}
                                        </Badge>
                                    </div>
                                </div>

                                {paper.status === 'completed' && (
                                    <div className="flex items-center space-x-2 ml-4">
                                        <Button variant="outline" size="sm">
                                            <Eye className="w-4 h-4 mr-2" />
                                            View
                                        </Button>
                                        <Button variant="outline" size="sm">
                                            <Download className="w-4 h-4 mr-2" />
                                            Download
                                        </Button>
                                    </div>
                                )}

                                {paper.status === 'failed' && (
                                    <div className="ml-4">
                                        <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                                            Retry
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card className="border-border bg-card">
                <CardContent className="p-6">
                    <div className="text-center">
                        <h3 className="text-lg font-semibold text-foreground mb-2">Paper Statistics</h3>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-primary">5</div>
                                <div className="text-sm text-muted-foreground">Total Papers</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-green-600">4</div>
                                <div className="text-sm text-muted-foreground">Completed</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-red-600">1</div>
                                <div className="text-sm text-muted-foreground">Failed</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-blue-600">67</div>
                                <div className="text-sm text-muted-foreground">Total Pages</div>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}