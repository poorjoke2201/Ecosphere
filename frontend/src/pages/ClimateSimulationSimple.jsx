import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const ClimateSimulationSimple = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('1year');
  const [userCarbonFootprint, setUserCarbonFootprint] = useState(15);
  const [isPlaying, setIsPlaying] = useState(false);

  // Climate impact data based on carbon footprint and timeframe
  const getClimateImpact = (footprint, timeframe) => {
    const multiplier = footprint / 15;
    const yearMultiplier = timeframe === '1year' ? 1 : timeframe === '10year' ? 10 : 100;
    
    return {
      iceLoss: Math.min(90, multiplier * yearMultiplier * 2),
      seaLevelRise: Math.min(50, multiplier * yearMultiplier * 0.5),
      temperatureRise: Math.min(8, multiplier * yearMultiplier * 0.1),
      pollutionLevel: Math.min(100, multiplier * yearMultiplier * 3),
      deforestation: Math.min(80, multiplier * yearMultiplier * 1.5),
      desertification: Math.min(70, multiplier * yearMultiplier * 1)
    };
  };

  const currentImpact = getClimateImpact(userCarbonFootprint, selectedTimeframe);
  const sustainableImpact = getClimateImpact(3, selectedTimeframe);

  const timeframes = [
    { value: '1year', label: '1 Year', icon: '📅' },
    { value: '10year', label: '10 Years', icon: '📆' },
    { value: '100year', label: '100 Years', icon: '🗓️' }
  ];

  // Simple globe visualization using CSS animations
  const GlobeVisualization = ({ impact, type }) => {
    const getGlobeStyle = () => {
      if (type === 'negative') {
        return {
          background: `radial-gradient(circle at 30% 30%, 
            rgba(255, ${Math.max(0, 200 - impact.pollutionLevel)}, 0, 0.8), 
            rgba(139, ${Math.max(0, 69 - impact.pollutionLevel/2)}, 19, 0.9), 
            rgba(0, 0, 0, 1))`,
          boxShadow: `0 0 ${impact.pollutionLevel}px rgba(255, 100, 0, 0.5),
                     inset 0 0 ${impact.temperatureRise * 10}px rgba(255, 0, 0, 0.3)`
        };
      } else {
        return {
          background: `radial-gradient(circle at 30% 30%, 
            rgba(0, 255, ${Math.min(255, 136 + impact.pollutionLevel)}, 0.8), 
            rgba(34, ${Math.min(255, 139 + impact.pollutionLevel/2)}, 34, 0.9), 
            rgba(0, 100, 0, 1))`,
          boxShadow: `0 0 20px rgba(0, 255, 100, 0.3),
                     inset 0 0 10px rgba(0, 255, 0, 0.2)`
        };
      }
    };

    return (
      <div className="relative">
        <div 
          className={`w-80 h-80 rounded-full mx-auto relative overflow-hidden transition-all duration-1000 ${
            isPlaying ? 'animate-spin' : ''
          }`}
          style={getGlobeStyle()}
        >
          {/* Ice caps */}
          <div 
            className="absolute top-0 left-1/2 transform -translate-x-1/2 w-20 h-20 bg-white rounded-full opacity-80 transition-all duration-1000"
            style={{ 
              height: `${Math.max(0, 80 - impact.iceLoss)}px`,
              opacity: Math.max(0.1, 1 - impact.iceLoss/100)
            }}
          />
          <div 
            className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-24 bg-white rounded-full opacity-80 transition-all duration-1000"
            style={{ 
              height: `${Math.max(0, 96 - impact.iceLoss * 1.2)}px`,
              opacity: Math.max(0.1, 1 - impact.iceLoss/100)
            }}
          />
          
          {/* Pollution layer */}
          <div 
            className="absolute inset-0 rounded-full opacity-30 transition-all duration-1000"
            style={{
              background: `radial-gradient(circle, transparent 60%, rgba(255, 100, 0, ${impact.pollutionLevel/200}) 80%, rgba(139, 69, 19, ${impact.pollutionLevel/150}) 100%)`,
              transform: `scale(${1 + impact.pollutionLevel/500})`
            }}
          />
          
          {/* Temperature glow */}
          <div 
            className="absolute inset-0 rounded-full transition-all duration-1000"
            style={{
              background: `radial-gradient(circle, transparent 70%, rgba(255, 0, 0, ${impact.temperatureRise/20}) 100%)`,
              filter: `blur(${impact.temperatureRise}px)`
            }}
          />
          
          {/* Animated effects */}
          {isPlaying && (
            <>
              <div className="absolute inset-0 rounded-full animate-pulse opacity-20"
                   style={{ animationDuration: '3s' }} />
              {type === 'negative' && (
                <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-red-500 rounded-full animate-ping" />
              )}
              {type === 'positive' && (
                <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-green-400 rounded-full animate-ping" 
                     style={{ animationDelay: '1s' }} />
              )}
            </>
          )}
        </div>
        
        {/* Impact indicators */}
        <div className="mt-4 grid grid-cols-2 gap-2 text-center">
          <div className="bg-opacity-20 rounded p-2" 
               style={{ backgroundColor: type === 'negative' ? 'rgba(255, 0, 0, 0.2)' : 'rgba(0, 255, 0, 0.2)' }}>
            <div className="text-lg font-bold" 
                 style={{ color: type === 'negative' ? '#ff6b6b' : '#00ff88' }}>
              {impact.iceLoss.toFixed(1)}%
            </div>
            <div className="text-xs opacity-70">Ice Loss</div>
          </div>
          <div className="bg-opacity-20 rounded p-2" 
               style={{ backgroundColor: type === 'negative' ? 'rgba(255, 100, 0, 0.2)' : 'rgba(0, 200, 255, 0.2)' }}>
            <div className="text-lg font-bold" 
                 style={{ color: type === 'negative' ? '#ff8800' : '#00ccff' }}>
              +{impact.temperatureRise.toFixed(1)}°C
            </div>
            <div className="text-xs opacity-70">Temperature</div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        <div className="relative z-10 px-6 py-12 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4"
          >
            🌍 Climate Simulation
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-blue-200 max-w-3xl mx-auto"
          >
            See how your lifestyle choices shape the future of our planet
          </motion.p>
        </div>
      </div>

      {/* Controls */}
      <div className="px-6 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Timeframe Selection */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold mb-4 text-center">⏰ Choose Timeframe</h3>
            <div className="flex justify-center gap-4 flex-wrap">
              {timeframes.map((timeframe) => (
                <motion.button
                  key={timeframe.value}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedTimeframe(timeframe.value)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                    selectedTimeframe === timeframe.value
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                      : 'bg-slate-800/50 text-blue-200 hover:bg-slate-700/50'
                  }`}
                >
                  <span className="text-2xl mr-2">{timeframe.icon}</span>
                  {timeframe.label}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Carbon Footprint Slider */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold mb-4 text-center">🏭 Your Annual Carbon Footprint</h3>
            <div className="max-w-2xl mx-auto">
              <input
                type="range"
                min="3"
                max="50"
                value={userCarbonFootprint}
                onChange={(e) => setUserCarbonFootprint(Number(e.target.value))}
                className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer mb-4"
              />
              <div className="text-center">
                <span className="text-4xl font-bold text-red-400">{userCarbonFootprint}</span>
                <span className="text-xl text-blue-200 ml-2">tons CO₂/year</span>
              </div>
            </div>
          </div>

          {/* Play/Pause Controls */}
          <div className="text-center mb-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-8 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold rounded-xl shadow-lg"
            >
              {isPlaying ? '⏸️ Pause' : '▶️ Play'} Animation
            </motion.button>
          </div>
        </div>
      </div>

      {/* Globe Comparison */}
      <div className="px-6 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Current Path Globe */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-br from-red-900/30 to-orange-900/30 rounded-2xl p-6 border border-red-500/30"
            >
              <h3 className="text-3xl font-bold text-center mb-4 text-red-300">
                🔥 Current Path
              </h3>
              <p className="text-center text-red-200 mb-6">
                If everyone lived like you ({userCarbonFootprint} tons CO₂/year)
              </p>
              
              <GlobeVisualization impact={currentImpact} type="negative" />
              
              {/* Additional Stats */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-red-800/30 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-red-300">{currentImpact.seaLevelRise.toFixed(1)}m</div>
                  <div className="text-sm text-red-200">Sea Level Rise</div>
                </div>
                <div className="bg-red-800/30 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-red-300">{currentImpact.pollutionLevel.toFixed(0)}%</div>
                  <div className="text-sm text-red-200">Pollution Level</div>
                </div>
              </div>
            </motion.div>

            {/* Sustainable Path Globe */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-br from-green-900/30 to-blue-900/30 rounded-2xl p-6 border border-green-500/30"
            >
              <h3 className="text-3xl font-bold text-center mb-4 text-green-300">
                🌱 Sustainable Path
              </h3>
              <p className="text-center text-green-200 mb-6">
                If everyone lived sustainably (3 tons CO₂/year)
              </p>
              
              <GlobeVisualization impact={sustainableImpact} type="positive" />
              
              {/* Additional Stats */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-green-800/30 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-green-300">{sustainableImpact.seaLevelRise.toFixed(1)}m</div>
                  <div className="text-sm text-green-200">Sea Level Rise</div>
                </div>
                <div className="bg-green-800/30 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-green-300">{sustainableImpact.pollutionLevel.toFixed(0)}%</div>
                  <div className="text-sm text-green-200">Pollution Level</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Impact Summary */}
      <div className="px-6 pb-12">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-2xl p-8 border border-slate-600/50"
          >
            <h3 className="text-3xl font-bold text-center mb-6 text-blue-300">
              📊 Climate Impact Summary
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-red-300">🔥 Current Path Consequences:</h4>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-start">
                    <span className="text-red-400 mr-2">•</span>
                    {currentImpact.iceLoss.toFixed(1)}% of Arctic ice will disappear
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-400 mr-2">•</span>
                    Sea levels will rise {currentImpact.seaLevelRise.toFixed(1)} meters
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-400 mr-2">•</span>
                    Global temperature will increase by +{currentImpact.temperatureRise.toFixed(1)}°C
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-400 mr-2">•</span>
                    Air pollution will reach {currentImpact.pollutionLevel.toFixed(0)}% of dangerous levels
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-green-300">🌱 Sustainable Path Benefits:</h4>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-start">
                    <span className="text-green-400 mr-2">•</span>
                    Save {((currentImpact.iceLoss - sustainableImpact.iceLoss)).toFixed(1)}% more Arctic ice
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-400 mr-2">•</span>
                    Prevent {((currentImpact.seaLevelRise - sustainableImpact.seaLevelRise)).toFixed(1)}m of sea level rise
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-400 mr-2">•</span>
                    Limit warming to +{sustainableImpact.temperatureRise.toFixed(1)}°C instead of +{currentImpact.temperatureRise.toFixed(1)}°C
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-400 mr-2">•</span>
                    Reduce pollution by {((currentImpact.pollutionLevel - sustainableImpact.pollutionLevel)).toFixed(0)}%
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-gradient-to-r from-blue-800/30 to-purple-800/30 rounded-xl border border-blue-500/30">
              <p className="text-center text-lg text-blue-200">
                <span className="text-2xl mr-2">💡</span>
                Every ton of CO₂ you save makes a visible difference. 
                Start reducing your footprint today to protect tomorrow's Earth!
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ClimateSimulationSimple;