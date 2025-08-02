# 设计系统规范

## 🎨 颜色系统

### 主色调
- **主色 (Primary)**: `#2C5F2D` - 深绿色，代表自然、可持续旅行
- **辅助色 (Secondary)**: `#8B4513` - 棕色，代表文化、历史感
- **强调色 (Accent)**: `#D4AF37` - 金色，代表奢华、品质

### 背景色
- **主背景 (Background)**: `#F8F6F1` - 米白色，温暖舒适
- **卡片背景 (Card Background)**: `#FFFFFF` - 纯白色
- **次要背景 (Secondary Background)**: `#F5F5F5` - 浅灰色

### 文字色
- **主文字 (Primary Text)**: `#2C2C2C` - 深灰色，主要文字
- **次要文字 (Secondary Text)**: `#666666` - 中灰色，说明文字
- **辅助文字 (Tertiary Text)**: `#999999` - 浅灰色，标签文字
- **反白文字 (Inverse Text)**: `#FFFFFF` - 白色，深色背景

### 状态色
- **成功 (Success)**: `#28A745` - 绿色
- **警告 (Warning)**: `#FFC107` - 黄色
- **错误 (Error)**: `#DC3545` - 红色
- **信息 (Info)**: `#17A2B8` - 蓝色

### 渐变
- **主渐变**: `linear-gradient(135deg, #2C5F2D 0%, #8B4513 100%)`
- **卡片渐变**: `linear-gradient(180deg, #FFFFFF 0%, #F8F6F1 100%)`
- **按钮渐变**: `linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)`

---

## 📝 字体系统

### 字体族
- **标题字体**: `Playfair Display` (Serif)
- **正文字体**: `Inter` (Sans-serif)
- **等宽字体**: `JetBrains Mono` (代码、价格)

### 字体大小
```css
/* 标题 */
h1: 48px / 56px (3rem / 3.5rem)
h2: 36px / 44px (2.25rem / 2.75rem)
h3: 28px / 36px (1.75rem / 2.25rem)
h4: 24px / 32px (1.5rem / 2rem)
h5: 20px / 28px (1.25rem / 1.75rem)
h6: 18px / 26px (1.125rem / 1.625rem)

/* 正文 */
body: 16px / 24px (1rem / 1.5rem)
small: 14px / 20px (0.875rem / 1.25rem)
caption: 12px / 16px (0.75rem / 1rem)
```

### 字体权重
- **Light**: 300
- **Regular**: 400
- **Medium**: 500
- **SemiBold**: 600
- **Bold**: 700
- **ExtraBold**: 800

---

## 📏 间距系统

### 基础单位
- **基础间距**: 8px (0.5rem)

### 间距值
```css
/* 小间距 */
xs: 4px (0.25rem)
sm: 8px (0.5rem)
md: 16px (1rem)
lg: 24px (1.5rem)
xl: 32px (2rem)
xxl: 48px (3rem)
xxxl: 64px (4rem)
```

### 组件间距
- **卡片内边距**: 24px
- **按钮内边距**: 12px 24px
- **输入框内边距**: 12px 16px
- **页面边距**: 16px (移动端), 32px (桌面端)

---

## 🔲 圆角系统

### 圆角值
```css
/* 小圆角 */
xs: 2px (0.125rem) - 标签、徽章
sm: 4px (0.25rem) - 按钮、输入框
md: 8px (0.5rem) - 卡片、模态框
lg: 16px (1rem) - 大卡片、页面容器
xl: 24px (1.5rem) - 特殊设计元素
```

### 应用场景
- **按钮**: 4px
- **输入框**: 4px
- **卡片**: 8px
- **模态框**: 8px
- **头像**: 50% (圆形)

---

## 📱 响应式断点

### 断点定义
```css
/* 移动端优先 */
xs: 0px - 575px (手机)
sm: 576px - 767px (大手机)
md: 768px - 991px (平板)
lg: 992px - 1199px (小桌面)
xl: 1200px - 1399px (桌面)
xxl: 1400px+ (大桌面)
```

### 容器宽度
```css
/* 容器最大宽度 */
xs: 100%
sm: 540px
md: 720px
lg: 960px
xl: 1140px
xxl: 1320px
```

---

## 🎯 组件规范

### 按钮 (Button)
```css
/* 主要按钮 */
.btn-primary {
  background: linear-gradient(135deg, #D4AF37 0%, #B8860B 100%);
  color: #FFFFFF;
  padding: 12px 24px;
  border-radius: 4px;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

/* 次要按钮 */
.btn-secondary {
  background: transparent;
  color: #2C5F2D;
  padding: 12px 24px;
  border-radius: 4px;
  font-weight: 500;
  border: 2px solid #2C5F2D;
  cursor: pointer;
  transition: all 0.3s ease;
}
```

### 卡片 (Card)
```css
.card {
  background: #FFFFFF;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.3s ease;
}

.card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}
```

### 输入框 (Input)
```css
.input {
  background: #FFFFFF;
  border: 1px solid #E0E0E0;
  border-radius: 4px;
  padding: 12px 16px;
  font-size: 16px;
  transition: border-color 0.3s ease;
}

.input:focus {
  border-color: #2C5F2D;
  outline: none;
  box-shadow: 0 0 0 3px rgba(44, 95, 45, 0.1);
}
```

### 标签 (Tag)
```css
.tag {
  background: #F8F6F1;
  color: #2C5F2D;
  padding: 4px 8px;
  border-radius: 2px;
  font-size: 12px;
  font-weight: 500;
}
```

---

## 🎨 图标系统

### 图标风格
- **线性图标**: 2px 描边
- **圆角**: 2px
- **颜色**: 继承文字颜色
- **大小**: 16px, 20px, 24px, 32px

### 常用图标
- 🗺️ 地图/路线
- 🎭 体验团
- 🏡 换宿
- 🧠 AI助手
- 📍 位置
- ⏰ 时间
- 💰 价格
- 👥 人数
- 🍽️ 餐饮
- 🎨 艺术
- 🍷 美食
- 🏰 文化

---

## 🌟 动画效果

### 过渡时间
```css
/* 快速 */
fast: 0.15s
/* 标准 */
normal: 0.3s
/* 慢速 */
slow: 0.5s
```

### 缓动函数
```css
/* 标准缓动 */
ease: cubic-bezier(0.25, 0.46, 0.45, 0.94)
/* 弹性缓动 */
bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55)
/* 线性 */
linear: linear
```

### 常用动画
```css
/* 淡入 */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* 滑入 */
@keyframes slideIn {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* 缩放 */
@keyframes scaleIn {
  from { transform: scale(0.9); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
```

---

## 📐 布局网格

### 网格系统
```css
/* 12列网格 */
.grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 24px;
}

/* 响应式列数 */
.col-12 { grid-column: span 12; }
.col-6 { grid-column: span 6; }
.col-4 { grid-column: span 4; }
.col-3 { grid-column: span 3; }

/* 移动端适配 */
@media (max-width: 768px) {
  .col-6, .col-4, .col-3 {
    grid-column: span 12;
  }
}
```

### Flexbox 布局
```css
/* 水平居中 */
.flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

/* 垂直居中 */
.flex-center-vertical {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

/* 两端对齐 */
.flex-between {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
```

---

## 🎯 无障碍设计

### 颜色对比度
- **正常文字**: 至少 4.5:1
- **大文字**: 至少 3:1
- **UI元素**: 至少 3:1

### 焦点状态
```css
/* 焦点样式 */
:focus {
  outline: 2px solid #2C5F2D;
  outline-offset: 2px;
}

/* 跳过链接 */
.skip-link {
  position: absolute;
  top: -40px;
  left: 6px;
  background: #2C5F2D;
  color: #FFFFFF;
  padding: 8px;
  text-decoration: none;
  border-radius: 4px;
}

.skip-link:focus {
  top: 6px;
}
```

### 语义化标签
- 使用正确的HTML标签
- 提供alt文本
- 使用ARIA标签
- 键盘导航支持

---

## 📱 移动端优化

### 触摸目标
- **最小尺寸**: 44px × 44px
- **间距**: 至少 8px
- **按钮高度**: 48px

### 字体大小
- **最小字体**: 16px (避免缩放)
- **行高**: 1.5倍字体大小
- **段落间距**: 1.5倍行高

### 手势支持
- 滑动导航
- 捏合缩放
- 长按菜单
- 下拉刷新

---

## 🎨 品牌应用

### Logo使用
- **最小尺寸**: 32px
- **安全区域**: 周围留白至少等于logo高度
- **背景**: 浅色背景使用深色logo，深色背景使用白色logo

### 品牌元素
- **装饰线条**: 使用主色渐变
- **背景图案**: 欧洲文化元素，低透明度
- **分割线**: 1px，颜色 #E0E0E0

### 视觉层次
1. **主要信息**: 大标题，主色
2. **次要信息**: 中等标题，辅助色
3. **辅助信息**: 小标题，文字色
4. **装饰元素**: 图标，标签色 