import React from 'react'
import { useState } from 'react'

import observer from '@/utils/observer'

const ImageView = () => {
  const [hide, setHide] = useState(false)
  const [show, setShow] = useState(false)
  const [imgUrl, setImgUrl] = useState(null)

  const closeImgView = () => {
    setHide(true)
    setShow(false)
  }

  observer.subscribe('checkPhoto', (url) => {
    setHide(false)
    setShow(true)
    setImgUrl(url)
  })

  return (
    <>
      {imgUrl && (
        <>
          <div
            className={'lightbox-overlay animate__animated'}
            onClick={closeImgView}
            style={{ display: hide ? 'none' : 'block' }}
          ></div>
          <div
            className={`lightbox animate__animated ${
              hide ? 'animate__zoomOut' : ''
            } ${show ? 'animate__zoomIn' : ''}`}
            style={{ display: hide ? 'none' : 'block' }}
          >
            <img alt="" src={imgUrl} />
          </div>
        </>
      )}
    </>
  )
}

export default ImageView
