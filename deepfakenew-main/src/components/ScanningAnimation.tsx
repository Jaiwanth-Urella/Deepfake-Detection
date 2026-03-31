import { useEffect, useState } from 'react';

export default function ScanningAnimation() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-12">
      <div className="relative w-64 h-64">
        <div className="absolute inset-0 border-4 border-cyan-500/20 rounded-full"></div>

        <div className="absolute inset-0 border-4 border-transparent border-t-cyan-500 rounded-full animate-spin"></div>

        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: `conic-gradient(from 0deg, rgba(34, 211, 238, 0.3) 0%, transparent ${progress}%)`,
            borderRadius: '50%',
          }}
        >
          <div className="w-56 h-56 bg-slate-900 rounded-full flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-2">{Math.floor(progress)}%</div>
              <div className="text-sm text-gray-400">Analyzing...</div>
            </div>
          </div>
        </div>

        <div className="absolute inset-0 animate-pulse">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent transform -translate-y-1/2"></div>
        </div>
      </div>

      <div className="text-center space-y-2">
        <p className="text-lg text-cyan-400 font-semibold animate-pulse">
          Processing with AI Models
        </p>
        <p className="text-sm text-gray-400">
          XceptionNet • MesoNet • EfficientNet
        </p>
      </div>
    </div>
  );
}
