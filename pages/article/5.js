import React from 'react'

import ArticleLayout from '@/components/article/WrapLayout'
import articleData from '@/seeds/article.json'
// import ShopCard from '@/components/common/ShopCard'

const data = articleData['phone']['5']

const related = {
  prev: { title: '2021年如何选购显示器？', id: '4' },
  next: { title: '如何判断电脑屏幕好坏？', id: '4' },
  rlArticle: [],
  rlAsk: [],
}

const index = () => {
  return (
    <ArticleLayout data={data} related={related}>
      <div className="art-rich">
        <h3>麒麟</h3>
        <p>9系：旗舰芯片</p>
        <p>8系：中端（基本是终端杀手）</p>
        <p>7系：目前只有710A一个型号，基本可以忽略</p>
        <h3>骁龙</h3>
        <p>8系：旗舰芯片</p>
        <p>7系：中端（相较于其他中端芯片，性能较弱）</p>
        <p>6系：入门芯片</p>
        <p>4系：基本是用在500元以下的手机里</p>
        <h3>天玑</h3>
        <p>因为目前联发科的5G芯片只有天玑一个系列，所以我们就说天玑</p>
        <p>天玑1000系列：目前的旗舰系列</p>
        <p>天玑800系列： 中端</p>
        <p>天玑700系列： 入门</p>
        <p>
          这是目前的市场现状，最捉摸不透的就是天玑的下一代旗舰芯片会以何种方式命名，不过到那时，各位应该可以自己去了解了，我也会在这里更新。
        </p>
      </div>
    </ArticleLayout>
  )
}

export default index
