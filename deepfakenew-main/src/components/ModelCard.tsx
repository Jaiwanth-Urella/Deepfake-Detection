import { Brain, TrendingUp } from 'lucide-react';

interface ModelCardProps {
  name: string;
  confidence: number;
  result: 'Real' | 'Deepfake';
}

export default function ModelCard({ name, confidence, result }: ModelCardProps) {
  const isReal = result === 'Real';
  const confidencePercent = (confidence * 100).toFixed(2);

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-4 border border-slate-700 hover:border-cyan-500/50 transition-all">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Brain className="w-5 h-5 text-cyan-400" />
          <h3 className="text-sm font-semibold text-white">{name}</h3>
        </div>
        <div className="flex items-center space-x-1">
          <TrendingUp className="w-4 h-4 text-gray-400" />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">Reality %</span>
          <span className="text-sm font-bold text-cyan-400">{confidencePercent}%</span>
        </div>

        <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isReal ? 'bg-gradient-to-r from-green-500 to-emerald-400' : 'bg-gradient-to-r from-red-500 to-rose-400'
            }`}
            style={{ width: `${confidencePercent}%` }}
          ></div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-gray-400">Prediction</span>
          <span
            className={`text-sm font-bold ${
              isReal ? 'text-green-400' : 'text-red-400'
            }`}
          >
            {result}
          </span>
        </div>
      </div>
    </div>
  );
}
