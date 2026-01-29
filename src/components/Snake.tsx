/**
 * 蛇组件
 * 渲染蛇头和蛇身
 */

import React from 'react';
import { Position } from '../types/game';
import { CELL_SIZE } from '../constants/game';

interface SnakeProps {
  segments: Position[];
}

export const Snake: React.FC<SnakeProps> = ({ segments }) => {
  return (
    <>
      {segments.map((segment, index) => {
        const isHead = index === 0;

        return (
          <div
            key={`${segment.x}-${segment.y}-${index}`}
            className={`absolute rounded-sm ${
              isHead ? 'bg-green-500 shadow-md' : 'bg-green-400'
            }`}
            style={{
              left: segment.x * CELL_SIZE,
              top: segment.y * CELL_SIZE,
              width: CELL_SIZE - 1,
              height: CELL_SIZE - 1,
            }}
          />
        );
      })}
    </>
  );
};

export default Snake;
