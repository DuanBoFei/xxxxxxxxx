/**
 * 游戏类型定义
 */

// 位置坐标
export interface Position {
  x: number;
  y: number;
}

// 方向类型
export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

// 游戏状态
export interface GameState {
  snake: Position[];
  food: Position;
  direction: Direction;
  score: number;
  isGameOver: boolean;
  isPaused: boolean;
  speed: number;
}

// 游戏配置
export interface GameConfig {
  boardSize: number;
  cellSize: number;
  initialSpeed: number;
  minSpeed: number;
  speedIncrement: number;
  foodScore: number;
  initialSnakeLength: number;
}
