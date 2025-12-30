import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  as?: 'button' | 'a';
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  'aria-label'?: string;
  'data-cursor-text'?: string;
}

const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  strength = 0.3,
  as = 'button',
  href,
  target,
  rel,
  onClick,
  type = 'button',
  disabled = false,
  'aria-label': ariaLabel,
  'data-cursor-text': cursorText,
}) => {
  const ref = useRef<HTMLElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current || disabled) return;

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    setPosition({
      x: distanceX * strength,
      y: distanceY * strength,
    });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const Component = motion[as] as any;

  const props = {
    ref,
    className,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    onClick,
    disabled,
    'aria-label': ariaLabel,
    'data-cursor-text': cursorText,
    animate: {
      x: position.x,
      y: position.y,
    },
    transition: {
      type: 'spring',
      stiffness: 400,
      damping: 25,
    },
    whileTap: { scale: 0.98 },
    ...(as === 'a' && { href, target, rel }),
    ...(as === 'button' && { type }),
  };

  return <Component {...props}>{children}</Component>;
};

export default MagneticButton;
