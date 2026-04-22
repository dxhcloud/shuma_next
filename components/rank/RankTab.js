import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'

import { isThisInArr } from '@/utils/tool.js'

const linkArr = [
  {
    href: '/rank/hotarticle',
    title: '榜单',
    hightLight: [
      '/rank/hotarticle',
      '/rank/hotqa',
      '/rank/hardware',
      '/rank/software',
    ],
  },
  {
    href: '/rank/categories/phone',
    title: '分类',
    hightLight: ['/rank/categories/'],
  },
]

const RankTab = () => {
  const router = useRouter()

  return (
    <div className="rank-tab">
      <div
        className={`tab ${
          isThisInArr(router.pathname, linkArr[0].hightLight) ? 'active' : ''
        }`}
      >
        <Link href={linkArr[0].href}>{linkArr[0].title}</Link>
      </div>
      <div
        className={`tab ${
          isThisInArr(router.pathname, linkArr[1].hightLight, false)
            ? 'active'
            : ''
        }`}
      >
        <Link href={linkArr[1].href}>{linkArr[1].title}</Link>
      </div>
    </div>
  )
}

export default RankTab
