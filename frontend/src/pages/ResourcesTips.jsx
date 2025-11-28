import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { carbonAPI } from '../utils/api';
import { 
  Leaf, 
  Lightbulb, 
  BookOpen, 
  Link, 
  Star, 
  Clock, 
  User, 
  Home, 
  Car, 
  Utensils, 
  Droplets,
  Zap,
  Thermometer,
  Recycle,
  Trash2,
  Heart,
  Globe,
  Award,
  TrendingUp,
  ExternalLink,
  Bookmark,
  Share2
} from 'lucide-react';

const ResourcesTips = () => {
  const { user } = useAuth();
  const [activeCategory, setActiveCategory] = useState('all');
  const [bookmarkedTips, setBookmarkedTips] = useState([]);
  const [personalizedTips, setPersonalizedTips] = useState([]);
  const [loading, setLoading] = useState(true);

  const tipCategories = [
    { id: 'all', name: 'All Tips', icon: Lightbulb, color: 'blue' },
    { id: 'energy', name: 'Energy', icon: Zap, color: 'yellow' },
    { id: 'water', name: 'Water', icon: Droplets, color: 'blue' },
    { id: 'transport', name: 'Transport', icon: Car, color: 'green' },
    { id: 'waste', name: 'Waste', icon: Recycle, color: 'purple' },
    { id: 'food', name: 'Food', icon: Utensils, color: 'orange' },
    { id: 'home', name: 'Home', icon: Home, color: 'indigo' }
  ];

  const allTips = [
    // Energy Tips
    {
      id: 1,
      category: 'energy',
      title: 'Switch to LED Bulbs',
      description: 'Replace incandescent bulbs with LED bulbs to reduce energy consumption by up to 80%.',
      impact: 'High',
      difficulty: 'Easy',
      timeInvestment: '30 minutes',
      savings: '₹1,000-2,000/year',
      steps: [
        'Identify all incandescent bulbs in your home',
        'Purchase LED replacements with appropriate wattage',
        'Replace bulbs room by room',
        'Dispose of old bulbs properly'
      ],
      resources: [
        { name: 'LED Buying Guide', url: '#' },
        { name: 'Energy Calculator', url: '#' }
      ]
    },
    {
      id: 2,
      category: 'energy',
      title: 'Unplug Vampire Electronics',
      description: 'Many devices consume power even when turned off. Unplug them or use smart power strips.',
      impact: 'Medium',
      difficulty: 'Easy',
      timeInvestment: '15 minutes',
      savings: '₹500-1,000/year',
      steps: [
        'Identify devices with standby power (TVs, chargers, etc.)',
        'Unplug devices when not in use',
        'Consider smart power strips for convenience',
        'Make it a daily habit'
      ]
    },
    {
      id: 3,
      category: 'energy',
      title: 'Optimize Thermostat Settings',
      description: 'Adjust your thermostat by 1-2 degrees to save significant energy without sacrificing comfort.',
      impact: 'High',
      difficulty: 'Easy',
      timeInvestment: '5 minutes',
      savings: '₹2,000-3,000/year',
      steps: [
        'Set thermostat 1-2 degrees higher in summer',
        'Set thermostat 1-2 degrees lower in winter',
        'Use programmable settings if available',
        'Monitor comfort and adjust as needed'
      ]
    },

    // Water Tips
    {
      id: 4,
      category: 'water',
      title: 'Fix Leaky Faucets',
      description: 'A dripping faucet can waste hundreds of liters of water per year.',
      impact: 'Medium',
      difficulty: 'Medium',
      timeInvestment: '1 hour',
      savings: '₹300-500/year',
      steps: [
        'Check all faucets for leaks',
        'Gather necessary tools and replacement parts',
        'Turn off water supply',
        'Replace washers or cartridges',
        'Test for leaks after repair'
      ]
    },
    {
      id: 5,
      category: 'water',
      title: 'Install Low-Flow Fixtures',
      description: 'Low-flow showerheads and faucet aerators reduce water usage without compromising pressure.',
      impact: 'High',
      difficulty: 'Easy',
      timeInvestment: '45 minutes',
      savings: '₹800-1,200/year',
      steps: [
        'Purchase WaterSense certified fixtures',
        'Remove old fixtures',
        'Install new low-flow fixtures',
        'Test water flow and adjust if needed'
      ]
    },

    // Transport Tips
    {
      id: 6,
      category: 'transport',
      title: 'Carpool or Use Public Transport',
      description: 'Share rides or use public transportation to reduce emissions and save money.',
      impact: 'High',
      difficulty: 'Medium',
      timeInvestment: 'Ongoing',
      savings: '₹5,000-10,000/year',
      steps: [
        'Identify colleagues or neighbors with similar routes',
        'Plan schedule coordination',
        'Use carpooling apps or public transport apps',
        'Track savings and environmental impact'
      ]
    },
    {
      id: 7,
      category: 'transport',
      title: 'Maintain Your Vehicle',
      description: 'Regular maintenance improves fuel efficiency and reduces emissions.',
      impact: 'Medium',
      difficulty: 'Medium',
      timeInvestment: '2-3 hours/quarter',
      savings: '₹2,000-4,000/year',
      steps: [
        'Keep tires properly inflated',
        'Change oil regularly',
        'Replace air filters',
        'Check spark plugs and fuel system'
      ]
    },

    // Waste Tips
    {
      id: 8,
      category: 'waste',
      title: 'Start Composting',
      description: 'Turn food scraps and yard waste into nutrient-rich compost for your garden.',
      impact: 'High',
      difficulty: 'Medium',
      timeInvestment: '2 hours setup',
      savings: '₹500-800/year',
      steps: [
        'Choose composting method (bin, pile, tumbler)',
        'Collect brown and green materials',
        'Set up composting system',
        'Maintain proper ratio and moisture',
        'Harvest compost when ready'
      ]
    },
    {
      id: 9,
      category: 'waste',
      title: 'Reduce Single-Use Plastics',
      description: 'Replace disposable items with reusable alternatives.',
      impact: 'High',
      difficulty: 'Easy',
      timeInvestment: 'Ongoing',
      savings: '₹200-400/year',
      steps: [
        'Audit your plastic usage',
        'Buy reusable bags, bottles, and containers',
        'Choose products with minimal packaging',
        'Support plastic-free initiatives'
      ]
    },

    // Food Tips
    {
      id: 10,
      category: 'food',
      title: 'Plan Meals to Reduce Food Waste',
      description: 'Strategic meal planning helps reduce food waste and saves money.',
      impact: 'Medium',
      difficulty: 'Easy',
      timeInvestment: '1 hour/week',
      savings: '₹1,000-2,000/year',
      steps: [
        'Plan meals for the week',
        'Create shopping list based on plan',
        'Store food properly to extend freshness',
        'Use leftovers creatively',
        'Compost unavoidable scraps'
      ]
    },
    {
      id: 11,
      category: 'food',
      title: 'Buy Local and Seasonal',
      description: 'Support local farmers and reduce transportation emissions.',
      impact: 'Medium',
      difficulty: 'Easy',
      timeInvestment: '30 minutes/week',
      savings: 'Variable',
      steps: [
        'Find local farmers markets',
        'Learn about seasonal produce',
        'Build relationships with local vendors',
        'Preserve seasonal foods for later use'
      ]
    },

    // Home Tips
    {
      id: 12,
      category: 'home',
      title: 'Improve Home Insulation',
      description: 'Better insulation reduces heating and cooling needs.',
      impact: 'High',
      difficulty: 'Hard',
      timeInvestment: 'Weekend project',
      savings: '₹3,000-5,000/year',
      steps: [
        'Check current insulation levels',
        'Identify areas needing improvement',
        'Add insulation to attic, walls, floors',
        'Seal air leaks around windows and doors'
      ]
    }
  ];

  const externalResources = [
    {
      title: 'Energy Star Guide',
      description: 'Comprehensive guide to energy-efficient appliances and practices.',
      url: 'https://www.energystar.gov/',
      category: 'energy',
      type: 'Guide'
    },
    {
      title: 'EPA Carbon Footprint Calculator',
      description: 'Calculate your personal carbon footprint with this official EPA tool.',
      url: 'https://www.epa.gov/energy/carbon-footprint-calculator',
      category: 'carbon',
      type: 'Calculator'
    },
    {
      title: 'Zero Waste Home',
      description: 'Tips and strategies for reducing household waste.',
      url: 'https://zerowastehome.com/',
      category: 'waste',
      type: 'Blog'
    },
    {
      title: 'Local Recycling Guidelines',
      description: 'Find recycling guidelines specific to your area.',
      url: '#',
      category: 'waste',
      type: 'Reference'
    },
    {
      title: 'Sustainable Transportation Guide',
      description: 'Learn about eco-friendly transportation options.',
      url: '#',
      category: 'transport',
      type: 'Guide'
    },
    {
      title: 'Water Conservation Tips',
      description: 'Practical ways to reduce water consumption at home.',
      url: '#',
      category: 'water',
      type: 'Article'
    }
  ];

  const ecoChallenges = [
    {
      id: 1,
      title: '30-Day Zero Waste Challenge',
      description: 'Gradually reduce your waste over 30 days',
      participants: 1250,
      difficulty: 'Medium',
      duration: '30 days',
      reward: '500 eco-points'
    },
    {
      id: 2,
      title: 'Energy Reduction Week',
      description: 'Cut your energy usage by 20% in one week',
      participants: 890,
      difficulty: 'Easy',
      duration: '7 days',
      reward: '200 eco-points'
    },
    {
      id: 3,
      title: 'Plastic-Free July',
      description: 'Avoid single-use plastics for the entire month',
      participants: 2100,
      difficulty: 'Hard',
      duration: '31 days',
      reward: '1000 eco-points'
    }
  ];

  useEffect(() => {
    fetchPersonalizedTips();
    loadBookmarkedTips();
  }, []);

  const fetchPersonalizedTips = async () => {
    try {
      const response = await carbonAPI.getTips();
      if (response.data?.tips) {
        setPersonalizedTips(response.data.tips);
      }
    } catch (error) {
      console.log('Could not fetch personalized tips');
    } finally {
      setLoading(false);
    }
  };

  const loadBookmarkedTips = () => {
    const saved = localStorage.getItem('bookmarkedTips');
    if (saved) {
      setBookmarkedTips(JSON.parse(saved));
    }
  };

  const toggleBookmark = (tipId) => {
    const newBookmarks = bookmarkedTips.includes(tipId)
      ? bookmarkedTips.filter(id => id !== tipId)
      : [...bookmarkedTips, tipId];
    
    setBookmarkedTips(newBookmarks);
    localStorage.setItem('bookmarkedTips', JSON.stringify(newBookmarks));
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'High': return 'text-red-600 bg-red-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-100';
      case 'Low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-600 bg-green-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-100';
      case 'Hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const filteredTips = activeCategory === 'all' 
    ? allTips 
    : allTips.filter(tip => tip.category === activeCategory);

  const TipCard = ({ tip, isBookmarked, onToggleBookmark }) => {
    const [expanded, setExpanded] = useState(false);
    const CategoryIcon = tipCategories.find(cat => cat.id === tip.category)?.icon || Lightbulb;

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CategoryIcon className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{tip.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{tip.description}</p>
              </div>
            </div>
            <button
              onClick={() => onToggleBookmark(tip.id)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Bookmark className={`w-5 h-5 ${isBookmarked ? 'text-green-600 fill-current' : 'text-gray-400'}`} />
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getImpactColor(tip.impact)}`}>
              {tip.impact} Impact
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(tip.difficulty)}`}>
              {tip.difficulty}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium text-blue-600 bg-blue-100">
              {tip.timeInvestment}
            </span>
            {tip.savings && (
              <span className="px-3 py-1 rounded-full text-xs font-medium text-purple-600 bg-purple-100">
                Save {tip.savings}
              </span>
            )}
          </div>

          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center space-x-2 text-green-600 hover:text-green-700 font-medium"
          >
            <span>{expanded ? 'Hide Details' : 'View Details'}</span>
            <ChevronRight className={`w-4 h-4 transition-transform ${expanded ? 'rotate-90' : ''}`} />
          </button>
        </div>

        {expanded && (
          <div className="px-6 pb-6 border-t border-gray-100">
            <div className="pt-4 space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Steps to Implement:</h4>
                <ol className="space-y-2">
                  {tip.steps.map((step, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="text-sm text-gray-700">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {tip.resources && tip.resources.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Helpful Resources:</h4>
                  <div className="space-y-2">
                    {tip.resources.map((resource, index) => (
                      <a
                        key={index}
                        href={resource.url}
                        className="flex items-center space-x-2 text-sm text-blue-600 hover:text-blue-700"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>{resource.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center h-64">
            <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
            <span className="ml-3 text-gray-600">Loading tips...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Eco Tips & Resources</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover practical tips, resources, and challenges to help you live more sustainably and reduce your environmental impact.
          </p>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {tipCategories.map(category => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                  activeCategory === category.id
                    ? 'bg-green-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Personalized Tips Section */}
        {personalizedTips.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Star className="w-6 h-6 text-yellow-500 mr-2" />
              Personalized for You
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {personalizedTips.slice(0, 3).map(tip => (
                <TipCard
                  key={tip.id}
                  tip={tip}
                  isBookmarked={bookmarkedTips.includes(tip.id)}
                  onToggleBookmark={toggleBookmark}
                />
              ))}
            </div>
          </div>
        )}

        {/* All Tips */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {activeCategory === 'all' ? 'All Eco Tips' : `${tipCategories.find(cat => cat.id === activeCategory)?.name} Tips`}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTips.map(tip => (
              <TipCard
                key={tip.id}
                tip={tip}
                isBookmarked={bookmarkedTips.includes(tip.id)}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        </div>

        {/* External Resources */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <BookOpen className="w-6 h-6 text-blue-500 mr-2" />
            Helpful Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {externalResources.map((resource, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{resource.title}</h3>
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-medium">
                    {resource.type}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{resource.description}</p>
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
                >
                  <span>Learn More</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Eco Challenges */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Award className="w-6 h-6 text-purple-500 mr-2" />
            Eco Challenges
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ecoChallenges.map(challenge => (
              <div key={challenge.id} className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl border border-purple-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{challenge.title}</h3>
                <p className="text-gray-600 mb-4">{challenge.description}</p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Participants:</span>
                    <span className="font-medium text-purple-600">{challenge.participants.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-medium">{challenge.duration}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Reward:</span>
                    <span className="font-medium text-green-600">{challenge.reward}</span>
                  </div>
                </div>
                <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors font-medium">
                  Join Challenge
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Bookmarked Tips */}
        {bookmarkedTips.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Bookmark className="w-6 h-6 text-green-500 mr-2 fill-current" />
              Your Saved Tips
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allTips
                .filter(tip => bookmarkedTips.includes(tip.id))
                .map(tip => (
                  <TipCard
                    key={tip.id}
                    tip={tip}
                    isBookmarked={true}
                    onToggleBookmark={toggleBookmark}
                  />
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResourcesTips;