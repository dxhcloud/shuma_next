/* eslint-disable no-undef */
// 判断字符串是否属于该数组
// 用途：判断Tab栏路由高亮
// flag -> true: 严格相等; false: str 以 arr 为开头
export const isThisInArr = (str, arr, flag = true) =>
  (flag
    ? arr.findIndex((v) => v === str)
    : arr.findIndex((v) => str.indexOf(v) !== -1)) === -1
    ? false
    : true

// 去掉 .m-layout 底部padding
export const clearLyPd = () => {
  document.querySelector('.m-layout').style.paddingBottom = 0
}

// 输入：要显示的文字
// 抛出调用api，调用后展示，1.5s 后消失
export const toast = (msg) => {
  const nodeEle = document.createElement('div')
  nodeEle.className = 'toast animate__animated animate__fadeIn'
  nodeEle.innerText = msg

  setTimeout(() => {
    nodeEle.className = 'toast animate__animated animate__fadeOut'
    setTimeout(() => {
      document.body.removeChild(nodeEle)
    }, 1000)
  }, 1500)
  document.body.appendChild(nodeEle)
}

//定义加入收藏夹函数
export const addFavorite = (siteUrl, siteName) => {
  //捕获加入收藏过程中的异常
  const msg = '当前使用浏览器需要手动添加至书签!'
  try {
    //判断浏览器是否支持 document.all
    if (window.external.addFavorite) {
      window.external.addFavorite(siteUrl, siteName)
      //如果支持则用external方式加入收藏夹
    } else if (window.sidebar.addPanel) {
      window.sidebar.addPanel(siteName, siteUrl, '')
      //如果支持window.sidebar，则用下列方式加入收藏夹
    } else if (window.external.AddToFavoritesBar) {
      window.external.AddToFavoritesBar(siteUrl, siteName)
    } else {
      toast(msg)
    }
    //处理异常
  } catch (e) {
    toast(msg)
  }
}

// 判断是 mobile 还是 pc
// 是 mobile 返回 true，否则返回 false
export const isMobile = () =>
  navigator.userAgent.match(
    /(phone|pad|pod|iPhone|iPod|ios|iPad|Android|Mobile|BlackBerry|IEMobile|MQQBrowser|JUC|Fennec|wOSBrowser|BrowserNG|WebOS|Symbian|Windows Phone)/i
  )
    ? true
    : false
