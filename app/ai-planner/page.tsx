'use client'

import { useState } from 'react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import { ChevronRight, Brain, MapPin, Calendar, Euro, Users, Home, Car, Train, Plane, Bus } from 'lucide-react'

export default function AIPlannerPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    country: '',
    days: 7,
    startDate: '',
    budget: 2000,
    travelStyle: [],
    accommodation: '',
    transportation: '',
    workExchange: false,
    skills: [],
    workExchangeDuration: 2,
    localExperiences: false,
    interests: [],
    groupSize: ''
  })

  const travelStyles = [
    { id: 'culture', label: '文化探索', description: '博物馆、历史古迹、当地文化' },
    { id: 'nature', label: '自然风光', description: '山川湖泊、国家公园、户外活动' },
    { id: 'food', label: '美食之旅', description: '当地美食、烹饪课程、美食市场' },
    { id: 'art', label: '艺术之旅', description: '美术馆、艺术工坊、创意体验' },
    { id: 'history', label: '历史古迹', description: '城堡、教堂、考古遗址' },
    { id: 'shopping', label: '购物血拼', description: '设计师店、古董市场、手工艺品' }
  ]

  const accommodationOptions = [
    { id: 'hotel', label: '酒店', description: '舒适便利的酒店住宿' },
    { id: 'homestay', label: '民宿', description: '温馨的当地民宿体验' },
    { id: 'workexchange', label: '换宿', description: '用技能换住宿的深度体验' },
    { id: 'mixed', label: '混合', description: '多种住宿方式结合' }
  ]

  const transportationOptions = [
    { id: 'train', label: '火车', description: '欧洲铁路通票，环保便捷' },
    { id: 'plane', label: '飞机', description: '快速到达，适合远距离' },
    { id: 'car', label: '自驾', description: '自由灵活，探索小众景点' },
    { id: 'bus', label: '巴士', description: '经济实惠，体验当地生活' }
  ]

  const skills = [
    { id: 'language', label: '语言教学', description: '英语、中文或其他语言教学' },
    { id: 'gardening', label: '园艺', description: '花园维护、植物护理' },
    { id: 'cooking', label: '烹饪', description: '协助烹饪、餐厅工作' },
    { id: 'animals', label: '动物照顾', description: '宠物护理、农场动物' },
    { id: 'construction', label: '建筑维修', description: '房屋维护、装修工作' },
    { id: 'other', label: '其他', description: '其他技能，请详细说明' }
  ]

  const interests = [
    { id: 'cooking', label: '烹饪', description: '当地美食制作、葡萄酒品鉴' },
    { id: 'art', label: '艺术', description: '绘画、雕塑、手工艺制作' },
    { id: 'outdoor', label: '户外', description: '徒步、骑行、水上运动' },
    { id: 'history', label: '历史', description: '历史导览、考古体验' },
    { id: 'music', label: '音乐', description: '音乐会、乐器制作' },
    { id: 'crafts', label: '手工艺', description: '传统工艺、DIY体验' }
  ]

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleMultiSelect = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field as keyof typeof prev].includes(value)
        ? (prev[field as keyof typeof prev] as string[]).filter(item => item !== value)
        : [...(prev[field as keyof typeof prev] as string[]), value]
    }))
  }

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const generateItinerary = () => {
    // 这里会调用AI API生成行程
    console.log('生成行程:', formData)
    alert('AI正在为您生成专属行程...')
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-500 to-secondary-500 text-white">
        <div className="container-max section-padding">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <Brain className="h-16 w-16" />
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              🧠 AI旅行规划助手
            </h1>
            <p className="text-xl text-primary-100">
              让AI为你定制专属欧洲旅行计划，智能匹配换宿和体验团
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="section-padding">
        <div className="container-max max-w-4xl mx-auto">
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  step <= currentStep 
                    ? 'bg-primary-500 text-white' 
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {step}
                </div>
                {step < 4 && (
                  <ChevronRight className={`w-6 h-6 mx-2 ${
                    step < currentStep ? 'text-primary-500' : 'text-gray-300'
                  }`} />
                )}
              </div>
            ))}
          </div>

          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <div className="card">
              <h2 className="text-2xl font-display font-bold mb-6">📝 第一步：基本信息</h2>
              <p className="text-text-secondary mb-6">告诉我们你的基本旅行需求</p>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">目的地国家</label>
                  <select 
                    className="input"
                    value={formData.country}
                    onChange={(e) => handleInputChange('country', e.target.value)}
                  >
                    <option value="">选择你想去的国家</option>
                    <option value="france">法国</option>
                    <option value="italy">意大利</option>
                    <option value="spain">西班牙</option>
                    <option value="germany">德国</option>
                    <option value="switzerland">瑞士</option>
                    <option value="netherlands">荷兰</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">旅行天数: {formData.days}天</label>
                  <input 
                    type="range" 
                    min="3" 
                    max="30" 
                    value={formData.days}
                    onChange={(e) => handleInputChange('days', parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">出发时间</label>
                  <input 
                    type="date" 
                    className="input"
                    value={formData.startDate}
                    onChange={(e) => handleInputChange('startDate', e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">预算范围: €{formData.budget}</label>
                  <input 
                    type="range" 
                    min="500" 
                    max="5000" 
                    step="100"
                    value={formData.budget}
                    onChange={(e) => handleInputChange('budget', parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>

              <div className="flex justify-end mt-8">
                <button onClick={nextStep} className="btn-primary">
                  下一步
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Travel Preferences */}
          {currentStep === 2 && (
            <div className="card">
              <h2 className="text-2xl font-display font-bold mb-6">🎨 第二步：旅行偏好</h2>
              <p className="text-text-secondary mb-6">选择你喜欢的旅行风格和方式</p>
              
              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-medium mb-4">旅行风格</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {travelStyles.map((style) => (
                      <label key={style.id} className="flex items-start space-x-3 cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={formData.travelStyle.includes(style.id)}
                          onChange={() => handleMultiSelect('travelStyle', style.id)}
                          className="mt-1"
                        />
                        <div>
                          <div className="font-medium">{style.label}</div>
                          <div className="text-sm text-text-secondary">{style.description}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-4">住宿偏好</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {accommodationOptions.map((option) => (
                      <label key={option.id} className="flex items-start space-x-3 cursor-pointer">
                        <input 
                          type="radio" 
                          name="accommodation"
                          checked={formData.accommodation === option.id}
                          onChange={() => handleInputChange('accommodation', option.id)}
                          className="mt-1"
                        />
                        <div>
                          <div className="font-medium">{option.label}</div>
                          <div className="text-sm text-text-secondary">{option.description}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-4">交通方式</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {transportationOptions.map((option) => (
                      <label key={option.id} className="flex items-start space-x-3 cursor-pointer">
                        <input 
                          type="radio" 
                          name="transportation"
                          checked={formData.transportation === option.id}
                          onChange={() => handleInputChange('transportation', option.id)}
                          className="mt-1"
                        />
                        <div>
                          <div className="font-medium">{option.label}</div>
                          <div className="text-sm text-text-secondary">{option.description}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-between mt-8">
                <button onClick={prevStep} className="btn-outline">
                  上一步
                </button>
                <button onClick={nextStep} className="btn-primary">
                  下一步
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Work Exchange Preferences */}
          {currentStep === 3 && (
            <div className="card">
              <h2 className="text-2xl font-display font-bold mb-6">🏡 第三步：换宿偏好（可选）</h2>
              <p className="text-text-secondary mb-6">如果你想体验换宿，告诉我们你的技能和偏好</p>
              
              <div className="space-y-6">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={formData.workExchange}
                    onChange={(e) => handleInputChange('workExchange', e.target.checked)}
                  />
                  <span className="font-medium">我想体验换宿</span>
                </label>

                {formData.workExchange && (
                  <>
                    <div>
                      <label className="block text-sm font-medium mb-4">技能</label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {skills.map((skill) => (
                          <label key={skill.id} className="flex items-start space-x-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={formData.skills.includes(skill.id)}
                              onChange={() => handleMultiSelect('skills', skill.id)}
                              className="mt-1"
                            />
                            <div>
                              <div className="font-medium">{skill.label}</div>
                              <div className="text-sm text-text-secondary">{skill.description}</div>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">换宿时长: {formData.workExchangeDuration}周</label>
                      <input 
                        type="range" 
                        min="1" 
                        max="30" 
                        value={formData.workExchangeDuration}
                        onChange={(e) => handleInputChange('workExchangeDuration', parseInt(e.target.value))}
                        className="w-full"
                      />
                    </div>
                  </>
                )}
              </div>

              <div className="flex justify-between mt-8">
                <button onClick={prevStep} className="btn-outline">
                  上一步
                </button>
                <button onClick={nextStep} className="btn-primary">
                  下一步
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Local Experiences */}
          {currentStep === 4 && (
            <div className="card">
              <h2 className="text-2xl font-display font-bold mb-6">🎭 第四步：体验团偏好（可选）</h2>
              <p className="text-text-secondary mb-6">选择你感兴趣的本地体验活动</p>
              
              <div className="space-y-6">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={formData.localExperiences}
                    onChange={(e) => handleInputChange('localExperiences', e.target.checked)}
                  />
                  <span className="font-medium">我想参加本地体验团</span>
                </label>

                {formData.localExperiences && (
                  <>
                    <div>
                      <label className="block text-sm font-medium mb-4">兴趣</label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {interests.map((interest) => (
                          <label key={interest.id} className="flex items-start space-x-3 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={formData.interests.includes(interest.id)}
                              onChange={() => handleMultiSelect('interests', interest.id)}
                              className="mt-1"
                            />
                            <div>
                              <div className="font-medium">{interest.label}</div>
                              <div className="text-sm text-text-secondary">{interest.description}</div>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-4">团组大小</label>
                      <div className="space-y-2">
                        {[
                          { id: 'small', label: '小团（2-6人）' },
                          { id: 'large', label: '大团（7-15人）' },
                          { id: 'any', label: '不限' }
                        ].map((option) => (
                          <label key={option.id} className="flex items-center space-x-3 cursor-pointer">
                            <input 
                              type="radio" 
                              name="groupSize"
                              checked={formData.groupSize === option.id}
                              onChange={() => handleInputChange('groupSize', option.id)}
                            />
                            <span>{option.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="flex justify-between mt-8">
                <button onClick={prevStep} className="btn-outline">
                  上一步
                </button>
                <button onClick={generateItinerary} className="btn-primary">
                  生成我的专属行程
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Alternative Input */}
      <section className="section-padding bg-surface-secondary">
        <div className="container-max max-w-4xl mx-auto">
          <div className="card">
            <h2 className="text-2xl font-display font-bold mb-6">💡 或者，直接告诉我你的想法</h2>
            <p className="text-text-secondary mb-6">用自然语言描述你的旅行需求，AI会为你定制专属方案</p>
            
            <div className="space-y-4">
              <textarea 
                className="input h-32 resize-none"
                placeholder="我想在意大利待两周，喜欢艺术和美食，预算3000欧，想体验换宿"
              />
              <button className="btn-primary">
                开始对话
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
} 