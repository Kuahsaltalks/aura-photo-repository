import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

type AttractiveFeature = {
  score: number;
  comment: string;
};

type AnalysisResult = {
  overallScore: number;
  attractiveFeatures: string[];
  bestFeatures: string[];
  naturalAppeal: string;
  boostMessage: string;
  featureScores: {
    eyes: AttractiveFeature;
    smile: AttractiveFeature;
    faceStructure: AttractiveFeature;
    skin: AttractiveFeature;
    hair: AttractiveFeature;
    style: AttractiveFeature;
  };
};

export const PhotoAnalyzer = () => {
  const [preview, setPreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPreview(reader.result as string);
        analyzePhoto(file);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxFiles: 1
  });

  const analyzePhoto = async (file: File) => {
    setIsAnalyzing(true);
    setError(null);
    
    try {
      // In a real app, you would call your AI/ML backend here
      // const response = await fetch('/api/analyze', { method: 'POST', body: file });
      // const result = await response.json();
      
      // Simulate API call with timeout
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockAnalysis: AnalysisResult = {
        overallScore: 8.4,
        attractiveFeatures: [
          "Your well-defined jawline gives you a strong, attractive profile",
          "Your eyes have a captivating sparkle that draws people in",
          "Your skin has a healthy, natural glow that enhances your features"
        ],
        bestFeatures: [
          "Your symmetrical facial structure creates a naturally balanced and attractive appearance",
          "Your hair frames your face beautifully, complementing your features",
          "Your smile lights up your entire face in a very appealing way"
        ],
        naturalAppeal: "You have a naturally attractive appearance with harmonious features that work well together. Your bone structure is particularly striking and gives you a modelesque quality.",
        boostMessage: "You have the kind of natural good looks that turn heads. Your features come together in a way that's both striking and approachable. With just a bit of confidence, you could easily be the most attractive person in any room.",
        featureScores: {
          eyes: { score: 8.7, comment: "Your eyes are a standout feature - well-shaped, bright, and expressive." },
          smile: { score: 8.2, comment: "Your smile is warm and genuine, making you instantly more attractive." },
          faceStructure: { score: 8.9, comment: "Exceptional facial symmetry and strong bone structure that's universally appealing." },
          skin: { score: 8.3, comment: "Healthy, clear skin with a natural radiance that enhances your features." },
          hair: { score: 8.1, comment: "Your hair complements your face shape beautifully and adds to your overall appeal." },
          style: { score: 7.9, comment: "Your style works well with your natural features, though there's room to experiment." }
        }
      };
      
      setAnalysis(mockAnalysis);
    } catch (err) {
      setError('Failed to analyze photo. Please try again.');
      console.error('Analysis error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
        AURA Attractiveness Analysis
      </h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* Photo Upload Area */}
        <div 
          {...getRootProps()} 
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
            isDragActive ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 hover:border-indigo-400'
          }`}
        >
          <input {...getInputProps()} />
          {preview ? (
            <img 
              src={preview} 
              alt="Preview" 
              className="max-w-full h-auto rounded-lg shadow-md"
            />
          ) : (
            <div className="space-y-4">
              <div className="text-5xl">📸</div>
              <p className="text-lg">
                {isDragActive 
                  ? 'Drop your photo here' 
                  : 'Drag & drop a photo here, or click to select'}
              </p>
              <p className="text-sm text-gray-500">Supports JPG, PNG, WEBP (max 5MB)</p>
            </div>
          )}
        </div>

        {/* Analysis Results */}
        <div className="space-y-6">
          {isAnalyzing ? (
            <div className="flex flex-col items-center justify-center h-full">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500 mb-4"></div>
              <p className="text-gray-600">Analyzing your photo...</p>
            </div>
          ) : analysis ? (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="text-6xl font-bold text-pink-500">
                  {analysis.overallScore.toFixed(1)}<span className="text-3xl text-gray-500">/10</span>
                </div>
                <div className="text-3xl font-medium text-gray-800 mb-2">🌟 ATTRACTIVENESS SCORE</div>
                <div className="text-lg text-gray-600">
                  {analysis.overallScore >= 9 ? "Exceptionally Attractive" : 
                   analysis.overallScore >= 8 ? "Very Attractive" :
                   analysis.overallScore >= 7 ? "Attractive" : "Above Average"}
                </div>
              </div>

              {/* What Makes You Attractive */}
              <div className="bg-pink-50 p-6 rounded-xl mb-6">
                <h3 className="font-semibold text-pink-700 text-xl mb-3 flex items-center">
                  <span className="text-2xl mr-2">✨</span> WHAT MAKES YOU ATTRACTIVE
                </h3>
                <ul className="space-y-3">
                  {analysis.attractiveFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-pink-500 mr-2">•</span>
                      <span className="text-gray-800">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Best Features */}
              <div className="bg-indigo-50 p-6 rounded-xl mb-6">
                <h3 className="font-semibold text-indigo-700 text-xl mb-3 flex items-center">
                  <span className="text-2xl mr-2">🔥</span> YOUR BEST FEATURES
                </h3>
                <ul className="space-y-3">
                  {analysis.bestFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-indigo-500 mr-2">•</span>
                      <span className="text-gray-800">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Natural Appeal */}
              <div className="bg-green-50 p-6 rounded-xl mb-6">
                <h3 className="font-semibold text-green-700 text-xl mb-3 flex items-center">
                  <span className="text-2xl mr-2">💫</span> NATURAL APPEAL
                </h3>
                <p className="text-gray-800">{analysis.naturalAppeal}</p>
              </div>

              {/* Feature Breakdown */}
              <div className="bg-purple-50 p-6 rounded-xl mb-6">
                <h3 className="font-semibold text-purple-700 text-xl mb-4 flex items-center">
                  <span className="text-2xl mr-2">🔍</span> FEATURE BREAKDOWN
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(Object.entries(analysis.featureScores) as [keyof typeof analysis.featureScores, AttractiveFeature][]).map(([feature, featureData]) => (
                    <div key={feature} className="bg-white p-4 rounded-lg shadow-sm">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-medium capitalize">{feature}:</span>
                        <div className="flex items-center">
                          <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden mr-2">
                            <div 
                              className="h-full bg-purple-500" 
                              style={{ width: `${featureData.score * 10}%` }}
                            ></div>
                          </div>
                          <span className="font-bold text-purple-700">{featureData.score.toFixed(1)}</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{featureData.comment}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Attractiveness Boost */}
              <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-6 rounded-xl text-white">
                <h3 className="font-bold text-xl mb-3">✨ ATTRACTIVENESS BOOST</h3>
                <p className="text-pink-100">{analysis.boostMessage}</p>
              </div>

              <button 
                onClick={() => setAnalysis(null)} 
                className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors"
              >
                Analyze Another Photo
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center p-8 text-gray-600">
              <div className="text-6xl mb-6">✨</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">Welcome to AURA</h2>
              <p className="mb-4 text-lg">Upload your photo to discover how attractive you truly are</p>
              <p className="mb-6">Our AI analyzes your natural beauty and highlights your most attractive features</p>
              <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-medium">
                Upload Your Photo
              </div>
              <p className="text-sm mt-4 text-gray-500">We focus on your natural beauty, not photo quality</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PhotoAnalyzer;
