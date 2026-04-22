import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import { NextSeo } from 'next-seo'

const linkArr = [
  { href: '/rank/hotarticle', title: '热门好文' },
  { href: '/rank/hotqa', title: '热门问答' },
  { href: '/rank/hardware', title: '硬件指北' },
  { href: '/rank/software', title: '软件指南' },
]

const HotTab = ({ title }) => {
  const router = useRouter()
  useEffect(() => {
    // 功能：左右滑动切换tab栏
    let startx, starty, endx, endy, nx, ny, angle // movex, movey,

    function turn(direction) {
      let index = linkArr.findIndex((v) => v.href === router.pathname)
      if (direction === 'right') {
        if (index === 0) {
          index = linkArr.length - 1
        } else {
          index -= 1
        }
      } else if (direction === 'left') {
        if (index === linkArr.length - 1) {
          index = 0
        } else {
          index += 1
        }
      }
      router.push(linkArr[index].href)
    }

    function touchs(event) {
      //通过if语句判断event.type执行了哪个触摸事件
      if (event.type === 'touchstart') {
        // console.log('开始')
        //获取开始的位置数组的第一个触摸位置
        const touch = event.targetTouches[0]
        //获取第一个坐标的X轴
        startx = Math.floor(touch.pageX)
        //获取第一个坐标的X轴
        starty = Math.floor(touch.pageY)
        return false
        //触摸中的坐标获取
      } else if (event.type === 'touchmove') {
        // console.log('滑动中')
        // const touch = event.targetTouches[0]

        // movex = Math.floor(touch.pageX)
        // movey = Math.floor(touch.pageY)
        // movex, movey
        return false
        //当手指离开屏幕或系统取消触摸事件的时候
      } else if (event.type === 'touchend' || event.type === 'touchcancel') {
        //获取最后的坐标位置
        endx = Math.floor(event.changedTouches[0].pageX)
        endy = Math.floor(event.changedTouches[0].pageY)
        // console.log('结束')

        //获取开始位置和离开位置的距离
        nx = endx - startx
        ny = endy - starty

        //通过坐标计算角度公式 Math.atan2(y,x)*180/Math.PI
        angle = (Math.atan2(ny, nx) * 180) / Math.PI

        if (Math.abs(nx) <= 1 || Math.abs(ny) <= 1) {
          // console.log('滑动距离太小')
          return false
        }

        //通过滑动的角度判断触摸的方向
        if (angle < 45 && angle >= -45) {
          // console.log('右滑动', nx)
          if (nx > 100) turn('right')
          return false
        } else if (angle < 135 && angle >= 45) {
          // console.log('下滑动')
          return false
        } else if (
          (angle <= 180 && angle >= 135) ||
          (angle >= -180 && angle < -135)
        ) {
          // console.log('左滑动')
          if (Math.abs(nx) > 100) turn('left')
          return false
        } else if (angle <= -45 && angle >= -135) {
          // console.log('上滑动')
          return false
        }
      }

      return false
    }

    // // 功能：滚动距离超过顶部高度，tab 栏固定到顶部
    // function chgtabCls() {
    //   const scrollTop = window.pageYOffset || document.documentElement.scrollTop
    //   const target = document.querySelector('.hot-tab')
    //   const rankTab = document.querySelector('.rank-tab')
    //   const offsetTop = (target && target.offsetTop) || 44
    //   if (scrollTop >= offsetTop) {
    //     target && target.classList.add('pof')
    //     rankTab && (rankTab.style.marginBottom = offsetTop + 'px')
    //   } else {
    //     target && target.classList.remove('pof')
    //     rankTab && (rankTab.style.marginBottom = 0)
    //   }
    // }

    window.addEventListener('touchstart', touchs)
    window.addEventListener('touchmove', touchs)
    window.addEventListener('touchend', touchs)
    // window.addEventListener('scroll', chgtabCls)

    return () => {
      window.removeEventListener('touchstart', touchs)
      window.removeEventListener('touchmove', touchs)
      window.removeEventListener('touchend', touchs)
      // window.removeEventListener('scroll', chgtabCls)
    }
  }, [])

  return (
    <>
      <NextSeo title={`${title}榜单-数码原理`} />
      <ul className="hot-tab">
        {linkArr.map((v, i) => (
          <li
            className={`tab-item ${v.href === router.pathname ? 'active' : ''}`}
            key={i}
          >
            <Link href={v.href}>{v.title}</Link>
          </li>
        ))}
      </ul>
    </>
  )
}

export default HotTab
