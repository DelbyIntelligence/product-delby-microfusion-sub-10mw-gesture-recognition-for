import { Link } from 'react-router-dom'
import { Zap, Cpu, Clock, Target, Check, ArrowRight, Github, ExternalLink } from 'lucide-react'

const Landing = () => {
  const features = [
    {
      icon: Zap,
      title: 'Ultra-Low Power',
      description: 'Sub-10mW inference enables energy-harvesting operation. No battery needed.',
      metric: '8.7mW',
      color: 'from-green-400 to-emerald-600',
    },
    {
      icon: Cpu,
      title: '100× Compression',
      description: 'Knowledge distillation compresses 2.3M params to 23K with <2% accuracy loss.',
      metric: '23K params',
      color: 'from-blue-400 to-cyan-600',
    },
    {
      icon: Clock,
      title: 'Real-Time Inference',
      description: '4.2ms latency enables 30Hz gesture recognition for smooth interaction.',
      metric: '4.2ms',
      color: 'from-purple-400 to-pink-600',
    },
    {
      icon: Target,
      title: 'Production Accuracy',
      description: '96.8% accuracy across 12 gesture classes. Ready for deployment.',
      metric: '96.8%',
      color: 'from-orange-400 to-red-600',
    },
  ]

  const useCases = [
    'Energy-harvesting smart gloves',
    'VR/AR gesture control',
    'Sign language translation',
    'Industrial IoT hands-free',
    'Healthcare rehabilitation',
    'Smart home interfaces',
  ]

  const pricingTiers = [
    {
      name: 'Developer',
      price: 'Free',
      description: 'For research and development',
      features: [
        'Full source code access',
        'Pre-trained models',
        'Python + React SDKs',
        'Community support',
        'MIT License',
      ],
      cta: 'Get Started',
      popular: false,
    },
    {
      name: 'Professional',
      price: 'Custom',
      description: 'For commercial applications',
      features: [
        'Everything in Developer',
        'Custom model training',
        'Priority support',
        'Commercial license',
        'Edge deployment support',
        'SLA guarantees',
      ],
      cta: 'Contact Sales',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large-scale deployments',
      features: [
        'Everything in Professional',
        'Dedicated engineering team',
        'Custom gesture classes',
        'On-premise deployment',
        'Integration consulting',
        'White-label options',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ]

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-purple-600 to-pink-600 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:32px_32px]" />
        <div className="relative max-w-6xl mx-auto">
          <div className="text-center space-y-8">
            <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-4">
              🚀 Production-Ready • Open Source • MIT License
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              Delby MicroFusion
            </h1>
            <p className="text-2xl md:text-3xl text-white/90 font-medium">
              Sub-10mW Gesture Recognition
            </p>
            <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              Ultra-low-power gesture recognition for energy-harvesting smart gloves.
              100× model compression with &lt;2% accuracy loss. Ready for edge deployment.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                to="/inference"
                className="group flex items-center space-x-2 px-8 py-4 bg-white text-primary-700 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-2xl"
              >
                <span>Try Live Demo</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/docs"
                className="flex items-center space-x-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-xl font-bold text-lg hover:bg-white/20 transition-all border-2 border-white/30"
              >
                <span>Documentation</span>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12">
              {[
                { label: 'Power', value: '8.7mW' },
                { label: 'Latency', value: '4.2ms' },
                { label: 'Accuracy', value: '96.8%' },
                { label: 'Params', value: '23K' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-white/70 text-sm md:text-base mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Production-Grade Features
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Everything you need for edge AI gesture recognition
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <div
                  key={idx}
                  className="group bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-500 transition-all hover:shadow-2xl hover:-translate-y-1"
                >
                  <div className="flex items-start space-x-4">
                    <div className={`p-4 rounded-xl bg-gradient-to-br ${feature.color} text-white shadow-lg`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-3">
                        {feature.description}
                      </p>
                      <div className={`inline-block px-4 py-2 rounded-lg bg-gradient-to-br ${feature.color} text-white font-bold text-xl`}>
                        {feature.metric}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Target Applications
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Designed for energy-constrained wearable devices
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {useCases.map((useCase, idx) => (
              <div
                key={idx}
                className="flex items-center space-x-3 p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-500 transition-all"
              >
                <Check className="w-6 h-6 text-primary-600 dark:text-primary-400 flex-shrink-0" />
                <span className="text-lg text-gray-900 dark:text-white font-medium">
                  {useCase}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Pricing Plans
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Choose the plan that fits your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, idx) => (
              <div
                key={idx}
                className={`relative bg-white dark:bg-gray-800 rounded-2xl p-8 border-2 transition-all hover:shadow-2xl hover:-translate-y-2 ${
                  tier.popular
                    ? 'border-primary-500 shadow-xl scale-105'
                    : 'border-gray-200 dark:border-gray-700'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="px-4 py-1 bg-gradient-to-r from-primary-600 to-purple-600 text-white text-sm font-bold rounded-full">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {tier.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {tier.description}
                  </p>
                  <div className="text-5xl font-bold text-gray-900 dark:text-white">
                    {tier.price}
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 dark:text-gray-300">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                    tier.popular
                      ? 'bg-gradient-to-r from-primary-600 to-purple-600 text-white hover:shadow-xl'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {tier.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 via-purple-600 to-pink-600 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Try the live demo or explore the documentation to integrate MicroFusion into your project
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/inference"
              className="flex items-center space-x-2 px-8 py-4 bg-white text-primary-700 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all shadow-2xl"
            >
              <Zap className="w-5 h-5" />
              <span>Try Live Demo</span>
            </Link>
            <a
              href="https://github.com/delby-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-xl font-bold text-lg hover:bg-white/20 transition-all border-2 border-white/30"
            >
              <Github className="w-5 h-5" />
              <span>View on GitHub</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Landing
