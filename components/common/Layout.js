import React from 'react'
import Head from 'next/head'

// import Footer from '@/components/common/Footer'

// 输入：TDK

const Layout = ({ children }) => {
  return (
    <div className="m-layout">
      <Head>
        <meta content="webkit" name="renderer" />
        <meta
          content="width=device-width, initial-scale=1, maximum-scale=1, minimum-scale=1, user-scalable=no"
          name="viewport"
        ></meta>
        <link href="/favicon.ico" rel="icon" type="image/x-icon" />
      </Head>
      {children}
    </div>
  )
}

export default Layout
