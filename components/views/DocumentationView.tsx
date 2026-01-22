
import React from 'react';
import { Book, Code, Terminal, Zap } from 'lucide-react';

const DocumentationView: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-5xl">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Documentation</h2>
        <p className="text-slate-500 text-sm">Everything you need to get started.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-blue-50 text-[#1F3BB3] rounded-lg">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Quick Start</h3>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              To get the project running locally, clone the repository and run <code>npm install</code> followed by <code>npm start</code>. 
              The dashboard uses React 18 and Tailwind CSS for styling.
            </p>
          </section>

          <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                <Code className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Components</h3>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              All components are located in the <code>src/components</code> directory. We follow a modular approach where each view 
              is self-contained.
            </p>
          </section>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 p-8 rounded-3xl text-white">
            <h4 className="font-bold mb-4 flex items-center space-x-2">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span>CLI Usage</span>
            </h4>
            <pre className="bg-black/30 p-4 rounded-xl text-xs text-emerald-400 font-mono overflow-x-auto">
              {`# Install dependencies
npm install

# Build for production
npm run build

# Start dev server
npm run dev`}
            </pre>
          </div>

          <div className="bg-[#1F3BB3] p-8 rounded-3xl text-white">
            <h4 className="font-bold mb-4 flex items-center space-x-2">
              <Book className="w-4 h-4" />
              <span>Help Center</span>
            </h4>
            <p className="text-sm text-blue-100 mb-6">Need more help? Check out our extended knowledge base.</p>
            <button className="w-full py-3 bg-white text-[#1F3BB3] rounded-xl font-bold hover:bg-blue-50 transition-all">
              Read More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentationView;
