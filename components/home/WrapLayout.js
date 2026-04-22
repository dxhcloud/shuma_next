import React from 'react'

import Layout from '@/components/common/Layout'
import tabData from '@/seeds/tab.json'
import Tabbar from '@/components/common/Tabbar'
import HeadTabs from '@/components/common/HeadTabs'
import { NextSeo } from 'next-seo'

const WrapLayout = ({ children, title }) => {
  const tabInfo = tabData['categories']
  return (
    <>
      <NextSeo title={`${title}精选文章-数码原理`} />
      <Layout>
        {tabInfo && (
          <HeadTabs page="/home/" tabInfo={tabInfo} width="1.18rem" />
        )}
        {children}
        <Tabbar />
      </Layout>
    </>
  )
}

export default WrapLayout
