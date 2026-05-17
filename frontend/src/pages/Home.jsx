import React from 'react';
import { Link } from 'react-router-dom';
import { Car, TrendingUp, Shield, Zap } from 'lucide-react';

const Home = () => (
  <div className="min-h-[85vh] px-6">
    {/* Hero Section */}
    <div className="flex flex-col items-center justify-center text-center pt-16 pb-12">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 mb-6">
        <Zap className="w-4 h-4 text-blue-600" />
        <span className="text-sm font-medium text-blue-700">Powered by Machine Learning</span>
      </div>
      
      <h1 className="text-6xl font-black text-slate-900 mb-6 tracking-tight max-w-4xl">
        Know Your Car's <span className="text-blue-600">True Value.</span>
      </h1>
      
      <p className="text-xl text-slate-600 max-w-2xl mb-10 leading-relaxed">
        Get instant, accurate valuations using advanced ML trained on thousands of Indian car listings. 
        No guesswork, just data-driven insights.
      </p>
      
      <Link 
        to="/predict" 
        className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-100"
      >
        Get Instant Valuation →
      </Link>
    </div>

    {/* Features Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-16 pb-16">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-blue-300 transition-all">
        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
          <TrendingUp className="w-6 h-6 text-blue-600" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-2">Real-time Market Data</h3>
        <p className="text-slate-600 text-sm leading-relaxed">
          Our model analyzes current market trends to give you up-to-date pricing information.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-blue-300 transition-all">
        <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
          <Shield className="w-6 h-6 text-green-600" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-2">Accurate Predictions</h3>
        <p className="text-slate-600 text-sm leading-relaxed">
          Trained on thousands of verified Indian car listings for maximum accuracy.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-blue-300 transition-all">
        <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
          <Car className="w-6 h-6 text-purple-600" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-2">India-Specific Model</h3>
        <p className="text-slate-600 text-sm leading-relaxed">
          Built specifically for the Indian automotive market with local factors considered.
        </p>
      </div>
    </div>
  </div>
);

export default Home;