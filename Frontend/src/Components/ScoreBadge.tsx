import React from "react";

type ScoreProps = {
  score: number;
  priceRatio: number;
  popularity: number;
  credibility: number;
};

export default function ScoreBadge({ score, priceRatio, popularity, credibility }: ScoreProps) {
  return (
    <div className="relative group inline-block text-center">
      <div className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full font-semibold text-lg cursor-pointer">
        {score}
      </div>
      <div className="absolute z-10 hidden group-hover:block bg-white text-gray-700 text-sm rounded shadow-md px-3 py-2 mt-2 w-52">
        <div><strong>Credibility:</strong> {credibility}</div>
        <div><strong>Popularity:</strong> {popularity}</div>
        <div><strong>Price Ratio:</strong> {priceRatio.toFixed(2)}</div>
      </div>
    </div>
  );
}
