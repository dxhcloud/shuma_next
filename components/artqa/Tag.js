import React from 'react'

const Tag = ({ list }) => {
  return (
    <ul className="tag-area clearfix">
      {list.map((v, i) => (
        <li className="tag-item waves" key={i}>
          <span className={i === 0 ? 'hot' : ''}>{v}</span>
        </li>
      ))}
    </ul>
  )
}

export default Tag
