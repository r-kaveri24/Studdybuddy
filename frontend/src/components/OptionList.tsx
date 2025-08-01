import React from "react";

type Props = {
    options: string[];
};

const OptionList: React.FC<Props> = ({ options }) => {
    return (
        <div className="mt-4 flex flex-col gap-3 pl-6">
            {options.map((opt, i) => (
                <div key={i}>
                    <span className="font-semibold">{String.fromCharCode(97 + i)})</span> {opt}
                </div>
            ))}
        </div>
    );
};

export default OptionList;