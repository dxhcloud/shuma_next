import React from 'react'
// import debounce from 'lodash.debounce'

let clickCb = () => {}
// 功能：文章阅读完毕，显示回到顶部按钮
// 输入：判断条件、点击回调
export function chgDisplay(flag, click) {
  const target = document.querySelector('.back-top')
  if (click) clickCb = click
  if (!target) return
  if (flag) {
    target.style.display = 'block'
    target.classList.remove('animate__fadeOutRight')
    target.classList.add('animate__fadeInRight')
  } else {
    target.classList.remove('animate__fadeInRight')
    target.classList.add('animate__fadeOutRight')
  }
}

const BackTop = () => {
  return (
    <div className="back-top animate__animated" onClick={() => clickCb()}>
      <i className="iconfont icon-huidaodingbu1"></i>
    </div>
  )
}

export default BackTop
