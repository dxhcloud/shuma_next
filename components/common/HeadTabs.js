import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect } from 'react'

// 获取激活 tab 栏需滚动距离
function getDistance() {
  const target = document.querySelector('.tabs-item.active')
  if (!target) return
  const targetLeft = target.offsetLeft
  const targetWidth = target.offsetWidth
  const clientWidth = window.screen.width > 750 ? 750 : window.screen.width
  const totalWidth = document.querySelector('.head-tabs').offsetWidth
  let distance = 0
  if (targetLeft < clientWidth / 2) {
    // 最小
    distance = 0
  } else if (targetLeft > totalWidth - clientWidth / 2 - targetWidth / 2) {
    // 最大
    distance = totalWidth - clientWidth
  } else {
    distance = targetLeft - clientWidth / 2 + targetWidth / 2
  }

  return distance
}

// 路由级的tab切换  点击tab切换到对应路由
// 输入：数组 {href: xxx, title: xxx}, active=0
// 对应路由激活状态，overflow后激活的居中
// 左右有拉弹性
let isInit = true
const HeadTabs = ({ tabInfo = [], page, width }) => {
  const router = useRouter()

  useEffect(() => {
    function loaded() {
      if (!window.IScroll) {
        setTimeout(() => {
          loaded()
        }, 200)
        return
      }
      const myScroll = new window.IScroll('#iScroll-wrapper-headtabs', {
        scrollX: true,
        scrollY: false,
        momentum: false,
        snap: true,
        snapSpeed: 400,
        keyBindings: true,
        indicators: false,
        click: true,
        bounceTime: 400,
      })
      const distance = getDistance()
      myScroll.scrollTo(-1 * distance, 0, 0)
    }
    loaded()
    if (isInit) {
      isInit = false
      window.addEventListener('load', () => {
        loaded()
      })
    }
  }, [tabInfo])

  return (
    <div className="headpor">
      <div id="iScroll-wrapper-headtabs">
        <ul
          className="head-tabs homecard-scroller"
          style={{ width: width || '1rem' }}
        >
          {tabInfo.map((item, i) => (
            <li
              className={`tabs-item ${
                page + item.en === router.pathname ? 'active' : ''
              }`}
              key={i}
            >
              <Link href={page + item.en}>
                <a>
                  <span>{item.cn}</span>
                </a>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default HeadTabs
