# OpenAPI Collector

一个用于收集和管理全球开放 API 的命令行工具。

## 功能特点

- 🔍 **搜索 API** - 按名称、描述或标签搜索
- 📋 **分类浏览** - 按类别、国家、认证方式等筛选
- ➕ **添加 API** - 交互式添加新的 API 到收藏
- 📊 **统计分析** - 查看收藏的统计信息
- 🎲 **随机发现** - 随机展示一个 API
- 📤 **导入导出** - 支持 JSON 格式的导入导出

## 安装

```bash
# 安装依赖
npm install

# 构建项目
npm run build

# 全局安装（可选）
npm link
```

## 初始化

首次使用需要初始化数据库：

```bash
node scripts/init.js
```

这将创建本地数据库并预置 111+ 个国外 Open API。

## 使用方法

### 查看所有命令
```bash
openapi --help
```

### 统计信息
```bash
openapi stats
```

### 列出所有 API
```bash
openapi list
openapi list --category AI
openapi list --country US --limit 20
```

### 搜索 API
```bash
openapi search chat
openapi search payment --category Finance
openapi search free --pricing free
```

### 分类浏览
```bash
openapi categories
```

### 随机发现
```bash
openapi random
openapi random --category AI
```

### 添加 API
```bash
# 交互式添加
openapi add

# 使用参数快速添加
openapi add --name "My API" --url "https://api.example.com" --category "Utility" --country US
```

### 导出/导入
```bash
# 导出所有 API
openapi export my-apis.json

# 导出特定类别
openapi export ai-apis.json --category AI

# 导入 API
openapi import my-apis.json
openapi import shared-apis.json --merge
```

## 预置类别

已收集的 API 涵盖以下类别：

- **AI** - ChatGPT, Claude, Gemini, Mistral 等
- **Finance** - Stripe, PayPal, Coinbase, Binance 等
- **Social** - Twitter, Discord, Slack, Reddit 等
- **Entertainment** - Spotify, YouTube, TMDB 等
- **Development** - GitHub, GitLab, npm, PyPI 等
- **Cloud** - AWS, GCP, Azure
- **Communication** - Twilio, SendGrid, Mailchimp
- **Maps** - Google Maps, Mapbox, HERE
- **Weather** - OpenWeatherMap, Met Office, NWS
- **Monitoring** - Datadog, New Relic, Sentry
- **Security** - Auth0, Okta, Cloudflare
- **E-commerce** - Shopify, WooCommerce, eBay
- **Travel** - Airbnb, Booking, Skyscanner
- **Education** - Khan Academy, Duolingo
- **News** - NY Times, Guardian, NewsAPI
- **Gaming** - Steam, IGDB, RAWG
- **Food** - Spoonacular, Edamam, Zomato
- 等等...

## 数据结构

每个 API 包含以下字段：

| 字段 | 说明 |
|------|------|
| id | 唯一标识符 |
| name | API 名称 |
| description | 描述 |
| url | API 端点 |
| category | 类别 |
| country | 所属国家 |
| auth | 认证类型 (none/apiKey/OAuth/OAuth2/Basic/JWT) |
| https | 是否支持 HTTPS |
| pricing | 定价模式 (free/freemium/paid/trial) |
| docs | 文档链接 |
| tags | 标签数组 |

## 开发

```bash
# 开发模式
npm run dev

# 构建
npm run build

# 测试
npm test
```

## 许可证

MIT
