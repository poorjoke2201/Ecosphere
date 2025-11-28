import React from 'react';

const bgMap = {
  transportation: '/textures/lifestyle/transportation.svg',
  energy: '/textures/lifestyle/energy.svg',
  diet: '/textures/lifestyle/diet.svg',
  waste: '/textures/lifestyle/waste.svg'
};

const LifestyleBackgrounds = ({ stepId }) => {
  const src = bgMap[stepId];
  if (!src) return null;
  return (
    <img
      src={src}
      alt={`${stepId} background illustration`}
      className="w-full h-full object-cover"
    />
  );
};

export default LifestyleBackgrounds;