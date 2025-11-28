import React, { useMemo } from 'react';

const bgMap = {
  transportation: '/textures/lifestyle/transportation.svg',
  energy: '/textures/lifestyle/energy.svg',
  diet: '/textures/lifestyle/diet.svg',
  waste: '/textures/lifestyle/waste.svg'
};

const transportQuestionBgMap = {
  primary_transport: '/textures/lifestyle/transportation/mode.png',
  weekly_distance: '/textures/lifestyle/transportation/distance.png',
  flight_frequency: '/textures/lifestyle/transportation/flights.png'
};

const energyQuestionBgMap = {
  home_type: '/textures/lifestyle/energy/home.png',
  energy_source: '/textures/lifestyle/energy/source.png',
  energy_conscious: '/textures/lifestyle/energy/conservation.png'
};

const dietQuestionBgMap = {
  diet_type: '/textures/lifestyle/diet/type.png',
  organic_food: '/textures/lifestyle/diet/organic.png',
  food_waste: '/textures/lifestyle/diet/waste.png'
};

const wasteQuestionBgMap = {
  recycling_frequency: '/textures/lifestyle/waste/recycling.png',
  composting: '/textures/lifestyle/waste/composting.png',
  single_use_plastics: '/textures/lifestyle/waste/reduction.png'
};

const FullPageLifestyleBackground = ({ stepId, questionId }) => {
  const src = useMemo(() => {
    if (questionId) {
      if (stepId === 'transportation' && transportQuestionBgMap[questionId]) return transportQuestionBgMap[questionId];
      if (stepId === 'energy' && energyQuestionBgMap[questionId]) return energyQuestionBgMap[questionId];
      if (stepId === 'diet' && dietQuestionBgMap[questionId]) return dietQuestionBgMap[questionId];
      if (stepId === 'waste' && wasteQuestionBgMap[questionId]) return wasteQuestionBgMap[questionId];
    }
    return bgMap[stepId] || bgMap.transportation;
  }, [stepId, questionId]);

  return (
    <div aria-hidden className="pointer-events-none">
      {/* image layer */}
      <img
        src={src}
        alt=""
        className="fixed inset-0 w-screen h-screen object-cover object-bottom z-0 opacity-95"
        style={{
          transition: 'filter 300ms ease, opacity 300ms ease',
          filter: 'contrast(1.08) saturate(1.05) brightness(1.02)'
        }}
      />
      {/* no overlay card; content sits directly on the image */}
    </div>
  );
};

export default FullPageLifestyleBackground;