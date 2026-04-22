import React from 'react'
import { useEffect } from 'react'

import WaterFallItem from './WaterFallItem'

// 输入：接收数据 {title, brief, img }
// 输出：完整的
let isInit = true

const WaterFall = ({ data }) => {
  useEffect(() => {
    function loaded() {
      if (!window.IScroll) {
        setTimeout(() => {
          loaded()
        }, 200)
        return
      }
      new window.IScroll('#iScroll-wrapper-find', {
        mouseWheel: true,
        scrollbars: true,
        fadeScrollbars: true,
        interactiveScrollbars: true,
        shrinkScrollbars: 'clip',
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
  }, [data])

  const left = data.filter((v, i) => i % 2 === 0)
  const right = data.filter((v, i) => i % 2 === 1)

  return (
    <div className="waterfall clearfix">
      <div className="wf-left">
        {left.map((v, i) => (
          <WaterFallItem data={v} key={`left-${i}`} />
        ))}
      </div>
      <div className="wf-right">
        {right.map((v, i) => (
          <WaterFallItem data={v} key={`right-${i}`} />
        ))}
      </div>
    </div>
  )
}

export default WaterFall
