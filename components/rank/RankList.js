import React from 'react'
import { useEffect } from 'react'
import Link from 'next/link'

import { LazyLoadImage } from 'react-lazy-load-image-component'
import Footer from '@/components/common/Footer'

// 输入排名数据： { title: xxx, brief: xxx, img: xxx, time: xxx }
let isInit = true

const RankList = ({ data }) => {
  useEffect(() => {
    function loaded() {
      if (!window.IScroll) {
        setTimeout(() => {
          loaded()
        }, 200)
        return
      }
      new window.IScroll('#iScroll-wrapper-ranklist', {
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
    <div id="iScroll-wrapper-ranklist">
      <div className="rank-list">
        {data.map((v, i) => (
          <div className="list-item waves" key={i}>
            <Link href={`/article/${v.id}`}>
              <a>
                <div className="rank-card">
                  <div className="card-index">
                    <span className="index-text">{i + 1}</span>
                  </div>
                  <div className="card-cover">
                    <LazyLoadImage
                      effect={i > 5 ? 'blur' : ''}
                      src={v.titleimg}
                    />
                  </div>
                  <div className="card-content">
                    <h3 className="card-title one-txt-cut">{v.title}</h3>
                    <div className="card-brief txt-cut-2">{v.brief}</div>
                    <div className="card-info">{v.time}</div>
                  </div>
                </div>
              </a>
            </Link>
          </div>
        ))}
        <Footer />
      </div>
    </div>
  )
}

export default RankList
