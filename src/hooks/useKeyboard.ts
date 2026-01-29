/**
 * 键盘控制 Hook
 * 处理方向键和 WASD 控制
 */

import { useEffect, useCallback, useRef } from 'react';
import { Direction } from '../types/game';
import { getDirectionFromKey, getOppositeDirection } from '../utils/gameHelpers';

interface UseKeyboardProps {
  onDirectionChange: (direction: Direction) => void;
  onPauseToggle: () => void;
  onRestart: () => void;
  isGameOver: boolean;
}

export const useKeyboard = ({
  onDirectionChange,
  onPauseToggle,
  onRestart,
  isGameOver,
}: UseKeyboardProps) => {
  // 使用 ref 存储当前方向，避免在事件监听中依赖变化
  const currentDirectionRef = useRef<Direction>('RIGHT');

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      // 防止方向键滚动页面
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
        event.preventDefault();
      }

      // 空格键暂停/继续
      if (event.key === ' ') {
        event.preventDefault();
        onPauseToggle();
        return;
      }

      // R 键重新开始（游戏结束时）
      if ((event.key === 'r' || event.key === 'R') && isGameOver) {
        onRestart();
        return;
      }

      // 方向控制
      const newDirection = getDirectionFromKey(event.key);
      if (newDirection) {
        // 防止直接反向移动（180度转向）
        const oppositeDirection = getOppositeDirection(currentDirectionRef.current);
        if (newDirection !== oppositeDirection) {
          currentDirectionRef.current = newDirection;
          onDirectionChange(newDirection);
        }
      }
    },
    [onDirectionChange, onPauseToggle, onRestart, isGameOver]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  // 更新当前方向的 ref
  const updateCurrentDirection = useCallback((direction: Direction) => {
    currentDirectionRef.current = direction;
  }, []);

  return { updateCurrentDirection };
};

export default useKeyboard;
