import React from 'react'

// 输入一张商品图片 img
// 链接：
// links: {
//   jd: 'xxxxxx',      京东
//   tm: 'xxxxxx',      天猫
//   pdd: 'xxxxx',      拼多多
//   sn: 'xxxxx',       苏宁
//   mgj: 'xxxxx',      蘑菇街
//   dm: 'xxxxxx',      多麦
//   az: 'xxxxx',       亚马逊
// }

const ShopCard = ({ img, links }) => {
  return (
    <div className="shop-card">
      {img && <img className="img" src={img} />}
      <ul className="shop-links">
        {links.jd && (
          <li className="jd">
            <a href={links.jd} target="_blank">
              <svg aria-hidden="true" className="icon">
                <use xlinkHref="#icon-jingdong1"></use>
              </svg>
              <span>京东</span>
            </a>
          </li>
        )}
        {links.tm && (
          <li className="tm">
            <a href={links.tm} target="_blank">
              <svg aria-hidden="true" className="icon">
                <use xlinkHref="#icon-tm"></use>
              </svg>
              <span>天猫</span>
            </a>
          </li>
        )}
        {links.pdd && (
          <li className="pdd">
            <a href={links.pdd} target="_blank">
              <svg aria-hidden="true" className="icon">
                <use xlinkHref="#icon-pdd"></use>
              </svg>
              <span>拼多多</span>
            </a>
          </li>
        )}
        {links.sn && (
          <li className="sn">
            <a href={links.sn} target="_blank">
              <svg aria-hidden="true" className="icon">
                <use xlinkHref="#icon-suningyigou"></use>
              </svg>
              <span>苏宁</span>
            </a>
          </li>
        )}
        {/* {links.mgj && <li className="mgj">蘑菇街</li>}
        {links.dm && <li className="dm">多麦</li>}
        {links.az && <li className="az">亚马逊</li>} */}
      </ul>
    </div>
  )
}

export default ShopCard
