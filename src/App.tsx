import "./styles/index.css";
import Header from "./components/header";
import ProgressBar from "./components/ProgressBar";
import Question from "./components/Question";
import Options from "./components/Options";
import Result from "./components/Result";
import { useState, useEffect } from "react";
import type { Country } from "./data/questions";

function App() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [questionCountry, setQuestionCountry] = useState<Country | null>(null);
  const [options, setOptions] = useState<Country[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [questionNumber, setQuestionNumber] = useState(1);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const fetchCountries = async () => {
      const res = await fetch(
        "https://restcountries.com/v3.1/all?fields=name,capital,flags"
      );
      const data = await res.json();
      const filtered = data.filter((c: Country) => c.capital && c.capital.length);
      setCountries(filtered);
      generateQuestion(filtered);
    };

    fetchCountries();
  }, []);

  const generateQuestion = (countries: Country[]) => {
    const randomIndex = Math.floor(Math.random() * countries.length);
    const correctCountry = countries[randomIndex];
    const wrongOptions = countries
      .filter((c) => c.name.common !== correctCountry.name.common)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    const mixed = [...wrongOptions, correctCountry].sort(() => 0.5 - Math.random());

    setQuestionCountry(correctCountry);
    setOptions(mixed);
    setSelected(null);
  };

  const handleSelect = (countryName: string) => {
    setSelected(countryName);
    const isCorrect = countryName === questionCountry?.name.common;
    if (isCorrect) setScore((prev) => prev + 1);

    setTimeout(() => {
      if (questionNumber < 10) {
        setQuestionNumber((prev) => prev + 1);
        generateQuestion(countries);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const handleRestart = () => {
    setScore(0);
    setQuestionNumber(1);
    setShowResult(false);
    generateQuestion(countries);
  };

  return (
    <div
      className="bg-cover bg-center bg-no-repeat w-screen min-h-screen overflow-y-scroll overflow-x-hidden overscroll-auto"
      style={{ backgroundImage: "url('/bg.jpg')" }}
    >
      <div>
        <div className="lg:max-w-3xl mx-auto pt-25">
          <Header current={questionNumber} score={score} />
        </div>

        {!showResult ? (
          <div className="w-[90%] md:w-[80%] lg:max-w-3xl mt-8 mx-auto bg-white/8 backdrop-blur-md rounded-2xl lg:my-12">
            <ProgressBar current={questionNumber} />
            {questionCountry && (
              <>
                <Question country={questionCountry} />
                <Options
                  options={options}
                  correct={questionCountry.name.common}
                  selected={selected}
                  onSelect={handleSelect}
                />
              </>
            )}
          </div>
        ) : (
          <div className="lg:max-w-3xl mx-auto rounded-2xl my-12">
            <Result score={score} onRestart={handleRestart} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
