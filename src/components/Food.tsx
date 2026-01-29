/**
 * 食物组件
 * 渲染食物，带脉冲动画效果
 */

import React from 'react';
import { Position } from '../types/game';
import { CELL_SIZE } from '../constants/game';

interface FoodProps {
  position: Position;
}

export const Food: React.FC<FoodProps> = ({ position }) => {
  return (
    <div
      className="absolute bg-red-500 rounded-full animate-pulse shadow-md"
      style={{
        left: position.x * CELL_SIZE + 2,
        top: position.y * CELL_SIZE + 2,
        width: CELL_SIZE - 4,
        height: CELL_SIZE - 4,
      }}
    />
  );
};

export default Food;
