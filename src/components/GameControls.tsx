/**
 * 游戏控制组件
 * 显示游戏状态和控制按钮
 */

import React from 'react';

interface GameControlsProps {
  isGameOver: boolean;
  isPaused: boolean;
  onStart: () => void;
  onPause: () => void;
  onRestart: () => void;
}

export const GameControls: React.FC<GameControlsProps> = ({
  isGameOver,
  isPaused,
  onStart,
  onPause,
  onRestart,
}) => {
  return (
    <div className="flex flex-col items-center gap-4 mt-4">
      {/* 游戏状态提示 */}
      {isGameOver && (
        <div className="text-center">
          <p className="text-red-500 text-2xl font-bold mb-2">Game Over!</p>
          <p className="text-gray-400 text-sm">Press R or click Restart to play again</p>
        </div>
      )}

      {isPaused && !isGameOver && (
        <div className="text-center">
          <p className="text-yellow-400 text-xl font-bold mb-2">Paused</p>
          <p className="text-gray-400 text-sm">Press Space to continue</p>
        </div>
      )}

      {/* 控制按钮 */}
      <div className="flex gap-3">
        {!isGameOver && (
          <button
            onClick={isPaused ? onStart : onPause}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              isPaused
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-yellow-600 hover:bg-yellow-700 text-white'
            }`}
          >
            {isPaused ? 'Resume' : 'Pause'}
          </button>
        )}

        <button
          onClick={onRestart}
          className="px-6 py-2 rounded-lg font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-colors"
        >
          Restart
        </button>
      </div>

      {/* 操作说明 */}
      <div className="text-gray-500 text-xs text-center mt-2">
        <p>Use Arrow Keys or WASD to move</p>
        <p>Space to pause • R to restart</p>
      </div>
    </div>
  );
};

export default GameControls;
