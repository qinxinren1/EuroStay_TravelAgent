'use client';

import React from 'react';
import { 
  Users, 
  Star, 
  MapPin, 
  Globe, 
  Award, 
  MessageCircle,
  ArrowRight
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
  priceRange: string;
  responseTime: string;
  matchScore: number;
}

interface HostRecommendationsProps {
  hosts: Host[];
  title?: string;
  subtitle?: string;
  showMatchScore?: boolean;
  maxDisplay?: number;
}

export default function HostRecommendations({ 
  hosts, 
  title = "推荐本地向导",
  subtitle = "这些本地专家可以为你提供个性化的旅行体验",
  showMatchScore = true,
  maxDisplay = 3
}: HostRecommendationsProps) {
  const displayedHosts = hosts.slice(0, maxDisplay);

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100';
    if (score >= 80) return 'text-blue-600 bg-blue-100';
    if (score >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-gray-600 bg-gray-100';
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <Users className="w-6 h-6 text-blue-600" />
        <div>
          <h2 className="text-2xl font-bold">{title}</h2>
          <p className="text-gray-600">{subtitle}</p>
        </div>
      </div>

      <div className="space-y-4">
        {displayedHosts.map((host) => (
          <div key={host.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
            <div className="flex items-start gap-4">
              {/* Avatar */}
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                {host.name.charAt(0)}
              </div>

              {/* Host Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{host.name}</h3>
                      {host.verified && (
                        <Award className="w-4 h-4 text-blue-600" />
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                      <MapPin className="w-4 h-4" />
                      <span>{host.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="font-medium">{host.rating}</span>
                      <span>({host.reviewCount})</span>
                    </div>
                  </div>

                  {/* Match Score */}
                  {showMatchScore && (
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${getMatchScoreColor(host.matchScore)}`}>
                      {host.matchScore}% 匹配
                    </div>
                  )}
                </div>

                {/* Bio */}
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{host.bio}</p>

                {/* Specialties */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {host.specialties.slice(0, 2).map((specialty) => (
                    <span key={specialty} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                      {specialty}
                    </span>
                  ))}
                  {host.specialties.length > 2 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{host.specialties.length - 2}
                    </span>
                  )}
                </div>

                {/* Languages & Stats */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Globe className="w-4 h-4" />
                    <span>{host.languages.join(', ')}</span>
                  </div>
                  <div className="flex items-center gap-4 text-gray-600">
                    <span>{host.experience}年经验</span>
                    <span>{host.priceRange}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
              <button className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                <MessageCircle className="w-4 h-4" />
                <span>联系向导</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:border-gray-400 transition-colors text-sm">
                <span>查看详情</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {hosts.length > maxDisplay && (
        <div className="mt-6 pt-4 border-t border-gray-200">
          <button className="w-full flex items-center justify-center gap-2 text-blue-600 hover:text-blue-700 font-medium">
            <span>查看全部 {hosts.length} 位向导</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
} 