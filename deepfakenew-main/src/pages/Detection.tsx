import { useState, useRef } from 'react';
import { Upload, X, AlertCircle, CheckCircle2, XCircle } from 'lucide-react';
import AnimatedBackground from '../components/AnimatedBackground';
import ScanningAnimation from '../components/ScanningAnimation';
import ModelCard from '../components/ModelCard';

interface ModelResult {
  model_name: string;
  confidence: number;
  prediction: 'Real' | 'Deepfake';
}

interface DetectionResult {
  final_prediction: 'Real' | 'Deepfake';
  final_confidence: number;
  model_results: ModelResult[];
}

export default function Detection() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)) {
      setError('Please upload a JPG, JPEG, or PNG image');
      return;
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setError(null);
    setResult(null);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file && ['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setError(null);
      setResult(null);
    } else {
      setError('Please upload a JPG, JPEG, or PNG image');
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsScanning(true);
    setError(null);

    const formData = new FormData();
    formData.append('image', selectedFile);

    try {
      const response = await fetch('http://localhost:5000/api/detect', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Detection failed');
      }

      const data = await response.json();

      setTimeout(() => {
        setResult(data);
        setIsScanning(false);
      }, 3000);
    } catch (err) {
      setError('Failed to analyze image. Make sure the backend server is running.');
      setIsScanning(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setResult(null);
    setError(null);
    setIsScanning(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatedBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Deepfake Detection
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Upload an image to analyze with our AI-powered detection system
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {!selectedFile && !isScanning && !result && (
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onClick={() => fileInputRef.current?.click()}
                className="bg-slate-800/30 backdrop-blur-sm border-2 border-dashed border-slate-600 hover:border-cyan-500 rounded-2xl p-12 text-center cursor-pointer transition-all group"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/jpg,image/png"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <div className="flex flex-col items-center space-y-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Upload className="w-10 h-10 text-white" />
                  </div>
                  <div>
                    <p className="text-xl text-white font-semibold mb-2">
                      Drop your image here or click to browse
                    </p>
                    <p className="text-sm text-gray-400">
                      Supports JPG, JPEG, and PNG files
                    </p>
                  </div>
                </div>
              </div>
            )}

            {selectedFile && !isScanning && !result && (
              <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-2xl overflow-hidden">
                <div className="relative">
                  <img
                    src={previewUrl!}
                    alt="Preview"
                    className="w-full h-auto max-h-96 object-contain bg-slate-900"
                  />
                  <button
                    onClick={handleReset}
                    className="absolute top-4 right-4 p-2 bg-slate-900/90 backdrop-blur-sm rounded-lg border border-slate-700 hover:border-red-500 text-white hover:text-red-400 transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-semibold">{selectedFile.name}</p>
                      <p className="text-sm text-gray-400">
                        {(selectedFile.size / 1024).toFixed(2)} KB
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleAnalyze}
                    className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all transform hover:scale-105"
                  >
                    Analyze Image
                  </button>
                </div>
              </div>
            )}

            {isScanning && (
              <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-2xl p-8">
                <ScanningAnimation />
              </div>
            )}

            {result && !isScanning && (
              <div className="space-y-6">
                <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-2xl overflow-hidden">
                  <img
                    src={previewUrl!}
                    alt="Analyzed"
                    className="w-full h-auto max-h-96 object-contain bg-slate-900"
                  />
                </div>

                <div className={`bg-gradient-to-r ${
                  result.final_prediction === 'Real'
                    ? 'from-green-500/20 to-emerald-500/20 border-green-500/50'
                    : 'from-red-500/20 to-rose-500/20 border-red-500/50'
                } backdrop-blur-sm border-2 rounded-2xl p-8`}>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      {result.final_prediction === 'Real' ? (
                        <CheckCircle2 className="w-12 h-12 text-green-400" />
                      ) : (
                        <XCircle className="w-12 h-12 text-red-400" />
                      )}
                      <div>
                        <p className="text-sm text-gray-300 mb-1">Final Prediction</p>
                        <p className={`text-4xl font-bold ${
                          result.final_prediction === 'Real' ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {result.final_prediction}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-300 mb-1">Reality %</p>
                      <p className="text-4xl font-bold text-white">
                        {(result.final_confidence * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handleReset}
                    className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg transition-all"
                  >
                    Analyze Another Image
                  </button>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 flex items-center space-x-3">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                <p className="text-red-400">{error}</p>
              </div>
            )}
          </div>

          {result && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">Model Results</h3>
              {result.model_results.map((modelResult, index) => (
                <ModelCard
                  key={index}
                  name={modelResult.model_name}
                  confidence={modelResult.confidence}
                  result={modelResult.prediction}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
