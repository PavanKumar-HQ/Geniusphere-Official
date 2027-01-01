import React from 'react';

export const BackgroundEffects: React.FC = () => {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, #E0F2FE 0%, #EEF2FF 35%, #FFFBEB 72%, #DCFCE7 100%)',
      }}
    >
      <div className="absolute inset-0 iso-grid-bg opacity-45" />
    </div>
  );
};
