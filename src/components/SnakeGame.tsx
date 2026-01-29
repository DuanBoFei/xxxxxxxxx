/**
 * 贪吃蛇游戏主组件
 * 整合所有子组件和 Hooks
 */

import React, { useCallback } from 'react';
import { useGameState } from '../hooks/useGameState';
import { useGameLoop } from '../hooks/useGameLoop';
import { useKeyboard } from '../hooks/useKeyboard';
import { GameBoard } from './GameBoard';
import { ScoreBoard } from './ScoreBoard';
import { GameControls } from './GameControls';

export const SnakeGame: React.FC = () => {
  const {
    snake,
    food,
    direction,
    score,
    isGameOver,
    isPaused,
    speed,
    highScore,
    moveSnake,
    changeDirection,
    togglePause,
    restartGame,
    startGame,
  } = useGameState();

  // 游戏循环
  useGameLoop({
    onTick: moveSnake,
    speed,
    isGameOver,
    isPaused,
  });

  // 键盘控制
  useKeyboard({
    onDirectionChange: changeDirection,
    onPauseToggle: togglePause,
    onRestart: restartGame,
    isGameOver,
  });

  // 处理开始/暂停切换
  const handlePauseToggle = useCallback(() => {
    togglePause();
  }, [togglePause]);

  // 处理重新开始
  const handleRestart = useCallback(() => {
    restartGame();
  }, [restartGame]);

  // 处理开始游戏
  const handleStart = useCallback(() => {
    startGame();
  }, [startGame]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 py-8">
      {/* 标题 */}
      <h1 className="text-4xl font-bold text-white mb-6 tracking-wider">
        SNAKE GAME
      </h1>

      {/* 分数面板 */}
      <ScoreBoard score={score} highScore={highScore} />

      {/* 游戏画布 */}
      <GameBoard
        snake={snake}
        food={food}
        isGameOver={isGameOver}
        isPaused={isPaused}
      />

      {/* 游戏控制 */}
      <GameControls
        isGameOver={isGameOver}
        isPaused={isPaused}
        onStart={handleStart}
        onPause={handlePauseToggle}
        onRestart={handleRestart}
      />

      {/* 速度显示 */}
      <div className="mt-4 text-gray-500 text-sm">
        Speed: {Math.round((150 - speed) / 10) + 1}
      </div>
    </div>
  );
};

export default SnakeGame;
