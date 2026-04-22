import React from 'react'
import { useEffect } from 'react'
import Link from 'next/link'

// 输入：{ href: xxx, title: xxx, img: xxx }
let isInit = true

const CateMain = ({ data }) => {
  useEffect(() => {
    function loaded() {
      if (!window.IScroll) {
        setTimeout(() => {
          loaded()
        }, 200)
        return
      }
      new window.IScroll('#iScroll-wrapper-catemain', {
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

  return (
    <div className="cate-main" id="iScroll-wrapper-catemain">
      <ul className="cate-list">
        {data.map((v) => (
          <li className="cate-item waves" key={v.id}>
            <Link href={`/article/${v.id}`}>
              <a>
                <h4 className="cate-title txt-cut-2">{v.title}</h4>
                <div className="cate-extra">{v.time}</div>
              </a>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default CateMain
