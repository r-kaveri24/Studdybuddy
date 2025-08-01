import React, { useState } from "react";

type Props = {
    solution: string;
};

const SolutionToggle: React.FC<Props> = ({ solution }) => {
    const [visible, setVisible] = useState(false);

    return (
        <div className="mt-4">
            <button
                onClick={() => setVisible(!visible)}
                className="text-indigo-600 hover:underline font-medium"
            >
                {visible ? "Hide Solution" : "Show Solution"}
            </button>

            {visible && (
                <div className="mt-2 bg-slate-100 p-4 rounded whitespace-pre-wrap text-sm">
                    <strong>Solution:</strong>
                    <div>{solution}</div>
                </div>
            )}
        </div>
    );
};

export default SolutionToggle;