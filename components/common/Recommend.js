import React from 'react'
import Link from 'next/link'

const Recommend = ({ related, order = 'article' }) => {
  const rlArticle = (
    <div className="rl-article">
      <h3 className="block-title">推荐阅读</h3>
      <ul className="list">
        {related.rlArticle &&
          related.rlArticle.map((v, i) => (
            <li className="list-item waves" key={i}>
              <Link href={`/article/${v.id}`}>
                <a>
                  <div className="item-desc">
                    <div className="item-title txt-cut-2">{v.title}</div>
                    <div className="item-footer">{v.time}</div>
                  </div>
                  <img alt="" src={v.img} />
                </a>
              </Link>
            </li>
          ))}
      </ul>
    </div>
  )

  const rlAsk = (
    <div className="rl-ask">
      <h3 className="block-title">相关问答</h3>
      <ul className="list">
        {related.rlAsk &&
          related.rlAsk.map((v, i) => (
            <li className="list-item waves" key={i}>
              <Link href={`/artqa/${v.id}`}>
                <a>
                  <div className="item-desc">
                    <div className="item-title txt-cut-2">{v.title}</div>
                    <div className="item-footer">
                      <span className="info-time">{v.time}</span>
                      <span className="info-num">{`${v.anum} 回答`}</span>
                    </div>
                  </div>
                </a>
              </Link>
            </li>
          ))}
      </ul>
    </div>
  )

  return (
    <div className="recommend">
      {order === 'article' ? (
        <>
          {rlArticle}
          {rlAsk}
        </>
      ) : (
        <>
          {rlAsk}
          {rlArticle}
        </>
      )}
    </div>
  )
}

export default Recommend
