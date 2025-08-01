import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card"
import { Button } from "../../components/ui/button"
import { Input } from "../../components/ui/input"
import { Textarea } from "../../components/ui/textarea"
import { Label } from "../../components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select"
import { PlusCircle, Sparkles } from "lucide-react"

export default function GeneratePaper() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-foreground">Generate Paper</h2>
                <p className="text-muted-foreground">Create a new research paper with AI assistance.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <Card className="border-border bg-card">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Sparkles className="w-5 h-5 text-primary" />
                                Paper Configuration
                            </CardTitle>
                            <CardDescription>
                                Provide details about the research paper you want to generate.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="title">Paper Title</Label>
                                <Input
                                    id="title"
                                    placeholder="Enter your research paper title..."
                                    className="w-full"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="field">Research Field</Label>
                                <Select>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select research field" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="computer-science">Computer Science</SelectItem>
                                        <SelectItem value="biology">Biology</SelectItem>
                                        <SelectItem value="physics">Physics</SelectItem>
                                        <SelectItem value="chemistry">Chemistry</SelectItem>
                                        <SelectItem value="mathematics">Mathematics</SelectItem>
                                        <SelectItem value="psychology">Psychology</SelectItem>
                                        <SelectItem value="economics">Economics</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="abstract">Abstract/Summary</Label>
                                <Textarea
                                    id="abstract"
                                    placeholder="Provide a brief description or abstract of your research..."
                                    rows={4}
                                    className="w-full"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="pages">Target Pages</Label>
                                    <Select>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select page count" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="5-10">5-10 pages</SelectItem>
                                            <SelectItem value="10-20">10-20 pages</SelectItem>
                                            <SelectItem value="20-30">20-30 pages</SelectItem>
                                            <SelectItem value="30+">30+ pages</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="style">Citation Style</Label>
                                    <Select>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select citation style" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="apa">APA</SelectItem>
                                            <SelectItem value="mla">MLA</SelectItem>
                                            <SelectItem value="chicago">Chicago</SelectItem>
                                            <SelectItem value="harvard">Harvard</SelectItem>
                                            <SelectItem value="ieee">IEEE</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="requirements">Special Requirements</Label>
                                <Textarea
                                    id="requirements"
                                    placeholder="Any specific requirements, formatting, or additional instructions..."
                                    rows={3}
                                    className="w-full"
                                />
                            </div>

                            <Button className="w-full md:w-auto">
                                <PlusCircle className="w-4 h-4 mr-2" />
                                Generate Paper
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card className="border-border bg-card">
                        <CardHeader>
                            <CardTitle>Credits</CardTitle>
                            <CardDescription>Your current usage</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-primary">260</div>
                                    <div className="text-sm text-muted-foreground">Credits Remaining</div>
                                </div>
                                <div className="w-full bg-muted rounded-full h-2">
                                    <div className="bg-primary h-2 rounded-full" style={{ width: '52%' }}></div>
                                </div>
                                <div className="text-xs text-muted-foreground text-center">
                                    52% of monthly credits used
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-border bg-card">
                        <CardHeader>
                            <CardTitle>Generation Tips</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3 text-sm">
                                <div className="flex items-start space-x-2">
                                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                                    <p className="text-muted-foreground">Be specific with your paper title and abstract for better results.</p>
                                </div>
                                <div className="flex items-start space-x-2">
                                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                                    <p className="text-muted-foreground">Longer papers require more credits but provide more detailed content.</p>
                                </div>
                                <div className="flex items-start space-x-2">
                                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                                    <p className="text-muted-foreground">Review generated papers before finalizing to ensure accuracy.</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}