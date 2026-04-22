// rsc
// import React from 'react'
import Router from 'next/router'
import { Component } from 'react'

// import HomeLayout from '@/components/home/WrapLayout'
// import HomeCard from '@/components/home/homeCard'

// const feed = {
//   title: '最好的智能电视推荐',
//   brief:
//     '尽管在小型相机和无人机中越来越受欢迎，但它的大兄弟仍然是和的重要组成部分。SD卡价格实惠，尺寸小巧，可以为你的存储空间增加额外的优势',
//   img: 'https://cdn.ourplay.net/xspace/news/1591432149530319.jpg',
// }

// const arr = [
//   feed,
//   feed,
//   feed,
//   feed,
//   feed,
//   feed,
//   feed,
//   feed,
//   feed,
//   feed,
//   feed,
//   feed,
//   feed,
//   feed,
// ]

// export default function Home() {
//   return (
//     <HomeLayout>
//       <div className="home" id="iScroll-wrapper-homecard">
//         <HomeCard data={arr} />
//       </div>
//     </HomeLayout>
//   )
// }

export default class Index extends Component {
  static async getInitialProps(ctx) {
    if (ctx && ctx.req) {
      ctx.res.writeHead(301, { Location: '/home/phone/' })
      ctx.res.end()
    } else {
      Router.push('/home/phone/')
    }
  }
}
