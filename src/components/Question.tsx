import type { Country } from "../data/questions";

interface QuestionProps {
  country: Country;
}

export default function Question({ country }: QuestionProps) {
  return (
    <div className="text-center text-white py-4">
      <h3 className="text-2xl font-bold mb-4">
        Which country does this flag belong to?
      </h3>
      <img
        src={country.flags.png}
        alt={country.name.common}
        className="w-40 h-28 mx-auto rounded-lg shadow-lg"
      />
    </div>
  );
}
