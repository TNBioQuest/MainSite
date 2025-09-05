import React from 'react';

export default function TestApp() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-blue-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl text-slate-800 mb-4">BioQuest Learning Platform</h1>
        <p className="text-slate-600">Testing basic functionality...</p>
        <div className="mt-8 p-6 bg-white rounded-lg shadow-lg">
          <p className="text-green-600">✓ React is working</p>
          <p className="text-green-600">✓ Tailwind is working</p>
          <p className="text-green-600">✓ Basic styling is working</p>
        </div>
      </div>
    </div>
  );
}