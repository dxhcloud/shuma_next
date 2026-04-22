// rsc
// 手机
import React from 'react'

import HomeLayout from '@/components/home/WrapLayout'
import HomeCard from '@/components/home/homeCard'
import articleData from '@/seeds/article.json'

const arr = [
  articleData['phone']['1'],
  articleData['phone']['2'],
  articleData['phone']['3'],
  articleData['phone']['4'],
  articleData['phone']['5'],
  articleData['phone']['6'],
  articleData['phone']['7'],
  articleData['phone']['8'],
  articleData['phone']['9'],
]

export default function Home() {
  return (
    <HomeLayout title="手机">
      <div className="home" id="iScroll-wrapper-homecard">
        <HomeCard data={arr} />
      </div>
    </HomeLayout>
  )
}
