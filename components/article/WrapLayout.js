import React from 'react'

import Layout from '@/components/common/Layout'
import Article from '@/components/article/'

const WrapLayout = ({ children, ...props }) => {
  return (
    <Layout>
      <Article {...props}>{children}</Article>
    </Layout>
  )
}

export default WrapLayout
