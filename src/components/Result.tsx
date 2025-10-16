interface ResultProps {
  score: number;
  onRestart: () => void;
}

export default function Result({ score, onRestart }: ResultProps) {
  return (
    <div className="lg:p-8 p-4 rounded-2xl lg:w-sm w-[82%] md:w-sm m-auto bg-white/8 backdrop-blur-md">
      {" "}
      <img src="/public/congrats.png" alt="congrats" />{" "}
      <h1 className="text-center lg:text-3xl md:text-2xl md:px-0.5 text-xl text-white font-bold lg:py-4 py-6">
        Congratulations! You complted quiz
      </h1>{" "}
      <p className="text-center lg:text-lg text-base text-white font-medium">
        You have answer {score}/10 correctly
      </p>{" "}
      <button onClick = { onRestart } className="rounded-xl py-2 lg:px-12 px-6 bg-linear-to-r from-pink-500 to-violet-500 lg:text-lg text-base font-medium lg:mx-14 mx-10 lg:my-5 mt-6">
        Playing again
      </button>
    </div>
  );
}


