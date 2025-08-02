'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Globe, User } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-surface shadow-soft sticky top-0 z-50">
      <div className="container-max">
        <div className="flex items-center justify-between h-16 px-4 md:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Globe className="h-8 w-8 text-primary-500" />
            <span className="text-2xl font-display font-bold text-gradient">
              EuroStay
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-text-primary hover:text-primary-500 transition-colors">
              首页
            </Link>
            <Link href="/ai-planner" className="text-text-primary hover:text-primary-500 transition-colors">
              AI规划
            </Link>
            <Link href="/itineraries" className="text-text-primary hover:text-primary-500 transition-colors">
              路线探索
            </Link>
            <Link href="/experiences" className="text-text-primary hover:text-primary-500 transition-colors">
              体验团
            </Link>
            <Link href="/work-exchange" className="text-text-primary hover:text-primary-500 transition-colors">
              换宿
            </Link>
            <Link href="/community" className="text-text-primary hover:text-primary-500 transition-colors">
              社区
            </Link>
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/login" className="btn-outline">
              登录
            </Link>
            <Link href="/register" className="btn-primary">
              注册
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-text-primary" />
            ) : (
              <Menu className="h-6 w-6 text-text-primary" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-surface border-t border-gray-200">
            <nav className="px-4 py-4 space-y-4">
              <Link href="/" className="block text-text-primary hover:text-primary-500 transition-colors">
                首页
              </Link>
              <Link href="/ai-planner" className="block text-text-primary hover:text-primary-500 transition-colors">
                AI规划
              </Link>
              <Link href="/itineraries" className="block text-text-primary hover:text-primary-500 transition-colors">
                路线探索
              </Link>
              <Link href="/experiences" className="block text-text-primary hover:text-primary-500 transition-colors">
                体验团
              </Link>
              <Link href="/work-exchange" className="block text-text-primary hover:text-primary-500 transition-colors">
                换宿
              </Link>
              <Link href="/community" className="block text-text-primary hover:text-primary-500 transition-colors">
                社区
              </Link>
              <div className="pt-4 border-t border-gray-200 space-y-2">
                <Link href="/login" className="block btn-outline text-center">
                  登录
                </Link>
                <Link href="/register" className="block btn-primary text-center">
                  注册
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
} 