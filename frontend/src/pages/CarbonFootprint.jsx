import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Leaf, Target, Calendar, Info } from 'lucide-react';
import { carbonAPI } from '../utils/api';

const CarbonFootprint = () => {
  const [footprintData, setFootprintData] = useState(null);
  const [footprintHistory, setFootprintHistory] = useState([]);
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [calculating, setCalculating] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [updatingPeriod, setUpdatingPeriod] = useState(false);

  const getFilteredHistory = (history, period, baselineValue) => {
    const days = period === 'week' ? 7 : period === 'month' ? 30 : 365;
    const now = new Date();
    const start = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

    const filtered = (history || [])
      .filter(h => new Date(h.createdAt) >= start)
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

    if (filtered.length === 0 && typeof baselineValue === 'number') {
      return Array.from({ length: days }, (_, i) => {
        const d = new Date(start.getTime() + i * 24 * 60 * 60 * 1000);
        return { totalCO2: baselineValue, createdAt: d.toISOString() };
      });
    }
    return filtered;
  };

  useEffect(() => {
    // Show quick visual feedback when switching periods
    setUpdatingPeriod(true);
    const t = setTimeout(() => setUpdatingPeriod(false), 200);
    return () => clearTimeout(t);
  }, [selectedPeriod]);

  const periods = [
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'year', label: 'This Year' }
  ];

  useEffect(() => {
    fetchCarbonFootprintData();
  }, []);

  const fetchCarbonFootprintData = async () => {
    try {
      setLoading(true);
      setError('');

      const footprintResponse = await carbonAPI.getFootprint();
      setFootprintData(footprintResponse.data.data);

      const historyResponse = await carbonAPI.getHistory({ limit: 365 });
      setFootprintHistory(historyResponse.data.data.history || []);

      const tipsResponse = await carbonAPI.getTips();
      setTips(tipsResponse.data.data.tips || []);

    } catch (error) {
      if (error.status === 404) {
        try {
          setCalculating(true);
          const calcRes = await carbonAPI.calculateFootprint();
          setFootprintData(calcRes.data.data);
          const [historyResponse, tipsResponse] = await Promise.all([
            carbonAPI.getHistory({ limit: 365 }),
            carbonAPI.getTips()
          ]);
          setFootprintHistory(historyResponse.data.data.history || []);
          setTips(tipsResponse.data.data.tips || []);
          setError('');
        } catch (calcError) {
          setError(calcError.message || 'Failed to calculate carbon footprint');
        } finally {
          setCalculating(false);
        }
      } else {
        setError(error.message || 'Failed to fetch carbon footprint data');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCalculateNow = async () => {
    try {
      setCalculating(true);
      setError('');
      const calcRes = await carbonAPI.calculateFootprint();
      setFootprintData(calcRes.data.data);
      const [historyResponse, tipsResponse] = await Promise.all([
        carbonAPI.getHistory({ limit: 12 }),
        carbonAPI.getTips()
      ]);
      setFootprintHistory(historyResponse.data.data.history || []);
      setTips(tipsResponse.data.data.tips || []);
    } catch (err) {
      setError(err.message || 'Failed to calculate carbon footprint');
    } finally {
      setCalculating(false);
    }
  };

  const calculateTrend = (current, previous) => {
    if (!previous) return { percentage: 0, direction: 'neutral' };
    const change = ((current - previous) / previous) * 100;
    return {
      percentage: Math.abs(change).toFixed(1),
      direction: change > 0 ? 'up' : change < 0 ? 'down' : 'neutral'
    };
  };

  const getEmissionCategory = (emissions) => {
    if (emissions < 5) return { level: 'Low', color: 'text-[#10b981]', bgColor: 'bg-[#d1fae5]' };
    if (emissions < 10) return { level: 'Moderate', color: 'text-[#fbbf24]', bgColor: 'bg-[#fef3c7]' };
    if (emissions < 15) return { level: 'High', color: 'text-[#f97316]', bgColor: 'bg-[#ffedd5]' };
    return { level: 'Very High', color: 'text-[#ef4444]', bgColor: 'bg-[#fef2f2]' };
  };

  const StatCard = ({ title, value, unit, icon: Icon, trend, category }) => (
    <div className="bg-white rounded-xl shadow-sm border border-[#e8e4da] p-6">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-full ${category.bgColor}`}>
          <Icon className={`w-6 h-6 ${category.color}`} />
        </div>
        {trend && trend.direction !== 'neutral' && (
          <div className={`flex items-center ${
            trend.direction === 'down' ? 'text-[#10b981]' : 'text-[#ef4444]'
          }`}>
            {trend.direction === 'down' ? (
              <TrendingDown className="w-4 h-4 mr-1" />
            ) : (
              <TrendingUp className="w-4 h-4 mr-1" />
            )}
            <span className="text-sm font-medium">{trend.percentage}%</span>
          </div>
        )}
      </div>
      
      <h3 className="text-sm font-medium text-[#88a382] mb-1">{title}</h3>
      <p className="text-2xl font-bold text-[#2d4333] mb-1">
        {value} {unit}
      </p>
      <p className={`text-sm font-medium ${category.color}`}>
        {category.level} Emissions
      </p>
    </div>
  );

  const EmissionBreakdown = ({ data }) => {
    const categories = [
      { key: 'energy', label: 'Energy', color: 'bg-[#3b82f6]', icon: '⚡' },
      { key: 'transport', label: 'Transport', color: 'bg-[#588157]', icon: '🚗' },
      { key: 'lifestyle', label: 'Lifestyle', color: 'bg-[#f97316]', icon: '🍽️' },
      { key: 'waste', label: 'Waste', color: 'bg-[#a78bfa]', icon: '♻️' }
    ];

    const total = Object.values(data).reduce((sum, value) => sum + value, 0);

    return (
      <div className="bg-white rounded-xl shadow-sm border border-[#e8e4da] p-6">
        <h3 className="text-lg font-semibold text-[#2d4333] mb-4">Emission Breakdown</h3>
        
        <div className="space-y-4">
          {categories.map((category) => {
            const value = data[category.key] || 0;
            const percentage = total > 0 ? (value / total) * 100 : 0;
            
            return (
              <div key={category.key}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    <span className="text-lg mr-2">{category.icon}</span>
                    <span className="text-sm font-medium text-[#344e41]">{category.label}</span>
                  </div>
                  <span className="text-sm font-semibold text-[#2d4333]">
                    {value.toFixed(2)} kg CO₂ ({percentage.toFixed(1)}%)
                  </span>
                </div>
                <div className="w-full bg-[#e8e4da] rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${category.color}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-4 pt-4 border-t border-[#e8e4da]">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-[#344e41]">Total Emissions</span>
            <span className="text-lg font-bold text-[#2d4333]">{total.toFixed(2)} kg CO₂</span>
          </div>
        </div>
      </div>
    );
  };

  const HistoryChart = ({ data }) => {
    try {
      const normalized = Array.isArray(data)
        ? data.filter(d => d && typeof d.totalCO2 === 'number' && isFinite(d.totalCO2))
        : [];

      if (!normalized.length) {
        return (
          <div className="bg-white rounded-xl shadow-sm border border-[#e8e4da] p-6">
            <h3 className="text-lg font-semibold text-[#2d4333] mb-4">Carbon Footprint History</h3>
            <div className="h-64 flex items-center justify-center text-sm" style={{ color: '#88a382' }}>No data available</div>
          </div>
        );
      }

      const maxValue = Math.max(...normalized.map(item => item.totalCO2 || 0));

      return (
        <div className="bg-white rounded-xl shadow-sm border border-[#e8e4da] p-6 relative">
          {updatingPeriod && (
            <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center z-10">
              <div className="w-6 h-6 border-4 rounded-full animate-spin" style={{ borderColor: '#588157', borderTopColor: 'transparent' }}></div>
              <span className="ml-2 text-sm" style={{ color: '#344e41' }}>Updating…</span>
            </div>
          )}
          <h3 className="text-lg font-semibold text-[#2d4333] mb-4">Carbon Footprint History</h3>
          <div className="h-64 flex items-end space-x-2">
            {normalized.map((item, index) => {
              const height = maxValue > 0 ? (item.totalCO2 / maxValue) * 100 : 10;
              const date = new Date(item.createdAt);
              const month = date.toLocaleDateString('en-US', { month: 'short' });
              const day = date.getDate();
              return (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div 
                    className="w-3 bg-[#588157] rounded-t hover:bg-[#3a5a40] transition-colors"
                    style={{ height: `${height}%` }}
                    title={`${month} ${day}: ${item.totalCO2} kg CO₂`}
                  />
                  <div className="text-xs text-[#88a382] mt-2 text-center">
                    <div>{month}</div>
                    <div>{day}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 text-xs text-[#88a382] text-center">Last {normalized.length} measurements</div>
        </div>
      );
    } catch (err) {
      console.error('History chart render failed:', err);
      return (
        <div className="bg-white rounded-xl shadow-sm border border-[#e8e4da] p-6">
          <h3 className="text-lg font-semibold text-[#2d4333] mb-4">Carbon Footprint History</h3>
          <div className="h-64 flex items-center justify-center">
            <div className="border rounded px-3 py-2 text-sm" style={{ borderColor: '#fca5a5', color: '#b91c1c', background: '#fef2f2' }}>
              Failed to render chart
            </div>
          </div>
        </div>
      );
    }
  };

  const TipsSection = ({ tips }) => (
    <div className="bg-white rounded-xl shadow-sm border border-[#e8e4da] p-6">
      <div className="flex items-center mb-4">
        <Target className="w-6 h-6 text-[#588157] mr-2" />
        <h3 className="text-lg font-semibold text-[#2d4333]">Carbon Reduction Tips</h3>
      </div>
      
      <div className="space-y-3">
        {tips.map((tip, index) => (
          <div key={index} className="flex items-start">
            <Leaf className="w-4 h-4 text-[#10b981] mr-2 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-[#344e41]">{typeof tip === 'string' ? tip : tip.action || ''}</p>
          </div>
        ))}
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f5f3ed] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#588157] mx-auto mb-4"></div>
          <p className="text-[#344e41]">Loading carbon footprint data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#f5f3ed] flex items-center justify-center">
        <div className="text-center">
          <div className="text-[#ef4444] text-xl mb-4">⚠️</div>
          <p className="text-[#ef4444] mb-4">{error}</p>
          <button
            onClick={fetchCarbonFootprintData}
            className="px-4 py-2 bg-[#588157] text-white rounded-lg hover:bg-[#3a5a40] transition-colors"
          >
            Try Again
          </button>
          <button
            onClick={handleCalculateNow}
            className="ml-2 px-4 py-2 border border-[#588157] text-[#588157] rounded-lg hover:bg-[#f5f3ed] transition-colors"
            disabled={calculating}
          >
            {calculating ? 'Calculating…' : 'Calculate Now'}
          </button>
        </div>
      </div>
    );
  }

  if (!footprintData) {
    return (
      <div className="min-h-screen bg-[#f5f3ed] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="text-[#88a382] text-xl mb-4">📊</div>
          <p className="text-[#344e41] mb-4">No carbon footprint data available yet</p>
          <p className="text-sm text-[#88a382] mb-6">
            Start tracking your carbon footprint by uploading bills and completing lifestyle assessments
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="/upload-bill"
              className="px-4 py-2 bg-[#588157] text-white rounded-lg hover:bg-[#3a5a40] transition-colors"
            >
              Upload Bill
            </a>
            <a
              href="/lifestyle-quiz"
              className="px-4 py-2 border border-[#a3b18a] text-[#344e41] rounded-lg hover:bg-white transition-colors"
            >
              Take Quiz
            </a>
            <button
              onClick={handleCalculateNow}
              className="px-4 py-2 border border-[#588157] text-[#588157] rounded-lg hover:bg-white transition-colors"
              disabled={calculating}
            >
              {calculating ? 'Calculating…' : 'Calculate Now'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentEmissions = footprintData.totalCO2 || 0;
  const previousEmissions = footprintHistory.length > 1 ? footprintHistory[1].totalCO2 : null;
  const trend = calculateTrend(currentEmissions, previousEmissions);
  const category = getEmissionCategory(currentEmissions);
  const displayHistory = getFilteredHistory(footprintHistory, selectedPeriod, currentEmissions);

  return (
    <div className="min-h-screen bg-[#f5f3ed]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-[#2d4333] mb-2">Carbon Footprint</h1>
              <p className="text-[#88a382]">
                Track and reduce your environmental impact
              </p>
            </div>
            
            <div className="mt-4 sm:mt-0">
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-4 py-2 border border-[#e8e4da] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#588157] bg-white text-[#344e41]"
              >
                {periods.map((period) => (
                  <option key={period.value} value={period.value}>
                    {period.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <StatCard
            title="Total Emissions"
            value={currentEmissions.toFixed(2)}
            unit="kg CO₂"
            icon={Leaf}
            trend={trend}
            category={category}
          />
          
          <StatCard
            title="Energy"
            value={(footprintData.breakdown?.energy || 0).toFixed(2)}
            unit="kg CO₂"
            icon={() => <span className="text-lg">⚡</span>}
            category={getEmissionCategory(footprintData.breakdown?.energy || 0)}
          />
          
          <StatCard
            title="Transport"
            value={(footprintData.breakdown?.transport || 0).toFixed(2)}
            unit="kg CO₂"
            icon={() => <span className="text-lg">🚗</span>}
            category={getEmissionCategory(footprintData.breakdown?.transport || 0)}
          />

          <StatCard
            title="Lifestyle"
            value={(footprintData.breakdown?.lifestyle || 0).toFixed(2)}
            unit="kg CO₂"
            icon={() => <span className="text-lg">🍽️</span>}
            category={getEmissionCategory(footprintData.breakdown?.lifestyle || 0)}
          />
          
          <StatCard
            title="Waste"
            value={(footprintData.breakdown?.waste || 0).toFixed(2)}
            unit="kg CO₂"
            icon={() => <span className="text-lg">♻️</span>}
            category={getEmissionCategory(footprintData.breakdown?.waste || 0)}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {footprintData.breakdown && (
              <EmissionBreakdown data={footprintData.breakdown} />
            )}
            
            {displayHistory.length > 0 && (
              <HistoryChart data={displayHistory} />
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {tips.length > 0 && (
              <TipsSection tips={tips} />
            )}

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-[#e8e4da] p-6">
              <h3 className="text-lg font-semibold text-[#2d4333] mb-4">Quick Actions</h3>
              
              <div className="space-y-3">
                <a
                  href="/upload-bill"
                  className="block w-full px-4 py-3 bg-[#588157] text-white rounded-lg hover:bg-[#3a5a40] text-center transition-colors"
                >
                  Upload Utility Bill
                </a>
                
                <a
                  href="/waste-classifier"
                  className="block w-full px-4 py-3 border border-[#a3b18a] text-[#344e41] rounded-lg hover:bg-white text-center transition-colors"
                >
                  Classify Waste
                </a>
                
                <a
                  href="/lifestyle-quiz"
                  className="block w-full px-4 py-3 border border-[#a3b18a] text-[#344e41] rounded-lg hover:bg-white text-center transition-colors"
                >
                  Update Lifestyle
                </a>
              </div>
            </div>

            {/* Environmental Impact */}
            <div className="bg-[#d1fae5] rounded-xl border border-[#10b981] p-6">
              <h4 className="text-lg font-semibold text-[#2d4333] mb-3">🌍 Your Impact</h4>
              <p className="text-sm text-[#344e41] mb-4">
                By tracking your carbon footprint, you're taking important steps toward 
                reducing your environmental impact and living more sustainably.
              </p>
              <div className="text-xs text-[#588157]">
                <p className="font-medium mb-2">Global Average: ~4.8 tons CO₂/person/year</p>
                <p>Keep tracking to see your progress!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarbonFootprint;