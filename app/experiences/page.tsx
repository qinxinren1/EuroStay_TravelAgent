'use client'

import React, { useState } from 'react'
import ImageWithFallback from '../../components/ImageWithFallback'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import Link from 'next/link'
import { ArrowRight, Star, MapPin, Clock, Users, Calendar, Heart, Tag } from 'lucide-react'

export default function ExperiencesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedLocation, setSelectedLocation] = useState('all')

  const categories = [
    { id: 'all', name: '全部体验' },
    { id: 'craft', name: '手工艺' },
    { id: 'food', name: '美食烹饪' },
    { id: 'art', name: '艺术文化' },
    { id: 'nature', name: '自然户外' },
    { id: 'history', name: '历史文化' }
  ]

  const locations = [
    { id: 'all', name: '全部地区' },
    { id: 'italy', name: '意大利' },
    { id: 'france', name: '法国' },
    { id: 'spain', name: '西班牙' },
    { id: 'netherlands', name: '荷兰' },
    { id: 'switzerland', name: '瑞士' }
  ]

  const experiences = [
    {
      id: 1,
      title: '威尼斯面具工坊体验',
      description: '在威尼斯传统工坊学习制作精美的威尼斯面具，了解狂欢节文化',
      category: 'craft',
      location: 'italy',
      city: '威尼斯',
      duration: '3小时',
      price: '¥680',
      rating: 4.9,
      reviews: 234,
      image: 'https://picsum.photos/400/300?random=7',
      highlights: ['专业指导', '材料包含', '成品带走', '文化讲解'],
      maxGroup: 8,
      languages: ['意大利语', '英语', '中文']
    },
    {
      id: 2,
      title: '佛罗伦萨艺术之旅',
      description: '跟随专业艺术史学家探索佛罗伦萨的艺术宝藏，深入了解文艺复兴',
      category: 'art',
      location: 'italy',
      city: '佛罗伦萨',
      duration: '4小时',
      price: '¥850',
      rating: 4.8,
      reviews: 189,
      image: 'https://picsum.photos/400/300?random=8',
      highlights: ['专业导游', '跳过排队', '深度讲解', '小团体验'],
      maxGroup: 6,
      languages: ['意大利语', '英语', '中文']
    },
    {
      id: 3,
      title: '托斯卡纳烹饪课',
      description: '在托斯卡纳乡村别墅学习制作正宗的意大利面食和提拉米苏',
      category: 'food',
      location: 'italy',
      city: '托斯卡纳',
      duration: '5小时',
      price: '¥920',
      rating: 4.9,
      reviews: 156,
      image: 'https://picsum.photos/400/300?random=9',
      highlights: ['农场食材', '葡萄酒品鉴', '食谱带走', '午餐包含'],
      maxGroup: 10,
      languages: ['意大利语', '英语']
    },
    {
      id: 4,
      title: '阿姆斯特丹运河游船',
      description: '乘坐传统木船探索阿姆斯特丹的运河网络，了解城市历史',
      category: 'history',
      location: 'netherlands',
      city: '阿姆斯特丹',
      duration: '2小时',
      price: '¥450',
      rating: 4.7,
      reviews: 312,
      image: 'https://picsum.photos/400/300?random=10',
      highlights: ['专业船长', '历史讲解', '小团体验', '拍照机会'],
      maxGroup: 12,
      languages: ['荷兰语', '英语', '中文']
    },
    {
      id: 5,
      title: '普罗旺斯薰衣草田摄影',
      description: '在最美的薰衣草田中学习摄影技巧，捕捉普罗旺斯的浪漫',
      category: 'nature',
      location: 'france',
      city: '普罗旺斯',
      duration: '6小时',
      price: '¥780',
      rating: 4.8,
      reviews: 98,
      image: 'https://picsum.photos/400/300?random=11',
      highlights: ['专业摄影师', '设备提供', '后期指导', '精美照片'],
      maxGroup: 6,
      languages: ['法语', '英语']
    },
    {
      id: 6,
      title: '巴塞罗那高迪建筑探索',
      description: '深入了解高迪的建筑杰作，探索现代主义艺术的奥秘',
      category: 'art',
      location: 'spain',
      city: '巴塞罗那',
      duration: '4小时',
      price: '¥720',
      rating: 4.8,
      reviews: 267,
      image: 'https://picsum.photos/400/300?random=12',
      highlights: ['建筑专家', '内部参观', '历史背景', '设计理念'],
      maxGroup: 8,
      languages: ['西班牙语', '英语', '中文']
    }
  ]

  const filteredExperiences = experiences.filter(experience => {
    const matchesCategory = selectedCategory === 'all' || experience.category === selectedCategory
    const matchesLocation = selectedLocation === 'all' || experience.location === selectedLocation
    return matchesCategory && matchesLocation
  })

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-500 to-secondary-500 text-white">
        <div className="container-max section-padding">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
              本地体验团
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              与当地人一起，体验最真实的欧洲文化，创造难忘的旅行回忆
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="section-padding bg-surface-secondary">
        <div className="container-max">
          <div className="bg-surface rounded-lg p-6 shadow-soft">
            <div className="flex flex-col lg:flex-row gap-6">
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

              {/* Location Filter */}
              <div className="flex flex-wrap gap-2">
                {locations.map(location => (
                  <button
                    key={location.id}
                    onClick={() => setSelectedLocation(location.id)}
                    className={`px-4 py-2 rounded-sm text-sm font-medium transition-colors ${
                      selectedLocation === location.id
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {location.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experiences Grid */}
      <section className="section-padding">
        <div className="container-max">
          <div className="mb-8">
            <h2 className="text-2xl font-display font-bold mb-2">
              找到 {filteredExperiences.length} 个体验
            </h2>
            <p className="text-text-secondary">
              精选欧洲最受欢迎的本地体验活动
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExperiences.map((experience) => (
              <div key={experience.id} className="card group cursor-pointer">
                <div className="relative mb-4">
                  <div className="relative w-full h-48 bg-gray-200 rounded-md overflow-hidden">
                    <ImageWithFallback 
                      src={experience.image} 
                      alt={experience.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute top-2 right-2 bg-accent-500 text-white px-2 py-1 rounded-xs text-sm font-medium">
                    {experience.duration}
                  </div>
                  <button className="absolute top-2 left-2 p-2 bg-white bg-opacity-80 rounded-full hover:bg-opacity-100 transition-all">
                    <Heart className="h-4 w-4 text-gray-600" />
                  </button>
                </div>
                
                <div className="mb-4">
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary-500 transition-colors">
                    {experience.title}
                  </h3>
                  <p className="text-text-secondary text-sm mb-3">
                    {experience.description}
                  </p>
                  
                  <div className="flex items-center space-x-4 text-sm text-text-tertiary mb-3">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {experience.city}
                    </div>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 mr-1 text-yellow-500" />
                      {experience.rating} ({experience.reviews})
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-sm text-text-tertiary mb-3">
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      最多 {experience.maxGroup} 人
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {experience.duration}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {experience.highlights.slice(0, 2).map((highlight, index) => (
                      <span key={index} className="tag">
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {experience.languages.map((language, index) => (
                      <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {language}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-primary-500">
                    {experience.price}
                  </div>
                  <Link 
                    href={`/experiences/${experience.id}`}
                    className="btn-primary"
                  >
                    立即预订
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredExperiences.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">没有找到匹配的体验</h3>
              <p className="text-text-secondary mb-4">
                尝试调整筛选条件
              </p>
              <button 
                onClick={() => {
                  setSelectedCategory('all')
                  setSelectedLocation('all')
                }}
                className="btn-primary"
              >
                清除筛选
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-surface-secondary">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              为什么选择我们的体验团？
            </h2>
            <p className="text-lg text-text-secondary">
              专业的本地体验，让你深度了解欧洲文化
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">小团体验</h3>
              <p className="text-text-secondary">
                最多12人的小团，确保每位参与者都能获得个性化关注
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Tag className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">本地专家</h3>
              <p className="text-text-secondary">
                由经验丰富的本地专家带领，深入了解当地文化
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">灵活预订</h3>
              <p className="text-text-secondary">
                支持提前预订和即时确认，行程安排更灵活
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-500 text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            想要定制专属体验？
          </h2>
          <p className="text-lg text-primary-100 mb-8">
            联系我们的旅行顾问，为你量身定制独特的欧洲体验
          </p>
          <Link href="/contact" className="btn-primary text-lg px-8 py-4">
            联系我们
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
} 