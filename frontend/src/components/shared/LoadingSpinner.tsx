import React from 'react';
import { MarkLoader } from '../layout/AppSvgs';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  fullPage?: boolean;
}

// The loader is the animated GMOS mark (light running along its outlines).
const MARK_SIZE = { sm: 22, md: 40, lg: 56 } as const;

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ size = 'md', text, fullPage }) => {
  const mark = <MarkLoader size={fullPage && size === 'md' ? MARK_SIZE.lg : MARK_SIZE[size]} label={text || 'Loading'} />;

  if (fullPage) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(var(--vh) * 100)', flexDirection: 'column', gap: '16px' }}>
        {mark}
        {text && <p className="text-secondary">{text}</p>}
      </div>
    );
  }

  return (
    <div className="loading-overlay">
      {mark}
      {text && <p className="text-secondary">{text}</p>}
    </div>
  );
};

export default LoadingSpinner;
