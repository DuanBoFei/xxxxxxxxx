/**
 * 游戏状态管理 Hook
 */

import { useState, useCallback, useEffect } from 'react';
import { Position, Direction, GameState } from '../types/game';
import {
  BOARD_SIZE,
  INITIAL_SPEED,
  FOOD_SCORE,
  SPEED_INCREMENT,
  MIN_SPEED,
  INITIAL_SNAKE_LENGTH,
  HIGH_SCORE_KEY,
} from '../constants/game';
import {
  generateFoodPosition,
  calculateNewHead,
  checkWallCollision,
  checkSelfCollision,
  checkFoodCollision,
  calculateNewSpeed,
} from '../utils/gameHelpers';

// 生成初始蛇身
const generateInitialSnake = (): Position[] => {
  const centerX = Math.floor(BOARD_SIZE / 2);
  const centerY = Math.floor(BOARD_SIZE / 2);
  const snake: Position[] = [];

  for (let i = 0; i < INITIAL_SNAKE_LENGTH; i++) {
    snake.push({ x: centerX - i, y: centerY });
  }

  return snake;
};

// 初始游戏状态
const createInitialState = (): GameState => ({
  snake: generateInitialSnake(),
  food: generateFoodPosition(generateInitialSnake()),
  direction: 'RIGHT',
  score: 0,
  isGameOver: false,
  isPaused: false,
  speed: INITIAL_SPEED,
});

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(createInitialState);
  const [highScore, setHighScore] = useState<number>(0);

  // 从本地存储加载最高分
  useEffect(() => {
    try {
      const savedHighScore = localStorage.getItem(HIGH_SCORE_KEY);
      if (savedHighScore) {
        setHighScore(parseInt(savedHighScore, 10));
      }
    } catch (error) {
      console.error('Failed to load high score:', error);
    }
  }, []);

  // 更新最高分
  useEffect(() => {
    if (gameState.score > highScore) {
      setHighScore(gameState.score);
      try {
        localStorage.setItem(HIGH_SCORE_KEY, gameState.score.toString());
      } catch (error) {
        console.error('Failed to save high score:', error);
      }
    }
  }, [gameState.score, highScore]);

  // 移动蛇
  const moveSnake = useCallback(() => {
    setGameState((prevState) => {
      if (prevState.isGameOver || prevState.isPaused) {
        return prevState;
      }

      const { snake, direction, food, score, speed } = prevState;
      const currentHead = snake[0];
      const newHead = calculateNewHead(currentHead, direction);

      // 检测碰撞
      if (checkWallCollision(newHead) || checkSelfCollision(newHead, snake)) {
        return { ...prevState, isGameOver: true };
      }

      // 创建新蛇身
      const newSnake = [newHead, ...snake];

      // 检测是否吃到食物
      if (checkFoodCollision(newHead, food)) {
        const newScore = score + FOOD_SCORE;
        const newSpeed = calculateNewSpeed(
          speed,
          newScore,
          FOOD_SCORE,
          SPEED_INCREMENT,
          MIN_SPEED
        );

        return {
          ...prevState,
          snake: newSnake,
          food: generateFoodPosition(newSnake),
          score: newScore,
          speed: newSpeed,
        };
      }

      // 没吃到食物，移除尾部
      newSnake.pop();

      return { ...prevState, snake: newSnake };
    });
  }, []);

  // 改变方向
  const changeDirection = useCallback((newDirection: Direction) => {
    setGameState((prevState) => ({
      ...prevState,
      direction: newDirection,
    }));
  }, []);

  // 切换暂停状态
  const togglePause = useCallback(() => {
    setGameState((prevState) => {
      if (prevState.isGameOver) return prevState;
      return { ...prevState, isPaused: !prevState.isPaused };
    });
  }, []);

  // 重新开始游戏
  const restartGame = useCallback(() => {
    setGameState(createInitialState());
  }, []);

  // 开始游戏（取消暂停）
  const startGame = useCallback(() => {
    setGameState((prevState) => ({
      ...prevState,
      isPaused: false,
    }));
  }, []);

  return {
    ...gameState,
    highScore,
    moveSnake,
    changeDirection,
    togglePause,
    restartGame,
    startGame,
  };
};

export default useGameState;
