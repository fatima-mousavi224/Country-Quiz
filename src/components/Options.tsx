interface OptionsProps {
  options: { name: { common: string } }[];
  correct: string;
  selected: string | null;
  onSelect: (countryName: string) => void;
}

export default function Options({
  options,
  correct,
  selected,
  onSelect,
}: OptionsProps) {
  return (
    <div className="grid lg:grid-cols-2 grid-cols-1 m-auto gap-4 pb-9 px-4 my-8">
      {options.map((option) => {
        const isSelected = selected === option.name.common;
        const isCorrect = option.name.common === correct;

        // set button background based on selection
        let bgClass = "bg-white/10 backdrop-blur-md";
        if (selected) {
          if (isCorrect) bgClass = "rounded-2xl bg-linear-to-r from-pink-500 to-violet-500 text-xl";
          else if (isSelected && !isCorrect) bgClass = "bg-pink-800 text-white";
        }

        // set icon based on correctness
        let icon: string | null = null;
        if (selected) {
          if (isCorrect) icon = "/Check_round_fill.svg";
          else if (isSelected && !isCorrect) icon = "/Close_round_fill.svg";
        }

        return (
          <button
            key={option.name.common}
            onClick={() => !selected && onSelect(option.name.common)}
            className={`flex items-center justify-center gap-4 py-3 rounded-2xl text-xl font-medium transition-all ${bgClass}`}
          >
            {option.name.common}
            {icon && (
              <span>
                <img
                  src={icon}
                  alt={isCorrect ? "Correct answer" : "Wrong answer"}
                  className="w-6 h-6"
                />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
