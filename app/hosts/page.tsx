'use client';

import React, { useState } from 'react';
import { 
  MapPin, 
  Star, 
  Award, 
  Globe, 
  Search,
  Filter,
  Users,
  Camera,
  BookOpen,
  Coffee,
  Music,
  Palette,
  Utensils,
  Mountain,
  Building2,
  Clock,
  Euro,
  CheckCircle,
  Heart
} from 'lucide-react';

interface Host {
  id: string;
  name: string;
  avatar: string;
  location: string;
  country: string;
  city: string;
  languages: string[];
  specialties: string[];
  rating: number;
  reviewCount: number;
  bio: string;
  verified: boolean;
  experience: number;
  tags: string[];
  priceRange: string;
  responseTime: string;
  availability: string;
}

// 模拟数据
const mockHosts: Host[] = [
  {
    id: '1',
    name: 'Marie Dubois',
    avatar: '/avatars/marie.jpg',
    location: '巴黎玛莱区',
    country: '法国',
    city: '巴黎',
    languages: ['法语', '英语', '中文'],
    specialties: ['艺术史', '美食文化', '历史建筑'],
    rating: 4.9,
    reviewCount: 127,
    bio: '在巴黎生活了15年的艺术史学者，热爱分享这座城市的艺术魅力和隐藏美食。',
    verified: true,
    experience: 8,
    tags: ['艺术专家', '美食达人', '历史爱好者'],
    priceRange: '€80-150/天',
    responseTime: '2小时内回复',
    availability: '4-10月可预订'
  },
  {
    id: '2',
    name: 'Pierre Moreau',
    avatar: '/avatars/pierre.jpg',
    location: '巴黎蒙马特',
    country: '法国',
    city: '巴黎',
    languages: ['法语', '英语'],
    specialties: ['葡萄酒', '摄影', '街头艺术'],
    rating: 4.8,
    reviewCount: 89,
    bio: '蒙马特本地摄影师，带你发现游客看不到的巴黎角落和最佳拍摄点。',
    verified: true,
    experience: 5,
    tags: ['摄影师', '葡萄酒专家', '本地达人'],
    priceRange: '€60-120/天',
    responseTime: '4小时内回复',
    availability: '全年可预订'
  },
  {
    id: '3',
    name: 'Sophie Laurent',
    avatar: '/avatars/sophie.jpg',
    location: '巴黎拉丁区',
    country: '法国',
    city: '巴黎',
    languages: ['法语', '英语', '西班牙语'],
    specialties: ['文学', '咖啡文化', '学生生活'],
    rating: 4.7,
    reviewCount: 156,
    bio: '索邦大学文学系学生，带你体验真正的巴黎学生生活和文学咖啡馆。',
    verified: true,
    experience: 3,
    tags: ['文学爱好者', '咖啡达人', '学生向导'],
    priceRange: '€40-80/天',
    responseTime: '1小时内回复',
    availability: '学期期间可预订'
  },
  {
    id: '4',
    name: 'Marco Rossi',
    avatar: '/avatars/marco.jpg',
    location: '佛罗伦萨老城区',
    country: '意大利',
    city: '佛罗伦萨',
    languages: ['意大利语', '英语', '法语'],
    specialties: ['文艺复兴艺术', '建筑史', '托斯卡纳美食'],
    rating: 4.9,
    reviewCount: 203,
    bio: '佛罗伦萨本地艺术史学家，专注于文艺复兴时期的艺术和建筑。',
    verified: true,
    experience: 12,
    tags: ['艺术史学家', '建筑专家', '美食家'],
    priceRange: '€100-180/天',
    responseTime: '3小时内回复',
    availability: '3-11月可预订'
  },
  {
    id: '5',
    name: 'Elena Papadopoulos',
    avatar: '/avatars/elena.jpg',
    location: '雅典卫城附近',
    country: '希腊',
    city: '雅典',
    languages: ['希腊语', '英语', '德语'],
    specialties: ['古希腊历史', '考古学', '地中海美食'],
    rating: 4.8,
    reviewCount: 167,
    bio: '雅典大学考古学博士，带你探索古希腊文明的奥秘和现代希腊生活。',
    verified: true,
    experience: 10,
    tags: ['考古学家', '历史专家', '文化学者'],
    priceRange: '€70-130/天',
    responseTime: '2小时内回复',
    availability: '全年可预订'
  },
  {
    id: '6',
    name: 'Hans Mueller',
    avatar: '/avatars/hans.jpg',
    location: '慕尼黑市中心',
    country: '德国',
    city: '慕尼黑',
    languages: ['德语', '英语', '法语'],
    specialties: ['啤酒文化', '巴伐利亚历史', '音乐'],
    rating: 4.6,
    reviewCount: 98,
    bio: '慕尼黑本地啤酒专家，了解巴伐利亚文化和德国音乐传统。',
    verified: true,
    experience: 6,
    tags: ['啤酒专家', '音乐爱好者', '历史向导'],
    priceRange: '€50-100/天',
    responseTime: '5小时内回复',
    availability: '全年可预订'
  }
];

const countries = ['全部', '法国', '意大利', '希腊', '德国', '西班牙', '荷兰'];
const specialties = ['艺术史', '美食文化', '历史建筑', '摄影', '文学', '葡萄酒', '考古学', '音乐'];
const priceRanges = ['全部', '€40-80', '€60-120', '€80-150', '€100+'];

export default function HostsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('全部');
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState('全部');
  const [sortBy, setSortBy] = useState('rating');
  const [likedHosts, setLikedHosts] = useState<string[]>([]);

  const filteredHosts = mockHosts.filter(host => {
    const matchesSearch = host.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         host.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         host.city.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCountry = selectedCountry === '全部' || host.country === selectedCountry;
    
    const matchesSpecialties = selectedSpecialties.length === 0 || 
                              selectedSpecialties.some(specialty => 
                                host.specialties.includes(specialty)
                              );
    
    const matchesPrice = selectedPriceRange === '全部' || host.priceRange === selectedPriceRange;
    
    return matchesSearch && matchesCountry && matchesSpecialties && matchesPrice;
  });

  const sortedHosts = [...filteredHosts].sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating;
      case 'experience':
        return b.experience - a.experience;
      case 'reviews':
        return b.reviewCount - a.reviewCount;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const toggleLike = (hostId: string) => {
    setLikedHosts(prev => 
      prev.includes(hostId) 
        ? prev.filter(id => id !== hostId)
        : [...prev, hostId]
    );
  };

  const toggleSpecialty = (specialty: string) => {
    setSelectedSpecialties(prev => 
      prev.includes(specialty)
        ? prev.filter(s => s !== specialty)
        : [...prev, specialty]
    );
  };

  const getSpecialtyIcon = (specialty: string) => {
    switch (specialty) {
      case '艺术史': return <Palette className="w-4 h-4" />;
      case '美食文化': return <Utensils className="w-4 h-4" />;
      case '历史建筑': return <Building2 className="w-4 h-4" />;
      case '摄影': return <Camera className="w-4 h-4" />;
      case '文学': return <BookOpen className="w-4 h-4" />;
      case '咖啡文化': return <Coffee className="w-4 h-4" />;
      case '音乐': return <Music className="w-4 h-4" />;
      case '葡萄酒': return <Utensils className="w-4 h-4" />;
      case '考古学': return <Building2 className="w-4 h-4" />;
      default: return <Globe className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Users className="w-8 h-8" />
              <h1 className="text-4xl md:text-5xl font-bold">本地向导</h1>
            </div>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              与真正的本地人一起探索欧洲，体验最地道的文化和隐藏的宝藏
            </p>
            <div className="flex items-center justify-center gap-4 text-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span>专业认证</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5" />
                <span>用户评价</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                <span>多语言</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="搜索向导、城市或专业..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Country Filter */}
            <select
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {countries.map(country => (
                <option key={country} value={country}>{country}</option>
              ))}
            </select>

            {/* Price Range Filter */}
            <select
              value={selectedPriceRange}
              onChange={(e) => setSelectedPriceRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {priceRanges.map(range => (
                <option key={range} value={range}>{range}</option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="rating">按评分排序</option>
              <option value="experience">按经验排序</option>
              <option value="reviews">按评价数排序</option>
              <option value="name">按姓名排序</option>
            </select>
          </div>

          {/* Specialty Filters */}
          <div className="mt-4">
            <div className="flex items-center gap-2 mb-3">
              <Filter className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">专业领域：</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {specialties.map(specialty => (
                <button
                  key={specialty}
                  onClick={() => toggleSpecialty(specialty)}
                  className={`px-3 py-1 rounded-full text-sm border transition-colors ${
                    selectedSpecialties.includes(specialty)
                      ? 'bg-blue-100 border-blue-300 text-blue-700'
                      : 'bg-white border-gray-300 text-gray-600 hover:border-gray-400'
                  }`}
                >
                  {getSpecialtyIcon(specialty)}
                  <span className="ml-1">{specialty}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">找到 {sortedHosts.length} 位本地向导</h2>
          <div className="text-sm text-gray-600">
            显示 {sortedHosts.length} 个结果
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedHosts.map(host => (
            <div key={host.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              {/* Host Header */}
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {host.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-semibold">{host.name}</h3>
                      {host.verified && (
                        <CheckCircle className="w-4 h-4 text-blue-600" />
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                      <MapPin className="w-4 h-4" />
                      <span>{host.city}, {host.country}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="font-medium">{host.rating}</span>
                      <span className="text-gray-600">({host.reviewCount})</span>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleLike(host.id)}
                    className={`p-2 rounded-full transition-colors ${
                      likedHosts.includes(host.id)
                        ? 'text-red-500 bg-red-50'
                        : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${likedHosts.includes(host.id) ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Bio */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{host.bio}</p>

                {/* Specialties */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {host.specialties.slice(0, 3).map(specialty => (
                    <span key={specialty} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                      {specialty}
                    </span>
                  ))}
                  {host.specialties.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{host.specialties.length - 3}
                    </span>
                  )}
                </div>

                {/* Languages */}
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                  <Globe className="w-4 h-4" />
                  <span>{host.languages.join(', ')}</span>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 text-center text-sm mb-4">
                  <div>
                    <div className="font-semibold text-gray-900">{host.experience}年</div>
                    <div className="text-gray-600">经验</div>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{host.priceRange}</div>
                    <div className="text-gray-600">价格</div>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{host.responseTime}</div>
                    <div className="text-gray-600">回复</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                    查看详情
                  </button>
                  <button className="px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:border-gray-400 transition-colors text-sm">
                    联系
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {sortedHosts.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">没有找到匹配的向导</h3>
            <p className="text-gray-600">尝试调整筛选条件或搜索关键词</p>
          </div>
        )}
      </div>
    </div>
  );
} 