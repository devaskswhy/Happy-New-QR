import React from 'react';
import Hero from './components/Hero';
import DreamInput from './components/DreamInput';
import ShareQR from './components/ShareQR';

import BackgroundEffects from './components/BackgroundEffects';

function App() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-start pt-10 overflow-x-hidden relative">
      {/* Background Overlay */}
      <div className="fixed inset-0 bg-[url('https://images.unsplash.com/photo-1467810563316-b5476525c0f9?q=80&w=2669&auto=format&fit=crop')] bg-cover bg-center opacity-20 pointer-events-none z-0" />

      <BackgroundEffects />

      <main className="relative z-10 w-full flex flex-col items-center">
        <Hero />
        <DreamInput />
        <ShareQR />
      </main>

      <footer className="relative z-10 py-6 text-gray-600 text-sm">
        Made with ✨ for 2026
      </footer>
    </div>
  );
}

export default App;
