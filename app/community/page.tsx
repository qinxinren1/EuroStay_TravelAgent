'use client'

import React, { useState } from 'react'
import ImageWithFallback from '../../components/ImageWithFallback'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import Link from 'next/link'
import { ArrowRight, Star, MapPin, Clock, Users, Heart, MessageCircle, Share2, BookOpen, Utensils } from 'lucide-react'

export default function CommunityPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: '全部故事' },
    { id: 'itinerary', name: '路线分享' },
    { id: 'experience', name: '体验团' },
    { id: 'work-exchange', name: '换宿体验' },
    { id: 'tips', name: '旅行攻略' },
    { id: 'food', name: '美食推荐' }
  ]

  const stories = [
    {
      id: 1,
      title: '在托斯卡纳换宿的30天：从葡萄园到餐桌的意大利生活',
      excerpt: '通过EuroStay的换宿项目，我在托斯卡纳的一个百年葡萄园度过了难忘的30天。每天清晨在葡萄园中工作，下午学习意大利美食制作，晚上与当地家庭共进晚餐...',
      author: 'Sarah Chen',
      authorAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100',
      date: '2024年3月',
      category: 'work-exchange',
      location: '托斯卡纳, 意大利',
      rating: 5,
      likes: 234,
      comments: 45,
      image: 'https://images.unsplash.com/photo-1555992336-03a23c7b20ee?w=400',
      tags: ['换宿', '意大利', '美食', '乡村生活']
    },
    {
      id: 2,
      title: '威尼斯面具工坊体验：亲手制作狂欢节面具',
      excerpt: '在威尼斯的传统面具工坊，我跟随大师学习了制作精美面具的技艺。从选材到上色，每一个步骤都充满了艺术的气息...',
      author: 'Michael Zhang',
      authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      date: '2024年2月',
      category: 'experience',
      location: '威尼斯, 意大利',
      rating: 5,
      likes: 189,
      comments: 32,
      image: 'https://images.unsplash.com/photo-1514896856000-91cb788aa01e?w=400',
      tags: ['手工艺', '威尼斯', '艺术', '文化体验']
    },
    {
      id: 3,
      title: '巴黎7日深度文化之旅：不只是打卡景点',
      excerpt: '这次巴黎之旅让我重新认识了这座浪漫之都。通过EuroStay的深度文化路线，我不仅参观了著名景点，更深入了解了法国的历史和文化...',
      author: 'Emma Wang',
      authorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
      date: '2024年1月',
      category: 'itinerary',
      location: '巴黎, 法国',
      rating: 5,
      likes: 312,
      comments: 67,
      image: 'https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=400',
      tags: ['巴黎', '文化之旅', '深度游', '艺术']
    },
    {
      id: 4,
      title: '阿姆斯特丹运河游船：发现不一样的荷兰',
      excerpt: '乘坐传统木船在阿姆斯特丹的运河中穿行，仿佛穿越回了17世纪的黄金时代。船长为我们讲述了这座城市的历史故事...',
      author: 'David Liu',
      authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
      date: '2024年1月',
      category: 'experience',
      location: '阿姆斯特丹, 荷兰',
      rating: 4,
      likes: 156,
      comments: 28,
      image: 'https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?w=400',
      tags: ['运河', '荷兰', '历史', '游船']
    },
    {
      id: 5,
      title: '欧洲旅行必备攻略：省钱又玩得好的秘诀',
      excerpt: '经过多次欧洲旅行，我总结了一些实用的省钱技巧和旅行建议。从交通到住宿，从美食到购物，希望能帮助到准备去欧洲的朋友们...',
      author: 'Lisa Zhao',
      authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100',
      date: '2023年12月',
      category: 'tips',
      location: '欧洲',
      rating: 5,
      likes: 445,
      comments: 89,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
      tags: ['攻略', '省钱', '实用技巧', '欧洲']
    },
    {
      id: 6,
      title: '托斯卡纳美食之旅：从农场到餐桌的完整体验',
      excerpt: '在托斯卡纳的乡村别墅，我参加了为期一周的美食之旅。从农场采摘新鲜食材，到学习制作正宗的意大利面食和提拉米苏...',
      author: 'Tom Chen',
      authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
      date: '2023年11月',
      category: 'food',
      location: '托斯卡纳, 意大利',
      rating: 5,
      likes: 278,
      comments: 56,
      image: 'https://images.unsplash.com/photo-1555992336-03a23c7b20ee?w=400',
      tags: ['美食', '托斯卡纳', '烹饪', '农场']
    }
  ]

  const filteredStories = stories.filter(story => {
    return selectedCategory === 'all' || story.category === selectedCategory
  })

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-500 to-secondary-500 text-white">
        <div className="container-max section-padding">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
              社区故事
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              来自真实旅行者的分享，发现最真实的欧洲旅行体验
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="section-padding bg-surface-secondary">
        <div className="container-max">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-sm text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-primary-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="section-padding">
        <div className="container-max">
          <div className="mb-8">
            <h2 className="text-2xl font-display font-bold mb-2">
              找到 {filteredStories.length} 个故事
            </h2>
            <p className="text-text-secondary">
              精选社区中最受欢迎的旅行分享
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredStories.map((story) => (
              <div key={story.id} className="card group cursor-pointer">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-1/3">
                    <div className="relative w-full h-48 md:h-full bg-gray-200 rounded-md overflow-hidden">
                      <ImageWithFallback 
                        src={story.image} 
                        alt={story.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  
                  <div className="md:w-2/3">
                    <div className="flex items-center space-x-2 mb-3">
                      <span className="tag">{story.category}</span>
                      <div className="flex items-center text-sm text-text-tertiary">
                        <MapPin className="h-4 w-4 mr-1" />
                        {story.location}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-semibold mb-3 group-hover:text-primary-500 transition-colors">
                      {story.title}
                    </h3>
                    
                    <p className="text-text-secondary text-sm mb-4 line-clamp-3">
                      {story.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <img 
                          src={story.authorAvatar} 
                          alt={story.author}
                          className="w-8 h-8 rounded-full"
                        />
                        <div>
                          <div className="text-sm font-medium">{story.author}</div>
                          <div className="text-xs text-text-tertiary">{story.date}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-text-tertiary">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 mr-1 text-yellow-500" />
                          {story.rating}
                        </div>
                        <div className="flex items-center">
                          <Heart className="h-4 w-4 mr-1" />
                          {story.likes}
                        </div>
                        <div className="flex items-center">
                          <MessageCircle className="h-4 w-4 mr-1" />
                          {story.comments}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {story.tags.map((tag, index) => (
                        <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <Link 
                      href={`/community/${story.id}`}
                      className="inline-flex items-center text-primary-500 hover:text-primary-600 transition-colors"
                    >
                      阅读全文 <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredStories.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📖</div>
              <h3 className="text-xl font-semibold mb-2">没有找到匹配的故事</h3>
              <p className="text-text-secondary mb-4">
                尝试调整筛选条件
              </p>
              <button 
                onClick={() => setSelectedCategory('all')}
                className="btn-primary"
              >
                查看全部
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Share Your Story */}
      <section className="section-padding bg-surface-secondary">
        <div className="container-max">
          <div className="bg-surface rounded-lg p-8 shadow-soft text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="h-8 w-8 text-primary-500" />
            </div>
            <h2 className="text-2xl font-display font-bold mb-4">
              分享你的旅行故事
            </h2>
            <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
              你的经历可能正是其他旅行者需要的灵感。分享你的欧洲旅行故事，帮助更多人发现美好的旅行体验。
            </p>
            <Link href="/community/share" className="btn-primary">
              开始分享
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="section-padding">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              热门话题
            </h2>
            <p className="text-lg text-text-secondary">
              社区中最受关注的话题
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">隐藏景点</h3>
              <p className="text-text-secondary mb-4">
                发现游客少但风景绝佳的隐藏景点
              </p>
              <Link href="/community/topics/hidden-gems" className="btn-outline">
                查看更多
              </Link>
            </div>
            
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Utensils className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">美食推荐</h3>
              <p className="text-text-secondary mb-4">
                当地人推荐的地道美食和餐厅
              </p>
              <Link href="/community/topics/food" className="btn-outline">
                查看更多
              </Link>
            </div>
            
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">换宿经验</h3>
              <p className="text-text-secondary mb-4">
                真实的换宿体验分享和建议
              </p>
              <Link href="/community/topics/work-exchange" className="btn-outline">
                查看更多
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
} 