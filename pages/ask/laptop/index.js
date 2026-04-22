// 笔记本
import React from 'react'

import AskLayout from '@/components/ask/WrapLayout'
import AskCard from '@/components/ask/askCard'
import qaData from '@/seeds/qa.json'

const data = [qaData['1']]

const Ask = () => {
  return (
    <AskLayout title="笔记本">
      <div className="ask" id="iScroll-wrapper-ask">
        <AskCard data={data} />
      </div>
    </AskLayout>
  )
}

export default Ask
