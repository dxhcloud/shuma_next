import React from 'react'
import { useEffect } from 'react'
import Link from 'next/link'

import { LazyLoadImage } from 'react-lazy-load-image-component'
import Footer from '@/components/common/Footer'

// 输入：{title: xxx, brief: xxx, titleimg: xxx, href: xxx }
let isInit = true

const HomeCard = ({ data }) => {
  useEffect(() => {
    function loaded() {
      if (!window.IScroll) {
        setTimeout(() => {
          loaded()
        }, 200)
        return
      }
      new window.IScroll('#iScroll-wrapper-homecard', {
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
    <div className="homecard-scroller">
      {data.map((v) => (
        <div className={'home-card waves'} key={v.id}>
          <Link href={`/article/${v.id}`}>
            <a>
              <div className="card-banner">
                <LazyLoadImage alt={v.title} effect="blur" src={v.titleimg} />
              </div>
              <div className="card-contents">
                <h3 className="card-title txt-cut-2">{v.title}</h3>
                <div className="card-brief txt-cut-2">{v.brief}</div>
              </div>
            </a>
          </Link>
        </div>
      ))}
      <Footer />
    </div>
  )
}

export default HomeCard
