'use client';

import React, { useState } from 'react';
import { 
  MapPin, 
  Star, 
  Award, 
  Globe, 
  Calendar,
  MessageCircle,
  Heart,
  Share2,
  Camera,
  BookOpen,
  Coffee,
  Music,
  Palette,
  Utensils,
  Mountain,
  Building2,
  Clock,
  Users,
  Euro,
  CheckCircle,
  Quote
} from 'lucide-react';

interface Host {
  id: string;
  name: string;
  avatar: string;
  location: string;
  languages: string[];
  specialties: string[];
  rating: number;
  reviewCount: number;
  bio: string;
  verified: boolean;
  experience: number;
  tags: string[];
  detailedBio: string;
  education: string[];
  certifications: string[];
  personalInterests: string[];
  photos: string[];
  reviews: Review[];
  itineraries: Itinerary[];
  availability: string;
  responseTime: string;
  languagesSpoken: {
    language: string;
    level: string;
  }[];
}

interface Review {
  id: string;
  userName: string;
  userAvatar: string;
  rating: number;
  date: string;
  content: string;
  itinerary: string;
  photos?: string[];
}

interface Itinerary {
  id: string;
  title: string;
  duration: number;
  price: number;
  rating: number;
  reviewCount: number;
  coverImage: string;
  tags: string[];
}

// 模拟数据
const mockHost: Host = {
  id: '1',
  name: 'Marie Dubois',
  avatar: '/avatars/marie.jpg',
  location: '巴黎玛莱区',
  languages: ['法语', '英语', '中文'],
  specialties: ['艺术史', '美食文化', '历史建筑'],
  rating: 4.9,
  reviewCount: 127,
  bio: '在巴黎生活了15年的艺术史学者，热爱分享这座城市的艺术魅力和隐藏美食。',
  verified: true,
  experience: 8,
  tags: ['艺术专家', '美食达人', '历史爱好者'],
  detailedBio: `我是一名在巴黎生活了15年的艺术史学者，毕业于索邦大学艺术史系。我热爱这座城市的文化底蕴，特别是文艺复兴时期的艺术和建筑。

在我的带领下，你将不仅仅看到巴黎的著名景点，更会了解它们背后的历史故事和文化内涵。我擅长为游客定制个性化的艺术之旅，无论是卢浮宫的深度导览，还是蒙马特的艺术探索，都能让你获得独特的体验。

除了艺术，我也是一位美食爱好者。我会带你探索巴黎最地道的餐厅和咖啡馆，那些只有本地人才知道的隐藏美食地点。从米其林星级餐厅到街角的小酒馆，每一餐都是一次文化体验。

我相信旅行不仅仅是观光，更是一次文化的深度对话。让我们一起探索巴黎的灵魂，创造属于你的独特回忆。`,
  education: [
    '索邦大学艺术史硕士学位',
    '卢浮宫学院专业导览认证',
    '法国旅游局官方导游执照'
  ],
  certifications: [
    '巴黎官方导游认证',
    '艺术史专业导览员',
    '多语言导游证书'
  ],
  personalInterests: ['古典音乐', '葡萄酒品鉴', '摄影', '文学', '烹饪'],
  photos: [
    '/photos/marie-louvre.jpg',
    '/photos/marie-cafe.jpg',
    '/photos/marie-montmartre.jpg',
    '/photos/marie-seine.jpg'
  ],
  reviews: [
    {
      id: '1',
      userName: 'Sarah Chen',
      userAvatar: '/avatars/sarah.jpg',
      rating: 5,
      date: '2024年3月',
      content: 'Marie是我见过最棒的导游！她对巴黎艺术史的了解令人惊叹，而且非常耐心地解答我的所有问题。她带我去了一些游客很少知道的地方，让我真正体验到了巴黎的魅力。强烈推荐！',
      itinerary: '巴黎7日深度文化之旅',
      photos: ['/reviews/sarah-1.jpg', '/reviews/sarah-2.jpg']
    },
    {
      id: '2',
      userName: 'Michael Johnson',
      userAvatar: '/avatars/michael.jpg',
      rating: 5,
      date: '2024年2月',
      content: 'Marie不仅专业知识丰富，而且非常热情友好。她推荐的餐厅都很棒，特别是那家隐藏的葡萄酒吧。整个旅程充满了惊喜，我会永远记住这次巴黎之旅。',
      itinerary: '巴黎艺术与美食之旅',
      photos: ['/reviews/michael-1.jpg']
    },
    {
      id: '3',
      userName: 'Emma Wilson',
      userAvatar: '/avatars/emma.jpg',
      rating: 4,
      date: '2024年1月',
      content: 'Marie的导览让卢浮宫变得生动有趣，她讲述的故事让我对艺术有了新的理解。虽然有些地方人很多，但她总能找到最佳的角度和时机。',
      itinerary: '巴黎经典艺术之旅',
      photos: ['/reviews/emma-1.jpg', '/reviews/emma-2.jpg', '/reviews/emma-3.jpg']
    }
  ],
  itineraries: [
    {
      id: 'paris-cultural-7',
      title: '巴黎7日深度文化之旅',
      duration: 7,
      price: 1200,
      rating: 4.8,
      reviewCount: 234,
      coverImage: '/images/paris-cultural.jpg',
      tags: ['艺术', '文化', '历史']
    },
    {
      id: 'paris-food-5',
      title: '巴黎5日美食探索',
      duration: 5,
      price: 800,
      rating: 4.9,
      reviewCount: 156,
      coverImage: '/images/paris-food.jpg',
      tags: ['美食', '葡萄酒', '文化']
    },
    {
      id: 'paris-art-3',
      title: '巴黎3日艺术精华',
      duration: 3,
      price: 500,
      rating: 4.7,
      reviewCount: 89,
      coverImage: '/images/paris-art.jpg',
      tags: ['艺术', '博物馆', '摄影']
    }
  ],
  availability: '2024年4-10月可预订',
  responseTime: '通常在2小时内回复',
  languagesSpoken: [
    { language: '法语', level: '母语' },
    { language: '英语', level: '流利' },
    { language: '中文', level: '熟练' }
  ]
};

export default function HostDetailPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState('about');
  const [isLiked, setIsLiked] = useState(false);
  const host = mockHost;

  const getSpecialtyIcon = (specialty: string) => {
    switch (specialty) {
      case '艺术史': return <Palette className="w-4 h-4" />;
      case '美食文化': return <Utensils className="w-4 h-4" />;
      case '历史建筑': return <Building2 className="w-4 h-4" />;
      case '摄影': return <Camera className="w-4 h-4" />;
      case '文学': return <BookOpen className="w-4 h-4" />;
      case '咖啡文化': return <Coffee className="w-4 h-4" />;
      case '音乐': return <Music className="w-4 h-4" />;
      case '自然风光': return <Mountain className="w-4 h-4" />;
      default: return <Globe className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-96 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
              {host.name.charAt(0)}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{host.name}</h1>
            <p className="text-lg mb-4">{host.location}</p>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                <span className="font-semibold">{host.rating}</span>
                <span>({host.reviewCount} 评价)</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5" />
                <span>{host.experience}年经验</span>
              </div>
              {host.verified && (
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>已验证</span>
                </div>
              )}
            </div>
            <p className="text-lg max-w-2xl mx-auto">{host.bio}</p>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <button
                onClick={() => setActiveTab('about')}
                className={`px-4 py-2 rounded-lg font-medium ${
                  activeTab === 'about' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                关于我
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`px-4 py-2 rounded-lg font-medium ${
                  activeTab === 'reviews' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                评价 ({host.reviewCount})
              </button>
              <button
                onClick={() => setActiveTab('itineraries')}
                className={`px-4 py-2 rounded-lg font-medium ${
                  activeTab === 'itineraries' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                推荐路线 ({host.itineraries.length})
              </button>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsLiked(!isLiked)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
                  isLiked 
                    ? 'bg-red-50 border-red-200 text-red-600' 
                    : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                <span>{isLiked ? '已关注' : '关注'}</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:border-gray-300">
                <Share2 className="w-4 h-4" />
                <span>分享</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {activeTab === 'about' && (
              <div className="space-y-8">
                {/* Detailed Bio */}
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h2 className="text-2xl font-bold mb-4">关于我</h2>
                  <div className="prose max-w-none">
                    {host.detailedBio.split('\n\n').map((paragraph, index) => (
                      <p key={index} className="text-gray-700 mb-4 leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Specialties */}
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h2 className="text-2xl font-bold mb-4">专业领域</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {host.specialties.map((specialty) => (
                      <div key={specialty} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        {getSpecialtyIcon(specialty)}
                        <span className="font-medium">{specialty}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education & Certifications */}
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h2 className="text-2xl font-bold mb-4">教育背景与认证</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-3">教育背景</h3>
                      <ul className="space-y-2">
                        {host.education.map((item, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-3">专业认证</h3>
                      <ul className="space-y-2">
                        {host.certifications.map((item, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <Award className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Personal Interests */}
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h2 className="text-2xl font-bold mb-4">个人兴趣</h2>
                  <div className="flex flex-wrap gap-2">
                    {host.personalInterests.map((interest) => (
                      <span key={interest} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Photos */}
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h2 className="text-2xl font-bold mb-4">我的照片</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {host.photos.map((photo, index) => (
                      <div key={index} className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                        <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold">
                          照片 {index + 1}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="text-2xl font-bold mb-6">用户评价</h2>
                <div className="space-y-6">
                  {host.reviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                          {review.userName.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold">{review.userName}</h3>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`w-4 h-4 ${
                                    i < review.rating 
                                      ? 'text-yellow-500 fill-current' 
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-gray-600">{review.date} · {review.itinerary}</p>
                        </div>
                      </div>
                      <div className="mb-4">
                        <Quote className="w-5 h-5 text-gray-400 mb-2" />
                        <p className="text-gray-700 leading-relaxed">{review.content}</p>
                      </div>
                      {review.photos && review.photos.length > 0 && (
                        <div className="flex gap-2">
                          {review.photos.map((photo, index) => (
                            <div key={index} className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden">
                              <div className="w-full h-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white text-xs">
                                照片
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'itineraries' && (
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="text-2xl font-bold mb-6">推荐路线</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {host.itineraries.map((itinerary) => (
                    <div key={itinerary.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                      <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold">
                        {itinerary.title}
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold mb-2">{itinerary.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{itinerary.duration}天</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Euro className="w-4 h-4" />
                            <span>€{itinerary.price}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span>{itinerary.rating}</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1 mb-3">
                          {itinerary.tags.map((tag) => (
                            <span key={tag} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                          查看详情
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold mb-4">联系 {host.name}</h3>
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>{host.responseTime}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>{host.availability}</span>
                </div>
              </div>
              <button className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors mb-3">
                <MessageCircle className="w-4 h-4" />
                <span>发送消息</span>
              </button>
              <button className="w-full flex items-center justify-center gap-2 border border-blue-600 text-blue-600 py-3 px-4 rounded-lg hover:bg-blue-50 transition-colors">
                <Calendar className="w-4 h-4" />
                <span>预约咨询</span>
              </button>
            </div>

            {/* Languages */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold mb-4">语言能力</h3>
              <div className="space-y-3">
                {host.languagesSpoken.map((lang) => (
                  <div key={lang.language} className="flex items-center justify-between">
                    <span className="font-medium">{lang.language}</span>
                    <span className="text-sm text-gray-600">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold mb-4">数据统计</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">总评价</span>
                  <span className="font-semibold">{host.reviewCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">平均评分</span>
                  <span className="font-semibold">{host.rating}/5</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">经验年数</span>
                  <span className="font-semibold">{host.experience}年</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">推荐路线</span>
                  <span className="font-semibold">{host.itineraries.length}条</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 