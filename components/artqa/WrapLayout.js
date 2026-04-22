import React from 'react'

import Layout from '@/components/common/Layout'
import Artqa from '@/components/artqa/'

const WrapLayout = ({ children, ...props }) => {
  return (
    <Layout>
      <Artqa {...props}>{children}</Artqa>
    </Layout>
  )
}

export default WrapLayout
