'use client'

import React, { useState } from 'react'
import ImageWithFallback from '../../components/ImageWithFallback'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import Link from 'next/link'
import { ArrowRight, Star, MapPin, Clock, Users, Calendar, Heart, Home, Wifi, Utensils } from 'lucide-react'

export default function WorkExchangePage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedLocation, setSelectedLocation] = useState('all')

  const categories = [
    { id: 'all', name: '全部类型' },
    { id: 'farm', name: '农场工作' },
    { id: 'hostel', name: '青旅换宿' },
    { id: 'family', name: '家庭换宿' },
    { id: 'eco', name: '生态项目' },
    { id: 'teaching', name: '教学项目' }
  ]

  const locations = [
    { id: 'all', name: '全部地区' },
    { id: 'italy', name: '意大利' },
    { id: 'france', name: '法国' },
    { id: 'spain', name: '西班牙' },
    { id: 'netherlands', name: '荷兰' },
    { id: 'switzerland', name: '瑞士' }
  ]

  const workExchanges = [
    {
      id: 1,
      title: '托斯卡纳葡萄园换宿',
      description: '在美丽的托斯卡纳葡萄园工作，学习葡萄酒制作，体验意大利乡村生活',
      category: 'farm',
      location: 'italy',
      city: '托斯卡纳',
      duration: '2-4周',
      workHours: '5小时/天',
      accommodation: '独立房间',
      meals: '包含三餐',
      rating: 4.9,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1555992336-03a23c7b20ee?w=400',
      highlights: ['葡萄采摘', '葡萄酒制作', '意大利语学习', '当地美食'],
      amenities: ['WiFi', '独立房间', '三餐', '交通'],
      skills: ['体力劳动', '园艺', '烹饪']
    },
    {
      id: 2,
      title: '阿姆斯特丹青旅换宿',
      description: '在阿姆斯特丹市中心青旅工作，接待国际游客，体验荷兰文化',
      category: 'hostel',
      location: 'netherlands',
      city: '阿姆斯特丹',
      duration: '1-3个月',
      workHours: '4小时/天',
      accommodation: '宿舍床位',
      meals: '包含早餐',
      rating: 4.7,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?w=400',
      highlights: ['前台接待', '清洁工作', '活动组织', '文化交流'],
      amenities: ['WiFi', '宿舍床位', '早餐', '自行车'],
      skills: ['英语', '客户服务', '清洁']
    },
    {
      id: 3,
      title: '普罗旺斯薰衣草农场',
      description: '在普罗旺斯薰衣草农场工作，参与收获和精油制作',
      category: 'farm',
      location: 'france',
      city: '普罗旺斯',
      duration: '3-6周',
      workHours: '6小时/天',
      accommodation: '农舍房间',
      meals: '包含三餐',
      rating: 4.8,
      reviews: 67,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
      highlights: ['薰衣草收获', '精油制作', '法语学习', '乡村生活'],
      amenities: ['WiFi', '农舍房间', '三餐', '农场用车'],
      skills: ['体力劳动', '园艺', '法语基础']
    },
    {
      id: 4,
      title: '巴塞罗那家庭换宿',
      description: '与巴塞罗那当地家庭生活，帮助照顾孩子，学习西班牙语',
      category: 'family',
      location: 'spain',
      city: '巴塞罗那',
      duration: '1-2个月',
      workHours: '3小时/天',
      accommodation: '独立房间',
      meals: '包含三餐',
      rating: 4.9,
      reviews: 134,
      image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=400',
      highlights: ['儿童照顾', '语言交换', '家庭生活', '文化体验'],
      amenities: ['WiFi', '独立房间', '三餐', '公共交通'],
      skills: ['儿童照顾', '英语教学', '西班牙语基础']
    },
    {
      id: 5,
      title: '瑞士阿尔卑斯山生态项目',
      description: '参与瑞士阿尔卑斯山的生态保护项目，体验山区生活',
      category: 'eco',
      location: 'switzerland',
      city: '阿尔卑斯山',
      duration: '2-8周',
      workHours: '5小时/天',
      accommodation: '山间木屋',
      meals: '包含三餐',
      rating: 4.8,
      reviews: 45,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
      highlights: ['生态保护', '徒步向导', '德语学习', '山区生活'],
      amenities: ['WiFi', '山间木屋', '三餐', '户外装备'],
      skills: ['体力劳动', '户外活动', '德语基础']
    },
    {
      id: 6,
      title: '威尼斯英语教学项目',
      description: '在威尼斯教授英语，体验水城文化，学习意大利语',
      category: 'teaching',
      location: 'italy',
      city: '威尼斯',
      duration: '1-3个月',
      workHours: '4小时/天',
      accommodation: '公寓房间',
      meals: '包含两餐',
      rating: 4.7,
      reviews: 78,
      image: 'https://images.unsplash.com/photo-1514896856000-91cb788aa01e?w=400',
      highlights: ['英语教学', '文化交流', '意大利语学习', '水城生活'],
      amenities: ['WiFi', '公寓房间', '两餐', '交通卡'],
      skills: ['英语教学', '教育经验', '意大利语基础']
    }
  ]

  const filteredWorkExchanges = workExchanges.filter(exchange => {
    const matchesCategory = selectedCategory === 'all' || exchange.category === selectedCategory
    const matchesLocation = selectedLocation === 'all' || exchange.location === selectedLocation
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
              换宿体验
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              用技能换住宿，深度体验当地生活，创造难忘的欧洲回忆
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              换宿如何运作？
            </h2>
            <p className="text-lg text-text-secondary">
              简单三步，开始你的换宿体验
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-500">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">选择项目</h3>
              <p className="text-text-secondary">
                浏览我们精选的换宿项目，选择最适合你的机会
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-500">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">申请确认</h3>
              <p className="text-text-secondary">
                提交申请，与主人沟通，确认工作内容和时间安排
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-500">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">开始体验</h3>
              <p className="text-text-secondary">
                到达目的地，开始你的换宿体验，深度融入当地生活
              </p>
            </div>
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

      {/* Work Exchange Grid */}
      <section className="section-padding">
        <div className="container-max">
          <div className="mb-8">
            <h2 className="text-2xl font-display font-bold mb-2">
              找到 {filteredWorkExchanges.length} 个换宿机会
            </h2>
            <p className="text-text-secondary">
              精选欧洲最受欢迎的换宿项目
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWorkExchanges.map((exchange) => (
              <div key={exchange.id} className="card group cursor-pointer">
                <div className="relative mb-4">
                  <div className="relative w-full h-48 bg-gray-200 rounded-md overflow-hidden">
                    <ImageWithFallback 
                      src={exchange.image} 
                      alt={exchange.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute top-2 right-2 bg-accent-500 text-white px-2 py-1 rounded-xs text-sm font-medium">
                    {exchange.duration}
                  </div>
                  <button className="absolute top-2 left-2 p-2 bg-white bg-opacity-80 rounded-full hover:bg-opacity-100 transition-all">
                    <Heart className="h-4 w-4 text-gray-600" />
                  </button>
                </div>
                
                <div className="mb-4">
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary-500 transition-colors">
                    {exchange.title}
                  </h3>
                  <p className="text-text-secondary text-sm mb-3">
                    {exchange.description}
                  </p>
                  
                  <div className="flex items-center space-x-4 text-sm text-text-tertiary mb-3">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {exchange.city}
                    </div>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 mr-1 text-yellow-500" />
                      {exchange.rating} ({exchange.reviews})
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-sm text-text-tertiary mb-3">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {exchange.workHours}
                    </div>
                    <div className="flex items-center">
                      <Home className="h-4 w-4 mr-1" />
                      {exchange.accommodation}
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-sm text-text-tertiary mb-3">
                    <div className="flex items-center">
                      <Utensils className="h-4 w-4 mr-1" />
                      {exchange.meals}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {exchange.highlights.slice(0, 3).map((highlight, index) => (
                      <span key={index} className="tag">
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {exchange.amenities.map((amenity, index) => (
                      <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm text-text-secondary">
                    需要技能: {exchange.skills.join(', ')}
                  </div>
                  <Link 
                    href={`/work-exchange/${exchange.id}`}
                    className="btn-primary"
                  >
                    申请换宿
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredWorkExchanges.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">没有找到匹配的换宿机会</h3>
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

      {/* Benefits */}
      <section className="section-padding bg-surface-secondary">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              换宿的优势
            </h2>
            <p className="text-lg text-text-secondary">
              为什么选择换宿体验？
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Home className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-lg font-semibold mb-2">免费住宿</h3>
              <p className="text-text-secondary text-sm">
                通过工作换取免费住宿，大幅降低旅行成本
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-lg font-semibold mb-2">深度体验</h3>
              <p className="text-text-secondary text-sm">
                与当地人生活，体验最真实的当地文化
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wifi className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-lg font-semibold mb-2">技能学习</h3>
              <p className="text-text-secondary text-sm">
                学习新技能，提升语言能力，丰富个人经历
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-lg font-semibold mb-2">灵活时间</h3>
              <p className="text-text-secondary text-sm">
                工作时间灵活，有充足时间探索周边地区
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-500 text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            准备好开始换宿体验了吗？
          </h2>
          <p className="text-lg text-primary-100 mb-8">
            创建你的换宿档案，开始申请心仪的项目
          </p>
          <Link href="/register" className="btn-primary text-lg px-8 py-4">
            创建档案
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
} 