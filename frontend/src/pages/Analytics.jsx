import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { billAPI, carbonAPI, wasteAPI, lifestyleAPI } from '../utils/api';
import { 
  TrendingUp, 
  TrendingDown, 
  Leaf, 
  DollarSign, 
  Trash2, 
  Home, 
  Car, 
  Utensils,
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  Target,
  Download
} from 'lucide-react';

// Simple Chart Component (robust)
const SimpleChart = ({ data, type = 'bar', height = 200, palette, isUpdating = false }) => {
  try {
    const normalized = Array.isArray(data)
      ? data.filter(d => d && typeof d.value === 'number' && isFinite(d.value))
      : [];

    if (!normalized.length) {
      return (
        <div className="flex items-center justify-center" style={{ height: `${height}px`, color: palette.sage }}>
          No data available
        </div>
      );
    }

    const values = normalized.map(d => d.value);
    const maxValue = Math.max(...values);
    const minValue = Math.min(...values);
    const range = maxValue - minValue || 1;

    return (
      <div className="relative" style={{ height: `${height}px` }}>
        {isUpdating && (
          <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center z-10">
            <div className="w-6 h-6 border-4 rounded-full animate-spin" style={{ borderColor: palette.fern, borderTopColor: 'transparent' }}></div>
            <span className="ml-2 text-sm" style={{ color: palette.forest }}>Updating…</span>
          </div>
        )}
        <div className="absolute inset-0 flex items-end justify-between px-2">
          {normalized.map((item, index) => {
            const heightPercent = ((item.value - minValue) / range) * 80 + 10;
            return (
              <div key={index} className="flex flex-col items-center" style={{ width: `${100 / normalized.length - 1}%` }}>
                <div
                  className="rounded-t transition-all duration-300"
                  style={{ 
                    width: '12px',
                    height: `${heightPercent}%`,
                    background: type === 'line' ? palette.fern : palette.lightGreen
                  }}
                  title={`${item.label}: ${item.value}`}
                />
                <span className="text-[10px] mt-1 transform -rotate-45" style={{ color: palette.sage }}>
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  } catch (err) {
    console.error('Chart render failed:', err);
    return (
      <div className="flex items-center justify-center" style={{ height: `${height}px` }}>
        <div className="border rounded px-3 py-2 text-sm" style={{ borderColor: '#fca5a5', color: '#b91c1c', background: '#fef2f2' }}>
          Failed to render chart
        </div>
      </div>
    );
  }
};

const MetricCard = ({ title, value, unit, icon: Icon, trend, trendValue, colorBg, palette }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border hover:shadow-md transition-all duration-200" style={{ borderColor: '#e8e4da' }}>
      <div className="flex items-center justify-between mb-4">
        <div 
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ background: colorBg }}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>
        {trend && (
          <div className={`flex items-center text-sm font-medium ${
            trend === 'down' ? 'text-green-600' : 'text-red-600'
          }`}>
            {trend === 'down' ? <TrendingDown className="w-4 h-4 mr-1" /> : <TrendingUp className="w-4 h-4 mr-1" />}
            {trendValue}
          </div>
        )}
      </div>
      <div className="space-y-1">
        <p className="text-3xl font-bold" style={{ color: palette.deepForest }}>
          {value}{unit}
        </p>
        <p className="text-sm" style={{ color: palette.sage }}>{title}</p>
      </div>
    </div>
  );
};

const CategoryBreakdown = ({ data, palette }) => {
  const total = data.reduce((sum, item) => sum + item.value, 0) || 1;

  const colors = [
    palette.fern,
    palette.lightGreen,
    '#fbbf24',
    '#f87171',
    '#a78bfa'
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border" style={{ borderColor: '#e8e4da' }}>
      <h3 className="text-lg font-semibold mb-4" style={{ color: palette.deepForest }}>
        Carbon Footprint by Category
      </h3>
      <div className="space-y-4">
        {data.map((category, index) => {
          const percentage = (category.value / total) * 100;

          return (
            <div key={index} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium" style={{ color: palette.forest }}>
                  {category.name}
                </span>
                <span style={{ color: palette.sage }}>
                  {category.value} kg CO₂
                </span>
              </div>
              <div className="w-full rounded-full h-2.5" style={{ background: '#e5e7eb' }}>
                <div
                  className="h-2.5 rounded-full transition-all duration-300"
                  style={{ 
                    width: `${percentage}%`,
                    background: colors[index % colors.length]
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Analytics = () => {
  const { user } = useAuth();
  
  // Color palette - matching all other pages
  const palette = {
    cream: '#f5f3ed',
    lightGreen: '#a3b18a',
    sage: '#88a382',
    fern: '#588157',
    pine: '#3a5a40',
    forest: '#344e41',
    deepForest: '#2d4333'
  };

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [analyticsData, setAnalyticsData] = useState({
    bills: [],
    billStatsOverview: null,
    monthlyBillStats: [],
    carbonFootprint: null,
    carbonHistory: [],
    wasteClassifications: [],
    lifestyleData: null,
    lifestyleScore: null,
    trends: {
      carbon: [],
      energy: [],
      waste: [],
      expenses: []
    }
  });
  const [dateRange, setDateRange] = useState('30d');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const [updatingCategory, setUpdatingCategory] = useState(false);

  useEffect(() => {
    fetchAnalyticsData();
  }, [dateRange]);

  useEffect(() => {
    // Recompute trends locally when category changes with feedback
    setUpdatingCategory(true);
    const { bills, carbonFootprint, carbonHistory, wasteClassifications, monthlyBillStats } = analyticsData;
    const trends = generateTrendData(bills, carbonFootprint, carbonHistory, wasteClassifications, monthlyBillStats, dateRange, selectedCategory);
    setAnalyticsData(prev => ({ ...prev, trends }));
    const t = setTimeout(() => setUpdatingCategory(false), 200);
    return () => clearTimeout(t);
  }, [selectedCategory]);

  const fetchAnalyticsData = async () => {
    setLoading(true);
    setError('');

    try {
      const [
        billsResponse,
        billStatsResponse,
        carbonResponse,
        carbonHistoryResponse,
        wasteResponse,
        lifestyleResponse,
        lifestyleStatsResponse
      ] = await Promise.allSettled([
        billAPI.getBills(),
        billAPI.getBillStats(),
        carbonAPI.getFootprint(),
        carbonAPI.getHistory({ limit: 90 }),
        wasteAPI.getWasteHistory(),
        lifestyleAPI.getLifestyleData(),
        lifestyleAPI.getLifestyleStats()
      ]);

      const bills = billsResponse.status === 'fulfilled' 
        ? billsResponse.value.data?.data?.bills || [] 
        : [];

      const billStatsOverview = billsResponse.status === 'fulfilled'
        ? billsResponse.value.data?.data?.stats || null
        : null;

      const monthlyBillStats = billStatsResponse.status === 'fulfilled'
        ? billStatsResponse.value.data?.data || []
        : [];

      const carbonFootprint = carbonResponse.status === 'fulfilled' 
        ? carbonResponse.value.data?.data || null 
        : null;

      const wasteClassifications = wasteResponse.status === 'fulfilled' 
        ? wasteResponse.value.data?.data?.wasteHistory || [] 
        : [];

      const lifestyleData = lifestyleResponse.status === 'fulfilled' 
        ? lifestyleResponse.value.data?.data || null 
        : null;

      let lifestyleScore = null;
      if (lifestyleStatsResponse.status === 'fulfilled') {
        const stats = lifestyleStatsResponse.value.data?.data;
        if (stats?.hasData) {
          const avgTotal = (stats.averageEmissions.transport || 0) + (stats.averageEmissions.diet || 0) + (stats.averageEmissions.shopping || 0) + (stats.averageEmissions.water || 0);
          const total = stats.totalEmissions || 0;
          const ratio = avgTotal > 0 ? total / avgTotal : 1;
          lifestyleScore = Math.max(0, Math.min(100, Math.round((1 - Math.max(0, ratio - 1)) * 100)));
        }
      }

      const carbonHistory = carbonHistoryResponse.status === 'fulfilled'
        ? carbonHistoryResponse.value.data?.data?.history || []
        : [];

      const trends = generateTrendData(bills, carbonFootprint, carbonHistory, wasteClassifications, monthlyBillStats, dateRange, selectedCategory);

      setAnalyticsData({
        bills,
        billStatsOverview,
        monthlyBillStats,
        carbonFootprint,
        carbonHistory,
        wasteClassifications,
        lifestyleData,
        lifestyleScore,
        trends
      });
    } catch (error) {
      setError('Failed to fetch analytics data');
      console.error('Analytics data fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateTrendData = (bills, currentCarbon, carbonHistory, waste, monthlyBillStats, range, category) => {
    const days = range === '7d' ? 7 : range === '30d' ? 30 : 90;
    const key = category === 'diet' ? 'lifestyle' : category; // map UI label to breakdown key
    // Carbon trend from footprint history (fallback to current value)
    const carbonData = (carbonHistory && carbonHistory.length)
      ? carbonHistory.slice(0, days).reverse().map(h => {
          const base = key && key !== 'all' ? (h.breakdown?.[key] ?? 0) : (h.totalCO2 || 0);
          return {
            label: new Date(h.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            value: Math.round(base)
          };
        })
      : Array.from({ length: days }, (_, i) => {
          const date = new Date();
          date.setDate(date.getDate() - (days - 1 - i));
          return {
            label: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            value: Math.round(
              key && key !== 'all'
                ? (currentCarbon?.breakdown?.[key] ?? 0)
                : (currentCarbon?.totalCO2 || 0)
            )
          };
        });

    // Energy trend from monthly bill stats (kWh per month)
    const energyData = (Array.isArray(monthlyBillStats) && monthlyBillStats.length)
      ? monthlyBillStats.slice(-Math.min(monthlyBillStats.length, 6)).map(m => ({
          label: m.month,
          value: Math.round(m.totalUnits || 0)
        }))
      : Array.from({ length: Math.min(days, 6) }, (_, i) => ({
          label: `M${i + 1}`,
          value: 0
        }));

    // Waste trend: count classifications per day
    const wasteByDay = new Map();
    (waste || []).forEach(w => {
      const d = new Date(w.createdAt || w.date);
      const key = d.toISOString().slice(0, 10);
      wasteByDay.set(key, (wasteByDay.get(key) || 0) + 1);
    });
    const wasteData = Array.from({ length: days }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (days - 1 - i));
      const key = date.toISOString().slice(0, 10);
      return {
        label: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        value: wasteByDay.get(key) || 0
      };
    });

    const expensesData = [];

    return {
      carbon: carbonData,
      energy: energyData,
      waste: wasteData,
      expenses: expensesData
    };
  };

  const calculateTotalCarbon = () => {
    if (!analyticsData.carbonFootprint) return 0;
    return analyticsData.carbonFootprint.totalCO2 || 0;
  };

  const calculateAverageEnergyUsage = () => {
    if (!analyticsData.billStatsOverview) return 0;
    return Math.round(analyticsData.billStatsOverview.averageUnits || 0);
  };

  const getCategoryBreakdown = () => {
    const base = analyticsData.carbonFootprint?.breakdown;
    const icons = { energy: Home, transport: Car, lifestyle: Utensils, waste: Trash2 };

    if (!base) {
      const defaults = [
        { key: 'energy', name: 'Energy', value: 45, icon: Home },
        { key: 'transport', name: 'Transport', value: 35, icon: Car },
        { key: 'lifestyle', name: 'Lifestyle', value: 25, icon: Utensils },
        { key: 'waste', name: 'Waste', value: 15, icon: Trash2 }
      ];
      return selectedCategory === 'all'
        ? defaults
        : defaults.filter(d => d.key === selectedCategory).map(d => ({ name: d.name, value: d.value, icon: d.icon }));
    }

    const items = Object.entries(base).map(([key, value]) => {
      const label = key === 'lifestyle' ? 'Lifestyle' : key.charAt(0).toUpperCase() + key.slice(1);
      return {
        key,
        name: label,
        value: Math.round(value),
        icon: icons[key] || Leaf
      };
    });

    return selectedCategory === 'all'
      ? items
      : items.filter(i => i.key === selectedCategory).map(({ name, value, icon }) => ({ name, value, icon }));
  };

  const getWasteReductionRate = () => {
    if (!analyticsData.wasteClassifications.length) return 0;
    const recent = analyticsData.wasteClassifications.slice(-10);
    const recyclableCount = recent.filter(w => w.classification?.category === 'recyclable').length;
    return Math.round((recyclableCount / recent.length) * 100);
  };

  const getCarbonTrend = () => {
    const data = analyticsData.trends.carbon;
    if (data.length < 2) return { trend: 'stable', value: '0%' };

    const recent = data.slice(-7);
    const older = data.slice(-14, -7);
    
    const recentAvg = recent.reduce((sum, d) => sum + d.value, 0) / recent.length;
    const olderAvg = older.reduce((sum, d) => sum + d.value, 0) / older.length;
    
    const change = ((recentAvg - olderAvg) / olderAvg) * 100;
    
    return {
      trend: change < 0 ? 'down' : 'up',
      value: `${Math.abs(change).toFixed(1)}%`
    };
  };

  const generateCSVReport = () => {
    const headers = ['Date', 'Carbon Footprint (kg CO₂)', 'Energy Usage (kWh)', 'Waste Classified', 'Expenses (₹)'];
    const rows = [
      headers.join(','),
      '2024-01-01,45,150,5,1200',
      '2024-01-02,42,145,3,1150',
      '2024-01-03,38,140,4,1100'
    ];
    return rows.join('\n');
  };

  if (loading) {
    return (
      <div className="min-h-screen py-8" style={{ background: palette.cream }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center h-64">
            <div className="w-8 h-8 border-4 rounded-full animate-spin" style={{ borderColor: palette.fern, borderTopColor: 'transparent' }}></div>
            <span className="ml-3" style={{ color: palette.forest }}>Loading analytics...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen py-8" style={{ background: palette.cream }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="border rounded-xl px-6 py-4" style={{ background: '#fef2f2', borderColor: '#fca5a5', color: '#b91c1c' }}>
            {error}
          </div>
        </div>
      </div>
    );
  }

  const carbonTrend = getCarbonTrend();
  const categoryBreakdown = getCategoryBreakdown();

  return (
    <div className="min-h-screen py-8" style={{ background: palette.cream }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: palette.deepForest }}>
            Analytics Dashboard
          </h1>
          <p style={{ color: palette.sage }}>
            Track your environmental impact and progress over time
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap gap-4 mb-8">
          <div className="flex items-center space-x-2">
            <Calendar className="w-5 h-5" style={{ color: palette.sage }} />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-all"
              style={{ borderColor: '#e8e4da', color: palette.deepForest, backgroundColor: '#ffffff' }}
              onFocus={(e) => e.target.style.borderColor = palette.fern}
              onBlur={(e) => e.target.style.borderColor = '#e8e4da'}
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5" style={{ color: palette.sage }} />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-all"
              style={{ borderColor: '#e8e4da', color: palette.deepForest, backgroundColor: '#ffffff' }}
              onFocus={(e) => e.target.style.borderColor = palette.fern}
              onBlur={(e) => e.target.style.borderColor = '#e8e4da'}
            >
              <option value="all">All Categories</option>
              <option value="energy">Energy</option>
              <option value="transport">Transport</option>
              <option value="diet">Diet</option>
              <option value="waste">Waste</option>
            </select>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total Carbon Footprint"
            value={calculateTotalCarbon()}
            unit=" kg CO₂"
            icon={Leaf}
            trend={carbonTrend.trend}
            trendValue={carbonTrend.value}
            colorBg={palette.fern}
            palette={palette}
          />
          <MetricCard
            title="Average Energy Usage"
            value={calculateAverageEnergyUsage()}
            unit=" kWh"
            icon={Home}
            colorBg="#3b82f6"
            palette={palette}
          />
          <MetricCard
            title="Waste Reduction Rate"
            value={getWasteReductionRate()}
            unit="%"
            icon={Trash2}
            colorBg="#a78bfa"
            palette={palette}
          />
          <MetricCard
            title="Eco Score"
            value={analyticsData.lifestyleScore ?? 0}
            unit="/100"
            icon={Target}
            colorBg="#fbbf24"
            palette={palette}
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Carbon Footprint Trend */}
          <div className="bg-white rounded-xl shadow-sm p-6 border" style={{ borderColor: '#e8e4da' }}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold" style={{ color: palette.deepForest }}>
                Carbon Footprint Trend
              </h3>
              <Activity className="w-5 h-5" style={{ color: palette.sage }} />
            </div>
          <SimpleChart 
              data={analyticsData.trends.carbon} 
              type="line" 
              height={200}
              palette={palette}
              isUpdating={updatingCategory}
            />
          </div>

          {/* Energy Consumption */}
          <div className="bg-white rounded-xl shadow-sm p-6 border" style={{ borderColor: '#e8e4da' }}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold" style={{ color: palette.deepForest }}>
                Energy Consumption
              </h3>
              <Home className="w-5 h-5" style={{ color: palette.sage }} />
            </div>
          <SimpleChart 
              data={analyticsData.trends.energy} 
              type="bar" 
              height={200}
              palette={palette}
            />
          </div>
        </div>

        {/* Category Breakdown and Waste Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <CategoryBreakdown data={categoryBreakdown} palette={palette} />

          {/* Waste Analytics */}
          <div className="bg-white rounded-xl shadow-sm p-6 border" style={{ borderColor: '#e8e4da' }}>
            <h3 className="text-lg font-semibold mb-4" style={{ color: palette.deepForest }}>
              Waste Classification Summary
            </h3>
            {analyticsData.wasteClassifications.length > 0 ? (
              <div className="space-y-4">
                {['recyclable', 'compostable', 'landfill', 'hazardous'].map(type => {
                  const count = analyticsData.wasteClassifications.filter(w => w.classification?.category === type).length;
                  const percentage = (count / analyticsData.wasteClassifications.length) * 100;
                  
                  return (
                    <div key={type} className="flex items-center justify-between">
                      <span className="text-sm font-medium capitalize" style={{ color: palette.forest }}>
                        {type}
                      </span>
                      <div className="flex items-center space-x-3">
                        <div className="w-32 rounded-full h-2.5" style={{ background: '#e5e7eb' }}>
                          <div
                            className="h-2.5 rounded-full transition-all duration-300"
                            style={{ 
                              width: `${percentage}%`,
                              background: palette.fern
                            }}
                          />
                        </div>
                        <span className="text-sm w-12 text-right" style={{ color: palette.sage }}>
                          {percentage.toFixed(0)}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-center py-8" style={{ color: palette.sage }}>
                No waste classification data available
              </p>
            )}
          </div>
        </div>

        {/* Recommendations */}
        {analyticsData.lifestyleData?.recommendations && (
          <div className="bg-white rounded-xl shadow-sm p-6 border mb-8" style={{ borderColor: '#e8e4da' }}>
            <h3 className="text-lg font-semibold mb-6" style={{ color: palette.deepForest }}>
              Personalized Recommendations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {analyticsData.lifestyleData.recommendations.map((recommendation, index) => (
                <div 
                  key={index} 
                  className="flex items-start space-x-3 p-4 rounded-lg"
                  style={{ background: '#d1fae5' }}
                >
                  <Leaf className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#065f46' }} />
                  <p className="text-sm" style={{ color: '#047857' }}>{recommendation}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Export Button */}
        <div className="flex justify-center">
          <button
            onClick={() => {
              const csvContent = generateCSVReport();
              const blob = new Blob([csvContent], { type: 'text/csv' });
              const url = window.URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `eco-analytics-${new Date().toISOString().split('T')[0]}.csv`;
              a.click();
              window.URL.revokeObjectURL(url);
            }}
            className="flex items-center space-x-2 px-6 py-3 text-white rounded-lg hover:shadow-md transition-all duration-200"
            style={{ background: palette.fern }}
            onMouseEnter={(e) => e.currentTarget.style.background = palette.pine}
            onMouseLeave={(e) => e.currentTarget.style.background = palette.fern}
          >
            <Download className="w-5 h-5" />
            <span>Export Report</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Analytics;