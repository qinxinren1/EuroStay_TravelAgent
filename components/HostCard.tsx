'use client';

import React from 'react';
import { 
  Star, 
  MapPin, 
  Globe, 
  Award, 
  MessageCircle,
  Calendar,
  Clock,
  Euro,
  Heart,
  Share2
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
  availability: string;
  matchScore?: number;
}

interface HostCardProps {
  host: Host;
  variant?: 'default' | 'compact' | 'featured';
  showActions?: boolean;
  onContact?: (hostId: string) => void;
  onViewDetails?: (hostId: string) => void;
  onLike?: (hostId: string) => void;
  onShare?: (hostId: string) => void;
  isLiked?: boolean;
}

export default function HostCard({ 
  host, 
  variant = 'default',
  showActions = true,
  onContact,
  onViewDetails,
  onLike,
  onShare,
  isLiked = false
}: HostCardProps) {
  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100';
    if (score >= 80) return 'text-blue-600 bg-blue-100';
    if (score >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-gray-600 bg-gray-100';
  };

  if (variant === 'compact') {
    return (
      <div className="bg-white rounded-lg p-4 border border-gray-200 hover:border-blue-300 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
            {host.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-sm truncate">{host.name}</h3>
              {host.verified && (
                <Award className="w-3 h-3 text-blue-600 flex-shrink-0" />
              )}
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-600 mb-1">
              <MapPin className="w-3 h-3" />
              <span className="truncate">{host.location}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <Star className="w-3 h-3 text-yellow-500 fill-current" />
              <span>{host.rating}</span>
              <span>({host.reviewCount})</span>
            </div>
          </div>
          {host.matchScore && (
            <div className={`px-2 py-1 rounded-full text-xs font-medium ${getMatchScoreColor(host.matchScore)}`}>
              {host.matchScore}%
            </div>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'featured') {
    return (
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-blue-200">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
            {host.name.charAt(0)}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-lg font-bold">{host.name}</h3>
              {host.verified && (
                <Award className="w-5 h-5 text-blue-600" />
              )}
              <span className="px-2 py-1 bg-blue-600 text-white text-xs rounded-full font-medium">
                推荐向导
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
              <MapPin className="w-4 h-4" />
              <span>{host.location}</span>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="font-semibold">{host.rating}</span>
                <span className="text-gray-600">({host.reviewCount})</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{host.experience}年经验</span>
              </div>
            </div>
          </div>
        </div>

        <p className="text-gray-700 mb-4 line-clamp-2">{host.bio}</p>

        <div className="flex flex-wrap gap-1 mb-4">
          {host.specialties.slice(0, 3).map((specialty) => (
            <span key={specialty} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
              {specialty}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Globe className="w-4 h-4" />
            <span>{host.languages.join(', ')}</span>
          </div>
          <div className="flex gap-2">
            {showActions && onContact && (
              <button 
                onClick={() => onContact(host.id)}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>联系</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
            {host.name.charAt(0)}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-semibold">{host.name}</h3>
              {host.verified && (
                <Award className="w-4 h-4 text-blue-600" />
              )}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
              <MapPin className="w-4 h-4" />
              <span>{host.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span className="font-medium">{host.rating}</span>
              <span className="text-gray-600">({host.reviewCount})</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {showActions && onLike && (
              <button
                onClick={() => onLike(host.id)}
                className={`p-2 rounded-full transition-colors ${
                  isLiked
                    ? 'text-red-500 bg-red-50'
                    : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                }`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              </button>
            )}
            {showActions && onShare && (
              <button
                onClick={() => onShare(host.id)}
                className="p-2 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Bio */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{host.bio}</p>

        {/* Specialties */}
        <div className="flex flex-wrap gap-1 mb-4">
          {host.specialties.slice(0, 3).map((specialty) => (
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

        {/* Stats Grid */}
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

        {/* Match Score */}
        {host.matchScore && (
          <div className="mb-4">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getMatchScoreColor(host.matchScore)}`}>
              <span>匹配度</span>
              <span>{host.matchScore}%</span>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        {showActions && (
          <div className="flex gap-2">
            {onContact && (
              <button 
                onClick={() => onContact(host.id)}
                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>联系向导</span>
              </button>
            )}
            {onViewDetails && (
              <button 
                onClick={() => onViewDetails(host.id)}
                className="px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:border-gray-400 transition-colors text-sm"
              >
                查看详情
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
} 