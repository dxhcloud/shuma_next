// 软件指南
import React from 'react'

import RankLayout from '@/components/rank/WrapLayout'
import RankTab from '@/components/rank/RankTab'
import HotTab from '@/components/rank/HotTab'
import RankList from '@/components/rank/RankList'
import articleData from '@/seeds/article.json'

const data = [articleData['1']]

const index = () => {
  return (
    <RankLayout>
      <RankTab />
      <HotTab title="软件指南"></HotTab>
      <RankList data={data}></RankList>
    </RankLayout>
  )
}

export default index
