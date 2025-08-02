'use client'

import ImageWithFallback from '../components/ImageWithFallback'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Link from 'next/link'
import { ArrowRight, Star, MapPin, Clock, Users, Brain } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-500 to-secondary-500 text-white">
        <div className="container-max section-padding">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
              探索欧洲的另一种方式
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              AI定制 + 换宿体验 + 本地深度游，让每一次旅行都独一无二
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/ai-planner" className="btn-primary text-lg px-8 py-4">
                AI规划我的旅行
              </Link>
              <Link href="/itineraries" className="btn-secondary text-lg px-8 py-4">
                探索精选路线
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Routes */}
      <section className="section-padding">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              🔥 热门路线
            </h2>
            <p className="text-lg text-text-secondary">
              精选最受欢迎的欧洲深度游路线
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: '巴黎7日深度文化之旅', days: '7天', image: 'https://picsum.photos/400/300?random=13' },
              { title: '托斯卡纳10日美食之旅', days: '10天', image: 'https://picsum.photos/400/300?random=14' },
              { title: '巴塞罗那6日艺术探索', days: '6天', image: 'https://picsum.photos/400/300?random=15' },
              { title: '阿姆斯特丹5日运河之旅', days: '5天', image: 'https://picsum.photos/400/300?random=16' }
            ].map((route, index) => (
              <div key={index} className="card group cursor-pointer">
                <div className="relative mb-4">
                  <div className="relative w-full h-48 bg-gray-200 rounded-md overflow-hidden">
                    <ImageWithFallback 
                      src={route.image} 
                      alt={route.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute top-2 right-2 bg-accent-500 text-white px-2 py-1 rounded-xs text-sm font-medium">
                    {route.days}
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary-500 transition-colors">
                  {route.title}
                </h3>
                <Link href="/itineraries" className="inline-flex items-center text-primary-500 hover:text-primary-600 transition-colors">
                  查看详情 <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Assistant Preview */}
      <section className="section-padding bg-surface-secondary">
        <div className="container-max">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <Brain className="h-16 w-16 text-primary-500" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              🎯 AI旅行助手
            </h2>
            <p className="text-lg text-text-secondary mb-8">
              3分钟生成专属行程，智能匹配换宿和体验团
            </p>
            
            <div className="bg-surface rounded-lg p-6 shadow-soft">
              <div className="flex flex-col sm:flex-row gap-4">
                <input 
                  type="text" 
                  placeholder="我想在意大利待两周，喜欢艺术和美食..."
                  className="input flex-1"
                />
                <Link href="/ai-planner" className="btn-primary whitespace-nowrap">
                  开始规划
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Work Exchange */}
      <section className="section-padding">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              🏡 换宿体验
            </h2>
            <p className="text-lg text-text-secondary">
              用技能换住宿，深度体验当地生活
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: '托斯卡纳葡萄园', location: '意大利', image: 'https://picsum.photos/400/300?random=17' },
              { title: '普罗旺斯薰衣草田', location: '法国', image: 'https://picsum.photos/400/300?random=18' },
              { title: '阿尔卑斯山农场', location: '瑞士', image: 'https://picsum.photos/400/300?random=19' }
            ].map((item, index) => (
              <div key={index} className="card group cursor-pointer">
                <div className="relative mb-4">
                  <div className="relative w-full h-48 bg-gray-200 rounded-md overflow-hidden">
                    <ImageWithFallback 
                      src={item.image} 
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded-xs text-sm">
                    {item.location}
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary-500 transition-colors">
                  {item.title}
                </h3>
                <Link href="/work-exchange" className="inline-flex items-center text-primary-500 hover:text-primary-600 transition-colors">
                  了解更多 <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Experiences */}
      <section className="section-padding bg-surface-secondary">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              🎭 本地体验团
            </h2>
            <p className="text-lg text-text-secondary">
              与当地人一起，体验最真实的欧洲
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: '威尼斯面具工坊', location: '意大利', image: 'https://picsum.photos/400/300?random=20' },
              { title: '佛罗伦萨艺术之旅', location: '意大利', image: 'https://picsum.photos/400/300?random=21' },
              { title: '阿姆斯特丹运河游船', location: '荷兰', image: 'https://picsum.photos/400/300?random=22' }
            ].map((item, index) => (
              <div key={index} className="card group cursor-pointer">
                <div className="relative mb-4">
                  <div className="relative w-full h-48 bg-gray-200 rounded-md overflow-hidden">
                    <ImageWithFallback 
                      src={item.image} 
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded-xs text-sm">
                    {item.location}
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary-500 transition-colors">
                  {item.title}
                </h3>
                <Link href="/experiences" className="inline-flex items-center text-primary-500 hover:text-primary-600 transition-colors">
                  立即预订 <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Stories */}
      <section className="section-padding">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              📖 社区故事
            </h2>
            <p className="text-lg text-text-secondary">
              来自真实旅行者的分享
            </p>
          </div>
          
          <div className="bg-surface rounded-lg p-8 shadow-soft">
            <div className="flex items-start space-x-4">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                <span className="text-primary-500 font-bold text-xl">S</span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">
                  在托斯卡纳换宿的30天：从葡萄园到餐桌的意大利生活
                </h3>
                <p className="text-text-secondary mb-4">
                  "通过EuroStay的换宿项目，我在托斯卡纳的一个百年葡萄园度过了难忘的30天。每天清晨在葡萄园中工作，下午学习意大利美食制作，晚上与当地家庭共进晚餐..."
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-text-tertiary">
                    <span>Sarah Chen</span>
                    <span>2024年3月</span>
                  </div>
                  <Link href="/community" className="btn-outline">
                    阅读更多
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding bg-primary-500 text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            📧 订阅我们的旅行灵感
          </h2>
          <p className="text-lg text-primary-100 mb-8">
            每周获取最新的欧洲旅行灵感和独家优惠
          </p>
          
          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="输入你的邮箱地址"
                className="input flex-1"
              />
              <button className="btn-primary whitespace-nowrap">
                订阅
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
} 