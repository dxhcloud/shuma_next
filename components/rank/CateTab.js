import React from 'react'
import { useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { NextSeo } from 'next-seo'

import tabData from '@/seeds/tab.json'

let isInit = true

const CateTab = ({ title }) => {
  const tabs = tabData['categories']
  const pathName = useRouter().pathname.split('/')
  const currentPathName = pathName[pathName.length - 1]

  useEffect(() => {
    function loaded() {
      if (!window.IScroll) {
        setTimeout(() => {
          loaded()
        }, 200)
        return
      }
      new window.IScroll('#iScroll-wrapper-catetab', {
        mouseWheel: true,
        click: true,
        bounceTime: 400,
      })
    }

    loaded()
    if (isInit) {
      isInit = false
      window.addEventListener('load', () => {
        loaded()
      })
    }
  })

  const y = tabs.findIndex((v) => v['en'] === currentPathName)
  const m = y - 1,
    n = y + 1

  return (
    <>
      <NextSeo title={`${title}榜单-数码原理`} />
      <div id="iScroll-wrapper-catetab">
        <ul className="cate-tab">
          {tabs.map((v, i) => (
            <li
              className={`tab-item ${i === y ? 'active' : ''} ${
                i === m ? 'prev' : ''
              } ${i === n ? 'next' : ''}`}
              key={i}
            >
              <Link href={`/rank/categories/${v['en']}`}>
                <a>{v['cn']}</a>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default CateTab
