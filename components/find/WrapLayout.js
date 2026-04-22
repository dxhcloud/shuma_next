import React from 'react'

import Layout from '@/components/common/Layout'
import tabData from '@/seeds/tab.json'
import Tabbar from '@/components/common/Tabbar'
import HeadTabs from '@/components/common/HeadTabs'
import { NextSeo } from 'next-seo'

const WrapLayout = ({ children, title }) => {
  const tabInfo = tabData['usecase']
  return (
    <>
      <NextSeo title={`${title}-数码原理`} />
      <Layout>
        {tabInfo && (
          <HeadTabs page="/find/" tabInfo={tabInfo} width="1.23rem" />
        )}
        {children}
        <Tabbar />
      </Layout>
    </>
  )
}

export default WrapLayout
