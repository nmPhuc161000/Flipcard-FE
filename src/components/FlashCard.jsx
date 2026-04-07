import { useState } from "react";

function FlashCard({ word }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="w-72 h-44 perspective cursor-pointer"
      onClick={() => setFlipped(!flipped)}
    >
      <div
        className={`relative w-full h-full duration-500 transform-style preserve-3d ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        {/* FRONT */}
        <div className="absolute w-full h-full backface-hidden flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 text-2xl">
          <ruby>
            {word.kanji}
            {word.reading && <rt className="text-sm">{word.reading}</rt>}
          </ruby>
        </div>

        {/* BACK */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180 flex items-center justify-center rounded-2xl bg-white text-black text-xl">
          {word.meaning}
        </div>
      </div>
    </div>
  );
}

export default FlashCard;
