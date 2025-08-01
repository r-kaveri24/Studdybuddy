import React from "react";

type Question = {
    text: string;
    probability: "High" | "Medium" | "Low";
    options: string[];
    solution: string;
    showSolution: boolean;
};


type Props = {
    questions: Question[];
    toggleSolution: (index: number) => void;
};

const QuestionDisplay: React.FC<Props> = ({ questions, toggleSolution }) => {
    return (
        <div className="space-y-6">
            {questions.map((q, index) => (
                <div key={index} className="border rounded p-4">
                    <div className="flex justify-between items-center">
                        <div className="flex gap-2">
                            <span className="font-bold">{index + 1}.</span>
                            <span>{q.text}</span>
                        </div>
                        <span className={`px-2 py-1 rounded text-sm font-semibold ${q.probability === "High"
                            ? "bg-red-600 text-white"
                            : q.probability === "Medium"
                                ? "bg-yellow-400 text-black"
                                : "bg-blue-500 text-white"
                            }`}>
                            {q.probability} Probability
                        </span>
                    </div>

                    <div className="mt-4 space-y-2 pl-6">
                        {q.options.map((opt, i) => (
                            <div key={i}>
                                <span className="font-semibold">{String.fromCharCode(97 + i)})</span> {opt}
                            </div>
                        ))}
                    </div>

                    <div className="mt-4">
                        <button
                            className="text-indigo-600 underline"
                            onClick={() => toggleSolution(index)}
                        >
                            {q.showSolution ? "Hide Solution" : "Show Solution"}
                        </button>
                        {q.showSolution && (
                            <div className="mt-2 bg-slate-100 p-3 rounded whitespace-pre-wrap text-sm">
                                <strong>Solution:</strong>
                                <div>{q.solution}</div>
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default QuestionDisplay;