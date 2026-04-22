// 手机
import React from 'react'

import RankLayout from '@/components/rank/WrapLayout'
import RankTab from '@/components/rank/RankTab'
import CateTab from '@/components/rank/CateTab'
import CateMain from '@/components/rank/CateMain'
import articleData from '@/seeds/article.json'

const data = [
  articleData['phone']['1'],
  articleData['phone']['2'],
  articleData['phone']['3'],
  articleData['phone']['4'],
  articleData['phone']['5'],
  articleData['phone']['6'],
]

const index = () => {
  return (
    <RankLayout>
      <RankTab />
      <div className="cate-content">
        <CateTab title="手机" />
        <CateMain data={data} />
      </div>
    </RankLayout>
  )
}

export default index
