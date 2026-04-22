import React from 'react'

import ArtqaLayout from '@/components/artqa/WrapLayout'
import qaData from '@/seeds/qa.json'

// 输入：
// 问题数据 qs: { title: xxx, intro: xxx, total: xxx, like: xxx, time: xxx, tag：[ '电脑', '软件', '科技' ] }

// 答案数据 as: { best: {}, other: [] }

// 相关 related: { prev: {}, next: {}, rlArticle: [], rlAsk: [] }
// { title: xxx, href: xxx }

const data = qaData['1']

// const qs = {
//   title: '如何看待东京奥运会巩立姣铅球劲敌桑德斯在颁奖仪式上做抗议动作？',
//   intro:
//     '东京奥运会女子铅球颁奖仪式上，银牌得主、美国选手桑德斯在领奖时做出了一个「双手举过头顶交叉」的「X」型手势，表达与「被压迫的人们团结一心」。',
//   total: 123,
//   like: 12,
//   ctime: '2021-08-09',
//   utime: '2021-08-09',
//   tag: ['电脑', '软件', '科技'],
// }

// const as = {
//   best: {
//     total: 123,
//     like: 12,
//     ctime: '2021-08-09',
//     utime: '2021-08-09',
//   },
//   other: [
//     {
//       total: 123,
//       like: 12,
//       ctime: '2021-08-09',
//       utime: '2021-08-09',
//     },
//     {
//       total: 123,
//       like: 12,
//       ctime: '2021-08-09',
//       utime: '2021-08-09',
//     },
//   ],
// }

// const related = {
//   prev: { title: '2021年如何选购显示器？', href: '/article/123' },
//   next: { title: '如何判断电脑屏幕好坏？', href: '/article/456' },
//   rlArticle: [
//     {
//       title: '如何判断电脑屏幕好坏？',
//       href: '/article/456',
//       img: 'http://cdn.3cyuanli.com/img/v2-59b15816a9bb5e59521a4bc67280273e_ms.jpg',
//       time: '2021-08-08',
//     },
//     {
//       title: '如何判断电脑屏幕好坏？',
//       href: '/article/456',
//       img: 'http://cdn.3cyuanli.com/img/v2-59b15816a9bb5e59521a4bc67280273e_ms.jpg',
//       time: '2021-08-08',
//     },
//     {
//       title: '如何判断电脑屏幕好坏？',
//       href: '/article/456',
//       img: 'http://cdn.3cyuanli.com/img/v2-59b15816a9bb5e59521a4bc67280273e_ms.jpg',
//       time: '2021-08-08',
//     },
//   ],
//   rlAsk: [
//     {
//       title: '如何判断电脑屏幕好坏？',
//       href: '/article/456',
//       time: '2021-08-08',
//       anum: 5,
//     },
//     {
//       title: '如何判断电脑屏幕好坏？',
//       href: '/article/456',
//       time: '2021-08-08',
//       anum: 5,
//     },
//     {
//       title: '如何判断电脑屏幕好坏？',
//       href: '/article/456',
//       time: '2021-08-08',
//       anum: 5,
//     },
//   ],
// }

const related = {}

const index = () => {
  return (
    <ArtqaLayout data={data} related={related}>
      <div className="qa-best waves">
        <p>
          这个动作，应当不是针对巩立姣夺冠所做的，而是选手自身的一种政治诉求的表达。
        </p>
        <p>
          2016 年奥运会中，也有选手曾经做出过双臂交叉呈 X
          型、高举过头的抗议动作：
        </p>
      </div>
      <div className="qa-other waves">
        <p>
          但原答案不改了，我写这个回答的最想表达的意思是，如果没有他，炎黄子孙可能也会漂泊各个国家，用这样的手势在领奖台上一脸悲愤的表达自己的不满。
        </p>
        <p>
          《奥林匹克宪章》第50条规定不能出现任何政治徽章，所以中国队被要求出示报告。
        </p>
      </div>
      <div className="qa-other waves">
        <p>
          第一次看到关于黑人运动员在领奖台上抗议的消息时，我大受震撼。配上当时《读者》《意林》的文章，我认为这是尊严的体现，是民主的力量，十分感动。
        </p>
        <p>当初这样做还会被认为是英雄，而现在要被奥组委拉去接受调查。</p>
      </div>
    </ArtqaLayout>
  )
}

export default index
