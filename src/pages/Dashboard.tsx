import { useEffect, useState } from 'react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Cpu, Zap, Clock, Target, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'

const Dashboard = () => {
  const [modelInfo, setModelInfo] = useState<any>(null)
  const [health, setHealth] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    setError(null)

    try {
      const [modelRes, healthRes] = await Promise.allSettled([
        fetch('/api/model/info'),
        fetch('/api/health'),
      ])

      if (modelRes.status === 'fulfilled' && modelRes.value.ok) {
        const data = await modelRes.value.json()
        setModelInfo(data)
      }

      if (healthRes.status === 'fulfilled' && healthRes.value.ok) {
        const data = await healthRes.value.json()
        setHealth(data)
      }
    } catch (err) {
      setError('API not available. Demo data shown.')
    } finally {
      setLoading(false)
    }
  }

  const performanceData = [
    { name: 'Full (2.3M)', accuracy: 98.5, latency: 12, power: 45 },
    { name: 'Tiny (23K)', accuracy: 96.8, latency: 4.2, power: 8.7 },
    { name: 'Tiny INT8', accuracy: 96.3, latency: 2.1, power: 4.3 },
  ]

  const gestureClasses = [
    { name: 'swipe_left', samples: 1000 },
    { name: 'swipe_right', samples: 1000 },
    { name: 'swipe_up', samples: 1000 },
    { name: 'swipe_down', samples: 1000 },
    { name: 'rotate_cw', samples: 1000 },
    { name: 'rotate_ccw', samples: 1000 },
    { name: 'pinch', samples: 1000 },
    { name: 'spread', samples: 1000 },
    { name: 'tap', samples: 1000 },
    { name: 'double_tap', samples: 1000 },
    { name: 'hold', samples: 1000 },
    { name: 'shake', samples: 1000 },
  ]

  const stats = [
    {
      name: 'Parameters',
      value: modelInfo ? `${(modelInfo.num_parameters / 1000).toFixed(1)}K` : '23K',
      icon: Cpu,
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-100 dark:bg-blue-900/20',
    },
    {
      name: 'Power Budget',
      value: '8.7mW',
      icon: Zap,
      color: 'text-green-600 dark:text-green-400',
      bg: 'bg-green-100 dark:bg-green-900/20',
    },
    {
      name: 'Latency',
      value: '4.2ms',
      icon: Clock,
      color: 'text-purple-600 dark:text-purple-400',
      bg: 'bg-purple-100 dark:bg-purple-900/20',
    },
    {
      name: 'Accuracy',
      value: '96.8%',
      icon: Target,
      color: 'text-orange-600 dark:text-orange-400',
      bg: 'bg-orange-100 dark:bg-orange-900/20',
    },
  ]

  if (loading && !modelInfo && !health) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <LoadingSpinner size="lg" message="Loading dashboard..." />
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {error && (
        <ErrorMessage message={error} variant="warning" onClose={() => setError(null)} />
      )}

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 text-white shadow-xl">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Delby MicroFusion</h1>
            <p className="text-xl text-primary-100">
              Sub-10mW Gesture Recognition for Energy-Harvesting Smart Gloves
            </p>
            <p className="mt-4 text-primary-200 flex items-center space-x-2">
              <TrendingUp className="w-5 h-5" />
              <span>100× model compression (2.3M → 23K params) with &lt;2% accuracy loss</span>
            </p>
          </div>
          {health && health.status === 'healthy' ? (
            <CheckCircle className="w-12 h-12 text-green-400" />
          ) : (
            <AlertCircle className="w-12 h-12 text-yellow-400" />
          )}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.name}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.bg}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{stat.name}</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
            </div>
          )
        })}
      </div>

      {/* Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Accuracy vs Latency */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Model Comparison
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" />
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
              <Bar dataKey="accuracy" fill="#3B82F6" name="Accuracy (%)" />
              <Bar dataKey="latency" fill="#10B981" name="Latency (ms)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Power Consumption */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Power Budget
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" />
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
              <Line
                type="monotone"
                dataKey="power"
                stroke="#F59E0B"
                strokeWidth={3}
                name="Power (mW)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Gesture Classes */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Supported Gestures ({gestureClasses.length} classes)
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {gestureClasses.map((gesture) => (
            <div
              key={gesture.name}
              className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 hover:border-primary-500 dark:hover:border-primary-500 transition-all"
            >
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {gesture.name.replace('_', ' ')}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {gesture.samples} samples
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Model Info */}
      {modelInfo && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Model Info</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Type</p>
              <p className="text-lg font-mono text-gray-900 dark:text-white">{modelInfo.model_type}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Parameters</p>
              <p className="text-lg font-mono text-gray-900 dark:text-white">
                {modelInfo.num_parameters.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Device</p>
              <p className="text-lg font-mono text-gray-900 dark:text-white">{modelInfo.device}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Input Shape</p>
              <p className="text-lg font-mono text-gray-900 dark:text-white">
                [{modelInfo.input_shape.join(', ')}]
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Classes</p>
              <p className="text-lg font-mono text-gray-900 dark:text-white">
                {modelInfo.num_classes}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard
