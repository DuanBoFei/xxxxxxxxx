/**
 * 游戏画布组件
 * 渲染游戏网格背景和蛇、食物
 */

import React from 'react';
import { Position } from '../types/game';
import {
  BOARD_SIZE,
  CELL_SIZE,
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
} from '../constants/game';
import { Snake } from './Snake';
import { Food } from './Food';

interface GameBoardProps {
  snake: Position[];
  food: Position;
  isGameOver: boolean;
  isPaused: boolean;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  snake,
  food,
  isGameOver,
  isPaused,
}) => {
  // 生成网格背景
  const renderGrid = () => {
    const grid = [];
    for (let row = 0; row < BOARD_SIZE; row++) {
      for (let col = 0; col < BOARD_SIZE; col++) {
        const isEven = (row + col) % 2 === 0;
        grid.push(
          <div
            key={`${row}-${col}`}
            className={`absolute ${
              isEven ? 'bg-gray-800' : 'bg-gray-700'
            }`}
            style={{
              left: col * CELL_SIZE,
              top: row * CELL_SIZE,
              width: CELL_SIZE,
              height: CELL_SIZE,
            }}
          />
        );
      }
    }
    return grid;
  };

  return (
    <div
      className="relative border-4 border-gray-600 rounded-lg overflow-hidden shadow-2xl"
      style={{
        width: CANVAS_WIDTH + 8,
        height: CANVAS_HEIGHT + 8,
      }}
    >
      {/* 游戏区域 */}
      <div
        className={`relative bg-gray-900 ${
          isGameOver ? 'opacity-70' : ''
        } ${isPaused && !isGameOver ? 'opacity-80' : ''}`}
        style={{
          width: CANVAS_WIDTH,
          height: CANVAS_HEIGHT,
        }}
      >
        {/* 网格背景 */}
        {renderGrid()}

        {/* 蛇 */}
        <Snake segments={snake} />

        {/* 食物 */}
        <Food position={food} />
      </div>

      {/* 游戏结束遮罩 */}
      {isGameOver && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="text-center">
            <p className="text-red-500 text-4xl font-bold mb-4">GAME OVER</p>
            <p className="text-white text-lg">Press R to Restart</p>
          </div>
        </div>
      )}

      {/* 暂停遮罩 */}
      {isPaused && !isGameOver && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="text-center">
            <p className="text-yellow-400 text-4xl font-bold">PAUSED</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameBoard;
