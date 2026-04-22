// 笔记本
import React from 'react'

import RankLayout from '@/components/rank/WrapLayout'
import RankTab from '@/components/rank/RankTab'
import CateTab from '@/components/rank/CateTab'
import CateMain from '@/components/rank/CateMain'
import articleData from '@/seeds/article.json'

const data = [articleData['1']]

const index = () => {
  return (
    <RankLayout>
      <RankTab />
      <div className="cate-content">
        <CateTab title="笔记本" />
        <CateMain data={data} />
      </div>
    </RankLayout>
  )
}

export default index
