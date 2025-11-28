import React, { useState, useRef } from 'react';
import { wasteAPI } from '../utils/api';
import { Upload, Camera, RefreshCw, CheckCircle, XCircle, AlertCircle, Leaf, Recycle, Trash2 } from 'lucide-react';

const WasteClassifier = () => {
  // Color palette - matching Dashboard, Navbar, Footer, and UploadBill
  const palette = {
    cream: '#f5f3ed',
    lightGreen: '#a3b18a',
    sage: '#88a382',
    fern: '#588157',
    pine: '#3a5a40',
    forest: '#344e41',
    deepForest: '#2d4333'
  };

  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [classification, setClassification] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const wasteCategories = {
    recyclable: {
      name: 'Recyclable',
      color: { bg: '#d1fae5', text: '#065f46', border: '#34d399' },
      icon: Recycle,
      description: 'Can be recycled and reused',
      examples: ['Paper', 'Plastic bottles', 'Glass', 'Metal cans']
    },
    organic: {
      name: 'Organic',
      color: { bg: '#fef3c7', text: '#92400e', border: '#fbbf24' },
      icon: Leaf,
      description: 'Biodegradable waste',
      examples: ['Food scraps', 'Yard waste', 'Coffee grounds', 'Eggshells']
    },
    hazardous: {
      name: 'Hazardous',
      color: { bg: '#fee2e2', text: '#991b1b', border: '#f87171' },
      icon: AlertCircle,
      description: 'Requires special disposal',
      examples: ['Batteries', 'Paint', 'Chemicals', 'Electronics']
    },
    general: {
      name: 'General Waste',
      color: { bg: palette.cream, text: palette.forest, border: '#d1d5db' },
      icon: Trash2,
      description: 'Regular household waste',
      examples: ['Food packaging', 'Broken items', 'Tissues', 'Diapers']
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setError('Please select a valid image file (JPEG, PNG, or WebP)');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
      return;
    }

    setSelectedImage(file);
    setPreview(URL.createObjectURL(file));
    setClassification(null);
    setError('');
  };

  const handleCameraCapture = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const classifyWaste = async () => {
    if (!selectedImage) return;

    try {
      setLoading(true);
      setError('');
      
      const formData = new FormData();
      formData.append('image', selectedImage);

      const response = await wasteAPI.classifyWaste(formData);
      const apiData = response?.data?.data;
      const waste = apiData?.waste;
      const backendCategory = waste?.classification?.category;

      const mapBackendCategoryToFrontend = (cat) => {
        switch (cat) {
          case 'compostable':
            return 'organic';
          case 'landfill':
            return 'general';
          case 'recyclable':
          case 'hazardous':
            return cat;
          default:
            return 'general';
        }
      };

      const normalized = {
        category: mapBackendCategoryToFrontend(backendCategory),
        confidence: Number(waste?.classification?.confidence) || 0,
        suggestions: waste?.disposalTip ? [waste.disposalTip] : [],
        specificType: waste?.classification?.specificType,
        reasoning: waste?.classification?.reasoning,
        fallback: Boolean(waste?.classification?.fallback),
      };

      setClassification(normalized);
    } catch (error) {
      setError(error.message || 'Failed to classify waste. Please try again.');
      setClassification(null);
    } finally {
      setLoading(false);
    }
  };

  const resetClassification = () => {
    setSelectedImage(null);
    setPreview(null);
    setClassification(null);
    setError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  const ClassificationResult = ({ result }) => {
    const category = wasteCategories[result.category] || wasteCategories.general;
    const Icon = category.icon;
    
    return (
      <div className="bg-white rounded-xl shadow-sm border p-6" style={{ borderColor: '#e8e4da' }}>
        {result.fallback && (
          <div className="mb-4 border rounded-lg p-4 flex items-start" style={{ background: '#fef3c7', borderColor: '#fbbf24' }}>
            <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" style={{ color: '#92400e' }} />
            <p className="text-sm" style={{ color: '#92400e' }}>
              AI not configured — showing a safe default classification. Confidence may be approximate.
            </p>
          </div>
        )}
        
        <div className="flex items-center mb-6">
          <div 
            className="p-4 rounded-xl mr-4"
            style={{ background: category.color.bg }}
          >
            <Icon className="w-8 h-8" style={{ color: category.color.text }} />
          </div>
          <div>
            <h3 className="text-xl font-bold" style={{ color: palette.deepForest }}>
              {category.name}
            </h3>
            <p style={{ color: palette.sage }}>{category.description}</p>
          </div>
        </div>
        
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold" style={{ color: palette.forest }}>
              Confidence
            </span>
            <span className="text-sm font-bold" style={{ color: palette.fern }}>
              {Math.round(result.confidence * 100)}%
            </span>
          </div>
          <div className="w-full rounded-full h-2.5" style={{ background: '#e5e7eb' }}>
            <div 
              className="h-2.5 rounded-full transition-all duration-500"
              style={{ 
                width: `${result.confidence * 100}%`,
                background: result.confidence > 0.8 ? '#10b981' :
                           result.confidence > 0.6 ? '#fbbf24' : '#ef4444'
              }}
            />
          </div>
        </div>

        {result.suggestions && result.suggestions.length > 0 && (
          <div className="mb-6">
            <h4 className="font-semibold mb-3" style={{ color: palette.forest }}>
              Disposal Suggestions:
            </h4>
            <ul className="text-sm space-y-2" style={{ color: palette.sage }}>
              {result.suggestions.map((suggestion, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" style={{ color: '#10b981' }} />
                  <span>{suggestion}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mb-6">
          <h4 className="font-semibold mb-3" style={{ color: palette.forest }}>
            Common Examples:
          </h4>
          <div className="flex flex-wrap gap-2">
            {category.examples.map((example, index) => (
              <span 
                key={index} 
                className="px-3 py-1.5 text-xs font-medium rounded-full"
                style={{ background: palette.cream, color: palette.forest }}
              >
                {example}
              </span>
            ))}
          </div>
        </div>

        {result.environmentalImpact && (
          <div className="rounded-lg p-4" style={{ background: '#d1fae5', border: '1px solid #34d399' }}>
            <h4 className="font-semibold mb-2" style={{ color: '#065f46' }}>
              Environmental Impact
            </h4>
            <p className="text-sm" style={{ color: '#047857' }}>
              {result.environmentalImpact}
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen" style={{ background: palette.cream }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: palette.deepForest }}>
            AI Waste Classifier
          </h1>
          <p style={{ color: palette.sage }}>
            Upload an image of your waste item and let our AI help you classify it correctly
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Upload Area */}
            {!preview && (
              <div 
                className="border-2 border-dashed rounded-xl p-12 text-center transition-all duration-200"
                style={{
                  borderColor: dragActive ? palette.fern : '#e8e4da',
                  background: dragActive ? palette.cream : 'white'
                }}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <Upload className="w-20 h-20 mx-auto mb-4" style={{ color: palette.sage }} />
                <h3 className="text-lg font-semibold mb-2" style={{ color: palette.deepForest }}>
                  Drop your image here, or click to browse
                </h3>
                <p className="mb-8" style={{ color: palette.sage }}>
                  Supports JPEG, PNG, WebP (max 10MB)
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-6 py-3 text-white rounded-lg hover:shadow-md focus:outline-none focus:ring-2 transition-all duration-200 flex items-center justify-center"
                    style={{ background: palette.fern }}
                    onMouseEnter={(e) => e.currentTarget.style.background = palette.pine}
                    onMouseLeave={(e) => e.currentTarget.style.background = palette.fern}
                  >
                    <Upload className="w-5 h-5 mr-2" />
                    Choose File
                  </button>
                  
                  <button
                    onClick={() => cameraInputRef.current?.click()}
                    className="px-6 py-3 text-white rounded-lg hover:shadow-md focus:outline-none focus:ring-2 transition-all duration-200 flex items-center justify-center"
                    style={{ background: palette.lightGreen, color: palette.forest }}
                    onMouseEnter={(e) => e.currentTarget.style.background = palette.sage}
                    onMouseLeave={(e) => e.currentTarget.style.background = palette.lightGreen}
                  >
                    <Camera className="w-5 h-5 mr-2" />
                    Take Photo
                  </button>
                </div>
                
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                
                <input
                  ref={cameraInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleCameraCapture}
                  className="hidden"
                />
              </div>
            )}

            {/* Image Preview */}
            {preview && (
              <div className="bg-white rounded-xl shadow-sm border p-6" style={{ borderColor: '#e8e4da' }}>
                <div className="mb-6">
                  <img
                    src={preview}
                    alt="Selected waste item"
                    className="w-full max-h-96 object-contain rounded-xl"
                  />
                </div>
                
                <div className="flex gap-4">
                  <button
                    onClick={classifyWaste}
                    disabled={loading}
                    className="flex-1 px-6 py-3 text-white rounded-lg hover:shadow-md focus:outline-none focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-all duration-200"
                    style={{ background: loading ? palette.sage : palette.fern }}
                    onMouseEnter={(e) => !loading && (e.currentTarget.style.background = palette.pine)}
                    onMouseLeave={(e) => !loading && (e.currentTarget.style.background = palette.fern)}
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                        Classifying...
                      </>
                    ) : (
                      <>
                        <Recycle className="w-5 h-5 mr-2" />
                        Classify Waste
                      </>
                    )}
                  </button>
                  
                  <button
                    onClick={resetClassification}
                    className="px-6 py-3 border rounded-lg hover:shadow-md focus:outline-none focus:ring-2 flex items-center transition-all duration-200"
                    style={{ borderColor: '#e8e4da', color: palette.forest }}
                    onMouseEnter={(e) => e.currentTarget.style.background = palette.cream}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                  >
                    <RefreshCw className="w-5 h-5 mr-2" />
                    New Image
                  </button>
                </div>
              </div>
            )}

            {/* Classification Result */}
            {classification && (
              <div className="mt-6">
                <ClassificationResult result={classification} />
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="mt-6 border rounded-xl p-4 flex items-start" style={{ background: '#fef2f2', borderColor: '#fca5a5' }}>
                <XCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" style={{ color: '#dc2626' }} />
                <p style={{ color: '#b91c1c' }}>{error}</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Waste Categories Guide */}
            <div className="bg-white rounded-xl shadow-sm border p-6" style={{ borderColor: '#e8e4da' }}>
              <h3 className="text-lg font-semibold mb-4" style={{ color: palette.deepForest }}>
                Waste Categories
              </h3>
              
              <div className="space-y-4">
                {Object.entries(wasteCategories).map(([key, category]) => {
                  const Icon = category.icon;
                  return (
                    <div key={key} className="flex items-start">
                      <div 
                        className="p-2 rounded-lg mr-3"
                        style={{ background: category.color.bg }}
                      >
                        <Icon className="w-5 h-5" style={{ color: category.color.text }} />
                      </div>
                      <div>
                        <h4 className="font-semibold" style={{ color: palette.forest }}>
                          {category.name}
                        </h4>
                        <p className="text-sm" style={{ color: palette.sage }}>
                          {category.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tips */}
            <div className="rounded-xl p-6" style={{ background: palette.lightGreen }}>
              <h4 className="text-lg font-semibold mb-3" style={{ color: palette.forest }}>
                💡 Classification Tips
              </h4>
              <ul className="text-sm space-y-2" style={{ color: palette.pine }}>
                <li>• Take clear, well-lit photos</li>
                <li>• Include the entire item in frame</li>
                <li>• Avoid cluttered backgrounds</li>
                <li>• Take multiple angles if unsure</li>
                <li>• Clean items before photographing</li>
              </ul>
            </div>

            {/* Environmental Impact */}
            <div className="rounded-xl p-6" style={{ background: '#d1fae5' }}>
              <h4 className="text-lg font-semibold mb-3" style={{ color: '#065f46' }}>
                🌍 Environmental Impact
              </h4>
              <p className="text-sm" style={{ color: '#047857' }}>
                Proper waste classification helps reduce environmental impact by ensuring 
                materials are processed correctly and recycled when possible.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WasteClassifier;