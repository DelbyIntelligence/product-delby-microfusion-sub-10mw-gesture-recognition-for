import { Book, Code, Cpu, Zap, Download, ExternalLink, CheckCircle } from 'lucide-react'

const Documentation = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Documentation</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Complete technical documentation for Delby MicroFusion
        </p>
      </div>

      {/* Overview */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="flex items-start space-x-3 mb-4">
          <div className="p-2 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
            <Book className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Overview</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Delby MicroFusion is an ultra-low-power gesture recognition system for energy-harvesting smart gloves.
              It achieves <strong>100× model compression</strong> (2.3M → 23K parameters) with less than 2% accuracy loss
              through knowledge distillation, enabling sub-10mW inference on embedded devices.
            </p>
          </div>
        </div>
      </div>

      {/* Architecture */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="flex items-start space-x-3 mb-4">
          <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
            <Cpu className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Architecture</h2>

            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 mt-4">Model Architecture</h3>
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 font-mono text-sm mb-4 overflow-x-auto border border-gray-200 dark:border-gray-600">
              <div className="text-gray-900 dark:text-white">Input: (batch, 6, 128) — 6-channel IMU × 128 timesteps</div>
              <div className="text-gray-600 dark:text-gray-400 mt-1">↓</div>
              <div className="text-gray-900 dark:text-white">Temporal Conv Block 1: 6 → 24 channels</div>
              <div className="text-gray-600 dark:text-gray-400">↓</div>
              <div className="text-gray-900 dark:text-white">Temporal Conv Block 2: 24 → 48 channels</div>
              <div className="text-gray-600 dark:text-gray-400">↓</div>
              <div className="text-gray-900 dark:text-white">Temporal Conv Block 3: 48 → 64 channels</div>
              <div className="text-gray-600 dark:text-gray-400">↓</div>
              <div className="text-gray-900 dark:text-white">Multi-Head Self-Attention (1 head, 64 dims)</div>
              <div className="text-gray-600 dark:text-gray-400">↓</div>
              <div className="text-gray-900 dark:text-white">Global Average Pooling</div>
              <div className="text-gray-600 dark:text-gray-400">↓</div>
              <div className="text-gray-900 dark:text-white">MLP Classifier: 64 → 32 → 12 classes</div>
              <div className="text-gray-600 dark:text-gray-400 mt-1">↓</div>
              <div className="text-gray-900 dark:text-white">Output: (batch, 12) — gesture logits</div>
            </div>

            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 mt-6">System Architecture</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <h4 className="font-bold text-blue-900 dark:text-blue-300 mb-2">Frontend</h4>
                <ul className="text-sm text-blue-800 dark:text-blue-400 space-y-1">
                  <li>• React 18 + TypeScript</li>
                  <li>• Vite build system</li>
                  <li>• Tailwind CSS</li>
                  <li>• Recharts visualization</li>
                </ul>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                <h4 className="font-bold text-green-900 dark:text-green-300 mb-2">Backend</h4>
                <ul className="text-sm text-green-800 dark:text-green-400 space-y-1">
                  <li>• FastAPI + Uvicorn</li>
                  <li>• PyTorch inference</li>
                  <li>• WebSocket server</li>
                  <li>• REST API</li>
                </ul>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                <h4 className="font-bold text-purple-900 dark:text-purple-300 mb-2">ML Pipeline</h4>
                <ul className="text-sm text-purple-800 dark:text-purple-400 space-y-1">
                  <li>• Synthetic data gen</li>
                  <li>• Knowledge distillation</li>
                  <li>• ONNX export</li>
                  <li>• INT8 quantization</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* API Reference */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="flex items-start space-x-3 mb-4">
          <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
            <Code className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">API Reference</h2>

            <div className="space-y-6">
              {/* POST /predict */}
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs font-mono rounded">
                    POST
                  </span>
                  <code className="text-sm font-mono text-gray-900 dark:text-white">/api/predict</code>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                  Single gesture prediction from IMU data
                </p>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 text-sm font-mono overflow-x-auto border border-gray-200 dark:border-gray-600">
                  <div className="text-gray-600 dark:text-gray-400">// Request</div>
                  <pre className="text-gray-900 dark:text-white">{`{
  "data": [[0.1, ...], ...],  // 6 × 128
  "timestamp": 1234567890.0
}`}</pre>
                  <div className="text-gray-600 dark:text-gray-400 mt-2">// Response</div>
                  <pre className="text-gray-900 dark:text-white">{`{
  "gesture": "swipe_left",
  "confidence": 0.95,
  "inference_time_ms": 4.2
}`}</pre>
                </div>
              </div>

              {/* WebSocket /ws/stream */}
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs font-mono rounded">
                    WS
                  </span>
                  <code className="text-sm font-mono text-gray-900 dark:text-white">/ws/stream</code>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                  Real-time streaming inference
                </p>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 text-sm font-mono overflow-x-auto border border-gray-200 dark:border-gray-600">
                  <pre className="text-gray-900 dark:text-white">{`const ws = new WebSocket('ws://localhost:8000/ws/stream')

ws.send(JSON.stringify({
  data: [[0.1, ...], ...],
  timestamp: Date.now() / 1000
}))

ws.onmessage = (event) => {
  const result = JSON.parse(event.data)
  console.log(result.gesture, result.confidence)
}`}</pre>
                </div>
              </div>

              {/* GET /model/info */}
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs font-mono rounded">
                    GET
                  </span>
                  <code className="text-sm font-mono text-gray-900 dark:text-white">/api/model/info</code>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Get model metadata and configuration
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="flex items-start space-x-3 mb-4">
          <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
            <Zap className="w-6 h-6 text-orange-600 dark:text-orange-400" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Performance</h2>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-2 text-gray-900 dark:text-white">Model</th>
                    <th className="text-right py-2 text-gray-900 dark:text-white">Parameters</th>
                    <th className="text-right py-2 text-gray-900 dark:text-white">Accuracy</th>
                    <th className="text-right py-2 text-gray-900 dark:text-white">Latency</th>
                    <th className="text-right py-2 text-gray-900 dark:text-white">Power</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700 dark:text-gray-300">
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <td className="py-2 font-mono">MicroFusionFull</td>
                    <td className="text-right py-2">2.3M</td>
                    <td className="text-right py-2">98.5%</td>
                    <td className="text-right py-2">12ms</td>
                    <td className="text-right py-2">45mW</td>
                  </tr>
                  <tr className="border-b border-gray-200 dark:border-gray-700 bg-primary-50 dark:bg-primary-900/10">
                    <td className="py-2 font-mono font-bold">MicroFusionTiny</td>
                    <td className="text-right py-2 font-bold">23K</td>
                    <td className="text-right py-2 font-bold">96.8%</td>
                    <td className="text-right py-2 font-bold">4.2ms</td>
                    <td className="text-right py-2 font-bold">8.7mW</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-mono">Tiny (INT8)</td>
                    <td className="text-right py-2">23K</td>
                    <td className="text-right py-2">96.3%</td>
                    <td className="text-right py-2">2.1ms</td>
                    <td className="text-right py-2">4.3mW</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800 flex items-start space-x-2">
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-green-800 dark:text-green-300">
                <strong>✓ Sub-10mW target achieved:</strong> Total system power (inference + IMU + BLE) ≈ 10mW,
                compatible with wrist-motion energy harvesting (15-20mW average).
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Start */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="flex items-start space-x-3 mb-4">
          <div className="p-2 bg-pink-100 dark:bg-pink-900/20 rounded-lg">
            <Download className="w-6 h-6 text-pink-600 dark:text-pink-400" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Quick Start</h2>

            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">1. Install Python Dependencies</h3>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 font-mono text-sm text-gray-900 dark:text-white border border-gray-200 dark:border-gray-600">
                  cd python && pip install -r requirements.txt
                </div>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">2. Train Model</h3>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 font-mono text-sm text-gray-900 dark:text-white border border-gray-200 dark:border-gray-600">
                  python train.py --model tiny --epochs 50
                </div>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">3. Start Inference Server</h3>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 font-mono text-sm text-gray-900 dark:text-white border border-gray-200 dark:border-gray-600">
                  python inference.py
                </div>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">4. Start Frontend</h3>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 font-mono text-sm text-gray-900 dark:text-white border border-gray-200 dark:border-gray-600">
                  npm install && npm run dev
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Additional Resources</h2>
        <div className="space-y-2">
          <a
            href="/api/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors border border-gray-200 dark:border-gray-600"
          >
            <span className="text-gray-900 dark:text-white">Interactive API Documentation</span>
            <ExternalLink className="w-4 h-4 text-gray-400" />
          </a>
          <a
            href="https://github.com/delby-ai"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors border border-gray-200 dark:border-gray-600"
          >
            <span className="text-gray-900 dark:text-white">GitHub Repository</span>
            <ExternalLink className="w-4 h-4 text-gray-400" />
          </a>
        </div>
      </div>
    </div>
  )
}

export default Documentation
