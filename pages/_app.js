import React from 'react'
import { useEffect } from 'react'

import '@/styles/scss/style.scss'
import '@/public/icon/class/iconfont.css'
import 'animate.css'
import '@/lib/Waves-0.7.6/dist/waves.min.css'
import 'react-lazy-load-image-component/src/effects/blur.css'
import '@/lib/Magic/magic.min.css'
// import { isMobile } from '@/utils/tool'
// import loadjs from 'loadjs'

function MyApp({ Component, pageProps }) {
  useEffect(() => {
    import('@/public/icon/symbol/iconfont.js')
    import('@/utils/rem.js')
    import('@/lib/Waves-0.7.6/dist/waves.min.js')
    // import('@/lib/WOW/wow.min.js')
    import('@/lib/iScroll/iscroll.js')
  }, [])

  useEffect(() => {
    // 初始化波纹效果
    const tid = setTimeout(() => {
      if (!window.Waves) return
      if (!document.querySelector('.waves')) return
      window.Waves.init({ delay: 20 })
      window.Waves.attach('.waves')
    }, 500)

    // 初始化 wow，滚动动画
    // setTimeout(() => {
    //   if (!window.WOW) return
    //   new window.WOW().init()
    // }, 500)

    return () => {
      clearTimeout(tid)
    }
  })

  return <Component {...pageProps} />
}

export default MyApp
