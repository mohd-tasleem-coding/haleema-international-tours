import React from 'react';

export const Button = ({ className, children, variant, contentKey, ...props }) => {
  return (
    <button aria-controls="mobileMenu" aria-expanded="false" aria-haspopup="dialog" id="menuBtn" className={className} {...props}>{children}</button>
  );
};

