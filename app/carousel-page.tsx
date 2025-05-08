import AlternatingCarousel from "@/components/alternating-carousel"

export default function CarouselPage() {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">时尚服装交叉轮播展示</h1>
        <p className="text-gray-600 text-center mb-8">白色、绿色、粉色系列交叉展示，突显不同色彩的时尚魅力</p>

        <AlternatingCarousel />

        <div className="mt-12 text-center">
          <h2 className="text-xl font-semibold mb-4">关于这个系列</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            这个系列展示了三种不同色彩的职业装搭配，包括纯白色系列、亮绿色系列和柔粉色系列。
            每种颜色都代表着不同的职场风格与个性，从经典优雅到活力四射，再到温柔知性。
            通过交叉展示的方式，更能突出色彩之间的对比与和谐。
          </p>
        </div>
      </div>
    </div>
  )
}
