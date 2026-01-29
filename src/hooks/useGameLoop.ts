/**
 * 游戏循环 Hook
 * 使用 requestAnimationFrame 实现平滑的游戏循环
 */

import { useEffect, useRef, useCallback } from 'react';

interface UseGameLoopProps {
  onTick: () => void;
  speed: number;
  isGameOver: boolean;
  isPaused: boolean;
}

export const useGameLoop = ({
  onTick,
  speed,
  isGameOver,
  isPaused,
}: UseGameLoopProps) => {
  // 使用 ref 存储回调和状态，避免频繁重建 effect
  const onTickRef = useRef(onTick);
  const speedRef = useRef(speed);
  const isGameOverRef = useRef(isGameOver);
  const isPausedRef = useRef(isPaused);

  // 更新 refs
  useEffect(() => {
    onTickRef.current = onTick;
    speedRef.current = speed;
    isGameOverRef.current = isGameOver;
    isPausedRef.current = isPaused;
  }, [onTick, speed, isGameOver, isPaused]);

  const gameLoop = useCallback(() => {
    // 如果游戏结束或暂停，不执行更新
    if (isGameOverRef.current || isPausedRef.current) {
      return;
    }

    onTickRef.current();
  }, []);

  useEffect(() => {
    if (isGameOver || isPaused) {
      return;
    }

    let animationFrameId: number;
    let lastTime = 0;

    const loop = (currentTime: number) => {
      animationFrameId = requestAnimationFrame(loop);

      const deltaTime = currentTime - lastTime;

      // 根据速度控制更新频率
      if (deltaTime >= speedRef.current) {
        gameLoop();
        lastTime = currentTime;
      }
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [gameLoop, isGameOver, isPaused, speed]);
};

export default useGameLoop;
