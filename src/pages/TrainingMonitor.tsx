import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Play, Pause, Download, TrendingUp, CheckCircle } from 'lucide-react'

const TrainingMonitor = () => {
  const [isTraining, setIsTraining] = useState(false)
  const [epoch] = useState(0)

  const trainingHistory = Array.from({ length: 50 }, (_, i) => ({
    epoch: i + 1,
    train_loss: 2.5 * Math.exp(-i * 0.05) + 0.1 + Math.random() * 0.05,
    val_loss: 2.5 * Math.exp(-i * 0.05) + 0.15 + Math.random() * 0.1,
    train_acc: (1 - Math.exp(-i * 0.1)) * 0.98,
    val_acc: (1 - Math.exp(-i * 0.1)) * 0.97,
  }))

  const config = {
    model: 'tiny',
    epochs: 100,
    batch_size: 64,
    learning_rate: 0.001,
    samples_per_class: 2000,
    use_distillation: true,
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Training Monitor</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Monitor training progress and hyperparameters
        </p>
      </div>

      {/* Training Controls */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Training Controls</h2>
          <button
            onClick={() => setIsTraining(!isTraining)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all shadow-lg hover:shadow-xl ${
              isTraining
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-primary-600 hover:bg-primary-700 text-white'
            }`}
          >
            {isTraining ? (
              <>
                <Pause className="w-4 h-4" />
                <span>Pause Training</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span>Start Training</span>
              </>
            )}
          </button>
        </div>

        {/* Configuration */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {Object.entries(config).map(([key, value]) => (
            <div key={key} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                {key.replace(/_/g, ' ')}
              </p>
              <p className="text-sm font-mono font-bold text-gray-900 dark:text-white">
                {typeof value === 'boolean' ? (value ? 'Yes' : 'No') : value}
              </p>
            </div>
          ))}
        </div>

        {isTraining && (
          <div className="mt-6 animate-in slide-in-from-top duration-300">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Epoch {epoch + 1} / {config.epochs}
              </span>
              <span className="text-sm font-bold text-primary-600 dark:text-primary-400">
                {((epoch + 1) / config.epochs * 100).toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(epoch + 1) / config.epochs * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Training Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Loss Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Loss</h2>
            <Download className="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-600 dark:hover:text-gray-300 transition-colors" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trainingHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="epoch" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: 'none',
                  borderRadius: '0.5rem',
                  color: '#F3F4F6',
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="train_loss" stroke="#3B82F6" name="Train Loss" strokeWidth={2} />
              <Line type="monotone" dataKey="val_loss" stroke="#10B981" name="Val Loss" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Accuracy Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Accuracy</h2>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trainingHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="epoch" stroke="#9CA3AF" />
              <YAxis domain={[0.5, 1]} stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: 'none',
                  borderRadius: '0.5rem',
                  color: '#F3F4F6',
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="train_acc" stroke="#8B5CF6" name="Train Acc" strokeWidth={2} />
              <Line type="monotone" dataKey="val_acc" stroke="#F59E0B" name="Val Acc" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Best Model Info */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="flex items-center space-x-2 mb-4">
          <CheckCircle className="w-6 h-6 text-green-500" />
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Best Model</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Epoch</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">47</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Val Accuracy</p>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">96.8%</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Val Loss</p>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">0.142</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Saved</p>
            <p className="text-sm font-mono text-gray-900 dark:text-white mt-2 bg-gray-100 dark:bg-gray-700 px-3 py-2 rounded">
              microfusiontiny_best.pth
            </p>
          </div>
        </div>
      </div>

      {/* Knowledge Distillation Info */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 text-white shadow-xl">
        <h2 className="text-2xl font-bold mb-4">Knowledge Distillation</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-purple-200 mb-2">Teacher Model</p>
            <p className="text-2xl font-bold">2.3M params</p>
            <p className="text-sm text-purple-200 mt-1">98.5% accuracy</p>
          </div>
          <div>
            <p className="text-purple-200 mb-2">Student Model</p>
            <p className="text-2xl font-bold">23K params</p>
            <p className="text-sm text-purple-200 mt-1">96.8% accuracy</p>
          </div>
          <div>
            <p className="text-purple-200 mb-2">Compression</p>
            <p className="text-2xl font-bold">100×</p>
            <p className="text-sm text-purple-200 mt-1">&lt;2% accuracy loss</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrainingMonitor
