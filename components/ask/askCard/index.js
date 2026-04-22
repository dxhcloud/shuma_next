import React from 'react'
import { useEffect } from 'react'
import Link from 'next/link'
import Footer from '@/components/common/Footer'

// 输入数据：{ time, title, anum, ranum }
// anum: ask-num
// ranum: relate-article-num
let isInit = true

const AskCard = ({ data }) => {
  useEffect(() => {
    function loaded() {
      if (!window.IScroll) {
        setTimeout(() => {
          loaded()
        }, 200)
        return
      }
      new window.IScroll('#iScroll-wrapper-ask', {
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
    <div className="ask-card">
      {data.map((v, i) => (
        <div key={i}>
          <Link href={`/artqa/${v.id}`}>
            <a className="card-item waves">
              <div className="card-head">
                <h3 className="card-title txt-cut-2">{v.qs.title}</h3>
                <div className="card-info clearfix">
                  <span className="info-time">{v.qs.utime.split(' ')[0]}</span>
                  <span className="info-num">{`${v.as.asnum} 回答 · 3 文章`}</span>
                </div>
              </div>
              <div className="card-extra">
                <button className="waves">
                  <i className="iconfont icon-chakan"></i> 查看
                </button>
              </div>
            </a>
          </Link>
        </div>
      ))}
      <Footer />
    </div>
  )
}

export default AskCard
