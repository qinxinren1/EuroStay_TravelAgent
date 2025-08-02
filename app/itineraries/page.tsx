'use client'

import React, { useState } from 'react'
import ImageWithFallback from '../../components/ImageWithFallback'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import Link from 'next/link'
import { ArrowRight, Star, MapPin, Clock, Users, Filter, Search, Heart } from 'lucide-react'

export default function ItinerariesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedDuration, setSelectedDuration] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const categories = [
    { id: 'all', name: '全部' },
    { id: 'culture', name: '文化之旅' },
    { id: 'food', name: '美食之旅' },
    { id: 'nature', name: '自然探索' },
    { id: 'art', name: '艺术之旅' },
    { id: 'adventure', name: '冒险体验' }
  ]

  const durations = [
    { id: 'all', name: '全部时长' },
    { id: '1-3', name: '1-3天' },
    { id: '4-7', name: '4-7天' },
    { id: '8-14', name: '8-14天' },
    { id: '15+', name: '15天以上' }
  ]

  const itineraries = [
    {
      id: 1,
      title: '巴黎7日深度文化之旅',
      description: '探索巴黎的艺术、历史和美食，体验最浪漫的法国文化',
      duration: '7天',
      category: 'culture',
      price: '¥8,800',
      rating: 4.8,
      reviews: 156,
      image: 'https://picsum.photos/400/300?random=1',
      highlights: ['卢浮宫', '埃菲尔铁塔', '塞纳河游船', '凡尔赛宫'],
      location: '法国巴黎'
    },
    {
      id: 2,
      title: '托斯卡纳10日美食之旅',
      description: '在意大利最美的乡村体验最地道的美食和葡萄酒文化',
      duration: '10天',
      category: 'food',
      price: '¥12,500',
      rating: 4.9,
      reviews: 89,
      image: 'https://picsum.photos/400/300?random=2',
      highlights: ['佛罗伦萨', '锡耶纳', '基安蒂葡萄酒', '托斯卡纳烹饪课'],
      location: '意大利托斯卡纳'
    },
    {
      id: 3,
      title: '巴塞罗那6日艺术探索',
      description: '跟随高迪的脚步，探索加泰罗尼亚的现代主义艺术',
      duration: '6天',
      category: 'art',
      price: '¥7,200',
      rating: 4.7,
      reviews: 203,
      image: 'https://picsum.photos/400/300?random=3',
      highlights: ['圣家堂', '米拉之家', '巴特罗之家', '哥特区'],
      location: '西班牙巴塞罗那'
    },
    {
      id: 4,
      title: '阿姆斯特丹5日运河之旅',
      description: '体验荷兰的运河文化，探索艺术博物馆和当地生活',
      duration: '5天',
      category: 'culture',
      price: '¥6,500',
      rating: 4.6,
      reviews: 134,
      image: 'https://picsum.photos/400/300?random=4',
      highlights: ['梵高博物馆', '安妮之家', '运河游船', '风车村'],
      location: '荷兰阿姆斯特丹'
    },
    {
      id: 5,
      title: '瑞士阿尔卑斯山8日徒步',
      description: '在瑞士最美的山区体验徒步和自然探索',
      duration: '8天',
      category: 'nature',
      price: '¥15,800',
      rating: 4.9,
      reviews: 67,
      image: 'https://picsum.photos/400/300?random=5',
      highlights: ['少女峰', '马特洪峰', '卢塞恩湖', '因特拉肯'],
      location: '瑞士阿尔卑斯山'
    },
    {
      id: 6,
      title: '威尼斯面具工坊3日体验',
      description: '学习制作威尼斯传统面具，体验狂欢节文化',
      duration: '3天',
      category: 'art',
      price: '¥4,200',
      rating: 4.8,
      reviews: 92,
      image: 'https://picsum.photos/400/300?random=6',
      highlights: ['面具制作课', '圣马可广场', '贡多拉游船', '玻璃岛'],
      location: '意大利威尼斯'
    }
  ]

  const filteredItineraries = itineraries.filter(itinerary => {
    const matchesCategory = selectedCategory === 'all' || itinerary.category === selectedCategory
    const matchesDuration = selectedDuration === 'all' || 
      (selectedDuration === '1-3' && itinerary.duration.includes('3')) ||
      (selectedDuration === '4-7' && (itinerary.duration.includes('5') || itinerary.duration.includes('6') || itinerary.duration.includes('7'))) ||
      (selectedDuration === '8-14' && (itinerary.duration.includes('8') || itinerary.duration.includes('10'))) ||
      (selectedDuration === '15+' && itinerary.duration.includes('15'))
    const matchesSearch = itinerary.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         itinerary.description.toLowerCase().includes(searchQuery.toLowerCase())
    
    return matchesCategory && matchesDuration && matchesSearch
  })

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-500 to-secondary-500 text-white">
        <div className="container-max section-padding">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
              探索欧洲精选路线
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              从文化探索到美食体验，从艺术之旅到自然冒险，发现最适合你的欧洲之旅
            </p>
          </div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="section-padding bg-surface-secondary">
        <div className="container-max">
          <div className="bg-surface rounded-lg p-6 shadow-soft">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="搜索路线..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input pl-10"
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-sm text-sm font-medium transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>

              {/* Duration Filter */}
              <div className="flex flex-wrap gap-2">
                {durations.map(duration => (
                  <button
                    key={duration.id}
                    onClick={() => setSelectedDuration(duration.id)}
                    className={`px-4 py-2 rounded-sm text-sm font-medium transition-colors ${
                      selectedDuration === duration.id
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {duration.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Itineraries Grid */}
      <section className="section-padding">
        <div className="container-max">
          <div className="mb-8">
            <h2 className="text-2xl font-display font-bold mb-2">
              找到 {filteredItineraries.length} 条路线
            </h2>
            <p className="text-text-secondary">
              精选欧洲最受欢迎的深度游路线
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItineraries.map((itinerary) => (
              <div key={itinerary.id} className="card group cursor-pointer">
                <div className="relative mb-4">
                  <div className="relative w-full h-48 bg-gray-200 rounded-md overflow-hidden">
                    <ImageWithFallback 
                      src={itinerary.image} 
                      alt={itinerary.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute top-2 right-2 bg-accent-500 text-white px-2 py-1 rounded-xs text-sm font-medium">
                    {itinerary.duration}
                  </div>
                  <button className="absolute top-2 left-2 p-2 bg-white bg-opacity-80 rounded-full hover:bg-opacity-100 transition-all">
                    <Heart className="h-4 w-4 text-gray-600" />
                  </button>
                </div>
                
                <div className="mb-4">
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary-500 transition-colors">
                    {itinerary.title}
                  </h3>
                  <p className="text-text-secondary text-sm mb-3">
                    {itinerary.description}
                  </p>
                  
                  <div className="flex items-center space-x-4 text-sm text-text-tertiary mb-3">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {itinerary.location}
                    </div>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 mr-1 text-yellow-500" />
                      {itinerary.rating} ({itinerary.reviews})
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {itinerary.highlights.slice(0, 3).map((highlight, index) => (
                      <span key={index} className="tag">
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-primary-500">
                    {itinerary.price}
                  </div>
                  <Link 
                    href={`/itineraries/${itinerary.id}`}
                    className="btn-primary"
                  >
                    查看详情
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredItineraries.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">没有找到匹配的路线</h3>
              <p className="text-text-secondary mb-4">
                尝试调整筛选条件或搜索关键词
              </p>
              <button 
                onClick={() => {
                  setSelectedCategory('all')
                  setSelectedDuration('all')
                  setSearchQuery('')
                }}
                className="btn-primary"
              >
                清除筛选
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-500 text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            找不到合适的路线？
          </h2>
          <p className="text-lg text-primary-100 mb-8">
            让我们的AI助手为你定制专属行程
          </p>
          <Link href="/ai-planner" className="btn-primary text-lg px-8 py-4">
            AI定制我的行程
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
} 