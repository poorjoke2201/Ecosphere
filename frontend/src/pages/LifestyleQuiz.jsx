import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { lifestyleAPI } from '../utils/api';
import { Leaf, Home, Car, Utensils, Trash2, ChevronRight, ChevronLeft, Save, RotateCcw } from 'lucide-react';
import FullPageLifestyleBackground from '../components/FullPageLifestyleBackground';

const LifestyleQuiz = () => {
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [existingData, setExistingData] = useState(null);
  // Existing data notice control (5s max on initial visit, never after completion)
  const QUIZ_COMPLETED_KEY = 'lifestyleQuizCompleted';
  const [hasCompleted, setHasCompleted] = useState(() => {
    try {
      return localStorage.getItem(QUIZ_COMPLETED_KEY) === 'true';
    } catch (e) {
      return false;
    }
  });
  const [showExistingNotice, setShowExistingNotice] = useState(false);
  const noticeTimerRef = useRef(null);
  // Show one question at a time across all steps
  const [questionIndex, setQuestionIndex] = useState(0);

  const quizSteps = [
    {
      id: 'transportation',
      title: 'Transportation Habits',
      icon: Car,
      questions: [
        {
          id: 'primary_transport',
          question: 'What is your primary mode of transportation?',
          type: 'select',
          options: [
            { value: 'walk_bike', label: 'Walking/Biking', carbon: 0 },
            { value: 'public_transport', label: 'Public Transport', carbon: 2 },
            { value: 'car', label: 'Personal Car', carbon: 5 },
            { value: 'motorcycle', label: 'Motorcycle', carbon: 3 },
            { value: 'rideshare', label: 'Rideshare/Taxi', carbon: 4 }
          ]
        },
        {
          id: 'weekly_distance',
          question: 'How many kilometers do you travel per week?',
          type: 'number',
          unit: 'km',
          min: 0,
          max: 1000
        },
        {
          id: 'flight_frequency',
          question: 'How many flights do you take per year?',
          type: 'number',
          min: 0,
          max: 50
        }
      ]
    },
    {
      id: 'energy',
      title: 'Energy Usage',
      icon: Home,
      questions: [
        {
          id: 'home_type',
          question: 'What type of home do you live in?',
          type: 'select',
          options: [
            { value: 'apartment', label: 'Apartment', carbon: 2 },
            { value: 'small_house', label: 'Small House (<100m²)', carbon: 3 },
            { value: 'medium_house', label: 'Medium House (100-200m²)', carbon: 4 },
            { value: 'large_house', label: 'Large House (>200m²)', carbon: 6 }
          ]
        },
        {
          id: 'energy_source',
          question: 'What is your primary energy source?',
          type: 'select',
          options: [
            { value: 'renewable', label: 'Renewable (Solar/Wind)', carbon: 0 },
            { value: 'natural_gas', label: 'Natural Gas', carbon: 3 },
            { value: 'electricity', label: 'Electricity Grid', carbon: 4 },
            { value: 'oil', label: 'Heating Oil', carbon: 5 },
            { value: 'coal', label: 'Coal', carbon: 7 }
          ]
        },
        {
          id: 'energy_conscious',
          question: 'Do you practice energy conservation?',
          type: 'multiselect',
          options: [
            { value: 'led_bulbs', label: 'Use LED bulbs' },
            { value: 'unplug_devices', label: 'Unplug unused devices' },
            { value: 'smart_thermostat', label: 'Smart thermostat' },
            { value: 'energy_star', label: 'Energy Star appliances' },
            { value: 'none', label: 'None of these' }
          ]
        }
      ]
    },
    {
      id: 'diet',
      title: 'Dietary Habits',
      icon: Utensils,
      questions: [
        {
          id: 'diet_type',
          question: 'What best describes your diet?',
          type: 'select',
          options: [
            { value: 'vegan', label: 'Vegan', carbon: 1 },
            { value: 'vegetarian', label: 'Vegetarian', carbon: 2 },
            { value: 'pescatarian', label: 'Pescatarian', carbon: 3 },
            { value: 'omnivore', label: 'Omnivore', carbon: 4 },
            { value: 'meat_heavy', label: 'Meat-heavy', carbon: 6 }
          ]
        },
        {
          id: 'organic_food',
          question: 'How often do you buy organic/local food?',
          type: 'select',
          options: [
            { value: 'always', label: 'Always' },
            { value: 'often', label: 'Often' },
            { value: 'sometimes', label: 'Sometimes' },
            { value: 'rarely', label: 'Rarely' },
            { value: 'never', label: 'Never' }
          ]
        },
        {
          id: 'food_waste',
          question: 'How much food do you waste per week?',
          type: 'select',
          options: [
            { value: 'none', label: 'None - I compost/use everything' },
            { value: 'minimal', label: 'Minimal (<1kg)' },
            { value: 'moderate', label: 'Moderate (1-2kg)' },
            { value: 'significant', label: 'Significant (>2kg)' }
          ]
        }
      ]
    },
    {
      id: 'waste',
      title: 'Waste Management',
      icon: Trash2,
      questions: [
        {
          id: 'recycling_frequency',
          question: 'How often do you recycle?',
          type: 'select',
          options: [
            { value: 'always', label: 'Always' },
            { value: 'often', label: 'Often' },
            { value: 'sometimes', label: 'Sometimes' },
            { value: 'rarely', label: 'Rarely' },
            { value: 'never', label: 'Never' }
          ]
        },
        {
          id: 'composting',
          question: 'Do you compost organic waste?',
          type: 'radio',
          options: [
            { value: 'yes', label: 'Yes' },
            { value: 'no', label: 'No' },
            { value: 'planning', label: 'Planning to start' }
          ]
        },
        {
          id: 'single_use_plastics',
          question: 'How often do you use single-use plastics?',
          type: 'select',
          options: [
            { value: 'never', label: 'Never - I avoid them completely' },
            { value: 'rarely', label: 'Rarely' },
            { value: 'sometimes', label: 'Sometimes' },
            { value: 'often', label: 'Often' },
            { value: 'always', label: 'Always' }
          ]
        }
      ]
    }
  ];

  useEffect(() => {
    fetchExistingData();
  }, []);

  // Show notice only if existing data is present and quiz not completed
  useEffect(() => {
    if (!existingData) return;
    if (hasCompleted) return; // never show after completion
    setShowExistingNotice(true);
    if (noticeTimerRef.current) {
      clearTimeout(noticeTimerRef.current);
    }
    // Auto-dismiss after 5 seconds on initial visit
    noticeTimerRef.current = setTimeout(() => {
      setShowExistingNotice(false);
      noticeTimerRef.current = null;
    }, 5000);
    return () => {
      if (noticeTimerRef.current) {
        clearTimeout(noticeTimerRef.current);
        noticeTimerRef.current = null;
      }
    };
  }, [existingData, hasCompleted]);

  // Reset per-step question index when changing steps
  useEffect(() => {
    setQuestionIndex(0);
  }, [currentStep]);

  const fetchExistingData = async () => {
    try {
      const response = await lifestyleAPI.getLifestyleData();
      if (response?.data?.success) {
        setExistingData(response.data.data);
      }
    } catch (error) {
      console.log('No existing lifestyle data found');
    }
  };

  const handleAnswerChange = (questionId, value) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const calculateCarbonScore = () => {
    let totalScore = 0;
    let maxScore = 0;

    quizSteps.forEach(step => {
      step.questions.forEach(question => {
        const answer = answers[question.id];
        if (answer !== undefined && answer !== null) {
          if (question.type === 'select' && question.options) {
            const selectedOption = question.options.find(opt => opt.value === answer);
            if (selectedOption && selectedOption.carbon !== undefined) {
              totalScore += selectedOption.carbon;
              maxScore += Math.max(...question.options.map(opt => opt.carbon || 0));
            }
          } else if (question.type === 'number') {
            // Convert numerical answers to carbon scores
            const normalizedValue = Math.min(answer / (question.max || 100), 1);
            totalScore += normalizedValue * 5; // Scale to 0-5
            maxScore += 5;
          }
        }
      });
    });

    return maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
  };

  const mapPrimaryTransport = (val) => {
    switch (val) {
      case 'walk_bike':
        return 'walk';
      case 'public_transport':
        return 'public_transport';
      case 'car':
        return 'car';
      case 'motorcycle':
        return 'bike';
      case 'rideshare':
        return 'car';
      default:
        return 'walk';
    }
  };

  const mapDietType = (val) => {
    switch (val) {
      case 'vegan':
      case 'vegetarian':
      case 'pescatarian':
        return val;
      case 'omnivore':
      case 'meat_heavy':
        return 'meat_eater';
      default:
        return 'vegetarian';
    }
  };

  const buildBackendPayload = () => {
    const weeklyKm = typeof answers.weekly_distance === 'number' ? answers.weekly_distance : 0;
    const kmPerDay = Math.min(Math.round(weeklyKm / 7), 200);

    const transport = {
      primaryMode: mapPrimaryTransport(answers.primary_transport),
      kmPerDay,
      fuelType: 'none',
    };

    const diet = {
      type: mapDietType(answers.diet_type),
    };

    const shopping = {
      clothingFrequency: 'rarely',
      buyLocal: ['always', 'often'].includes(answers.organic_food),
    };

    const wasteHabits = {
      recyclesRegularly: ['always', 'often'].includes(answers.recycling_frequency),
      compostsWaste: answers.composting === 'yes',
      usesReusables: ['never', 'rarely'].includes(answers.single_use_plastics),
    };

    const waterUsage = {
      showerMinutes: 10,
      usesRainwater: false,
    };

    return { transport, diet, shopping, wasteHabits, waterUsage };
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');

    try {
      const payload = buildBackendPayload();
      await lifestyleAPI.submitQuiz(payload);
      setSuccess(true);
      // Mark completion and ensure notice disappears immediately
      try {
        localStorage.setItem(QUIZ_COMPLETED_KEY, 'true');
        setHasCompleted(true);
      } catch (e) {}
      setShowExistingNotice(false);
      if (noticeTimerRef.current) {
        clearTimeout(noticeTimerRef.current);
        noticeTimerRef.current = null;
      }
    } catch (error) {
      const message = error?.message || 'Failed to submit lifestyle quiz';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const generateRecommendations = () => {
    const recommendations = [];

    // Transportation recommendations
    if (answers.primary_transport === 'car') {
      recommendations.push('Consider using public transport or carpooling to reduce emissions');
    }
    if (answers.weekly_distance > 200) {
      recommendations.push('Try to reduce weekly travel distance by combining trips');
    }

    // Energy recommendations
    if (answers.energy_source === 'electricity' || answers.energy_source === 'coal') {
      recommendations.push('Consider switching to renewable energy sources');
    }
    if (!answers.energy_conscious?.includes('led_bulbs')) {
      recommendations.push('Switch to LED bulbs to save energy');
    }

    // Diet recommendations
    if (answers.diet_type === 'meat_heavy') {
      recommendations.push('Try reducing meat consumption, especially beef');
    }
    if (answers.food_waste === 'moderate' || answers.food_waste === 'significant') {
      recommendations.push('Plan meals better to reduce food waste');
    }

    // Waste recommendations
    if (answers.recycling_frequency === 'rarely' || answers.recycling_frequency === 'never') {
      recommendations.push('Start recycling to reduce waste');
    }
    if (answers.composting === 'no') {
      recommendations.push('Consider composting organic waste');
    }

    return recommendations.length > 0 ? recommendations : ['Great job! Keep up your eco-friendly lifestyle!'];
  };


  const prevStep = () => {
    if (questionIndex > 0) {
      setQuestionIndex(questionIndex - 1);
      return;
    }
    if (currentStep > 0) {
      const prevStepIdx = currentStep - 1;
      setCurrentStep(prevStepIdx);
      // Go to last question of previous step
      const prevQuestions = quizSteps[prevStepIdx].questions;
      setQuestionIndex(prevQuestions.length - 1);
    }
  };

  const isStepComplete = (stepIndex) => {
    const step = quizSteps[stepIndex];
    return step.questions.every(question => {
      const answer = answers[question.id];
      return answer !== undefined && answer !== null && answer !== '';
    });
  };

  const renderQuestion = (question) => {
    const answer = answers[question.id];

    switch (question.type) {
      case 'select':
        return (
          <select
            value={answer || ''}
            onChange={(e) => handleAnswerChange(question.id, e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="">Select an option</option>
            {question.options.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case 'number':
        return (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-gray-600">
              <span>LOW</span>
              <span>HIGH</span>
            </div>
            <input
              type="range"
              value={typeof answer === 'number' ? answer : 0}
              onChange={(e) => handleAnswerChange(question.id, parseFloat(e.target.value) || 0)}
              min={question.min ?? 0}
              max={question.max ?? 100}
              step={1}
              className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
            />
            <div className="text-center text-gray-800">
              <span className="text-xl font-semibold">{typeof answer === 'number' ? answer : 0}</span>
              {question.unit && <span className="ml-1 text-sm">{question.unit}</span>}
            </div>
          </div>
        );

      case 'radio':
        return (
          <div className="space-y-2">
            {question.options.map(option => (
              <label key={option.value} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer text-gray-800">
                <input
                  type="radio"
                  name={question.id}
                  value={option.value}
                  checked={answer === option.value}
                  onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                  className="text-green-600 focus:ring-green-500"
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        );

      case 'multiselect':
        return (
          <div className="space-y-2">
            {question.options.map(option => (
              <label key={option.value} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer text-gray-800">
                <input
                  type="checkbox"
                  value={option.value}
                  checked={answer?.includes(option.value) || false}
                  onChange={(e) => {
                    const currentValues = answer || [];
                    if (e.target.checked) {
                      handleAnswerChange(question.id, [...currentValues, option.value]);
                    } else {
                      handleAnswerChange(question.id, currentValues.filter(v => v !== option.value));
                    }
                  }}
                  className="text-green-600 focus:ring-green-500"
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Leaf className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Quiz Completed!</h2>
            <p className="text-gray-600 mb-6">
              Your carbon footprint score: <span className="font-bold text-green-600">{calculateCarbonScore()}/100</span>
            </p>
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-gray-900 mb-2">Your Recommendations:</h3>
              <ul className="text-left text-sm text-gray-600 space-y-1">
                {generateRecommendations().map((rec, index) => (
                  <li key={index}>• {rec}</li>
                ))}
              </ul>
            </div>
            <button
              onClick={() => window.location.href = '/dashboard'}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentStepData = quizSteps[currentStep];
  const Icon = currentStepData.icon;
  const currentQuestion = currentStepData.questions[questionIndex];
  const isLastStep = currentStep === quizSteps.length - 1;
  const isLastQuestionInStep = questionIndex === currentStepData.questions.length - 1;
  const showSave = isLastStep && isLastQuestionInStep;

  const isCurrentQuestionAnswered = () => {
    const a = answers[currentQuestion.id];
    if (Array.isArray(a)) return a.length > 0;
    return a !== undefined && a !== null && a !== '';
  };

  const nextStep = () => {
    if (questionIndex < currentStepData.questions.length - 1) {
      setQuestionIndex(questionIndex + 1);
      return;
    }
    if (currentStep < quizSteps.length - 1) {
      setCurrentStep(currentStep + 1);
      setQuestionIndex(0);
    }
  };

  return (
    <div className="min-h-screen py-8 relative">
      {/* Full-page dynamic background */}
      <FullPageLifestyleBackground
        stepId={currentStepData.id}
        questionId={currentQuestion?.id}
      />
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Category label */}
        <div className="mb-6 text-center">
          <p className="text-xs tracking-widest uppercase text-gray-700">{currentStepData.title}</p>
        </div>
        {/* Hide in-page step navigation/progress for cleaner look */}
        <div className="hidden" aria-hidden></div>

        {/* Current Step Content */}
        <div className="relative text-center">
          {/* Side arrows */}
          <button
            onClick={prevStep}
            disabled={currentStep === 0 && questionIndex === 0}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/80 hover:bg-white shadow flex items-center justify-center disabled:opacity-40"
            aria-label="Previous"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>

          <button
            onClick={showSave ? handleSubmit : nextStep}
            disabled={showSave ? (loading || !isStepComplete(currentStep)) : !isCurrentQuestionAnswered()}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/80 hover:bg-white shadow flex items-center justify-center disabled:opacity-40"
            aria-label={showSave ? 'Save & Complete' : 'Next'}
          >
            {showSave ? (
              loading ? (
                <div className="w-6 h-6 border-2 border-gray-700 border-t-transparent rounded-full animate-spin" />
              ) : (
                <Save className="w-6 h-6 text-gray-700" />
              )
            ) : (
              <ChevronRight className="w-6 h-6 text-gray-700" />
            )}
          </button>

          {/* Icon and meta */}
          <div className="mb-6 flex items-center justify-center">
            <div className="w-12 h-12 bg-white/70 rounded-full flex items-center justify-center mr-4 shadow">
              <Icon className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-sm text-gray-700">Question {questionIndex + 1} of {currentStepData.questions.length}</span>
          </div>

          {/* Question heading */}
          <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {currentQuestion.question}
          </h3>

          {/* Options */}
          <div className="mx-auto max-w-2xl">
            {renderQuestion(currentQuestion)}
            <button type="button" className="mt-6 text-sm font-medium tracking-wide text-gray-700 hover:text-gray-900">
              ADD DETAILS TO IMPROVE ACCURACY
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {/* Existing Data Notice: shows max 5s on initial visit, never after completion, disappears on submit */}
        {showExistingNotice && (
          <div className="mt-4 p-4 bg-blue-100 border border-blue-400 text-blue-700 rounded-lg">
            <p className="flex items-center">
              <RotateCcw className="w-4 h-4 mr-2" />
              You have existing lifestyle data. This will update your current assessment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LifestyleQuiz;