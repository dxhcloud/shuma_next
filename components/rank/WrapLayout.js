import React from 'react'

import Layout from '@/components/common/Layout'
import Tabbar from '@/components/common/Tabbar'

const WrapLayout = ({ children }) => {
  return (
    <Layout>
      {children}
      <Tabbar />
    </Layout>
  )
}

export default WrapLayout
