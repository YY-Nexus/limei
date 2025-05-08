// 模拟商品数据服务
// 在实际应用中，这些数据会从API获取

export interface Product {
  id: string
  name: string
  category: string
  price: number
  originalPrice?: number
  imageUrl: string
  description: string
  isNew: boolean
  isBestseller: boolean
  rating: number
  reviewCount: number
  stock: number
  features: string[]
  specifications: Record<string, string>
}

export interface Review {
  id: string
  userId: string
  userName: string
  userAvatar: string
  rating: number
  date: string
  content: string
  likes: number
  isVerifiedPurchase: boolean
}

// 模拟产品数据
const products: Product[] = [
  {
    id: "1",
    name: "河图洛书丝巾",
    category: "服饰",
    price: 299,
    originalPrice: 399,
    imageUrl: "/flowing-silk-scarf.png",
    description:
      "以河图洛书为设计灵感的高级丝巾，采用100%桑蚕丝材质，手工卷边工艺。图案融合传统与现代设计元素，既可作为时尚配饰，也是传统文化的艺术品。",
    isNew: true,
    isBestseller: false,
    rating: 4.8,
    reviewCount: 24,
    stock: 50,
    features: [
      "100%桑蚕丝材质",
      "手工卷边工艺",
      "河图洛书图案设计",
      "尺寸：90cm×90cm",
      "附赠精美礼盒包装",
      "可作为围巾、头巾或装饰品使用",
    ],
    specifications: {
      材质: "100%桑蚕丝",
      尺寸: "90cm×90cm",
      重量: "约50g",
      产地: "苏州",
      工艺: "手工卷边",
      洗涤说明: "干洗或手洗，不可机洗",
      包装: "精美礼盒",
    },
  },
  {
    id: "2",
    name: "梅花意象茶具套装",
    category: "家居",
    price: 688,
    imageUrl: "/placeholder.svg?height=300&width=300",
    description:
      "灵感源自梅花的茶具套装，包含茶壶、茶杯、茶盘等组件。采用高级陶瓷材质，手工绘制梅花图案，每一件都是独特的艺术品。适合品茗赏梅，体验传统茶道文化。",
    isNew: false,
    isBestseller: true,
    rating: 4.9,
    reviewCount: 56,
    stock: 30,
    features: [
      "高级陶瓷材质",
      "手工绘制梅花图案",
      "套装包含：1壶4杯1盘",
      "茶壶容量：400ml",
      "茶杯容量：50ml",
      "附赠精美木质收纳盒",
      "适合泡乌龙茶、白茶等多种茶类",
    ],
    specifications: {
      材质: "高级陶瓷",
      套装组成: "1壶4杯1盘",
      茶壶容量: "400ml",
      茶杯容量: "50ml",
      茶盘尺寸: "30cm×20cm",
      产地: "景德镇",
      工艺: "手工绘制",
      包装: "木质收纳盒",
    },
  },
  {
    id: "3",
    name: "李氏家族文化书签",
    category: "文具",
    price: 58,
    originalPrice: 68,
    imageUrl: "/placeholder.svg?height=300&width=300",
    description:
      "以李氏家族文化为主题的金属书签套装，包含5种不同设计。每个书签都刻有李氏家族的代表性符号和诗词，是阅读与收藏的理想伴侣。",
    isNew: false,
    isBestseller: false,
    rating: 4.5,
    reviewCount: 18,
    stock: 100,
    features: [
      "优质金属材质",
      "激光雕刻工艺",
      "套装包含5种不同设计",
      "每个书签长度：12cm",
      "附赠精美绒布袋",
      "适合日常阅读使用或收藏",
    ],
    specifications: {
      材质: "不锈钢",
      尺寸: "12cm×3cm",
      重量: "约15g/个",
      套装数量: "5个",
      产地: "洛阳",
      工艺: "激光雕刻",
      包装: "绒布袋",
    },
  },
  {
    id: "4",
    name: "河洛文化挂画",
    category: "艺术",
    price: 1280,
    imageUrl: "/abstract-geometric-wall-art.png",
    description:
      "由著名艺术家创作的河洛文化主题挂画，采用传统水墨与现代艺术相结合的表现手法。高品质印刷，附带精美画框，适合家居、办公室装饰，彰显文化品味。",
    isNew: true,
    isBestseller: true,
    rating: 4.7,
    reviewCount: 32,
    stock: 15,
    features: [
      "著名艺术家原创设计",
      "传统水墨与现代艺术结合",
      "高品质微喷印刷",
      "实木画框",
      "尺寸：60cm×90cm",
      "附赠安装配件",
      "限量发行，附带编号证书",
    ],
    specifications: {
      尺寸: "60cm×90cm",
      材质: "优质艺术纸",
      画框: "实木框",
      印刷工艺: "微喷",
      产地: "北京",
      包装: "防震泡沫包装",
      附件: "安装配件、编号证书",
    },
  },
  {
    id: "5",
    name: "梅花三弄古琴音乐盒",
    category: "音乐",
    price: 498,
    imageUrl: "/placeholder.svg?height=300&width=300",
    description:
      "精致的木质音乐盒，内置《梅花三弄》古琴曲。盒盖采用梅花浮雕设计，开启时有梅花造型随音乐旋转。集音乐、艺术与传统文化于一体的精美礼品。",
    isNew: false,
    isBestseller: true,
    rating: 4.6,
    reviewCount: 45,
    stock: 40,
    features: [
      "优质红木材质",
      "内置《梅花三弄》古琴曲",
      "盒盖梅花浮雕设计",
      "开启时梅花造型旋转",
      "尺寸：15cm×10cm×8cm",
      "手工打磨工艺",
      "附赠精美礼盒",
    ],
    specifications: {
      材质: "红木",
      尺寸: "15cm×10cm×8cm",
      重量: "约500g",
      音乐: "《梅花三弄》古琴曲",
      机芯: "进口机芯",
      产地: "苏州",
      工艺: "手工打磨",
      包装: "精美礼盒",
    },
  },
  {
    id: "6",
    name: "木子木每T恤",
    category: "服饰",
    price: 158,
    imageUrl: "/plain-white-tshirt.png",
    description:
      '采用优质棉质面料的文化主题T恤，正面印有"木子木每"书法字样及梅花图案。简约而不失文化内涵，适合日常穿着，展现文化自信。',
    isNew: false,
    isBestseller: false,
    rating: 4.3,
    reviewCount: 27,
    stock: 80,
    features: [
      "100%优质棉质面料",
      "书法字体印花",
      "梅花图案设计",
      "多种尺码可选",
      "舒适透气",
      "机洗不褪色",
      "适合日常休闲穿着",
    ],
    specifications: {
      材质: "100%棉",
      尺码: "S/M/L/XL/XXL",
      印花工艺: "丝网印刷",
      洗涤说明: "机洗冷水，不可漂白",
      产地: "杭州",
      款式: "圆领短袖",
      季节: "春夏秋",
    },
  },
]

// 模拟评论数据
const reviews: Record<string, Review[]> = {
  "1": [
    {
      id: "review-1-1",
      userId: "user-1",
      userName: "李文雅",
      userAvatar: "/diverse-avatars.png",
      rating: 5,
      date: "2023-10-15T08:30:00Z",
      content:
        "丝巾质量非常好，手感柔软顺滑，图案设计也很精美，河图洛书的元素融入得恰到好处。收到后就迫不及待地戴上了，朋友们都很喜欢，问我在哪里买的。包装也很精致，很适合送礼。",
      likes: 12,
      isVerifiedPurchase: true,
    },
    {
      id: "review-1-2",
      userId: "user-2",
      userName: "张文化",
      userAvatar: "/diverse-group-avatars.png",
      rating: 4,
      date: "2023-09-28T14:20:00Z",
      content:
        "丝巾的设计很有文化内涵，作为一个传统文化爱好者，我很欣赏这种将传统元素与现代设计结合的方式。唯一的小缺点是价格稍高，但考虑到是纯手工制作，还是值得的。",
      likes: 8,
      isVerifiedPurchase: true,
    },
    {
      id: "review-1-3",
      userId: "user-3",
      userName: "王艺术",
      userAvatar: "/diverse-group-avatars.png",
      rating: 5,
      date: "2023-11-05T19:45:00Z",
      content:
        "这条丝巾太美了！颜色鲜艳但不俗气，图案精致有深度。我是学设计的，对这种将传统文化符号现代化的尝试特别感兴趣。已经是我第二次购买了，上次买来送给妈妈，这次是给自己的。强烈推荐！",
      likes: 15,
      isVerifiedPurchase: true,
    },
  ],
  // 其他产品的评论...
}

// 获取所有产品
export function getAllProducts(): Product[] {
  return products
}

// 根据ID获取产品
export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}

// 获取相关产品（同类别的其他产品）
export function getRelatedProducts(category: string, excludeId: string): Product[] {
  return products.filter((product) => product.category === category && product.id !== excludeId).slice(0, 4)
}

// 获取产品评论
export function getProductReviews(productId: string): Review[] {
  return reviews[productId] || []
}

// 搜索产品
export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase()
  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(lowercaseQuery) ||
      product.description.toLowerCase().includes(lowercaseQuery) ||
      product.category.toLowerCase().includes(lowercaseQuery),
  )
}

// 按类别筛选产品
export function filterProductsByCategory(category: string): Product[] {
  return category === "all" ? products : products.filter((product) => product.category === category)
}

// 按价格范围筛选产品
export function filterProductsByPriceRange(minPrice: number, maxPrice: number): Product[] {
  return products.filter((product) => product.price >= minPrice && product.price <= maxPrice)
}

// 排序产品
export function sortProducts(products: Product[], sortBy: string): Product[] {
  const sortedProducts = [...products]
  switch (sortBy) {
    case "priceAsc":
      return sortedProducts.sort((a, b) => a.price - b.price)
    case "priceDesc":
      return sortedProducts.sort((a, b) => b.price - a.price)
    case "newest":
      return sortedProducts.sort((a, b) => (a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1))
    case "popular":
      return sortedProducts.sort((a, b) => (a.isBestseller === b.isBestseller ? 0 : a.isBestseller ? -1 : 1))
    case "rating":
      return sortedProducts.sort((a, b) => b.rating - a.rating)
    default:
      return sortedProducts
  }
}
