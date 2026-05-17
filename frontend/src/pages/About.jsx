import React from 'react';
import { Database, ShieldCheck, LineChart } from 'lucide-react';

const About = () => (
  <div className="max-w-4xl mx-auto px-6 py-16">
    <h2 className="text-4xl font-black text-slate-900 mb-12 text-center">Technical breakdown</h2>
    
    <div className="grid md:grid-cols-3 gap-8 mb-16">
      <div className="p-8 bg-white rounded-3xl shadow-xl shadow-slate-100 border border-slate-50 text-center">
        <Database className="mx-auto text-blue-600 mb-4" size={40} />
        <h3 className="font-bold text-lg mb-2">Dataset</h3>
        <p className="text-slate-500 text-sm">Trained on 1,200+ scraped listings from the Indian used car market.</p>
      </div>
      <div className="p-8 bg-white rounded-3xl shadow-xl shadow-slate-100 border border-slate-50 text-center">
        <LineChart className="mx-auto text-emerald-500 mb-4" size={40} />
        <h3 className="font-bold text-lg mb-2">Accuracy</h3>
        <p className="text-slate-500 text-sm">Maintains a 7% margin of error using Random Forest Regression.</p>
      </div>
      <div className="p-8 bg-white rounded-3xl shadow-xl shadow-slate-100 border border-slate-50 text-center">
        <ShieldCheck className="mx-auto text-purple-600 mb-4" size={40} />
        <h3 className="font-bold text-lg mb-2">Encoding</h3>
        <p className="text-slate-500 text-sm">Uses custom Target Encoding for City and Brand/Model relationships.</p>
      </div>
    </div>

    <div className="bg-slate-900 text-white p-10 rounded-[2.5rem] shadow-2xl">
      <h3 className="text-2xl font-bold mb-4">The Logic</h3>
      <p className="text-slate-400 leading-relaxed">
        This application doesn't just look at age; it calculates price based on <strong>Brand Tiering</strong> (Luxury vs. Budget) 
        and <strong>Market Demand</strong> in specific cities. The backend uses a Flask API to process your inputs through 
        pre-trained pipelines, ensuring the estimate reflects real-world resale trends.
      </p>
    </div>
  </div>
);

export default About;