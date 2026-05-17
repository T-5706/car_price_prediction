import React, { useState, useRef } from 'react';
import axios from 'axios';
import { Gauge, Car, MapPin, Shield, Fuel, Zap, Users, Activity } from 'lucide-react';

const Predict = () => {
  // 1. Data Lists for Dropdowns
  const brands = [
    "Maruti", "Hyundai", "Honda", "Toyota", "Tata", "Mahindra", "Kia", 
    "MG", "Skoda", "Volkswagen", "Audi", "BMW", "Mercedes-Benz", "Renault", "Nissan"
  ].sort();

  const cities = [
    "Delhi", "Mumbai", "Bangalore", "Chennai", "Kolkata", "Hyderabad", 
    "Pune", "Ahmedabad", "Jaipur", "Lucknow", "Chandigarh", "Kochi", 
    "Surat", "Indore", "Gurgaon", "Noida"
  ].sort();

  // 2. Refs and State
  const resultRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [formData, setFormData] = useState({
    brand: 'Maruti', 
    model: '', 
    city: 'Delhi', 
    fuel: 'Petrol', 
    transmission: 'Manual', 
    insurance: 'Comprehensive', 
    car_age: 5, 
    km_driven: 50000, 
    mileage: 18.5, 
    prev_owners: 1, 
    condition: 'Good'
  });

  // 3. Submit Handler with Auto-Scroll
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { 
        ...formData,
        km: Number(formData.km_driven), 
        age: Number(formData.car_age),
        mileage: Number(formData.mileage),
        owners: Number(formData.prev_owners)
      };
      
      const response = await axios.post('http://127.0.0.1:5000/predict', payload);
      setResult(response.data);

      // Smooth scroll to the result card after a short delay
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);

    } catch (err) {
      alert("Error: Ensure Flask is running on port 5000 and the Model Name matches your data.");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto p-6 lg:p-12 font-sans">
      {/* Header Section */}
      <div className="flex items-center gap-4 mb-12">
        <div className="bg-blue-600 p-4 rounded-3xl text-white shadow-xl shadow-blue-200">
            <Gauge size={36} />
        </div>
        <div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Vehicle Valuation</h2>
            <p className="text-slate-500 font-medium italic">Precision AI Pricing Engine</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-12">
        {/* FORM SIDE */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-100 space-y-8">
          
          {/* Brand & Model */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2"><Car size={16}/> Brand</label>
              <select className="w-full p-4 bg-slate-50 border-0 rounded-2xl cursor-pointer" value={formData.brand} onChange={(e) => setFormData({...formData, brand: e.target.value})}>
                {brands.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Model Name</label>
              <input type="text" placeholder="e.g. Q7, Swift" className="w-full p-4 bg-slate-50 border-0 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none" required value={formData.model} onChange={(e) => setFormData({...formData, model: e.target.value})} />
            </div>
          </div>

          {/* Logistics Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2"><MapPin size={16}/> City</label>
              <select className="w-full p-4 bg-slate-50 border-0 rounded-2xl cursor-pointer" value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})}>
                {cities.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2"><Shield size={16}/> Insurance</label>
              <select className="w-full p-4 bg-slate-50 border-0 rounded-2xl cursor-pointer" value={formData.insurance} onChange={(e) => setFormData({...formData, insurance: e.target.value})}>
                <option value="Comprehensive">Comprehensive</option>
                <option value="Third Party">Third Party</option>
                <option value="Zero Dep">Zero Dep</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2"><Fuel size={16}/> Fuel Type</label>
              <select className="w-full p-4 bg-slate-50 border-0 rounded-2xl" value={formData.fuel} onChange={(e) => setFormData({...formData, fuel: e.target.value})}>
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="CNG">CNG</option>
                <option value="Electric">Electric</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2"><Zap size={16}/> Transmission</label>
              <select className="w-full p-4 bg-slate-50 border-0 rounded-2xl" value={formData.transmission} onChange={(e) => setFormData({...formData, transmission: e.target.value})}>
                <option value="Manual">Manual</option>
                <option value="Automatic">Automatic</option>
              </select>
            </div>
          </div>

          {/* Highlighted Condition Box */}
          <div className="bg-blue-50 p-6 rounded-3xl border-2 border-blue-100">
            <label className="text-sm font-bold text-blue-900 flex items-center gap-2 mb-3"><Activity size={18}/> Vehicle Condition</label>
            <select className="w-full p-4 bg-white border-0 rounded-2xl font-bold text-blue-900 cursor-pointer shadow-sm" value={formData.condition} onChange={(e) => setFormData({...formData, condition: e.target.value})}>
              <option value="Fair">Fair (Noticeable Wear)</option>
              <option value="Good">Good (Standard Condition)</option>
              <option value="Excellent">Excellent (Showroom Quality)</option>
            </select>
          </div>

          {/* Precision Sliders */}
          <div className="space-y-10 bg-slate-50 p-8 rounded-[2rem]">
            <div>
              <div className="flex justify-between font-bold text-slate-800 mb-4 text-sm">
                <span>Distance Driven</span>
                <span className="text-blue-600 font-black px-3 py-1 bg-white rounded-lg shadow-sm">
                  {Number(formData.km_driven).toLocaleString()} km
                </span>
              </div>
              <input type="range" min="0" max="300000" step="100" value={formData.km_driven} className="w-full h-2 bg-slate-200 rounded-lg accent-blue-600 cursor-pointer" onChange={(e) => setFormData({...formData, km_driven: e.target.value})} />
            </div>

            <div className="grid md:grid-cols-2 gap-10">
              <div>
                <div className="flex justify-between font-bold text-slate-800 mb-4 text-sm">
                  <span>Mileage</span>
                  <span className="text-blue-600 font-black px-3 py-1 bg-white rounded-lg shadow-sm">
                    {formData.mileage} kmpl
                  </span>
                </div>
                <input type="range" min="5" max="45" step="0.1" value={formData.mileage} className="w-full h-2 bg-slate-200 rounded-lg accent-blue-600 cursor-pointer" onChange={(e) => setFormData({...formData, mileage: e.target.value})} />
              </div>
              <div>
                <div className="flex justify-between font-bold text-slate-800 mb-4 text-sm">
                  <span>Car Age</span>
                  <span className="text-blue-600 font-black px-3 py-1 bg-white rounded-lg shadow-sm">
                    {formData.car_age} yrs
                  </span>
                </div>
                <input type="range" min="1" max="25" step="1" value={formData.car_age} className="w-full h-2 bg-slate-200 rounded-lg accent-blue-600 cursor-pointer" onChange={(e) => setFormData({...formData, car_age: e.target.value})} />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold text-slate-800 mb-4 text-sm">
                <span>Previous Owners</span>
                <span className="text-blue-600 font-black px-3 py-1 bg-white rounded-lg shadow-sm">
                  {formData.prev_owners}
                </span>
              </div>
              <input type="range" min="1" max="5" step="1" value={formData.prev_owners} className="w-full h-2 bg-slate-200 rounded-lg accent-blue-600 cursor-pointer" onChange={(e) => setFormData({...formData, prev_owners: e.target.value})} />
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-6 rounded-3xl font-black text-xl hover:bg-blue-700 shadow-2xl shadow-blue-100 transition-all active:scale-95">
            {loading ? "Analyzing..." : "Generate Valuation Report"}
          </button>
        </form>

        {/* RESULT SIDE */}
        <div className="lg:col-span-5" ref={resultRef}>
          {result ? (
            <div className="bg-slate-900 text-white p-12 rounded-[3rem] shadow-2xl relative overflow-hidden animate-in fade-in zoom-in duration-500">
              <div className="relative z-10">
                <p className="text-blue-400 font-bold uppercase tracking-widest text-xs mb-2">Estimated Value</p>
                <h3 className="text-8xl font-black mb-8 tracking-tighter italic">₹{result.price}<span className="text-2xl text-slate-500 ml-2 not-italic">L</span></h3>
                <div className="space-y-6">
                  <div className="flex justify-between text-slate-400 font-bold text-sm">
                    <span>Range: ₹{result.range[0]}L - ₹{result.range[1]}L</span>
                  </div>
                  <div className="w-full h-4 bg-slate-800 rounded-full overflow-hidden p-1">
                      <div className="h-full bg-blue-500 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.6)]" style={{width: '75%'}}></div>
                  </div>
                  <p className="text-xs text-slate-400 italic font-medium leading-relaxed">
                    Based on market trends for {formData.brand} {formData.model} in {formData.city}.
                  </p>
                </div>
              </div>
              {/* Decorative Glow */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px]"></div>
            </div>
          ) : (
            <div className="h-full border-4 border-dashed border-slate-100 rounded-[3rem] flex flex-col items-center justify-center text-center p-12 opacity-40">
                <Activity size={48} className="text-slate-200 mb-4" />
                <h4 className="text-2xl font-bold text-slate-300">Ready to Analyze</h4>
                <p className="text-slate-400 text-sm mt-2">Enter details to see prediction</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Predict;