import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'

const barInfo = [
  { href: '/home/phone', icon: 'icon-shouye', title: '首页' },
  { href: '/rank/hotarticle', icon: 'icon-paihangbang', title: '排行榜' },
  { href: '/find/summer', icon: 'icon-faxian', title: '发现' },
  { href: '/ask/phone', icon: 'icon-wenda', title: '问答' },
]

const Tabbar = () => {
  const router = useRouter()
  const pathname = router.pathname.length === 1 ? '/home' : router.pathname
  return (
    <ul className="tabbar">
      {barInfo.map((item, i) => (
        <li className="tab-item" key={i}>
          <Link href={item.href}>
            <a
              className={`${
                pathname.indexOf(
                  item.href === '/' ? '/home' : '/' + item.href.split('/')[1]
                ) > -1
                  ? 'active'
                  : ''
              }`}
            >
              <i className={`iconfont ${item.icon}`}></i>
              <span>{item.title}</span>
            </a>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default Tabbar
