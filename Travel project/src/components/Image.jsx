import React from 'react';

export const Image = ({ className, children, variant, contentKey, ...props }) => {
  return (
    <img loading="eager" sizes="(max-width: 768px) 100vw, 560px" srcSet="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800 800w, https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=1200 1200w, https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=1600 1600w" className={className} {...props} />
  );
};

