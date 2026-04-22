import React from 'react'
import { useEffect } from 'react'

import ActionBar from '@/components/common/ActionBar'
import Recommend from '@/components/common/Recommend'
import Tag from './Tag'
import BackTop, { chgDisplay } from '@/components/common/BackTop'
import { clearLyPd } from '@/utils/tool'
import Footer from '@/components/common/Footer'
import { NextSeo } from 'next-seo'

// 接收
// 问题数据 qs: { title: xxx, intro: xxx, total: xxx, like: xxx, time: xxx, tag：[ '电脑', '软件', '科技' ] }

// 答案数据 as: { best: {}, other: [] }

// 相关 related: { prev: {}, next: {}, rlArticle: [], rlAsk: [] }
// { title: xxx, href: xxx }
let isInit = true

const index = ({ children, data, related }) => {
  let best = null // 最佳回答
  const otherArr = [] // 其他回答
  const { qs, as, seo } = data
  React.Children.map(children, (child, index) =>
    index === 0 ? (best = child) : otherArr.push(child)
  )

  useEffect(() => {
    clearLyPd()
  }, [])

  useEffect(() => {
    function loaded() {
      if (!window.IScroll) {
        setTimeout(() => {
          loaded()
        }, 200)
        return
      }
      const myScroll = new window.IScroll('#iScroll-wrapper-artqa', {
        mouseWheel: true,
        scrollbars: true,
        fadeScrollbars: true,
        interactiveScrollbars: true,
        shrinkScrollbars: 'clip',
        click: true,
        bounceTime: 400,
      })
      myScroll.on('scrollEnd', function () {
        chgDisplay(Math.abs(this.y) > 800, () => {
          myScroll.scrollTo(0, 0, 300)
        })
      })
      setTimeout(() => {
        myScroll.refresh()
      }, 1000)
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
    <>
      <NextSeo
        additionalMetaTags={[
          {
            name: 'keywords',
            content: seo.keywords,
          },
        ]}
        description={seo.description}
        title={`${qs.title}-数码原理`}
      />
      <div id="iScroll-wrapper-artqa">
        <div className="art-qa">
          <article className="qa-content" id="main">
            <header className="qa-header qa-module">
              <h1 className="header-title">{qs.title}</h1>
              <div className="header-intro waves">{qs.intro}</div>
              <Tag list={qs.tag} />
            </header>
            <div className="qa-main">
              <div className="best-content qa-module">
                <h3 className="qa-title">最佳回答</h3>
                <div className="best-wrap">
                  {best}
                  <ActionBar like={as.best.like} />
                </div>
              </div>
              <div className="other-content qa-module">
                <h3 className="qa-title">其他回答</h3>
                {otherArr.map((v, i) => (
                  <div className="other-wrap" key={i}>
                    {v}
                    <ActionBar like={as.other[i].like} />
                  </div>
                ))}
              </div>
            </div>
          </article>
          <Recommend order="ask" related={related} />
          <Footer />
        </div>
        <BackTop />
      </div>
    </>
  )
}

export default index
