import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { Checkbox } from "../components/ui/checkbox";
import { ArrowLeft, Zap, BookOpen, FileText } from "lucide-react";
import { useApi } from "../hooks/useApi";

type Question = {
    id: number;
    probability: string;
    text: string;
    solution: string;
    showSolution: boolean;
};

const extractJsonFromQuestions = (rawText: string) => {
    const jsonMatch = rawText.match(/{[\s\S]*}/);
    if (!jsonMatch) return null;

    try {
        const parsed = JSON.parse(jsonMatch[0]);
        return parsed;
    } catch (error) {
        console.error("Failed to parse questions JSON", error);
        return null;
    }
};

const Questions = () => {
    const api = useApi();
    const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
    const [numQuestions, setNumQuestions] = useState("10");
    const [generatedQuestions, setGeneratedQuestions] = useState<string>("");
    const [parsedQuestions, setParsedQuestions] = useState<Question[]>([]);
    const [isGenerating, setIsGenerating] = useState(false);
    const navigate = useNavigate();

    const topics = [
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

    const handleTopicChange = (topic: string, checked: boolean) => {
        setSelectedTopics((prev) =>
            checked ? [...prev, topic] : prev.filter((t) => t !== topic)
        );
    };

    const generateQuestions = async () => {
        if (selectedTopics.length === 0 || parseInt(numQuestions) <= 0) {
            alert("Please select topics and enter a valid number of questions.");
            return;
        }

        setIsGenerating(true);

        try {
            const response = await api.post("/generate-paper", {
                topics: selectedTopics,
                num_questions: parseInt(numQuestions),
            });

            setGeneratedQuestions(response.data.questions);
        } catch (error) {
            console.error("Error generating questions:", error);
            alert("Failed to generate questions. Please check backend and auth.");
        } finally {
            setIsGenerating(false);
        }
    };

    useEffect(() => {
        if (generatedQuestions) {
            const data = extractJsonFromQuestions(generatedQuestions);
            if (data && data.questions) {
                const mapped = data.questions.map((q: any) => ({
                    id: q.id,
                    probability: q.probability,
                    text: q.question,
                    solution: q.solution,
                    showSolution: false,
                }));
                setParsedQuestions(mapped);
            }
        }
    }, [generatedQuestions]);

    return (
        <div className="min-h-screen w-full electric-bg p-4 md:p-8">
            {/* Header */}
            <motion.div
                className="flex items-center justify-between mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <Button
                    variant="ghost"
                    onClick={() => navigate("/")}
                    className="text-primary hover:bg-primary/10"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                </Button>

                <div className="text-center">
                    <h1 className="text-3xl md:text-4xl font-bold text-[hsl(45,62%,55%)] mb-2">
                        Question Generator
                    </h1>
                    <p className="text-muted-foreground">Generate JEE Paper for Chemistry</p>
                </div>

                <div className="w-20" />
            </motion.div>

            {/* Config Panel */}
            <Card className="card-electric flex items-center justify-center flex-col p-6 mb-8">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-primary">
                        <BookOpen className="h-5 w-5" />
                        Configure Your Test
                    </CardTitle>
                    <CardDescription>Select topics and number of questions</CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                    <div>
                        <Label className="text-base font-semibold mb-4 block">Select Topics:</Label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {topics.map((topic) => (
                                <div
                                    key={topic}
                                    className="flex items-center space-x-4 p-3 rounded-lg bg-muted/20 hover:bg-muted/40 transition-colors"
                                >
                                    <Checkbox
                                        id={topic}
                                        checked={selectedTopics.includes(topic)}
                                        onCheckedChange={(checked) => handleTopicChange(topic, checked as boolean)}
                                        className="border-primary data-[state=checked]:bg-primary"
                                    />
                                    <Label htmlFor={topic} className="text-sm cursor-pointer flex-1">
                                        {topic}
                                    </Label>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <Label htmlFor="numQuestions" className="text-base font-semibold mb-2 block">
                            Number of Questions:
                        </Label>
                        <Input
                            id="numQuestions"
                            type="number"
                            min="1"
                            max="50"
                            value={numQuestions}
                            onChange={(e) => setNumQuestions(e.target.value)}
                            className="input-futuristic"
                        />
                    </div>

                    <Button
                        onClick={generateQuestions}
                        disabled={isGenerating}
                        className="w-full py-3 text-base relative"
                    >
                        {isGenerating ? (
                            <div className="flex items-center gap-2">
                                <Zap className="animate-spin h-4 w-4" />
                                Generating...
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Zap className="h-4 w-4" />
                                Generate Questions
                            </div>
                        )}
                    </Button>
                </CardContent>
            </Card>

            {/* Generated Questions Display */}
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
    );
};

export default Questions;
