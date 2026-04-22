import React from 'react'

import ArticleLayout from '@/components/article/WrapLayout'
import articleData from '@/seeds/article.json'
import ShopCard from '@/components/common/ShopCard'

// 输入：
// 文章信息 data：{ titleimg: xxx, title: xxx, total: xxx, like: xxx, time: xxx, tag：[ '电脑', '软件', '科技' ] }

// 相关 related: { prev: {}, next: {}, rlArticle: [], rlAsk: [] }
// { title: xxx, href: xxx }

// const data = {
//   titleimg: 'http://cdn.3cyuanli.com/img/006ZIQNjgy1gt27uiyeczj30b406imx9.jpg',
//   title: '显示器：IPS、VA、TN 屏有什么区别？该怎么选？',
//   total: 568,
//   like: 10,
//   time: '2021-08-08',
//   tag: ['显示器', 'IPS面板', 'TN面板', 'VA面板'],
// }

const data = articleData['phone']['1']

const related = {
  prev: { title: '2021年如何选购显示器？', id: '4' },
  next: { title: '如何判断电脑屏幕好坏？', id: '4' },
  rlArticle: [
    // {
    //   title: '如何判断电脑屏幕好坏？',
    //   id: '4',
    //   img: 'http://cdn.3cyuanli.com/img/v2-59b15816a9bb5e59521a4bc67280273e_ms.jpg',
    //   time: '2021-08-08',
    // },
    // {
    //   title: '如何判断电脑屏幕好坏？',
    //   id: '4',
    //   img: 'http://cdn.3cyuanli.com/img/v2-59b15816a9bb5e59521a4bc67280273e_ms.jpg',
    //   time: '2021-08-08',
    // },
    // {
    //   title: '如何判断电脑屏幕好坏？',
    //   id: '4',
    //   img: 'http://cdn.3cyuanli.com/img/v2-59b15816a9bb5e59521a4bc67280273e_ms.jpg',
    //   time: '2021-08-08',
    // },
  ],
  rlAsk: [
    // {
    //   title: '如何判断电脑屏幕好坏？',
    //   id: '4',
    //   time: '2021-08-08',
    //   anum: 5,
    // },
    // {
    //   title: '如何判断电脑屏幕好坏？',
    //   id: '4',
    //   time: '2021-08-08',
    //   anum: 5,
    // },
    // {
    //   title: '如何判断电脑屏幕好坏？',
    //   id: '4',
    //   time: '2021-08-08',
    //   anum: 5,
    // },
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
        <ShopCard
          img="https://cdn.ourplay.net/xspace/news/1605076329231282.png"
          links={{
            jd: 'https://union-click.jd.com/jdc?e=&p=JF8BAOAJK1olXDYCVV9cCEoQBGkLH18lGVlaCgFtUQ5SQi0DBUVNGFJeSwUIFxlJX3EIGloUXQcFU1heDE8IWipURmtJNXsKVSUZCSt1GRtIUhMQJgF2JyE9BEcnBm8JGl8XXAADU25eCUsQAmkJHV4WbTYCVW4LZksWAm4JGl4WWQ4yVl9cCkMXC2cBGWsVWgQBU1tdCE8TBGkOK1wVVDZZATBYWEJHBW9aGlIdXQQLZG5tC3snM284GGtXMwVVAVpbWkgTAj8OG15AXg8LBltYCUlEB2kAHQkUDwNQZFxcCU8eMw',
            tm: 'https://uland.taobao.com/coupon/edetail?e=RqceGUaP2FINfLV8niU3RxsUty%2FyJZUCIUcOemCte8jHoQe1tkK55Y3Ly3%2FGdTXwLESs7Tb8HPgN%2BoQUE6FNzHQvnHWoejk3LSMJuv8x9T4DdyxS9Plm%2FMvgBsPFaRP7u0uZ06owxZZvaXkR48jScDUDEpX3dWKhyiJSgRE71VTgaLvMsJZh9nhyHO%2FKhF5gsXwp43pyqpz%2FOua2kVjrsQ%3D%3D&app_pvid=59590_11.92.51.27_641_1632641320634&ptl=floorId%3A17741&app_pvid%3A59590_11.92.51.27_641_1632641320634&tpp_pvid%3A&union_lens=lensId%3APUB%401632641272%400b1a2598_11da_17c2100c8e4_74e5%40022MHyzXisyDExS2qDmUdSpf',
            pdd: 'xxxxx',
            sn: 'xxxxx',
          }}
        />
        <p>
          像手机屏幕类似的 LCD、OLED 屏幕一样，电脑显示器的常见面板分为
          IPS、VA、TN 三类。
        </p>
        <a href="#">三星xxxx</a>
        <p>
          束带结发辣三丁杰弗里斯大房间矢口抵赖就发了大家啊时空裂缝结算单考虑
        </p>
      </div>
    </ArticleLayout>
  )
}

export default index
