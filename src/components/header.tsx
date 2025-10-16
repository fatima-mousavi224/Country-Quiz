interface HeaderProps {
  current: number;
  score: number;
}

export default function Header({ current, score }: HeaderProps) {
  return (
    <header className="flex justify-between items-center px-6 lg:py-4 md:py-3">
      <h1 className="lg:text-4xl md:text-3xl text-xl text-white font-bold">
        Country Quiz
      </h1>
      <button className="lg:text-base text-sm text-white px-4 py-1 font-medium rounded-full bg-gradient-to-r from-pink-500 to-violet-500">
        <span>{score}/10</span> Points 🏆
      </button>
    </header>
  );
}
