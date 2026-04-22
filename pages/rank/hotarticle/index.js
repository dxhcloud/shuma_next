// 热门好文
import React from 'react'

import RankLayout from '@/components/rank/WrapLayout'
import RankTab from '@/components/rank/RankTab'
import HotTab from '@/components/rank/HotTab'
import RankList from '@/components/rank/RankList'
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
      <HotTab title="热门好文"></HotTab>
      <RankList data={data}></RankList>
    </RankLayout>
  )
}

export default index
