/**
 * 游戏常量配置
 * 使用 UPPER_SNAKE_CASE 命名规范
 */

import { GameConfig } from '../types/game';

// 游戏配置常量
export const BOARD_SIZE = 20;
export const CELL_SIZE = 20;
export const INITIAL_SPEED = 150;
export const MIN_SPEED = 50;
export const SPEED_INCREMENT = 10;
export const FOOD_SCORE = 10;
export const INITIAL_SNAKE_LENGTH = 3;

// 游戏配置对象
export const GAME_CONFIG: GameConfig = {
  boardSize: BOARD_SIZE,
  cellSize: CELL_SIZE,
  initialSpeed: INITIAL_SPEED,
  minSpeed: MIN_SPEED,
  speedIncrement: SPEED_INCREMENT,
  foodScore: FOOD_SCORE,
  initialSnakeLength: INITIAL_SNAKE_LENGTH,
};

// 画布尺寸
export const CANVAS_WIDTH = BOARD_SIZE * CELL_SIZE;
export const CANVAS_HEIGHT = BOARD_SIZE * CELL_SIZE;

// 本地存储键名
export const HIGH_SCORE_KEY = 'snakeHighScore';
