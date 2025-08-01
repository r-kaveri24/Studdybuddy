import React from "react";

type Props = {
    level: "High" | "Medium" | "Low";
};

const ProbabilityTag: React.FC<Props> = ({ level }) => {
    const color =
        level === "High"
            ? "bg-red-600 text-white"
            : level === "Medium"
                ? "bg-yellow-400 text-black"
                : "bg-blue-500 text-white";

    return (
        <span className={`px-2 py-1 rounded font-semibold text-sm ${color}`}>
            {level} Probability
        </span>
    );
};

export default ProbabilityTag;