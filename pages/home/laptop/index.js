// rsc
// 笔记本
import React from 'react'

import HomeLayout from '@/components/home/WrapLayout'
import HomeCard from '@/components/home/homeCard'
import articleData from '@/seeds/article.json'

const arr = [articleData['1']]

export default function Home() {
  return (
    <HomeLayout title="笔记本">
      <div className="home" id="iScroll-wrapper-homecard">
        <HomeCard data={arr} />
      </div>
    </HomeLayout>
  )
}
