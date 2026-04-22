import React from 'react'
import { useEffect, useState } from 'react'
import ClipboardJS from 'clipboard'

import { toast, addFavorite } from '@/utils/tool'

// 功能：滚动距离到达文章底部，分享按钮变红
export function chgIcon() {
  const target = document.querySelector('.btn-share .iconfont')
  if (!target) return
  target.classList.add('icon-fenxiang4')
  target.classList.add('animate__rubberBand')
}

const ActionBar = ({ loadCb, like }) => {
  const [route, setRoute] = useState('') // 当前页面路径
  const [ilike, setilike] = useState(like)

  useEffect(() => {
    if (loadCb) loadCb()
    setRoute(location.href)
  }, [])

  const giveLike = () => {
    setilike(ilike + 1)
  }

  const addBookMark = () => {
    addFavorite(route, '数码原理')
  }

  const copyUrl = () => {
    const clipboard = new ClipboardJS('.btn-url')
    clipboard.on('success', function (e) {
      toast('复制成功')
      e.clearSelection()
    })
    clipboard.on('error', function () {})
  }

  const shareUrl = () => {
    console.log('share')
  }

  return (
    <div className="action-bar animate__animated">
      <div className="action-content">
        <button className="btn-like waves" onClick={giveLike}>
          <i className="iconfont icon-dianzan_active"></i>
          <span className="like-num">{ilike}</span>
        </button>
        <button className="btn-collect" onClick={addBookMark}>
          <i className="iconfont icon-shoucang"></i>
        </button>
        <button
          className="btn-url"
          data-clipboard-text={route}
          onClick={copyUrl}
        >
          <i className="iconfont icon-lianjie"></i>
        </button>
        <button className="btn-share" onClick={shareUrl}>
          <i className="iconfont icon-fenxiang2 animate__animated"></i>
        </button>
      </div>
    </div>
  )
}

export default ActionBar
