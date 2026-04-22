import React from 'react'
import { useEffect } from 'react'

import Recommend from '@/components/common/Recommend'
import Tag from './Tag'
import ActionBar, { chgIcon } from '@/components/common/ActionBar'
import BackTop, { chgDisplay } from '@/components/common/BackTop'
import Footer from '@/components/common/Footer'
import { NextSeo } from 'next-seo'
// import useViewImage from '@/utils/hooks/useViewImage'
// import ImageView from '@/components/common/ImageView'

// 接收：
// 文章信息 data：{ titleimg: xxx, title: xxx, total: xxx, like: xxx, time: xxx, tag：[ '电脑', '软件', '科技' ] }

// 相关 related: { prev: {}, next: {}, article: [], ask: [] }
// { title: xxx, href: xxx }
let isInit = true

const Article = ({ children, data, related }) => {
  // useViewImage()

  useEffect(() => {
    function loaded() {
      if (!window.IScroll) {
        setTimeout(() => {
          loaded()
        }, 200)
        return
      }
      const myScroll = new window.IScroll('#iScroll-wrapper-article', {
        mouseWheel: true,
        scrollbars: true,
        fadeScrollbars: true,
        interactiveScrollbars: true,
        shrinkScrollbars: 'clip',
        click: true,
        bounceTime: 400,
      })
      const artBody = document.querySelector('.art-main').offsetHeight
      myScroll.on('scrollEnd', function () {
        chgDisplay(Math.abs(this.y) > 800, () => {
          myScroll.scrollTo(0, 0, 300)
        })

        if (Math.abs(this.y) > artBody) {
          chgIcon()
        }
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
            content: data.seo.keywords,
          },
        ]}
        description={data.seo.description}
        title={`${data.title}-数码原理`}
      />
      <div className="article">
        <div id="iScroll-wrapper-article">
          <div className="art-content">
            <img alt="" className="title-img" src={data.titleimg} />
            <article className="art-main" id="main">
              <header className="art-header">
                <h1 className="art-title">{data.title}</h1>
                <div className="post-info">
                  <i className="iconfont icon-riqi"></i>
                  <span>最近更新</span>
                  <span>{data.utime}</span>
                </div>
                {/* <p className="disclosure">
                <span>披露</span>：这篇内容受读者支持，如果您点击页面上的某些链接，我们可能会获得少量佣金。
              </p> */}
              </header>
              {children}
              <Tag list={data.tag} />
            </article>
            <Recommend order="article" related={related} />
            <Footer />
          </div>
        </div>
        <BackTop />
        <ActionBar
          like={data.like}
          loadCb={() => {
            // 文档加载完毕，底部框弹出
            const actionBar = document.querySelector('.action-bar')
            actionBar.classList.add('animate__slideInUp')
          }}
        />
        {/* <ImageView /> */}
      </div>
    </>
  )
}

export default Article
