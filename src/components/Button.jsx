import React from 'react';
import PropTypes from 'prop-types';
import './Button.css';

/**
 * Welcome Bridge 브랜드 버튼 컴포넌트
 *
 * Variants: primary | neutral | subtle
 * Sizes:    medium  | small
 */
const Button = ({
  label = 'Button',
  variant = 'primary',
  size = 'medium',
  disabled = false,
  iconStart = null,
  iconEnd = null,
  onClick,
  type = 'button',
  className = '',
  ...rest
}) => {
  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    disabled ? 'btn--disabled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleClick = (e) => {
    if (disabled) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
  };

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={handleClick}
      aria-disabled={disabled}
      {...rest}
    >
      {iconStart && (
        <span className="btn__icon--start" aria-hidden="true">
          {iconStart}
        </span>
      )}
      <span className="btn__label">{label}</span>
      {iconEnd && (
        <span className="btn__icon--end" aria-hidden="true">
          {iconEnd}
        </span>
      )}
    </button>
  );
};

Button.propTypes = {
  label: PropTypes.string,
  variant: PropTypes.oneOf(['primary', 'neutral', 'subtle']),
  size: PropTypes.oneOf(['medium', 'small']),
  disabled: PropTypes.bool,
  iconStart: PropTypes.node,
  iconEnd: PropTypes.node,
  onClick: PropTypes.func,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  className: PropTypes.string,
};

export default Button;
