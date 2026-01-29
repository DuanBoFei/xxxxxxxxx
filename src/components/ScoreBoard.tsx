/**
 * 分数面板组件
 * 显示当前分数和最高分
 */

import React from 'react';

interface ScoreBoardProps {
  score: number;
  highScore: number;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({ score, highScore }) => {
  return (
    <div className="flex justify-between items-center w-full max-w-md mb-4 px-4">
      <div className="flex flex-col items-center">
        <span className="text-gray-400 text-sm uppercase tracking-wider">Score</span>
        <span className="text-3xl font-bold text-white">{score}</span>
      </div>

      <div className="flex flex-col items-center">
        <span className="text-gray-400 text-sm uppercase tracking-wider">High Score</span>
        <span className="text-3xl font-bold text-yellow-400">{highScore}</span>
      </div>
    </div>
  );
};

export default ScoreBoard;
