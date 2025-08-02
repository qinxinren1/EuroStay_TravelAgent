import React, { ReactNode } from 'react'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'EuroStay - 欧洲深度旅行 + AI攻略助手 + 换宿 + 体验团',
  description: '探索欧洲的另一种方式，AI定制 + 换宿体验 + 本地深度游，让每一次旅行都独一无二',
  keywords: '欧洲旅行,AI旅行规划,换宿体验,本地体验团,深度游',
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
} 