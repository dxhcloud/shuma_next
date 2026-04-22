import React from 'react'

import ArticleLayout from '@/components/article/WrapLayout'
import sceneData from '@/seeds/scene.json'

// 输入：
// 文章信息 data：{ titleimg: xxx, title: xxx, total: xxx, like: xxx, time: xxx, tag：[ '电脑', '软件', '科技' ] }

// 相关 related: { prev: {}, next: {}, rlArticle: [], rlAsk: [] }
// { title: xxx, href: xxx }

const data = sceneData[1]
const related = {
  prev: { title: '2021年如何选购显示器？', href: '/article/123' },
  next: { title: '如何判断电脑屏幕好坏？', href: '/article/456' },
  rlArticle: [
    {
      title: '如何判断电脑屏幕好坏？',
      href: '/article/456',
      img: 'http://cdn.3cyuanli.com/img/v2-59b15816a9bb5e59521a4bc67280273e_ms.jpg',
      time: '2021-08-08',
    },
    {
      title: '如何判断电脑屏幕好坏？',
      href: '/article/456',
      img: 'http://cdn.3cyuanli.com/img/v2-59b15816a9bb5e59521a4bc67280273e_ms.jpg',
      time: '2021-08-08',
    },
    {
      title: '如何判断电脑屏幕好坏？',
      href: '/article/456',
      img: 'http://cdn.3cyuanli.com/img/v2-59b15816a9bb5e59521a4bc67280273e_ms.jpg',
      time: '2021-08-08',
    },
  ],
  rlAsk: [
    {
      title: '如何判断电脑屏幕好坏？',
      href: '/article/456',
      time: '2021-08-08',
      anum: 5,
    },
    {
      title: '如何判断电脑屏幕好坏？',
      href: '/article/456',
      time: '2021-08-08',
      anum: 5,
    },
    {
      title: '如何判断电脑屏幕好坏？',
      href: '/article/456',
      time: '2021-08-08',
      anum: 5,
    },
  ],
}

const index = () => {
  return (
    <ArticleLayout data={data} related={related}>
      <div className="art-rich">
        <p>
          像手机屏幕类似的 LCD、OLED 屏幕一样，电脑显示器的常见面板分为
          IPS、VA、TN 三类。
        </p>
        <img
          alt=""
          src="https://pic3.zhimg.com/80/v2-edc3cdc12b90763044ada121e1b133c6_1440w.jpg"
        />
        <p>
          像手机屏幕类似的 LCD、OLED 屏幕一样，电脑显示器的常见面板分为
          IPS、VA、TN 三类。
        </p>
        <p>
          束带结发辣三丁杰弗里斯大房间矢口抵赖就发了大家啊时空裂缝结算单考虑
        </p>
      </div>
    </ArticleLayout>
  )
}

export default index
