"use client"

import type React from "react"

import { useState, useEffect, Suspense } from "react"
import { motion } from "framer-motion"
import { LayoutWrapper } from "../layout-wrapper"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ShoppingBag, Crown, Briefcase, Search, X, SlidersHorizontal } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { MembershipPlans } from "@/components/shop/membership-plans"
import { EnterpriseServices } from "@/components/shop/enterprise-services"
import { Cart } from "@/components/shop/cart"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet"
import { getAllProducts, searchProducts, sortProducts } from "@/lib/shop-data"
import { useAuth } from "@/contexts/auth-context"
import { useWishlist } from "@/contexts/wishlist-context"
import { ProductRecommendations } from "@/components/shop/product-recommendations"
import { VirtualizedProductList } from "@/components/shop/virtualized-product-list"

export default function ShopPage() {
  const { user } = useAuth()
  const { isInWishlist } = useWishlist()
  const [activeTab, setActiveTab] = useState("products")
  const [searchQuery, setSearchQuery] = useState("")
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [priceRange, setPriceRange] = useState([0, 2000])
  const [sortBy, setSortBy] = useState("default")
  const [filterOptions, setFilterOptions] = useState({
    onlyNew: false,
    onlyBestseller: false,
    onlyDiscount: false,
  })
  const [filteredProducts, setFilteredProducts] = useState(getAllProducts())
  const [categories, setCategories] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // 加载商品数据和类别
  useEffect(() => {
    try {
      setIsLoading(true)
      const allProducts = getAllProducts()

      // 提取所有类别
      const allCategories = Array.from(new Set(allProducts.map((p) => p.category)))
      setCategories(allCategories)

      setIsLoading(false)
    } catch (error) {
      console.error("加载商品数据时出错:", error)
      setIsLoading(false)
    }
  }, [])

  // 应用筛选和搜索
  useEffect(() => {
    try {
      let result = getAllProducts()

      // 搜索
      if (searchQuery) {
        result = searchProducts(searchQuery)
      }

      // 类别筛选
      if (selectedCategory !== "all") {
        result = result.filter((product) => product.category === selectedCategory)
      }

      // 价格范围筛选
      result = result.filter((product) => product.price >= priceRange[0] && product.price <= priceRange[1])

      // 其他筛选选项
      if (filterOptions.onlyNew) {
        result = result.filter((product) => product.isNew)
      }
      if (filterOptions.onlyBestseller) {
        result = result.filter((product) => product.isBestseller)
      }
      if (filterOptions.onlyDiscount) {
        result = result.filter((product) => product.originalPrice)
      }

      // 排序
      result = sortProducts(result, sortBy)

      setFilteredProducts(result)
    } catch (error) {
      console.error("筛选商品时出错:", error)
      setFilteredProducts([])
    }
  }, [searchQuery, selectedCategory, priceRange, filterOptions, sortBy])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // 搜索已在useEffect中处理
  }

  const handleFilterChange = (key: keyof typeof filterOptions) => {
    setFilterOptions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const resetFilters = () => {
    setSelectedCategory("all")
    setPriceRange([0, 2000])
    setSortBy("default")
    setFilterOptions({
      onlyNew: false,
      onlyBestseller: false,
      onlyDiscount: false,
    })
    setSearchQuery("")
  }

  // 渲染加载状态
  if (isLoading) {
    return (
      <LayoutWrapper>
        <div className="min-h-screen bg-gradient-to-b from-slate-900 via-pink-900/20 to-slate-800 text-white pt-20">
          <div className="container mx-auto px-4 py-12">
            <div className="animate-pulse space-y-8">
              <div className="h-10 bg-slate-700 rounded w-1/4"></div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="h-[400px] bg-slate-700 rounded col-span-1 hidden md:block"></div>
                <div className="col-span-1 md:col-span-3 space-y-8">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="h-[300px] bg-slate-700 rounded"></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </LayoutWrapper>
    )
  }

  return (
    <LayoutWrapper>
      <main className="min-h-screen bg-gradient-to-b from-slate-900 via-pink-900/20 to-slate-800 text-white relative z-10 pt-20">
        <div className="container mx-auto px-4 py-12">
          <motion.h1
            className="text-3xl md:text-4xl font-bold text-center mb-4 text-pink-300"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            文化商城
          </motion.h1>

          <motion.p
            className="text-center text-gray-300 max-w-2xl mx-auto mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            探索河洛文化精品，体验传统与现代的完美融合
          </motion.p>

          {/* 推荐商品区域 */}
          <Suspense fallback={<div className="h-[400px] bg-slate-800/30 rounded-lg animate-pulse"></div>}>
            <div className="mb-12">
              <ProductRecommendations userId={user?.id} showTabs={false} />
            </div>
          </Suspense>

          <Tabs defaultValue="products" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="flex justify-between items-center mb-8">
              <TabsList className="grid grid-cols-3 max-w-md">
                <TabsTrigger value="products" className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4" />
                  <span className="hidden sm:inline">文创产品</span>
                  <span className="sm:hidden">产品</span>
                </TabsTrigger>
                <TabsTrigger value="membership" className="flex items-center gap-2">
                  <Crown className="w-4 h-4" />
                  <span className="hidden sm:inline">会员订阅</span>
                  <span className="sm:hidden">会员</span>
                </TabsTrigger>
                <TabsTrigger value="enterprise" className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  <span className="hidden sm:inline">企业服务</span>
                  <span className="sm:hidden">企业</span>
                </TabsTrigger>
              </TabsList>

              {activeTab === "products" && (
                <div className="flex items-center gap-2">
                  <Cart />
                </div>
              )}
            </div>

            {activeTab === "products" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-between mb-6"
              >
                <form onSubmit={handleSearch} className="flex gap-2 flex-1">
                  <Input
                    type="text"
                    placeholder="搜索产品..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-slate-800/50 border-pink-500/30 text-white w-full"
                  />
                  <Button type="submit" variant="outline" size="icon" className="border-pink-500/30">
                    <Search className="w-4 h-4" />
                  </Button>
                  {searchQuery && (
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      className="border-pink-500/30"
                      onClick={() => setSearchQuery("")}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </form>

                <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="flex items-center gap-2 border-pink-500/30">
                      <SlidersHorizontal className="w-4 h-4" />
                      <span className="hidden sm:inline">筛选与排序</span>
                      <span className="sm:hidden">筛选</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent className="bg-slate-800 border-pink-500/30 text-white">
                    <SheetHeader>
                      <SheetTitle className="text-white">筛选与排序</SheetTitle>
                    </SheetHeader>
                    <div className="py-6 space-y-6">
                      <div className="space-y-4">
                        <h3 className="text-sm font-medium text-gray-300">类别</h3>
                        <div className="grid grid-cols-2 gap-2">
                          <Button
                            key="all"
                            variant={selectedCategory === "all" ? "default" : "outline"}
                            className={`text-sm ${
                              selectedCategory === "all" ? "bg-pink-500 hover:bg-pink-600" : "border-pink-500/30"
                            }`}
                            onClick={() => setSelectedCategory("all")}
                          >
                            全部
                          </Button>
                          {categories.map((category) => (
                            <Button
                              key={category}
                              variant={selectedCategory === category ? "default" : "outline"}
                              className={`text-sm ${
                                selectedCategory === category ? "bg-pink-500 hover:bg-pink-600" : "border-pink-500/30"
                              }`}
                              onClick={() => setSelectedCategory(category)}
                            >
                              {category}
                            </Button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <h3 className="text-sm font-medium text-gray-300">价格范围</h3>
                          <div className="text-sm text-gray-400">
                            ¥{priceRange[0]} - ¥{priceRange[1]}
                          </div>
                        </div>
                        <Slider
                          defaultValue={[0, 2000]}
                          value={priceRange}
                          onValueChange={setPriceRange}
                          min={0}
                          max={2000}
                          step={50}
                          className="py-4"
                        />
                      </div>

                      <div className="space-y-3">
                        <h3 className="text-sm font-medium text-gray-300">排序方式</h3>
                        <select
                          className="w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-2 text-white"
                          value={sortBy}
                          onChange={(e) => setSortBy(e.target.value)}
                        >
                          <option value="default">默认排序</option>
                          <option value="priceAsc">价格从低到高</option>
                          <option value="priceDesc">价格从高到低</option>
                          <option value="newest">最新上架</option>
                          <option value="popular">最受欢迎</option>
                          <option value="rating">评分最高</option>
                        </select>
                      </div>

                      <div className="space-y-3">
                        <h3 className="text-sm font-medium text-gray-300">其他筛选</h3>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="new-only"
                              checked={filterOptions.onlyNew}
                              onCheckedChange={() => handleFilterChange("onlyNew")}
                            />
                            <label
                              htmlFor="new-only"
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                              只看新品
                            </label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="bestseller-only"
                              checked={filterOptions.onlyBestseller}
                              onCheckedChange={() => handleFilterChange("onlyBestseller")}
                            />
                            <label
                              htmlFor="bestseller-only"
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                              只看畅销品
                            </label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="discount-only"
                              checked={filterOptions.onlyDiscount}
                              onCheckedChange={() => handleFilterChange("onlyDiscount")}
                            />
                            <label
                              htmlFor="discount-only"
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                              只看特价商品
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <SheetFooter className="flex flex-row justify-between sm:justify-between">
                      <Button variant="outline" className="border-pink-500/30" onClick={resetFilters}>
                        重置筛选
                      </Button>
                      <SheetClose asChild>
                        <Button className="bg-pink-500 hover:bg-pink-600">应用筛选</Button>
                      </SheetClose>
                    </SheetFooter>
                  </SheetContent>
                </Sheet>
              </motion.div>
            )}

            {/* 活跃筛选条件 */}
            {activeTab === "products" &&
              (selectedCategory !== "all" ||
                searchQuery ||
                priceRange[0] > 0 ||
                priceRange[1] < 2000 ||
                Object.values(filterOptions).some(Boolean)) && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedCategory !== "all" && (
                    <Badge className="bg-pink-500/20 text-pink-400 hover:bg-pink-500/30">
                      {selectedCategory}
                      <button className="ml-1" onClick={() => setSelectedCategory("all")}>
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  )}
                  {searchQuery && (
                    <Badge className="bg-pink-500/20 text-pink-400 hover:bg-pink-500/30">
                      搜索: {searchQuery}
                      <button className="ml-1" onClick={() => setSearchQuery("")}>
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  )}
                  {(priceRange[0] > 0 || priceRange[1] < 2000) && (
                    <Badge className="bg-pink-500/20 text-pink-400 hover:bg-pink-500/30">
                      价格: ¥{priceRange[0]} - ¥{priceRange[1]}
                      <button className="ml-1" onClick={() => setPriceRange([0, 2000])}>
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  )}
                  {filterOptions.onlyNew && (
                    <Badge className="bg-pink-500/20 text-pink-400 hover:bg-pink-500/30">
                      只看新品
                      <button className="ml-1" onClick={() => handleFilterChange("onlyNew")}>
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  )}
                  {filterOptions.onlyBestseller && (
                    <Badge className="bg-pink-500/20 text-pink-400 hover:bg-pink-500/30">
                      只看畅销品
                      <button className="ml-1" onClick={() => handleFilterChange("onlyBestseller")}>
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  )}
                  {filterOptions.onlyDiscount && (
                    <Badge className="bg-pink-500/20 text-pink-400 hover:bg-pink-500/30">
                      只看特价商品
                      <button className="ml-1" onClick={() => handleFilterChange("onlyDiscount")}>
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  )}
                  <Button variant="ghost" size="sm" className="text-gray-400" onClick={resetFilters}>
                    清除全部
                  </Button>
                </div>
              )}

            <TabsContent value="products" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* 桌面端筛选侧边栏 */}
                <div className="hidden md:block">
                  <div className="bg-slate-800/30 rounded-lg p-6 sticky top-24">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-medium">筛选商品</h3>
                      <Button variant="ghost" size="sm" onClick={resetFilters}>
                        <X className="h-4 w-4 mr-1" />
                        清除
                      </Button>
                    </div>

                    {/* 类别筛选 */}
                    <div className="mb-6">
                      <h4 className="font-medium mb-3">商品类别</h4>
                      <div className="space-y-2">
                        <div className="flex items-center">
                          <Checkbox
                            id="category-all"
                            checked={selectedCategory === "all"}
                            onCheckedChange={() => setSelectedCategory("all")}
                          />
                          <label htmlFor="category-all" className="ml-2 text-sm">
                            全部类别
                          </label>
                        </div>
                        {categories.map((category) => (
                          <div key={category} className="flex items-center">
                            <Checkbox
                              id={`category-${category}`}
                              checked={selectedCategory === category}
                              onCheckedChange={() => setSelectedCategory(category)}
                            />
                            <label htmlFor={`category-${category}`} className="ml-2 text-sm">
                              {category}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 价格筛选 */}
                    <div className="mb-6">
                      <h4 className="font-medium mb-3">价格范围</h4>
                      <div className="px-2">
                        <Slider
                          value={priceRange}
                          min={0}
                          max={2000}
                          step={10}
                          onValueChange={(value) => setPriceRange(value as [number, number])}
                        />
                        <div className="flex justify-between mt-2 text-sm text-gray-400">
                          <span>¥{priceRange[0]}</span>
                          <span>¥{priceRange[1]}</span>
                        </div>
                      </div>
                    </div>

                    {/* 其他筛选 */}
                    <div className="mb-6">
                      <h4 className="font-medium mb-3">其他筛选</h4>
                      <div className="space-y-2">
                        <div className="flex items-center">
                          <Checkbox
                            id="desktop-new-only"
                            checked={filterOptions.onlyNew}
                            onCheckedChange={() => handleFilterChange("onlyNew")}
                          />
                          <label htmlFor="desktop-new-only" className="ml-2 text-sm">
                            只看新品
                          </label>
                        </div>
                        <div className="flex items-center">
                          <Checkbox
                            id="desktop-bestseller-only"
                            checked={filterOptions.onlyBestseller}
                            onCheckedChange={() => handleFilterChange("onlyBestseller")}
                          />
                          <label htmlFor="desktop-bestseller-only" className="ml-2 text-sm">
                            只看畅销品
                          </label>
                        </div>
                        <div className="flex items-center">
                          <Checkbox
                            id="desktop-discount-only"
                            checked={filterOptions.onlyDiscount}
                            onCheckedChange={() => handleFilterChange("onlyDiscount")}
                          />
                          <label htmlFor="desktop-discount-only" className="ml-2 text-sm">
                            只看特价商品
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* 排序方式 */}
                    <div>
                      <h4 className="font-medium mb-3">排序方式</h4>
                      <select
                        className="w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-2 text-white"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                      >
                        <option value="default">默认排序</option>
                        <option value="priceAsc">价格从低到高</option>
                        <option value="priceDesc">价格从高到低</option>
                        <option value="newest">最新上架</option>
                        <option value="popular">最受欢迎</option>
                        <option value="rating">评分最高</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 商品列表 - 使用虚拟列表 */}
                <div className="col-span-1 md:col-span-3">
                  {filteredProducts.length > 0 ? (
                    <VirtualizedProductList products={filteredProducts} />
                  ) : (
                    <div className="bg-slate-800/30 rounded-lg p-8 text-center">
                      <div className="text-gray-400 mb-4">未找到符合条件的商品</div>
                      <Button variant="outline" onClick={resetFilters}>
                        清除筛选条件
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="membership" className="mt-6">
              <MembershipPlans />
            </TabsContent>

            <TabsContent value="enterprise" className="mt-6">
              <EnterpriseServices />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </LayoutWrapper>
  )
}
