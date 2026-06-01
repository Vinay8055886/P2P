
import React from 'react';

interface TrustScoreProps {
  score: number;
}

const TrustScore: React.FC<TrustScoreProps> = ({ score }) => {
  const percentage = Math.round(score * 100);
  let barColor = 'bg-green-500';
  if (score < 0.8) barColor = 'bg-yellow-500';
  if (score < 0.7) barColor = 'bg-red-500';

  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium text-gray-700">Trust Score</span>
        <span className="text-sm font-bold text-gray-900">{percentage}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div className={`${barColor} h-2.5 rounded-full`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
};

export default TrustScore;