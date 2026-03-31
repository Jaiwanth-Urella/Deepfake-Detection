import { Link } from 'react-router-dom';
import { Shield, Scan, Brain, TrendingUp, ArrowRight } from 'lucide-react';
import AnimatedBackground from '../components/AnimatedBackground';

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatedBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="inline-block">
              <div className="flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 py-2">
                <Shield className="w-4 h-4 text-cyan-400" />
                <span className="text-sm text-cyan-400 font-semibold">AI-Powered Detection</span>
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Deepfake Detection
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Using AI
              </span>
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed max-w-xl">
              Harness the power of advanced machine learning models to detect manipulated images and protect against deepfake content. Our system uses three state-of-the-art neural networks for accurate detection.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/detect"
                className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all transform hover:scale-105"
              >
                <Scan className="w-5 h-5 mr-2" />
                Start Detection
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>

             
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400">3</div>
                <div className="text-sm text-gray-400 mt-1">AI Models</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400">99%</div>
                <div className="text-sm text-gray-400 mt-1">Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400">&lt;5s</div>
                <div className="text-sm text-gray-400 mt-1">Detection Time</div>
              </div>
            </div>
          </div>

          <div className="relative lg:block">
            <div className="relative z-10">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur-3xl opacity-30 animate-pulse"></div>

                <div className="relative bg-slate-900/50 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-8 shadow-2xl">
                  <img
                    src="/low-poly-female-human-face-260nw-1293991954.webp"
                    alt="AI Face Detection"
                    className="w-full h-auto rounded-lg shadow-2xl"
                  />

                  <div className="absolute top-4 right-4 bg-slate-900/90 backdrop-blur-sm rounded-lg px-4 py-2 border border-cyan-500/50">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-sm text-green-400 font-semibold">Scanning Active</span>
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-sm rounded-lg p-4 border border-cyan-500/50">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-300">Neural Network Analysis</span>
                      <span className="text-cyan-400 font-bold">Processing...</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-40 h-40 bg-blue-500/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>

        <div className="mt-24 grid md:grid-cols-3 gap-8">
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all group">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">XceptionNet</h3>
            <p className="text-gray-400 text-sm">
              Deep convolutional neural network specialized in detecting subtle manipulations in facial features.
            </p>
          </div>

          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all group">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Scan className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">MesoNet</h3>
            <p className="text-gray-400 text-sm">
              Lightweight architecture designed specifically for deepfake detection with mesoscopic properties.
            </p>
          </div>

          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all group">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Efficientnet</h3>
            <p className="text-gray-400 text-sm">
              Efficientnet architecture that captures spatial hierarchies in facial structures.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
