import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card"
import { Button } from "../../components/ui/button"
import { Input } from "../../components/ui/input"
import { Textarea } from "../../components/ui/textarea"
import { Label } from "../../components/ui/label"
import { Checkbox } from "../../components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select"
import {
    Sparkles,
    PlusCircle,
    Brain,
    Microscope,
    Lightbulb,
    Repeat,
    FileText
} from "lucide-react"
import { useState, useEffect } from "react";
import { useApi } from "../../hooks/useApi";

const iconComponents = [PlusCircle, Brain, Microscope, Lightbulb, Repeat];

const topics: string[] = [
    "Atomic Structure",
    "Chemical Bonding",
    "Thermodynamics",
    "Chemical Equilibrium",
    "Acids and Bases",
    "Electrochemistry",
    "Organic Chemistry",
    "Chemical Kinetics",
    "Coordination Compounds",
    "Surface Chemistry",
];

type Question = {
    id: number;
    probability: string;
    text: string;
    solution: string;
    options: string[];
    showSolution: boolean;
};
type RawBackendResponse = {
    topic: string;
    questions: {
        id: number;
        label: string;
        probability: string;
        question: string;
        solution: string;
        options: string[];
        tags: string[];
        difficulty: string;
    }[];
};


export default function GeneratePaper() {
    const api = useApi();
    const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
    const [paperTitle, setPaperTitle] = useState("");
    const [numQuestions, setNumQuestions] = useState("10");
    const [generatedPaper, setGeneratedPaper] = useState<RawBackendResponse[]>([]);
    const [parsedQuestions, setParsedQuestions] = useState<Question[]>([]);
    const [error, setError] = useState<string>("");

    const [isGenerating, setIsGenerating] = useState(false);
    const [iconIndex, setIconIndex] = useState(0);

    const handleTopicChange = (topic: string, checked: boolean) => {
        setSelectedTopics((prev) =>
            checked ? [...prev, topic] : prev.filter((t) => t !== topic)
        );
    };

    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (isGenerating) {
            interval = setInterval(() => {
                setIconIndex((prev) => (prev + 1) % iconComponents.length);
            }, 400); // Change icon every 400ms
        }

        return () => clearInterval(interval);
    }, [isGenerating]);


    const handleGenerate = async () => {
        if (selectedTopics.length === 0 || !paperTitle.trim()) {
            setError("Please select topics and enter a paper title.");
            return;
        }

        setIsGenerating(true);
        setError("");

        try {
            const response = await api.post("/generate-paper", {
                title: paperTitle,
                topics: selectedTopics,
                num_questions: parseInt(numQuestions),
            });

            setGeneratedPaper(response.data.questions);
        } catch (error) {
            console.error("Error generating paper:", error);
            setError("Failed to generate paper. Please try again.");
        } finally {
            setIsGenerating(false);
        }
        const response = await api.post("/generate-paper", {
            title: paperTitle,
            topics: selectedTopics,
            num_questions: parseInt(numQuestions),
        });

        setGeneratedPaper(response.data.questions);

    };

    useEffect(() => {
        if (generatedPaper.length > 0) {
            const allQuestions = generatedPaper.flatMap((group, groupIndex) =>
                group.questions.map((q, i) => ({
                    id: q.id ?? i + 1,
                    probability: q.probability || "Low",
                    text: q.question,
                    solution: q.solution,
                    options: q.options || [],
                    showSolution: false,
                }))
            );
            setParsedQuestions(allQuestions);
        }
    }, [generatedPaper]);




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
                                    value={paperTitle}
                                    onChange={(e) => setPaperTitle(e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label className="text-base font-semibold">Select Topics</Label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {topics.map((topic) => (
                                        <div key={topic} className="flex items-center space-x-3 bg-muted/20 p-2 rounded-lg">
                                            <Checkbox
                                                id={topic}
                                                checked={selectedTopics.includes(topic)}
                                                onCheckedChange={(checked) => {
                                                    setSelectedTopics((prev) =>
                                                        checked ? [...prev, topic] : prev.filter((t) => t !== topic)
                                                    );
                                                }}
                                                className="border-primary data-[state=checked]:bg-primary"
                                            />
                                            <Label htmlFor={topic} className="text-sm cursor-pointer">
                                                {topic}
                                            </Label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="noOfQuestions">No. of Questions</Label>
                                <Input
                                    id="noOfQuestions"
                                    type="number"
                                    placeholder="Give the number of questions you want to generate..."
                                    className="w-full"
                                    value={numQuestions}
                                    onChange={(e) => setNumQuestions(e.target.value)}
                                />
                            </div>




                            {error && (
                                <div className="text-red-500 text-sm bg-red-50 p-3 rounded-md">
                                    {error}
                                </div>
                            )}

                            <Button
                                className="w-full md:w-auto"
                                onClick={handleGenerate}
                                disabled={isGenerating}
                            >
                                {isGenerating ? (
                                    <>
                                        {iconComponents[iconIndex] && (
                                            <span className="mr-2">
                                                {iconComponents.map((Icon, idx) =>
                                                    idx === iconIndex ? (
                                                        <Icon key={idx} className="w-4 h-4 animate-spin-slow" />
                                                    ) : null
                                                )}
                                            </span>
                                        )}
                                        Generating...
                                    </>
                                ) : (
                                    <>
                                        <PlusCircle className="w-4 h-4 mr-2" />
                                        Generate Paper
                                    </>
                                )}
                            </Button>

                        </CardContent>
                    </Card>

                    {/* Generated Paper Display */}
                    {parsedQuestions.length > 0 && (
                        <Card className="card-electric">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-primary">
                                    <FileText className="h-5 w-5" />
                                    Generated Questions
                                </CardTitle>
                                <CardDescription>Total No. Of Questions: {parsedQuestions.length}</CardDescription>
                            </CardHeader>

                            <CardContent>
                                {parsedQuestions.map((q, index) => (
                                    <div key={q.id} className="mb-6 border p-4 rounded">
                                        <div className="flex  gap-2">
                                            <div className="flex gap-3">  <span className="font-bold">{index + 1}.</span>
                                                <span>{q.text}</span></div>


                                            <span
                                                className={`ml-2 px-2 py-1 h-fit rounded text-white ${q.probability.toLowerCase() === "high"
                                                    ? "bg-red-500"
                                                    : q.probability.toLowerCase() === "medium"
                                                        ? "bg-yellow-500 text-black"
                                                        : "bg-blue-500"
                                                    }`}
                                            >
                                                {q.probability}
                                            </span>
                                        </div>

                                        {q.options && q.options.length > 0 && (
                                            <ul className="list-disc ml-6 mt-2 text-sm">
                                                {q.options.map((opt, i) => (
                                                    <li key={i}>{opt}</li>
                                                ))}
                                            </ul>
                                        )}

                                        <div className="mt-2">
                                            <Button
                                                variant="link"
                                                onClick={() =>
                                                    setParsedQuestions((prev) =>
                                                        prev.map((item, idx2) =>
                                                            idx2 === index ? { ...item, showSolution: !item.showSolution } : item
                                                        )
                                                    )
                                                }
                                            >
                                                Solution
                                            </Button>

                                            {q.showSolution && (
                                                <div className="mt-2 bg-gray-100 p-2 rounded">{q.solution}</div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    )}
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
                                <div className="flex items-start space-x-2 ">
                                    <div className="w-2 h-2 bg-primary rounded-[100%] mt-2"></div>
                                    <p className="text-muted-foreground">Be specific with your paper title and choose the topics you want to generate questions for.</p>
                                </div>
                                <div className="flex items-start space-x-2">
                                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                                    <p className="text-muted-foreground">More the number of questions you generate, more the credits you will use.</p>
                                </div>
                                <div className="flex items-start space-x-2">
                                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                                    <p className="text-muted-foreground">Review the generated questions and make sure they are correct. Models are known for hallucinating.</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}