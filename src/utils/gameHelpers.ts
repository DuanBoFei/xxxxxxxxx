/**
 * 游戏辅助函数
 */

import { Position, Direction } from '../types/game';
import { BOARD_SIZE } from '../constants/game';

/**
 * 生成随机位置
 */
export const generateRandomPosition = (): Position => ({
  x: Math.floor(Math.random() * BOARD_SIZE),
  y: Math.floor(Math.random() * BOARD_SIZE),
});

/**
 * 生成不与蛇身重叠的食物位置
 */
export const generateFoodPosition = (snake: Position[]): Position => {
  let foodPosition: Position;
  let isOnSnake: boolean;

  do {
    foodPosition = generateRandomPosition();
    isOnSnake = snake.some(
      (segment) => segment.x === foodPosition.x && segment.y === foodPosition.y
    );
  } while (isOnSnake);

  return foodPosition;
};

/**
 * 计算蛇的新头部位置
 */
export const calculateNewHead = (
  currentHead: Position,
  direction: Direction
): Position => {
  switch (direction) {
    case 'UP':
      return { x: currentHead.x, y: currentHead.y - 1 };
    case 'DOWN':
      return { x: currentHead.x, y: currentHead.y + 1 };
    case 'LEFT':
      return { x: currentHead.x - 1, y: currentHead.y };
    case 'RIGHT':
      return { x: currentHead.x + 1, y: currentHead.y };
    default:
      return currentHead;
  }
};

/**
 * 检测是否撞墙
 */
export const checkWallCollision = (head: Position): boolean => {
  return (
    head.x < 0 || head.x >= BOARD_SIZE || head.y < 0 || head.y >= BOARD_SIZE
  );
};

/**
 * 检测是否撞到自己
 */
export const checkSelfCollision = (
  head: Position,
  snake: Position[]
): boolean => {
  // 排除头部，检查是否与身体其他部分碰撞
  return snake.slice(1).some(
    (segment) => segment.x === head.x && segment.y === head.y
  );
};

/**
 * 检测是否吃到食物
 */
export const checkFoodCollision = (
  head: Position,
  food: Position
): boolean => {
  return head.x === food.x && head.y === food.y;
};

/**
 * 计算新的游戏速度
 */
export const calculateNewSpeed = (
  currentSpeed: number,
  score: number,
  foodScore: number,
  speedIncrement: number,
  minSpeed: number
): number => {
  const foodsEaten = Math.floor(score / foodScore);
  const speedLevel = Math.floor(foodsEaten / 5);
  const newSpeed = currentSpeed - speedLevel * speedIncrement;
  return Math.max(newSpeed, minSpeed);
};

/**
 * 获取相反方向
 */
export const getOppositeDirection = (direction: Direction): Direction => {
  const opposites: Record<Direction, Direction> = {
    UP: 'DOWN',
    DOWN: 'UP',
    LEFT: 'RIGHT',
    RIGHT: 'LEFT',
  };
  return opposites[direction];
};

/**
 * 从键盘事件获取方向
 */
export const getDirectionFromKey = (key: string): Direction | null => {
  const keyMap: Record<string, Direction> = {
    ArrowUp: 'UP',
    ArrowDown: 'DOWN',
    ArrowLeft: 'LEFT',
    ArrowRight: 'RIGHT',
    w: 'UP',
    s: 'DOWN',
    a: 'LEFT',
    d: 'RIGHT',
    W: 'UP',
    S: 'DOWN',
    A: 'LEFT',
    D: 'RIGHT',
  };
  return keyMap[key] || null;
};
