import React from 'react'
import Link from 'next/link'

import { LazyLoadImage } from 'react-lazy-load-image-component'

const WaterFallItem = ({ data }) => (
  <div className={'wf-item waves'}>
    <Link href={`/article/${data.id}`}>
      <a>
        <div className="wf-banner">
          <LazyLoadImage src={data.titleimg} />
        </div>
        <div className="wf-contents">
          <div className="wf-title txt-cut-2">{data.title}</div>
          <div className="wf-brief txt-cut-3">{data.brief}</div>
        </div>
      </a>
    </Link>
  </div>
)

export default WaterFallItem
