import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Link } from "react-router-dom";
import { ArrowRight, FileText, BarChart3, Settings } from "lucide-react";

const Hero = () => {
    return (
        <div className="min-h-screen bg-background">
            <div className="container mx-auto px-4 py-16">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold mb-4 text-foreground">Research Paper Generator</h1>
                    <p className="text-xl text-muted-foreground mb-8">
                        Generate high-quality research papers with AI assistance
                    </p>
                    <Link to="/dashboard">
                        <Button size="lg" className="text-lg px-8 py-3">
                            Go to Dashboard
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    <Card className="border-border bg-card hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <FileText className="h-12 w-12 text-primary mb-4" />
                            <CardTitle>Generate Papers</CardTitle>
                            <CardDescription>
                                Create comprehensive research papers on any topic with AI assistance
                            </CardDescription>
                        </CardHeader>
                    </Card>

                    <Card className="border-border bg-card hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <BarChart3 className="h-12 w-12 text-primary mb-4" />
                            <CardTitle>Track Usage</CardTitle>
                            <CardDescription>
                                Monitor your credit consumption and view detailed analytics
                            </CardDescription>
                        </CardHeader>
                    </Card>

                    <Card className="border-border bg-card hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <Settings className="h-12 w-12 text-primary mb-4" />
                            <CardTitle>Manage Settings</CardTitle>
                            <CardDescription>
                                Customize your profile and preferences for optimal experience
                            </CardDescription>
                        </CardHeader>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Hero;
