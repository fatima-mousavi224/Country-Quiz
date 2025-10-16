interface ProgressBarProps {
  current: number; // which question we are on (1–10)
}

export default function ProgressBar({ current }: ProgressBarProps) {
  const total = 10;
  const circles = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <div className="flex flex-wrap justify-center gap-2 py-8 px-4 text-center">
      {circles.map((num) => (
        <button
          key={num}
          className={`size-10 lg:size-12 md:size-11 rounded-full font-medium text-white transition-all duration-300 ${
            num <= current
              ? "bg-gradient-to-r from-pink-500 to-violet-500"
              : "bg-white/10 backdrop-blur-md"
          }`}
        >
          {num}
        </button>
      ))}
    </div>
  );
}
