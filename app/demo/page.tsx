'use client'

import Link from 'next/link'
import { Globe, Brain, MapPin, Users, Home, Star, ArrowRight } from 'lucide-react'

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Simple Header */}
      <header className="bg-surface shadow-soft">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Globe className="h-8 w-8 text-primary-500" />
              <span className="text-2xl font-display font-bold text-gradient">
                EuroStay
              </span>
            </div>
            <nav className="hidden md:flex space-x-6">
              <Link href="/" className="text-text-primary hover:text-primary-500">首页</Link>
              <Link href="/ai-planner" className="text-text-primary hover:text-primary-500">AI规划</Link>
              <Link href="/demo" className="text-primary-500 font-medium">演示</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-500 to-secondary-500 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
            EuroStay 网站演示
          </h1>
          <p className="text-xl text-primary-100 mb-8">
            基于设计文档创建的初步网站原型
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="btn-primary text-lg px-8 py-4">
              查看完整网站
            </Link>
            <Link href="/ai-planner" className="btn-secondary text-lg px-8 py-4">
              体验AI规划
            </Link>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-center mb-12">
            核心功能展示
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* AI Planning */}
            <div className="card text-center">
              <div className="flex justify-center mb-4">
                <Brain className="h-12 w-12 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">AI旅行助手</h3>
              <p className="text-text-secondary mb-4">
                智能生成个性化旅行路线，多步骤表单设计
              </p>
              <Link href="/ai-planner" className="btn-primary">
                体验AI规划
              </Link>
            </div>

            {/* Routes */}
            <div className="card text-center">
              <div className="flex justify-center mb-4">
                <MapPin className="h-12 w-12 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">路线探索</h3>
              <p className="text-text-secondary mb-4">
                精选欧洲深度游路线，详细行程安排
              </p>
              <Link href="/" className="btn-outline">
                浏览路线
              </Link>
            </div>

            {/* Work Exchange */}
            <div className="card text-center">
              <div className="flex justify-center mb-4">
                <Home className="h-12 w-12 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">换宿体验</h3>
              <p className="text-text-secondary mb-4">
                用技能换住宿，深度体验当地生活
              </p>
              <Link href="/" className="btn-outline">
                了解换宿
              </Link>
            </div>

            {/* Local Experiences */}
            <div className="card text-center">
              <div className="flex justify-center mb-4">
                <Users className="h-12 w-12 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">本地体验团</h3>
              <p className="text-text-secondary mb-4">
                与当地人一起，体验最真实的欧洲
              </p>
              <Link href="/" className="btn-outline">
                查看体验团
              </Link>
            </div>

            {/* Community */}
            <div className="card text-center">
              <div className="flex justify-center mb-4">
                <Star className="h-12 w-12 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">社区分享</h3>
              <p className="text-text-secondary mb-4">
                用户游记和攻略分享，真实旅行故事
              </p>
              <Link href="/" className="btn-outline">
                浏览社区
              </Link>
            </div>

            {/* Design System */}
            <div className="card text-center">
              <div className="flex justify-center mb-4">
                <Globe className="h-12 w-12 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">设计系统</h3>
              <p className="text-text-secondary mb-4">
                完整的设计系统，响应式设计，无障碍访问
              </p>
              <a href="/design-system.md" className="btn-outline">
                查看设计文档
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Design Highlights */}
      <section className="py-16 px-4 bg-surface-secondary">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-center mb-12">
            设计亮点
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">🎨 视觉设计</h3>
              <ul className="space-y-2 text-text-secondary">
                <li>• 深绿色+棕色+金色的文化配色方案</li>
                <li>• Playfair Display + Inter 字体组合</li>
                <li>• 温暖舒适的米白色背景</li>
                <li>• 优雅的渐变和阴影效果</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4">📱 用户体验</h3>
              <ul className="space-y-2 text-text-secondary">
                <li>• Mobile-First 响应式设计</li>
                <li>• 直观的多步骤表单设计</li>
                <li>• 流畅的动画和过渡效果</li>
                <li>• 无障碍访问支持</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4">⚡ 技术实现</h3>
              <ul className="space-y-2 text-text-secondary">
                <li>• Next.js 14 App Router</li>
                <li>• TypeScript 类型安全</li>
                <li>• Tailwind CSS 样式系统</li>
                <li>• 组件化架构设计</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4">🚀 功能特色</h3>
              <ul className="space-y-2 text-text-secondary">
                <li>• AI驱动的个性化推荐</li>
                <li>• 换宿匹配系统</li>
                <li>• 本地体验团预订</li>
                <li>• 社区内容分享</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-display font-bold mb-6">
            下一步开发计划
          </h2>
          <p className="text-lg text-text-secondary mb-8">
            这个演示版本展示了网站的基础框架和核心功能，接下来将继续完善其他页面和功能
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="card">
              <h3 className="font-semibold mb-2">Phase 1</h3>
              <p className="text-sm text-text-secondary">路线详情页、体验团页面、换宿页面</p>
            </div>
            <div className="card">
              <h3 className="font-semibold mb-2">Phase 2</h3>
              <p className="text-sm text-text-secondary">用户系统、支付集成、地图功能</p>
            </div>
            <div className="card">
              <h3 className="font-semibold mb-2">Phase 3</h3>
              <p className="text-sm text-text-secondary">社区功能、AI优化、多语言支持</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="btn-primary">
              返回首页
            </Link>
            <Link href="/ai-planner" className="btn-secondary">
              体验AI规划
            </Link>
          </div>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="bg-primary-500 text-white py-8">
        <div className="max-w-4xl mx-auto text-center px-4">
          <p className="text-primary-100">
            © 2024 EuroStay. 欧洲深度旅行网站演示版本。
          </p>
        </div>
      </footer>
    </div>
  )
} 