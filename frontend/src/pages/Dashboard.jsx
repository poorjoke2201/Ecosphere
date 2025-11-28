import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI, billAPI, wasteAPI, lifestyleAPI, carbonAPI } from '../utils/api';
import { 
  Leaf, 
  TrendingUp, 
  DollarSign, 
  Trash2, 
  Heart, 
  Car, 
  Home, 
  Lightbulb,
  Award,
  Calendar,
  Target,
  Globe
} from 'lucide-react';

const Dashboard = () => {
  const { user, getUserStats } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recentBills, setRecentBills] = useState([]);
  const [recentWaste, setRecentWaste] = useState([]);
  const [carbonFootprint, setCarbonFootprint] = useState(null);
  const [lifestyleData, setLifestyleData] = useState(null);
  const [lifestyleScore, setLifestyleScore] = useState(null);

  // Color palette - matching footer
  const palette = {
    cream: '#f5f3ed',
    lightGreen: '#a3b18a',
    sage: '#88a382',
    fern: '#588157',
    pine: '#3a5a40',
    forest: '#344e41',
    deepForest: '#2d4333'
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      const [
        userStatsResponse,
        billsResponse,
        wasteResponse,
        carbonResponse,
        lifestyleResponse,
        lifestyleStatsResponse
      ] = await Promise.allSettled([
        getUserStats(),
        billAPI.getBills({ limit: 5 }),
        wasteAPI.getWasteHistory({ limit: 5 }),
        carbonAPI.getFootprint(),
        lifestyleAPI.getLifestyleData(),
        lifestyleAPI.getLifestyleStats()
      ]);

      if (userStatsResponse.status === 'fulfilled') {
        setStats(userStatsResponse.value);
      }

      if (billsResponse.status === 'fulfilled') {
        setRecentBills(billsResponse.value.data.data.bills || []);
      }

      if (wasteResponse.status === 'fulfilled') {
        setRecentWaste(wasteResponse.value.data.data.wasteClassifications || []);
      }

      if (carbonResponse.status === 'fulfilled') {
        setCarbonFootprint(carbonResponse.value.data.data);
      }

      if (lifestyleResponse.status === 'fulfilled') {
        setLifestyleData(lifestyleResponse.value.data.data);
      }

      if (lifestyleStatsResponse.status === 'fulfilled') {
        const stats = lifestyleStatsResponse.value.data.data;
        if (stats?.hasData) {
          const avgTotal = (stats.averageEmissions.transport || 0) + (stats.averageEmissions.diet || 0) + (stats.averageEmissions.shopping || 0) + (stats.averageEmissions.water || 0);
          const total = stats.totalEmissions || 0;
          // Score: 100 when at/below average, decreases as emissions exceed average (clamped 0-100)
          const ratio = avgTotal > 0 ? total / avgTotal : 1;
          const score = Math.max(0, Math.min(100, Math.round((1 - Math.max(0, ratio - 1)) * 100)));
          setLifestyleScore(score);
        } else {
          setLifestyleScore(null);
        }
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon: Icon, trend, colorClass, subtitle }) => (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-all duration-300">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium" style={{ color: palette.forest }}>{title}</p>
          <p className="text-3xl font-bold mt-2" style={{ color: palette.deepForest }}>{value}</p>
          {subtitle && <p className="text-sm mt-1" style={{ color: palette.sage }}>{subtitle}</p>}
          {trend !== undefined && trend !== 0 && (
            <p className={`text-sm mt-2 flex items-center font-medium ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
              <TrendingUp className="w-4 h-4 mr-1" />
              {trend > 0 ? '+' : ''}{trend}%
            </p>
          )}
        </div>
        <div className={`p-4 rounded-xl ${colorClass}`}>
          <Icon className="w-7 h-7 text-white" />
        </div>
      </div>
    </div>
  );

  const RecentActivityCard = ({ title, items, type, icon: Icon }) => (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-semibold" style={{ color: palette.deepForest }}>{title}</h3>
        <Icon className="w-5 h-5" style={{ color: palette.sage }} />
      </div>
      
      {items.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-sm" style={{ color: palette.sage }}>No {type} data available yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item, index) => (
            <div key={index} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-b-0">
              <div>
                <p className="text-sm font-medium" style={{ color: palette.deepForest }}>
                  {type === 'bill' ? `${item.type} - ${item.units} units` : 
                   type === 'waste' ? `${item.type} (${item.confidence}%)` : 
                   item.name || 'Unknown'}
                </p>
                <p className="text-xs mt-1" style={{ color: palette.sage }}>
                  {new Date(item.createdAt || item.date).toLocaleDateString()}
                </p>
              </div>
              <div className="text-right">
                {type === 'bill' && (
                  <p className="text-sm font-semibold" style={{ color: palette.forest }}>${item.amount}</p>
                )}
                {type === 'waste' && (
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    item.type === 'recyclable' ? 'bg-green-50 text-green-700' :
                    item.type === 'organic' ? 'bg-amber-50 text-amber-700' :
                    item.type === 'hazardous' ? 'bg-red-50 text-red-700' :
                    'bg-gray-50 text-gray-700'
                  }`}>
                    {item.type}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
      
      <Link 
        to={type === 'bill' ? '/upload-bill' : type === 'waste' ? '/waste-classifier' : '/dashboard'}
        className="mt-4 inline-flex items-center text-sm font-medium hover:underline transition-all"
        style={{ color: palette.fern }}
      >
        View all {type}s →
      </Link>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: palette.cream }}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto" style={{ borderColor: palette.fern }}></div>
          <p className="mt-4" style={{ color: palette.forest }}>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: palette.cream }}>
      {/* Welcome Header */}
      <div className="bg-white shadow-sm border-b" style={{ borderColor: '#e8e4da' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold" style={{ color: palette.deepForest }}>
                Welcome back, {user?.name || 'User'}! 👋
              </h1>
              <p className="mt-2" style={{ color: palette.sage }}>
                Track your environmental impact and earn eco points
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="px-5 py-2.5 rounded-full flex items-center space-x-2 shadow-sm" 
                   style={{ background: palette.lightGreen, color: palette.forest }}>
                <Award className="w-5 h-5" />
                <span className="font-semibold">{user?.ecoPoints || 0} Eco Points</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Carbon Saved"
            value={`${stats?.totalCarbonSaved || 0} kg`}
            icon={Leaf}
            colorClass="bg-gradient-to-br from-green-500 to-green-600"
            trend={stats?.carbonSavedTrend || 0}
            subtitle="CO₂ saved to date"
          />
          <StatCard
            title="Bills Tracked"
            value={stats?.billCount || 0}
            icon={DollarSign}
            colorClass="bg-gradient-to-br from-blue-500 to-blue-600"
            trend={stats?.billsTrend || 0}
            subtitle="Total bills"
          />
          <StatCard
            title="Waste Classified"
            value={stats?.wasteCount || 0}
            icon={Trash2}
            colorClass="bg-gradient-to-br from-amber-500 to-amber-600"
            trend={stats?.wasteTrend || 0}
            subtitle="Items classified"
          />
          <StatCard
            title="Lifestyle Score"
            value={typeof lifestyleScore === 'number' ? `${lifestyleScore}/100` : 'N/A'}
            icon={Heart}
            colorClass="bg-gradient-to-br from-red-500 to-red-600"
            subtitle="Your eco rating"
          />
        </div>

        {/* Carbon Footprint Overview */}
        {carbonFootprint && (
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold" style={{ color: palette.deepForest }}>
                Carbon Footprint Overview
              </h3>
              <Link 
                to="/carbon-footprint" 
                className="text-sm font-medium hover:underline transition-all"
                style={{ color: palette.fern }}
              >
                View Details →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 rounded-lg" style={{ background: palette.cream }}>
                <p className="text-3xl font-bold" style={{ color: palette.forest }}>
                  {carbonFootprint.totalCO2} kg
                </p>
                <p className="text-sm mt-1" style={{ color: palette.sage }}>Total CO₂</p>
              </div>
              <div className="text-center p-4 rounded-lg" style={{ background: palette.cream }}>
                <p className="text-3xl font-bold" style={{ color: palette.forest }}>
                  {carbonFootprint?.breakdown?.energy ? `${Math.round(carbonFootprint.breakdown.energy)} kg` : 'N/A'}
                </p>
                <p className="text-sm mt-1" style={{ color: palette.sage }}>Energy</p>
              </div>
              <div className="text-center p-4 rounded-lg" style={{ background: palette.cream }}>
                <p className="text-3xl font-bold" style={{ color: palette.forest }}>
                  {carbonFootprint?.breakdown?.transport ? `${Math.round(carbonFootprint.breakdown.transport)} kg` : 'N/A'}
                </p>
                <p className="text-sm mt-1" style={{ color: palette.sage }}>Transport</p>
              </div>
            </div>
            {/* Breakdown Chart */}
            <div className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {['energy','transport','lifestyle','waste'].map((key) => {
                  const label = key === 'lifestyle' ? 'Lifestyle' : key.charAt(0).toUpperCase() + key.slice(1);
                  const value = carbonFootprint?.breakdown?.[key] || 0;
                  return (
                    <div key={key} className="p-4 rounded-lg" style={{ background: palette.cream }}>
                      <p className="text-sm font-medium" style={{ color: palette.forest }}>{label}</p>
                      <p className="text-xl font-bold mt-1" style={{ color: palette.deepForest }}>{Math.round(value)} kg</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <RecentActivityCard
            title="Recent Bills"
            items={recentBills}
            type="bill"
            icon={DollarSign}
          />
          <RecentActivityCard
            title="Recent Waste Classifications"
            items={recentWaste}
            type="waste"
            icon={Trash2}
          />
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold mb-6" style={{ color: palette.deepForest }}>
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            <Link
              to="/upload-bill"
              className="flex items-center p-4 rounded-xl hover:shadow-md transition-all duration-300"
              style={{ background: palette.cream }}
            >
              <div className="p-2 rounded-lg mr-3" style={{ background: palette.lightGreen }}>
                <DollarSign className="w-5 h-5" style={{ color: palette.forest }} />
              </div>
              <div>
                <p className="font-semibold text-sm" style={{ color: palette.deepForest }}>Upload Bill</p>
                <p className="text-xs mt-0.5" style={{ color: palette.sage }}>Track energy</p>
              </div>
            </Link>
            <Link
              to="/waste-classifier"
              className="flex items-center p-4 rounded-xl hover:shadow-md transition-all duration-300"
              style={{ background: palette.cream }}
            >
              <div className="p-2 rounded-lg mr-3" style={{ background: palette.lightGreen }}>
                <Trash2 className="w-5 h-5" style={{ color: palette.forest }} />
              </div>
              <div>
                <p className="font-semibold text-sm" style={{ color: palette.deepForest }}>Classify Waste</p>
                <p className="text-xs mt-0.5" style={{ color: palette.sage }}>AI-powered</p>
              </div>
            </Link>
            <Link
              to="/lifestyle-quiz"
              className="flex items-center p-4 rounded-xl hover:shadow-md transition-all duration-300"
              style={{ background: palette.cream }}
            >
              <div className="p-2 rounded-lg mr-3" style={{ background: palette.lightGreen }}>
                <Heart className="w-5 h-5" style={{ color: palette.forest }} />
              </div>
              <div>
                <p className="font-semibold text-sm" style={{ color: palette.deepForest }}>Lifestyle Quiz</p>
                <p className="text-xs mt-0.5" style={{ color: palette.sage }}>Assess habits</p>
              </div>
            </Link>
            <Link
              to="/carbon-footprint"
              className="flex items-center p-4 rounded-xl hover:shadow-md transition-all duration-300"
              style={{ background: palette.cream }}
            >
              <div className="p-2 rounded-lg mr-3" style={{ background: palette.lightGreen }}>
                <Leaf className="w-5 h-5" style={{ color: palette.forest }} />
              </div>
              <div>
                <p className="font-semibold text-sm" style={{ color: palette.deepForest }}>View Footprint</p>
                <p className="text-xs mt-0.5" style={{ color: palette.sage }}>Track CO₂</p>
              </div>
            </Link>
            <Link
              to="/climate-simulation"
              className="flex items-center p-4 rounded-xl hover:shadow-md transition-all duration-300"
              style={{ background: palette.cream }}
            >
              <div className="p-2 rounded-lg mr-3" style={{ background: palette.lightGreen }}>
                <Globe className="w-5 h-5" style={{ color: palette.forest }} />
              </div>
              <div>
                <p className="font-semibold text-sm" style={{ color: palette.deepForest }}>Simulation</p>
                <p className="text-xs mt-0.5" style={{ color: palette.sage }}>See impact</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;