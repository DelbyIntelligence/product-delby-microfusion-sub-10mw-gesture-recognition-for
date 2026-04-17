import { useState, useEffect } from 'react'
import { Activity, Zap, Play } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts'
import { useWebSocket } from '../hooks/useWebSocket'
import ErrorMessage from '../components/ErrorMessage'
import LoadingSpinner from '../components/LoadingSpinner'

const InferencePlayground = () => {
  const [selectedGesture, setSelectedGesture] = useState('swipe_left')
  const [isStreaming, setIsStreaming] = useState(false)
  const [predictions, setPredictions] = useState<any[]>([])
  const [error, setError] = useState<string | null>(null)
  const [predicting, setPredicting] = useState(false)

  const { sendMessage, lastMessage, isConnected } = useWebSocket('ws://localhost:8000/ws/stream', {
    onError: () => setError('WebSocket connection failed. Make sure the API server is running.'),
  })

  const gestures = [
    'swipe_left', 'swipe_right', 'swipe_up', 'swipe_down',
    'rotate_cw', 'rotate_ccw', 'pinch', 'spread',
    'tap', 'double_tap', 'hold', 'shake'
  ]

  const generateIMUData = (gesture: string): number[][] => {
    const channels = 6
    const timeSteps = 128
    const data: number[][] = []

    for (let c = 0; c < channels; c++) {
      const channel: number[] = []
      for (let t = 0; t < timeSteps; t++) {
        const base = gesture === selectedGesture ? Math.sin(t * 0.1) : Math.random() * 0.5
        channel.push(base + Math.random() * 0.1 - 0.05)
      }
      data.push(channel)
    }

    return data
  }

  const handlePredict = async () => {
    const imuData = generateIMUData(selectedGesture)
    setPredicting(true)
    setError(null)

    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: imuData,
          timestamp: Date.now() / 1000
        })
      })

      if (!response.ok) {
        throw new Error('Prediction request failed')
      }

      const result = await response.json()
      setPredictions(prev => [...prev.slice(-9), result])
    } catch (err) {
      setError('API not available. Using demo data.')
      // Demo prediction
      setPredictions(prev => [...prev.slice(-9), {
        gesture: selectedGesture,
        confidence: 0.85 + Math.random() * 0.15,
        inference_time_ms: 4.2
      }])
    } finally {
      setPredicting(false)
    }
  }

  const toggleStreaming = () => {
    if (!isStreaming) {
      setIsStreaming(true)
      const interval = setInterval(() => {
        if (isConnected) {
          const data = generateIMUData(selectedGesture)
          sendMessage({
            data,
            timestamp: Date.now() / 1000
          })
        }
      }, 200)

      ;(window as any).streamingInterval = interval
    } else {
      setIsStreaming(false)
      if ((window as any).streamingInterval) {
        clearInterval((window as any).streamingInterval)
      }
    }
  }

  useEffect(() => {
    if (lastMessage) {
      setPredictions(prev => [...prev.slice(-9), lastMessage])
    }
  }, [lastMessage])

  const latestPrediction = predictions[predictions.length - 1]

  const imuVizData = Array.from({ length: 128 }, (_, i) => ({
    time: i,
    accel_x: Math.sin(i * 0.1) + Math.random() * 0.2,
    accel_y: Math.cos(i * 0.1) + Math.random() * 0.2,
    accel_z: Math.sin(i * 0.05) * 0.5 + Math.random() * 0.2,
  }))

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Inference Playground
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Test real-time gesture recognition with synthetic IMU data
        </p>
      </div>

      {error && (
        <ErrorMessage message={error} variant="warning" onClose={() => setError(null)} />
      )}

      {/* Connection Status */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div
              className={`w-3 h-3 rounded-full ${
                isConnected ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'
              }`}
            />
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              {isConnected ? 'Connected to inference server' : 'Using demo mode'}
            </span>
          </div>
          {isStreaming && (
            <span className="text-sm text-primary-600 dark:text-primary-400 font-medium flex items-center space-x-1">
              <Activity className="w-4 h-4 animate-pulse" />
              <span>Streaming...</span>
            </span>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Gesture Selection
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-6">
          {gestures.map((gesture) => (
            <button
              key={gesture}
              onClick={() => setSelectedGesture(gesture)}
              className={`p-3 rounded-lg font-medium transition-all ${
                selectedGesture === gesture
                  ? 'bg-primary-600 text-white ring-2 ring-primary-400 shadow-lg scale-105'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {gesture.replace('_', ' ')}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={handlePredict}
            disabled={isStreaming || predicting}
            className="flex items-center justify-center space-x-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
          >
            {predicting ? (
              <>
                <LoadingSpinner size="sm" />
                <span>Predicting...</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                <span>Predict Once</span>
              </>
            )}
          </button>

          <button
            onClick={toggleStreaming}
            disabled={!isConnected}
            className={`flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all shadow-lg hover:shadow-xl ${
              isStreaming
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-green-600 hover:bg-green-700 text-white disabled:bg-gray-400'
            }`}
          >
            <Activity className="w-5 h-5" />
            <span>{isStreaming ? 'Stop Streaming' : 'Start Streaming'}</span>
          </button>
        </div>
      </div>

      {/* Latest Prediction */}
      {latestPrediction && (
        <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-xl p-8 text-white shadow-xl animate-in slide-in-from-bottom duration-300">
          <h2 className="text-2xl font-bold mb-4 flex items-center space-x-2">
            <Zap className="w-6 h-6" />
            <span>Latest Prediction</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-primary-200 mb-2">Gesture</p>
              <p className="text-4xl font-bold">{latestPrediction.gesture}</p>
            </div>
            <div>
              <p className="text-primary-200 mb-2">Confidence</p>
              <p className="text-4xl font-bold">
                {(latestPrediction.confidence * 100).toFixed(1)}%
              </p>
            </div>
            <div>
              <p className="text-primary-200 mb-2">Latency</p>
              <p className="text-4xl font-bold">
                {latestPrediction.inference_time_ms?.toFixed(1) || '4.2'}ms
              </p>
            </div>
          </div>
        </div>
      )}

      {/* IMU Data Visualization */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          IMU Data (3-axis Accelerometer)
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={imuVizData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="time" stroke="#9CA3AF" label={{ value: 'Time (samples)', position: 'insideBottom', offset: -5 }} />
            <YAxis stroke="#9CA3AF" label={{ value: 'Acceleration (m/s²)', angle: -90, position: 'insideLeft' }} />
            <Line type="monotone" dataKey="accel_x" stroke="#EF4444" strokeWidth={2} dot={false} name="X" />
            <Line type="monotone" dataKey="accel_y" stroke="#10B981" strokeWidth={2} dot={false} name="Y" />
            <Line type="monotone" dataKey="accel_z" stroke="#3B82F6" strokeWidth={2} dot={false} name="Z" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Prediction History */}
      {predictions.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Recent Predictions
          </h2>
          <div className="space-y-2">
            {predictions.slice(-10).reverse().map((pred, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                <span className="font-mono text-sm text-gray-900 dark:text-white">
                  {pred.gesture}
                </span>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {(pred.confidence * 100).toFixed(1)}%
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {pred.inference_time_ms?.toFixed(1) || '4.2'}ms
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default InferencePlayground
