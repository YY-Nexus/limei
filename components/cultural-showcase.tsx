"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Brush, Grid3X3, Flower, Book, Fan, Scroll, Gem, Music, Heart, Info, Volume2 } from "lucide-react"
import { ImageCarousel } from "./image-carousel"
import { ImageModal } from "./image-modal"
import { ImagePreloader } from "./image-preloader"
import { InteractiveExplanation } from "./interactive-explanation"
import { ModelViewer } from "./model-viewer"
import { Timeline, type TimelineEvent } from "./timeline"
import { AudioPlayer } from "./audio-player"
import { ShareButton } from "./share-button"
import { CommentsSection } from "./comments-section"
import { useFavorites } from "../contexts/favorites-context"

// 扩展文化元素数据结构
interface CulturalElement {
  id: string
  title: string
  description: string
  detailedDescription: string
  icon: React.ReactNode
  images: string[]
  audioSrc?: string
  audioTitle?: string
  modelSrc?: string
  timelineEvents?: TimelineEvent[]
  explanationPoints?: {
    id: string
    title: string
    content: string
    position: { x: number; y: number }
  }[]
}

// 扩展文化元素数据
const culturalElements: CulturalElement[] = [
  {
    id: "landscape",
    title: "山水画卷",
    description: "中国山水画融合了传统水墨画的意境与现代艺术的表现形式，象征着人与自然的和谐共处。",
    detailedDescription:
      '中国山水画是中国画的主要画科之一，以描绘自然山川景色为主，兼有人文景观。它不仅是对自然景观的描绘，更是画家心中理想化的自然境界和精神寄托。山水画强调"外师造化，中得心源"，讲究意境的营造，追求"虽由人作，宛自天开"的艺术效果。宋代以来，山水画逐渐成熟，形成了"北宗"与"南宗"两大流派，各具特色。',
    icon: <Brush className="w-5 h-5" />,
    images: [
      "/images/landscape-1.jpg",
      "/images/landscape-2.jpg",
      "/images/landscape-3.jpg",
      "/images/landscape-4.jpg",
    ],
    audioSrc: "/audio/landscape-intro.mp3",
    audioTitle: "山水画艺术解读",
    timelineEvents: [
      {
        id: "landscape-t1",
        year: "唐代",
        title: "山水画兴起",
        description:
          "唐代山水画开始从人物画中独立出来，成为独立的画科。李思训、王维等画家对山水画的发展做出了重要贡献。",
        imageSrc: "/images/timeline/tang-landscape.jpg",
      },
      {
        id: "landscape-t2",
        year: "北宋",
        title: "山水画黄金时期",
        description: "北宋时期，范宽、郭熙、李唐等大师创作了大量山水画精品，形成了雄浑厚重的风格。",
        imageSrc: "/images/timeline/song-landscape.jpg",
      },
      {
        id: "landscape-t3",
        year: "南宋",
        title: "院体山水",
        description: "南宋时期，马远、夏圭等画家创作了大量'一角山水'，形成了富有诗意的院体山水画风格。",
        imageSrc: "/images/timeline/southern-song-landscape.jpg",
      },
      {
        id: "landscape-t4",
        year: "元代",
        title: "文人山水",
        description: "元代山水画以黄公望、吴镇、倪瓒、王蒙'元四家'为代表，形成了简淡清逸的文人山水画风格。",
        imageSrc: "/images/timeline/yuan-landscape.jpg",
      },
      {
        id: "landscape-t5",
        year: "明清",
        title: "山水画多元发展",
        description: "明清时期，山水画风格多元化发展，出现了'四王'、'四僧'等画派，各具特色。",
        imageSrc: "/images/timeline/ming-qing-landscape.jpg",
      },
    ],
    explanationPoints: [
      {
        id: "landscape-1",
        title: "远近层次",
        content: "中国山水画通过&quot;三远法&quot;（高远、深远、平远）来表现空间层次，创造出丰富的空间感。",
        position: { x: 0.2, y: 0.3 },
      },
      {
        id: "landscape-2",
        title: "墨色运用",
        content: "山水画讲究&quot;墨分五色&quot;，通过不同浓淡的墨色表现物象的明暗、质感和空间感。",
        position: { x: 0.7, y: 0.6 },
      },
      {
        id: "landscape-3",
        title: "留白艺术",
        content: "留白是中国山水画的重要特色，既表现云雾缭绕的意境，又给观者留下想象空间。",
        position: { x: 0.5, y: 0.2 },
      },
    ],
  },
  {
    id: "hetu",
    title: "河图洛书",
    description: "河图洛书是中国古代的宇宙图式，蕴含着阴阳五行、天地人和的哲学思想，被视为宇宙秩序的象征。",
    detailedDescription:
      "河图洛书是中国古代传说中的两种图像，据说分别出现在黄河和洛水中。河图是一种数字排列，由白点（阳）和黑点（阴）组成，体现了阴阳相生相克的关系；洛书则是一个3×3的九宫格数字排列，任意三数相加均得15，被视为宇宙和谐的象征。这两种图像对中国古代哲学、数学、易学等领域产生了深远影响，是中华文明早期宇宙观和数理观的重要体现。",
    icon: <Grid3X3 className="w-5 h-5" />,
    images: ["/images/hetu-1.jpg", "/images/hetu-2.jpg", "/images/hetu-3.jpg"],
    audioSrc: "/audio/hetu-intro.mp3",
    audioTitle: "河图洛书的哲学解读",
    timelineEvents: [
      {
        id: "hetu-t1",
        year: "远古",
        title: "河图洛书传说",
        description: "相传大禹治水时，黄河中有龙马负图而出，洛水中有神龟背书而现，这就是河图洛书的起源。",
        imageSrc: "/images/timeline/hetu-origin.jpg",
      },
      {
        id: "hetu-t2",
        year: "周代",
        title: "与《周易》结合",
        description: "河图洛书与《周易》结合，成为中国古代哲学和数学的重要组成部分。",
        imageSrc: "/images/timeline/hetu-zhouyi.jpg",
      },
      {
        id: "hetu-t3",
        year: "汉代",
        title: "图书之学兴起",
        description: "汉代图书之学兴起，河图洛书成为研究宇宙规律和自然法则的重要工具。",
        imageSrc: "/images/timeline/hetu-han.jpg",
      },
      {
        id: "hetu-t4",
        year: "宋代",
        title: "理学家的研究",
        description: "宋代理学家对河图洛书进行了深入研究，将其与阴阳五行学说结合，形成了完整的宇宙观。",
        imageSrc: "/images/timeline/hetu-song.jpg",
      },
    ],
    explanationPoints: [
      {
        id: "hetu-1",
        title: "阴阳对应",
        content: "河图中的黑白点代表阴阳，形成对应关系，体现了中国古代朴素的辩证思想。",
        position: { x: 0.3, y: 0.4 },
      },
      {
        id: "hetu-2",
        title: "数学奥秘",
        content: "洛书的九宫格排列中，任意三数相加均为15，展示了古人对数学规律的探索。",
        position: { x: 0.6, y: 0.5 },
      },
    ],
  },
  {
    id: "plum",
    title: "梅花意象",
    description: "梅花在中国文化中象征坚韧、高洁的品格，历来为文人墨客所喜爱，是中国传统文化中重要的精神象征。",
    detailedDescription:
      '梅花在中国传统文化中具有特殊地位，被誉为"花中四君子"之一（梅、兰、竹、菊）。梅花凌寒独自开放的特性，使其成为坚强、高洁品格的象征。自宋代以来，梅花成为文人墨客笔下的重要题材，产生了大量咏梅诗词和梅花绘画。梅花还与松、竹并称为"岁寒三友"，象征着在逆境中不改其志的精神品质。在民间，梅花也是喜庆、吉祥的象征，常见于春节等传统节日的装饰中。',
    icon: <Flower className="w-5 h-5" />,
    images: ["/images/plum-1.jpg", "/images/plum-2.jpg", "/images/plum-3.jpg", "/images/plum-4.jpg"],
    audioSrc: "/audio/plum-intro.mp3",
    audioTitle: "梅花文化解读",
    timelineEvents: [
      {
        id: "plum-t1",
        year: "先秦",
        title: "梅花初现文献",
        description: "梅花在先秦文献中已有记载，但尚未成为文人寄托情感的对象。",
        imageSrc: "/images/timeline/plum-early.jpg",
      },
      {
        id: "plum-t2",
        year: "宋代",
        title: "梅花文化兴盛",
        description: "宋代是梅花文化的兴盛时期，林逋&quot;疏影横斜水清浅，暗香浮动月黄昏&quot;等诗句广为传颂。",
        imageSrc: "/images/timeline/plum-song.jpg",
      },
      {
        id: "plum-t3",
        year: "元代",
        title: "梅花画派形成",
        description: "元代形成了以王冕为代表的梅花画派，梅花绘画成为独立的画科。",
        imageSrc: "/images/timeline/plum-yuan.jpg",
      },
      {
        id: "plum-t4",
        year: "明清",
        title: "梅花文化普及",
        description: "明清时期，梅花文化进一步普及，成为民间喜闻乐见的文化符号。",
        imageSrc: "/images/timeline/plum-ming-qing.jpg",
      },
    ],
    explanationPoints: [
      {
        id: "plum-1",
        title: "五瓣象征",
        content: "梅花五瓣象征五福（寿、富、康宁、好德、考终命），在传统文化中代表吉祥。",
        position: { x: 0.4, y: 0.3 },
      },
      {
        id: "plum-2",
        title: "文人情怀",
        content: "梅花是文人墨客的最爱，王安石&quot;墙角数枝梅，凌寒独自开&quot;等诗句广为传颂。",
        position: { x: 0.7, y: 0.4 },
      },
    ],
  },
  {
    id: "calligraphy",
    title: "书法艺术",
    description: "书法艺术是中国传统文化的瑰宝，融合了哲学、美学与技艺，体现了中华民族的审美观念与精神追求。",
    detailedDescription:
      '中国书法是汉字书写的艺术，历史悠久，源远流长。它不仅是一种实用的文字记录方式，更是一门独特的艺术形式。书法艺术经历了甲骨文、金文、篆书、隶书、楷书、行书、草书等多种字体的演变，每种字体都有其独特的艺术风格和表现力。书法被视为"无言的诗，无形的舞，无图的画"，通过点画的变化、结构的安排、墨色的浓淡等表现书写者的思想情感和艺术修养。历代书法大家如王羲之、颜真卿、苏轼等，都在书法艺术上有卓越成就，留下了众多传世佳作。',
    icon: <Book className="w-5 h-5" />,
    images: ["/images/calligraphy-1.jpg", "/images/calligraphy-2.jpg", "/images/calligraphy-3.jpg"],
    audioSrc: "/audio/calligraphy-intro.mp3",
    audioTitle: "书法艺术解读",
    timelineEvents: [
      {
        id: "calligraphy-t1",
        year: "商周",
        title: "甲骨文与金文",
        description: "商代甲骨文和周代金文是中国书法的起源，已具备一定的艺术性。",
        imageSrc: "/images/timeline/oracle-bone.jpg",
      },
      {
        id: "calligraphy-t2",
        year: "秦汉",
        title: "篆书与隶书",
        description: "秦代小篆统一文字，汉代隶书兴起，书法开始成为独立的艺术形式。",
        imageSrc: "/images/timeline/han-calligraphy.jpg",
      },
      {
        id: "calligraphy-t3",
        year: "魏晋",
        title: "书法黄金时代",
        description: "魏晋时期是中国书法的黄金时代，王羲之《兰亭序》被誉为&quot;天下第一行书&quot;。",
        imageSrc: "/images/timeline/wang-xizhi.jpg",
      },
      {
        id: "calligraphy-t4",
        year: "唐代",
        title: "楷书成熟",
        description: "唐代楷书达到巅峰，颜真卿、柳公权等书法家的作品成为后世楷模。",
        imageSrc: "/images/timeline/tang-calligraphy.jpg",
      },
      {
        id: "calligraphy-t5",
        year: "宋元明清",
        title: "多元发展",
        description: "宋元明清时期，书法艺术多元发展，各种流派并存，呈现出丰富多彩的艺术风貌。",
        imageSrc: "/images/timeline/song-calligraphy.jpg",
      },
    ],
    explanationPoints: [
      {
        id: "calligraphy-1",
        title: "笔法要诀",
        content: "书法讲究&quot;笔法八要&quot;：点、横、竖、钩、提、撇、捺、折，每一笔画都有其特定的书写方法。",
        position: { x: 0.2, y: 0.5 },
      },
      {
        id: "calligraphy-2",
        title: "字体演变",
        content: "书法字体从甲骨文、金文到篆书、隶书、楷书、行书、草书，体现了汉字的历史演变。",
        position: { x: 0.6, y: 0.3 },
      },
    ],
  },
  {
    id: "porcelain",
    title: "瓷器艺术",
    description: "中国瓷器以其精湛的工艺和独特的美学价值闻名于世，是中华文明的重要物质文化遗产。",
    detailedDescription:
      '中国瓷器有着悠久的历史，始于东汉，成熟于唐宋，鼎盛于明清。中国瓷器以其洁白细腻的胎质、晶莹剔透的釉面和丰富多彩的装饰而著称于世。不同时期、不同窑口的瓷器各具特色，如宋代的汝窑、官窑、哥窑、定窑、钧窑（合称"五大名窑"），元代的青花瓷，明代的斗彩、五彩，清代的粉彩、珐琅彩等。瓷器不仅是实用器物，更是艺术品和文化载体，承载着中国人的审美理念和生活情趣，在世界文化交流中扮演了重要角色。',
    icon: <Gem className="w-5 h-5" />,
    images: ["/images/porcelain-1.jpg", "/images/porcelain-2.jpg", "/images/porcelain-3.jpg"],
    audioSrc: "/audio/porcelain-intro.mp3",
    audioTitle: "瓷器艺术解读",
    modelSrc: "/models/porcelain-vase.glb",
    timelineEvents: [
      {
        id: "porcelain-t1",
        year: "东汉",
        title: "原始瓷器",
        description: "东汉时期出现了原始瓷器，胎质较粗，釉色发灰，但已具备瓷器的基本特征。",
        imageSrc: "/images/timeline/early-porcelain.jpg",
      },
      {
        id: "porcelain-t2",
        year: "唐代",
        title: "唐三彩",
        description: "唐代瓷器以唐三彩最为著名，色彩艳丽，造型生动，多用于陪葬品。",
        imageSrc: "/images/timeline/tang-sancai.jpg",
      },
      {
        id: "porcelain-t3",
        year: "宋代",
        title: "五大名窑",
        description: "宋代是中国瓷器的黄金时期，汝窑、官窑、哥窑、定窑、钧窑并称&quot;五大名窑&quot;，各具特色。",
        imageSrc: "/images/timeline/song-porcelain.jpg",
      },
      {
        id: "porcelain-t4",
        year: "元代",
        title: "青花瓷兴起",
        description: "元代青花瓷兴起，以钴料在瓷坯上绘制纹饰，施透明釉后一次烧成，蓝白相映，清新雅致。",
        imageSrc: "/images/timeline/yuan-blue-white.jpg",
      },
      {
        id: "porcelain-t5",
        year: "明清",
        title: "彩瓷繁荣",
        description: "明清时期彩瓷繁荣，出现了斗彩、五彩、粉彩、珐琅彩等多种彩瓷品种，工艺精湛，装饰华丽。",
        imageSrc: "/images/timeline/qing-porcelain.jpg",
      },
    ],
    explanationPoints: [
      {
        id: "porcelain-1",
        title: "青花工艺",
        content: "青花瓷是用含钴的矿物在瓷坯上绘制纹饰，再施透明釉一次烧成，蓝色纹饰清晰艳丽，是中国瓷器的代表。",
        position: { x: 0.3, y: 0.4 },
      },
      {
        id: "porcelain-2",
        title: "釉色之美",
        content: "中国瓷器釉色丰富，如汝窑的天青釉、钧窑的窑变釉、哥窑的开片釉等，各具特色。",
        position: { x: 0.7, y: 0.6 },
      },
    ],
  },
  {
    id: "silk",
    title: "丝绸之路",
    description: "丝绸之路是连接东西方的重要贸易通道，促进了文化、技术和思想的交流，对世界文明发展产生了深远影响。",
    detailedDescription:
      '丝绸之路是古代中国与西方世界的贸易通道，始于西汉张骞出使西域，盛于唐代。它不仅是商贸之路，更是文化交流之路。通过丝绸之路，中国的丝绸、瓷器、茶叶等物品传到西方，而西方的宗教、音乐、天文历法等也传入中国。丝绸之路促进了东西方文明的交流互鉴，推动了世界历史的发展。2013年，中国提出"一带一路"倡议，旨在传承丝绸之路精神，促进沿线国家的共同发展。',
    icon: <Scroll className="w-5 h-5" />,
    images: ["/images/silk-road-1.jpg", "/images/silk-road-2.jpg", "/images/silk-road-3.jpg"],
    audioSrc: "/audio/silk-road-intro.mp3",
    audioTitle: "丝绸之路历史解读",
    timelineEvents: [
      {
        id: "silk-t1",
        year: "西汉",
        title: "丝绸之路开辟",
        description: "西汉张骞两次出使西域，开辟了连接中国与中亚、西亚的陆上丝绸之路。",
        imageSrc: "/images/timeline/zhang-qian.jpg",
      },
      {
        id: "silk-t2",
        year: "唐代",
        title: "丝绸之路鼎盛",
        description: "唐代是丝绸之路的鼎盛时期，长安成为国际大都市，各国商人云集，文化交流频繁。",
        imageSrc: "/images/timeline/tang-silk-road.jpg",
      },
      {
        id: "silk-t3",
        year: "宋元",
        title: "海上丝绸之路兴起",
        description: "宋元时期，海上丝绸之路兴起，泉州、广州等港口城市繁荣发展。",
        imageSrc: "/images/timeline/maritime-silk-road.jpg",
      },
      {
        id: "silk-t4",
        year: "明代",
        title: "郑和下西洋",
        description: "明代郑和七次下西洋，扩大了海上丝绸之路的影响范围，促进了中国与东南亚、印度洋沿岸国家的交流。",
        imageSrc: "/images/timeline/zheng-he.jpg",
      },
      {
        id: "silk-t5",
        year: "现代",
        title: "&quot;一带一路&quot;倡议",
        description: "2013年，中国提出&quot;一带一路&quot;倡议，旨在传承丝绸之路精神，促进沿线国家的共同发展。",
        imageSrc: "/images/timeline/belt-road.jpg",
      },
    ],
    explanationPoints: [
      {
        id: "silk-1",
        title: "贸易商品",
        content: "丝绸之路上流通的商品包括丝绸、瓷器、茶叶、香料、玻璃器皿等，促进了东西方物质文化交流。",
        position: { x: 0.2, y: 0.3 },
      },
      {
        id: "silk-2",
        title: "文化传播",
        content: "佛教、伊斯兰教等宗教通过丝绸之路传入中国，对中国文化产生了深远影响。",
        position: { x: 0.6, y: 0.5 },
      },
    ],
  },
  {
    id: "opera",
    title: "戏曲艺术",
    description: "中国戏曲是集音乐、舞蹈、文学、美术等于一体的综合艺术，是中华民族独特的文化瑰宝。",
    detailedDescription:
      "中国戏曲有着悠久的历史，源于先秦的歌舞、汉代的百戏，经过宋元时期的发展，形成了众多剧种，如京剧、昆曲、粤剧、豫剧等。戏曲艺术集唱、念、做、打于一体，通过程式化的表演和象征性的舞台手段，表现丰富的人物形象和故事情节。戏曲中的角色分为生、旦、净、丑四大行当，每种行当都有其特定的表演程式和艺术特色。中国戏曲不仅是一种艺术形式，更是中华民族精神和审美情趣的重要载体，对中国文学、音乐、舞蹈等艺术形式产生了深远影响。",
    icon: <Fan className="w-5 h-5" />,
    images: ["/images/opera-1.jpg", "/images/opera-2.jpg", "/images/opera-3.jpg", "/images/opera-4.jpg"],
    audioSrc: "/audio/opera-intro.mp3",
    audioTitle: "戏曲艺术解读",
    timelineEvents: [
      {
        id: "opera-t1",
        year: "宋元",
        title: "戏曲形成",
        description: "宋元时期，戏曲艺术逐渐形成，南戏和杂剧是这一时期的主要剧种。",
        imageSrc: "/images/timeline/song-yuan-opera.jpg",
      },
      {
        id: "opera-t2",
        year: "明代",
        title: "昆曲兴盛",
        description: "明代昆曲兴盛，被称为&quot;百戏之祖&quot;，对后世戏曲发展产生了深远影响。",
        imageSrc: "/images/timeline/kunqu.jpg",
      },
      {
        id: "opera-t3",
        year: "清代",
        title: "京剧形成",
        description: "清代乾隆年间，徽班进京，与汉调、昆曲等融合，形成了京剧。",
        imageSrc: "/images/timeline/peking-opera-formation.jpg",
      },
      {
        id: "opera-t4",
        year: "近现代",
        title: "戏曲改革",
        description: "近现代戏曲进行了多次改革，梅兰芳等艺术家对京剧表演艺术进行了创新，提高了戏曲的艺术水平。",
        imageSrc: "/images/timeline/mei-lanfang.jpg",
      },
      {
        id: "opera-t5",
        year: "当代",
        title: "戏曲传承与创新",
        description: "当代戏曲既注重传统的传承，又进行创新，涌现出一批新编历史剧和现代戏。",
        imageSrc: "/images/timeline/modern-opera.jpg",
      },
    ],
    explanationPoints: [
      {
        id: "opera-1",
        title: "脸谱艺术",
        content: "京剧脸谱是戏曲的重要组成部分，不同颜色代表不同性格：红色代表忠勇，黑色代表刚正，白色代表奸诈。",
        position: { x: 0.3, y: 0.3 },
      },
      {
        id: "opera-2",
        title: "行当分类",
        content: "戏曲角色分为生、旦、净、丑四大行当，每种行当都有其特定的表演程式和艺术特色。",
        position: { x: 0.7, y: 0.5 },
      },
    ],
  },
  {
    id: "music",
    title: "古典音乐",
    description: "中国古典音乐历史悠久，形式多样，是中华文化的重要组成部分，体现了中国人的审美观念和情感表达。",
    detailedDescription:
      '中国古典音乐有着五千多年的历史，从先秦的钟鼓之乐，到汉唐的燕乐、清商乐，再到宋元的词曲音乐，明清的昆曲、京剧音乐，形成了丰富多彩的音乐体系。中国传统乐器众多，可分为吹管、弦乐、打击乐等类别，如笛、箫、琵琶、古琴、二胡、扬琴等。中国音乐注重意境的营造和情感的表达，强调"音乐之道，与政通矣"的社会功能。古琴音乐被联合国教科文组织列入人类非物质文化遗产代表作名录，体现了中国音乐的独特价值和世界影响。',
    icon: <Music className="w-5 h-5" />,
    images: ["/images/music-1.jpg", "/images/music-2.jpg", "/images/music-3.jpg"],
    audioSrc: "/audio/music-intro.mp3",
    audioTitle: "中国古典音乐解读",
    timelineEvents: [
      {
        id: "music-t1",
        year: "先秦",
        title: "礼乐制度",
        description:
          "先秦时期建立了完整的礼乐制度，《诗经》中的&quot;风&quot;、&quot;雅&quot;、&quot;颂&quot;是这一时期音乐的代表。",
        imageSrc: "/images/timeline/pre-qin-music.jpg",
      },
      {
        id: "music-t2",
        year: "汉唐",
        title: "燕乐兴盛",
        description: "汉唐时期，燕乐兴盛，并吸收了西域音乐元素，形成了丰富多彩的音乐文化。",
        imageSrc: "/images/timeline/tang-music.jpg",
      },
      {
        id: "music-t3",
        year: "宋元",
        title: "词曲音乐",
        description: "宋元时期，词曲音乐发展，出现了大量优秀的词曲作品。",
        imageSrc: "/images/timeline/song-yuan-music.jpg",
      },
      {
        id: "music-t4",
        year: "明清",
        title: "戏曲音乐",
        description: "明清时期，戏曲音乐繁荣，昆曲、京剧等戏曲音乐形成了独特的艺术风格。",
        imageSrc: "/images/timeline/ming-qing-music.jpg",
      },
      {
        id: "music-t5",
        year: "近现代",
        title: "传统音乐的传承与发展",
        description: "近现代，传统音乐在传承的基础上不断发展，涌现出一批优秀的音乐家和作品。",
        imageSrc: "/images/timeline/modern-chinese-music.jpg",
      },
    ],
    explanationPoints: [
      {
        id: "music-1",
        title: "五声音阶",
        content: "中国传统音乐以五声音阶（宫、商、角、徵、羽）为基础，形成了独特的音乐语言和表现力。",
        position: { x: 0.2, y: 0.4 },
      },
      {
        id: "music-2",
        title: "古琴艺术",
        content: "古琴被称为&quot;圣人之器&quot;，讲究&quot;琴棋书画&quot;，是文人修身养性的重要方式。",
        position: { x: 0.6, y: 0.6 },
      },
    ],
  },
]

export const CulturalShowcase: React.FC = () => {
  const [activeElement, setActiveElement] = useState<string>(culturalElements[0].id)
  const [modalOpen, setModalOpen] = useState<boolean>(false)
  const [modalImageIndex, setModalImageIndex] = useState<number>(0)
  const [preloadedElements, setPreloadedElements] = useState<Set<string>>(new Set([culturalElements[0].id]))
  const [activeTab, setActiveTab] = useState<"overview" | "timeline" | "3d" | "comments">("overview")
  const { addFavorite, isFavorite, removeFavorite } = useFavorites()

  // 获取当前活跃的文化元素
  const currentElement = culturalElements.find((item) => item.id === activeElement) || culturalElements[0]

  // 预加载下一个元素的图片
  const preloadNextElement = () => {
    const currentIndex = culturalElements.findIndex((item) => item.id === activeElement)
    const nextIndex = (currentIndex + 1) % culturalElements.length
    const nextElement = culturalElements[nextIndex]

    if (!preloadedElements.has(nextElement.id)) {
      setPreloadedElements((prev) => new Set([...prev, nextElement.id]))
    }
  }

  // 处理元素切换
  const handleElementChange = (id: string) => {
    setActiveElement(id)
    setActiveTab("overview") // 切换元素时重置为概览标签
    // 预加载下一个元素
    setTimeout(preloadNextElement, 1000)
  }

  // 处理图片点击，打开模态框
  const handleImageClick = (index: number) => {
    setModalImageIndex(index)
    setModalOpen(true)
  }

  // 处理收藏
  const handleFavorite = () => {
    if (isFavorite(currentElement.id)) {
      removeFavorite(currentElement.id)
    } else {
      addFavorite({
        id: currentElement.id,
        type: "element",
        title: currentElement.title,
        description: currentElement.description,
        imageSrc: currentElement.images[0],
      })
    }
  }

  // 初始预加载第一个元素的图片
  useEffect(() => {
    // 预加载第一个元素后的下一个元素
    setTimeout(preloadNextElement, 1000)
  }, [])

  return (
    <div className="bg-white text-gray-800 rounded-lg shadow-lg overflow-hidden">
      {/* 预加载组件 */}
      {Array.from(preloadedElements).map((id) => {
        const element = culturalElements.find((item) => item.id === id)
        if (!element) return null
        return <ImagePreloader key={`preload-${id}`} imageSrcs={element.images} />
      })}

      {/* 标签导航 */}
      <div className="flex overflow-x-auto p-2 bg-gray-100 border-b border-gray-200">
        {culturalElements.map((element) => (
          <button
            key={element.id}
            className={`flex items-center px-4 py-2 rounded-md mr-2 whitespace-nowrap transition-colors ${
              activeElement === element.id ? "bg-pink-500 text-white" : "bg-white text-gray-700 hover:bg-gray-200"
            }`}
            onClick={() => handleElementChange(element.id)}
          >
            <span className="mr-2">{element.icon}</span>
            {element.title}
          </button>
        ))}
      </div>

      {/* 内容标签页 */}
      <div className="flex border-b border-gray-200">
        <button
          className={`px-4 py-2 font-medium text-sm ${
            activeTab === "overview" ? "border-b-2 border-pink-500 text-pink-600" : "text-gray-600"
          }`}
          onClick={() => setActiveTab("overview")}
        >
          概览
        </button>
        {currentElement.timelineEvents && (
          <button
            className={`px-4 py-2 font-medium text-sm ${
              activeTab === "timeline" ? "border-b-2 border-pink-500 text-pink-600" : "text-gray-600"
            }`}
            onClick={() => setActiveTab("timeline")}
          >
            历史时间线
          </button>
        )}
        {currentElement.modelSrc && (
          <button
            className={`px-4 py-2 font-medium text-sm ${
              activeTab === "3d" ? "border-b-2 border-pink-500 text-pink-600" : "text-gray-600"
            }`}
            onClick={() => setActiveTab("3d")}
          >
            3D展示
          </button>
        )}
        <button
          className={`px-4 py-2 font-medium text-sm ${
            activeTab === "comments" ? "border-b-2 border-pink-500 text-pink-600" : "text-gray-600"
          }`}
          onClick={() => setActiveTab("comments")}
        >
          评论讨论
        </button>
      </div>

      {/* 内容区域 */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">{currentElement.title}</h2>
          <div className="flex items-center space-x-2">
            <button
              className={`p-2 rounded-full ${
                isFavorite(currentElement.id)
                  ? "bg-pink-100 text-pink-500"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              onClick={handleFavorite}
              aria-label={isFavorite(currentElement.id) ? "取消收藏" : "收藏"}
            >
              <Heart className={`w-5 h-5 ${isFavorite(currentElement.id) ? "fill-pink-500 text-pink-500" : ""}`} />
            </button>
            <ShareButton
              title={currentElement.title}
              description={currentElement.description}
              image={currentElement.images[0]}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "overview" && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {/* 左侧：图片和交互式解说 */}
              <div className="relative">
                {/* 图片轮播 */}
                <div className="mb-4">
                  <ImageCarousel
                    images={currentElement.images}
                    autoplayInterval={5000}
                    onImageClick={handleImageClick}
                  />
                </div>

                {/* 音频播放器 */}
                {currentElement.audioSrc && (
                  <div className="mt-4">
                    <h4 className="text-sm font-semibold mb-2 flex items-center">
                      <Volume2 className="w-4 h-4 mr-1" />
                      音频解说
                    </h4>
                    <AudioPlayer
                      src={currentElement.audioSrc}
                      title={currentElement.audioTitle || `${currentElement.title}解说`}
                    />
                  </div>
                )}

                {/* 交互式解说 */}
                {currentElement.explanationPoints && currentElement.explanationPoints.length > 0 && (
                  <div className="mt-4 bg-gray-100 rounded-md p-3">
                    <h4 className="text-sm font-semibold mb-2 flex items-center">
                      <Info className="w-4 h-4 mr-1" />
                      互动解说
                    </h4>
                    <div className="relative h-32 border border-gray-200 rounded bg-white">
                      <img
                        src={currentElement.images[0] || "/placeholder.svg"}
                        alt={currentElement.title}
                        className="w-full h-full object-cover opacity-50"
                      />
                      <InteractiveExplanation points={currentElement.explanationPoints} width={300} height={128} />
                    </div>
                  </div>
                )}
              </div>

              {/* 右侧：详细描述 */}
              <div>
                <h3 className="text-xl font-bold mb-3">文化解读</h3>
                <p className="text-gray-700 mb-4">{currentElement.description}</p>
                <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
                  <h4 className="font-semibold mb-2">历史渊源</h4>
                  <p className="text-sm text-gray-600">{currentElement.detailedDescription}</p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "timeline" && currentElement.timelineEvents && (
            <motion.div
              key="timeline"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Timeline events={currentElement.timelineEvents} title={`${currentElement.title}的历史发展`} />
            </motion.div>
          )}

          {activeTab === "3d" && currentElement.modelSrc && (
            <motion.div
              key="3d"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-gray-50 p-4 rounded-md">
                <h3 className="text-lg font-bold mb-3">3D展示</h3>
                <ModelViewer
                  modelPath={currentElement.modelSrc}
                  title={currentElement.title}
                  description="可拖动、缩放和旋转查看3D模型"
                />
              </div>
            </motion.div>
          )}

          {activeTab === "comments" && (
            <motion.div
              key="comments"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <CommentsSection elementId={currentElement.id} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 图片放大模态框 */}
      <ImageModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        images={currentElement.images}
        initialIndex={modalImageIndex}
        title={currentElement.title}
        description={currentElement.description}
      />
    </div>
  )
}
