import React, { Suspense, useState, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { Loader } from '@react-three/drei';
import Experience from './components/Experience';

const App: React.FC = () => {
  const [mode, setMode] = useState<'TREE' | 'EXPLODE'>('TREE');

  const toggleMode = useCallback(() => {
    setMode((prev) => (prev === 'TREE' ? 'EXPLODE' : 'TREE'));
  }, []);

  return (
    <div className="relative w-full h-full bg-black cursor-pointer" onClick={toggleMode}>
      <Canvas
        camera={{ position: [0, 0, 40], fov: 45, near: 0.1, far: 200 }}
        dpr={[1, 2]} // Support high DPI screens
        gl={{ antialias: false, toneMappingExposure: 1.5 }} // Disable default AA for PostProcessing performance
      >
        <Suspense fallback={null}>
          <Experience mode={mode} />
        </Suspense>
      </Canvas>
      
      {/* UI Overlay */}
      <div className="absolute bottom-10 left-0 right-0 flex justify-center pointer-events-none">
        <div className="text-red-500/50 text-xs tracking-[0.3em] font-light uppercase animate-pulse">
          Click to Disperse / Assemble
        </div>
      </div>
      
      <Loader 
        containerStyles={{ background: 'black' }} 
        barStyles={{ background: '#ef4444' }} 
        dataStyles={{ color: '#ef4444', fontFamily: 'monospace' }} 
      />
    </div>
  );
};

export default App;