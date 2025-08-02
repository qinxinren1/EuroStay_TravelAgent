'use client'

import React from 'react'
import Link from 'next/link'
import { Globe, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-primary-500 text-white">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Globe className="h-8 w-8" />
              <span className="text-2xl font-display font-bold">EuroStay</span>
            </div>
            <p className="text-primary-100 mb-4 max-w-md">
              探索欧洲的另一种方式，AI定制 + 换宿体验 + 本地深度游，让每一次旅行都独一无二。
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span className="text-primary-100">contact@eurostay.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span className="text-primary-100">+86 400-123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span className="text-primary-100">上海市浦东新区</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">快速链接</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-primary-100 hover:text-white transition-colors">
                  首页
                </Link>
              </li>
              <li>
                <Link href="/ai-planner" className="text-primary-100 hover:text-white transition-colors">
                  AI旅行助手
                </Link>
              </li>
              <li>
                <Link href="/itineraries" className="text-primary-100 hover:text-white transition-colors">
                  路线探索
                </Link>
              </li>
              <li>
                <Link href="/experiences" className="text-primary-100 hover:text-white transition-colors">
                  体验团
                </Link>
              </li>
              <li>
                <Link href="/work-exchange" className="text-primary-100 hover:text-white transition-colors">
                  换宿体验
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">支持</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/help" className="text-primary-100 hover:text-white transition-colors">
                  帮助中心
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-primary-100 hover:text-white transition-colors">
                  联系我们
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-primary-100 hover:text-white transition-colors">
                  关于我们
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-primary-100 hover:text-white transition-colors">
                  隐私政策
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-primary-100 hover:text-white transition-colors">
                  服务条款
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-400 mt-8 pt-8 text-center">
          <p className="text-primary-100">
            © 2024 EuroStay. 保留所有权利。
          </p>
        </div>
      </div>
    </footer>
  )
} 