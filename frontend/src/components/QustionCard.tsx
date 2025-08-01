import React from "react";
import ProbabilityTag from "./ProbabilityTag";
import OptionList from "./OptionList";
import SolutionToggle from "./SolutionToggle";


type Question = {
    text: string;
    probability: "High" | "Medium" | "Low";
    options: string[];
    solution: string;
    showSolution: boolean;
};



type Props = {
    question: Question;
    index: number;
};

const QuestionCard: React.FC<Props> = ({ question, index }) => {
    return (
        <div className="mb-6 border p-4 rounded">
            <div className="flex items-center justify-between">
                <div className="flex gap-2">
                    <span className="font-bold">{index + 1}.</span>
                    <span>{question.text}</span>
                </div>
                <ProbabilityTag level={question.probability} />
            </div>

            <OptionList options={question.options} />
            <SolutionToggle solution={question.solution} />
        </div>
    );
};

export default QuestionCard;