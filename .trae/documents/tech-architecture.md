## 1. 架构设计

```mermaid
graph TD
    subgraph "前端层 (Next.js 14)"
        A["App Router (SSR/SSG)"]
        B["React Server Components"]
        C["Client Components (交互)"]
        D["Tailwind CSS 样式"]
        E["NextAuth 认证"]
    end
    
    subgraph "API 层 (Route Handlers)"
        F["/api/items 藏品接口"]
        G["/api/appraisals 鉴定接口"]
        H["/api/transactions 交易接口"]
        I["/api/experts 专家接口"]
        J["/api/forum 社区接口"]
        K["/api/auth 认证接口"]
    end
    
    subgraph "数据层"
        L["Prisma ORM"]
        M["PostgreSQL 数据库"]
    end
    
    subgraph "外部服务"
        N["云存储 (图片上传)"]
        O["模拟支付网关"]
    end
    
    A --> F & G & H & I & J & K
    C --> F & G & H & I & J & K
    F & G & H & I & J & K --> L
    L --> M
    F --> N
    G --> O
```

## 2. 技术描述

- **前端框架**: Next.js 14 (App Router) + React 18 + TypeScript
- **样式方案**: Tailwind CSS 3.x + CSS Variables
- **ORM**: Prisma 5.x
- **数据库**: PostgreSQL 15
- **认证**: NextAuth.js v5 (Credentials + Google OAuth)
- **状态管理**: React Context + useState/useReducer (轻量场景)
- **表单处理**: React Hook Form + Zod 验证
- **图片上传**: 本地模拟上传 + 云存储接口预留
- **图标库**: lucide-react
- **字体**: Noto Serif SC + Noto Sans SC (Google Fonts)

## 3. 路由定义

| 路由 | 页面类型 | 功能描述 |
|------|----------|----------|
| `/` | Server Component | 首页：精选藏品、热门专家、最新动态 |
| `/items` | Server Component | 藏品列表页 |
| `/items/new` | Client Component | 发布藏品页 |
| `/items/[id]` | Server + Client | 藏品详情页 |
| `/appraisal` | Server Component | 鉴定中心首页 |
| `/appraisal/request` | Client Component | 提交鉴定申请 |
| `/appraisal/[id]` | Server + Client | 鉴定详情/报告页 |
| `/appraisal/workspace` | Client Component | 鉴定师工作台 |
| `/market` | Server Component | 交易市场首页 |
| `/market/auction` | Server Component | 拍卖专场 |
| `/market/[id]` | Server + Client | 商品详情/购买页 |
| `/experts` | Server Component | 专家库列表 |
| `/experts/[id]` | Server + Client | 专家详情页 |
| `/wiki` | Server Component | 知识百科首页 |
| `/wiki/[category]` | Server Component | 分类知识列表 |
| `/wiki/article/[id]` | Server + Client | 文章详情页 |
| `/forum` | Server Component | 社区首页 |
| `/forum/new` | Client Component | 发布新帖 |
| `/forum/[id]` | Server + Client | 帖子详情页 |
| `/profile` | Server + Client | 个人中心首页 |
| `/profile/items` | Server Component | 我的藏品 |
| `/profile/appraisals` | Server Component | 我的鉴定 |
| `/profile/transactions` | Server Component | 我的交易 |
| `/login` | Client Component | 登录页 |
| `/register` | Client Component | 注册页 |

## 4. API 定义

### 类型定义

```typescript
// User
interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  phone?: string;
  role: 'USER' | 'EXPERT' | 'ADMIN';
  createdAt: Date;
  updatedAt: Date;
}

// Item (藏品)
interface Item {
  id: string;
  name: string;
  era: string;
  material: string;
  size: string;
  origin: string;
  description: string;
  images: string[];
  ownerId: string;
  owner: User;
  appraisalId?: string;
  appraisal?: Appraisal;
  isForSale: boolean;
  transactionId?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Expert (鉴定师)
interface Expert {
  id: string;
  userId: string;
  user: User;
  specialties: string[];
  bio: string;
  certificate: string;
  rating: number;
  appraisalCount: number;
  fee: number;
  isVerified: boolean;
  createdAt: Date;
}

// Appraisal (鉴定)
interface Appraisal {
  id: string;
  itemId: string;
  item: Item;
  applicantId: string;
  applicant: User;
  expertId: string;
  expert: Expert;
  status: 'PENDING' | 'PAID' | 'IN_PROGRESS' | 'COMPLETED' | 'REJECTED';
  authenticity: boolean;
  eraEstimate: string;
  valueEstimate: number;
  opinion: string;
  images: string[];
  description: string;
  fee: number;
  paymentId?: string;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Transaction (交易)
interface Transaction {
  id: string;
  itemId: string;
  item: Item;
  sellerId: string;
  seller: User;
  buyerId?: string;
  buyer?: User;
  type: 'FIXED' | 'AUCTION';
  price: number;
  currentBid?: number;
  endTime?: Date;
  status: 'LISTED' | 'SOLD' | 'EXPIRED' | 'CANCELLED';
  bids?: Bid[];
  createdAt: Date;
  updatedAt: Date;
}

interface Bid {
  id: string;
  transactionId: string;
  userId: string;
  amount: number;
  createdAt: Date;
}

// ForumPost (社区帖子)
interface ForumPost {
  id: string;
  title: string;
  content: string;
  images: string[];
  category: 'SHOW' | 'ASK' | 'SHARE';
  authorId: string;
  author: User;
  views: number;
  likes: number;
  comments: Comment[];
  createdAt: Date;
  updatedAt: Date;
}

interface Comment {
  id: string;
  postId: string;
  authorId: string;
  author: User;
  content: string;
  createdAt: Date;
}
```

### API 端点

| 方法 | 路径 | 功能 | 鉴权 |
|------|------|------|------|
| GET | `/api/items` | 获取藏品列表 | 否 |
| POST | `/api/items` | 发布藏品 | 是 |
| GET | `/api/items/[id]` | 获取藏品详情 | 否 |
| PUT | `/api/items/[id]` | 更新藏品 | 是 (所有者) |
| DELETE | `/api/items/[id]` | 删除藏品 | 是 (所有者) |
| POST | `/api/appraisals` | 提交鉴定申请 | 是 |
| GET | `/api/appraisals` | 获取鉴定列表 | 是 |
| GET | `/api/appraisals/[id]` | 获取鉴定详情 | 是 |
| PUT | `/api/appraisals/[id]` | 更新鉴定状态/报告 | 是 (鉴定师) |
| POST | `/api/appraisals/[id]/pay` | 支付鉴定费 | 是 |
| GET | `/api/experts` | 获取专家列表 | 否 |
| GET | `/api/experts/[id]` | 获取专家详情 | 否 |
| GET | `/api/transactions` | 获取交易列表 | 是 |
| POST | `/api/transactions` | 上架商品 | 是 |
| POST | `/api/transactions/[id]/bid` | 出价竞拍 | 是 |
| POST | `/api/transactions/[id]/buy` | 一口价购买 | 是 |
| GET | `/api/forum` | 获取帖子列表 | 否 |
| POST | `/api/forum` | 发布帖子 | 是 |
| GET | `/api/forum/[id]` | 获取帖子详情 | 否 |
| POST | `/api/forum/[id]/comment` | 发表评论 | 是 |
| POST | `/api/forum/[id]/like` | 点赞 | 是 |
| POST | `/api/upload` | 上传图片 | 是 |
| POST | `/api/auth/login` | 登录 | 否 |
| POST | `/api/auth/register` | 注册 | 否 |

## 5. 服务端架构

```mermaid
graph LR
    A["Route Handler (API Layer)"] --> B["Validation Layer (Zod)"]
    B --> C["Service Layer (业务逻辑)"]
    C --> D["Repository Layer (Prisma)"]
    D --> E["PostgreSQL"]
```

**层级职责：**
- **Route Handler**: 处理 HTTP 请求，解析参数，返回响应
- **Validation Layer**: 使用 Zod 进行输入验证
- **Service Layer**: 核心业务逻辑，事务处理
- **Repository Layer**: 封装数据库操作，使用 Prisma Client

## 6. 数据模型

### 6.1 ER 图

```mermaid
erDiagram
    USER ||--o{ ITEM : owns
    USER ||--o{ APPRAISAL : applies
    USER ||--o{ TRANSACTION : sells
    USER ||--o{ TRANSACTION : buys
    USER ||--o{ FORUM_POST : authors
    USER ||--o| EXPERT : becomes
    EXPERT ||--o{ APPRAISAL : conducts
    ITEM ||--o| APPRAISAL : has
    ITEM ||--o| TRANSACTION : listed_in
    APPRAISAL ||--o| TRANSACTION : enables
    TRANSACTION ||--o{ BID : receives
    FORUM_POST ||--o{ COMMENT : has
    
    USER {
        uuid id PK
        string email UK
        string name
        string avatar
        string role
        datetime created_at
    }
    
    ITEM {
        uuid id PK
        string name
        string era
        string material
        string size
        string origin
        text description
        text[] images
        uuid owner_id FK
        boolean is_for_sale
        datetime created_at
    }
    
    EXPERT {
        uuid id PK
        uuid user_id FK
        text[] specialties
        text bio
        decimal fee
        decimal rating
        int appraisal_count
        boolean is_verified
    }
    
    APPRAISAL {
        uuid id PK
        uuid item_id FK
        uuid applicant_id FK
        uuid expert_id FK
        string status
        boolean authenticity
        string era_estimate
        decimal value_estimate
        text opinion
        text[] images
        text description
        decimal fee
        datetime completed_at
    }
    
    TRANSACTION {
        uuid id PK
        uuid item_id FK
        uuid seller_id FK
        uuid buyer_id FK
        string type
        decimal price
        decimal current_bid
        datetime end_time
        string status
    }
    
    BID {
        uuid id PK
        uuid transaction_id FK
        uuid user_id FK
        decimal amount
        datetime created_at
    }
    
    FORUM_POST {
        uuid id PK
        string title
        text content
        text[] images
        string category
        uuid author_id FK
        int views
        int likes
    }
    
    COMMENT {
        uuid id PK
        uuid post_id FK
        uuid author_id FK
        text content
        datetime created_at
    }
```

### 6.2 Prisma Schema

```prisma
// schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum Role {
  USER
  EXPERT
  ADMIN
}

enum AppraisalStatus {
  PENDING
  PAID
  IN_PROGRESS
  COMPLETED
  REJECTED
}

enum TransactionType {
  FIXED
  AUCTION
}

enum TransactionStatus {
  LISTED
  SOLD
  EXPIRED
  CANCELLED
}

enum PostCategory {
  SHOW
  ASK
  SHARE
}

model User {
  id        String   @id @default(uuid())
  email     String   @unique
  name      String
  avatar    String?
  phone     String?
  password  String?
  role      Role     @default(USER)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  items       Item[]
  appraisals  Appraisal[] @relation("Applicant")
  selling     Transaction[] @relation("Seller")
  buying      Transaction[] @relation("Buyer")
  bids        Bid[]
  posts       ForumPost[]
  comments    Comment[]
  expert      Expert?
  
  @@map("users")
}

model Expert {
  id             String   @id @default(uuid())
  userId         String   @unique
  user           User     @relation(fields: [userId], references: [id])
  specialties    String[]
  bio            String
  certificate    String?
  fee            Decimal  @db.Decimal(10, 2)
  rating         Decimal  @db.Decimal(2, 1) @default(5.0)
  appraisalCount Int      @default(0)
  isVerified     Boolean  @default(false)
  createdAt      DateTime @default(now())
  
  appraisals Appraisal[]
  
  @@map("experts")
}

model Item {
  id          String   @id @default(uuid())
  name        String
  era         String
  material    String
  size        String
  origin      String
  description String   @db.Text
  images      String[]
  ownerId     String
  owner       User     @relation(fields: [ownerId], references: [id])
  isForSale   Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  appraisal   Appraisal?
  transaction Transaction?
  
  @@map("items")
}

model Appraisal {
  id            String           @id @default(uuid())
  itemId        String
  item          Item             @relation(fields: [itemId], references: [id])
  applicantId   String
  applicant     User             @relation("Applicant", fields: [applicantId], references: [id])
  expertId      String
  expert        Expert           @relation(fields: [expertId], references: [id])
  status        AppraisalStatus  @default(PENDING)
  authenticity  Boolean?
  eraEstimate   String?
  valueEstimate Decimal?         @db.Decimal(12, 2)
  opinion       String?          @db.Text
  images        String[]
  description   String           @db.Text
  fee           Decimal          @db.Decimal(10, 2)
  paymentId     String?
  completedAt   DateTime?
  createdAt     DateTime         @default(now())
  updatedAt     DateTime         @updatedAt
  
  @@map("appraisals")
}

model Transaction {
  id         String            @id @default(uuid())
  itemId     String            @unique
  item       Item              @relation(fields: [itemId], references: [id])
  sellerId   String
  seller     User              @relation("Seller", fields: [sellerId], references: [id])
  buyerId    String?
  buyer      User?             @relation("Buyer", fields: [buyerId], references: [id])
  type       TransactionType
  price      Decimal           @db.Decimal(12, 2)
  currentBid Decimal?          @db.Decimal(12, 2)
  endTime    DateTime?
  status     TransactionStatus @default(LISTED)
  createdAt  DateTime          @default(now())
  updatedAt  DateTime          @updatedAt
  
  bids Bid[]
  
  @@map("transactions")
}

model Bid {
  id            String   @id @default(uuid())
  transactionId String
  transaction   Transaction @relation(fields: [transactionId], references: [id])
  userId        String
  user          User     @relation(fields: [userId], references: [id])
  amount        Decimal  @db.Decimal(12, 2)
  createdAt     DateTime @default(now())
  
  @@map("bids")
}

model ForumPost {
  id        String       @id @default(uuid())
  title     String
  content   String       @db.Text
  images    String[]
  category  PostCategory
  authorId  String
  author    User         @relation(fields: [authorId], references: [id])
  views     Int          @default(0)
  likes     Int          @default(0)
  createdAt DateTime     @default(now())
  updatedAt DateTime     @updatedAt
  
  comments Comment[]
  
  @@map("forum_posts")
}

model Comment {
  id        String   @id @default(uuid())
  postId    String
  post      ForumPost @relation(fields: [postId], references: [id])
  authorId  String
  author    User     @relation(fields: [authorId], references: [id])
  content   String   @db.Text
  createdAt DateTime @default(now())
  
  @@map("comments")
}
```
