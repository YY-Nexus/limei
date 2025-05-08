import type { Metadata } from "next"

// 基础元数据配置
export const baseMetadata: Metadata = {
  title: {
    default: "河洛文明 · 木子木每",
    template: "%s | 河洛文明 · 木子木每",
  },
  description: "传承华夏文明，融合智能科技，探索河洛文化的智慧与魅力",
  keywords: ["河洛文明", "木子木每", "中国文化", "智能科技", "文化传承", "河图洛书", "梅花意象", "李氏文化"],
  authors: [{ name: "河洛智联" }],
  creator: "河洛智联",
  publisher: "河洛智联",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://heluowenming.com"),
  alternates: {
    canonical: "/",
    languages: {
      "zh-CN": "/",
      "en-US": "/en",
      "ja-JP": "/ja",
    },
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://heluowenming.com",
    title: "河洛文明 · 木子木每",
    description: "传承华夏文明，融合智能科技，探索河洛文化的智慧与魅力",
    siteName: "河洛文明 · 木子木每",
    images: [
      {
        url: "https://heluowenming.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "河洛文明 · 木子木每",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "河洛文明 · 木子木每",
    description: "传承华夏文明，融合智能科技，探索河洛文化的智慧与魅力",
    images: ["https://heluowenming.com/twitter-image.jpg"],
    creator: "@heluowenming",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.png" }],
  },
  manifest: "/manifest.json",
  verification: {
    google: "google-site-verification-code",
    baidu: "baidu-site-verification-code",
  },
}

// 生成特定页面的元数据
export function generateMetadata(
  title: string,
  description: string,
  path = "",
  imageUrl = "/og-image.jpg",
  type: "website" | "article" = "website",
): Metadata {
  const url = `https://heluowenming.com${path}`

  return {
    title,
    description,
    openGraph: {
      type,
      url,
      title,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      title,
      description,
      images: [imageUrl],
    },
    alternates: {
      canonical: url,
      languages: {
        "zh-CN": url,
        "en-US": `https://heluowenming.com/en${path}`,
        "ja-JP": `https://heluowenming.com/ja${path}`,
      },
    },
  }
}
