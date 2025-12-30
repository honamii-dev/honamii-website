import React, { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [cursorText, setCursorText] = useState('');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 400 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Check if device supports hover
    const hasHover = window.matchMedia('(hover: hover)').matches;
    if (!hasHover) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseDown = () => {
      setIsClicking(true);
    };

    const handleMouseUp = () => {
      setIsClicking(false);
    };

    // Handle hoverable elements
    const addHoverListeners = () => {
      const hoverables = document.querySelectorAll(
        'a, button, [data-cursor-hover], .cursor-pointer, [role="button"]'
      );

      hoverables.forEach((el) => {
        el.addEventListener('mouseenter', handleElementEnter);
        el.addEventListener('mouseleave', handleElementLeave);
      });

      return () => {
        hoverables.forEach((el) => {
          el.removeEventListener('mouseenter', handleElementEnter);
          el.removeEventListener('mouseleave', handleElementLeave);
        });
      };
    };

    const handleElementEnter = (e: Event) => {
      const target = e.target as HTMLElement;
      const text = target.dataset.cursorText || '';
      setCursorText(text);
      setIsHovering(true);
    };

    const handleElementLeave = () => {
      setCursorText('');
      setIsHovering(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    const cleanup = addHoverListeners();

    // Re-add listeners when DOM changes
    const observer = new MutationObserver(() => {
      cleanup();
      addHoverListeners();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      cleanup();
      observer.disconnect();
    };
  }, [cursorX, cursorY]);

  // Don't render on touch devices
  if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover)').matches) {
    return null;
  }

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[9999] mix-blend-difference"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
      }}
      animate={{
        opacity: isVisible ? 1 : 0,
      }}
    >
      {/* Cursor dot */}
      <motion.div
        className="absolute bg-white rounded-full"
        animate={{
          width: isHovering ? 12 : 8,
          height: isHovering ? 12 : 8,
          x: isHovering ? -6 : -4,
          y: isHovering ? -6 : -4,
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Cursor ring */}
      <motion.div
        className="absolute border border-white/50 rounded-full"
        animate={{
          width: isClicking ? 30 : isHovering ? 60 : 40,
          height: isClicking ? 30 : isHovering ? 60 : 40,
          x: isClicking ? -15 : isHovering ? -30 : -20,
          y: isClicking ? -15 : isHovering ? -30 : -20,
          borderColor: isHovering ? 'rgba(0, 142, 155, 0.8)' : 'rgba(255, 255, 255, 0.5)',
        }}
        transition={{ duration: 0.2 }}
      />

      {/* Cursor text */}
      {cursorText && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="absolute left-6 top-6 text-white text-sm font-medium whitespace-nowrap"
        >
          {cursorText}
        </motion.div>
      )}
    </motion.div>
  );
};

export default CustomCursor;
