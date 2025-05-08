// 自定义图片加载器，支持不同的图片服务
export function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  // 如果是占位符图片，使用我们的占位符服务
  if (src.startsWith("/placeholder.svg")) {
    return src
  }

  // 如果是外部URL，直接返回
  if (src.startsWith("http")) {
    return src
  }

  // 否则使用默认的图片优化服务
  const params = [`w=${width}`]
  if (quality) {
    params.push(`q=${quality}`)
  }
  return `${src}?${params.join("&")}`
}

// 检查图片是否在视口中
export function isInViewport(element: HTMLElement): boolean {
  const rect = element.getBoundingClientRect()
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  )
}
