
import React from 'react';

const FormElementsView: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Form Elements</h2>
        <p className="text-slate-500 text-sm">Build beautiful and functional forms.</p>
      </div>

      <div className="max-w-4xl bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">First Name</label>
              <input type="text" placeholder="First Name" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Last Name</label>
              <input type="text" placeholder="Last Name" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Email Address</label>
            <input type="email" placeholder="Laju@example.com" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Message</label>
            <textarea rows={4} placeholder="How can we help?" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
          </div>

          <div className="flex items-center space-x-2">
            <input type="checkbox" className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500" />
            <label className="text-sm text-slate-600">I agree to the terms and conditions</label>
          </div>

          <button type="submit" className="w-full py-3 bg-[#1F3BB3] text-white rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all">
            Submit Form
          </button>
        </form>
      </div>
    </div>
  );
};

export default FormElementsView;
