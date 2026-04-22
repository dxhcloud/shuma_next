import { useEffect } from 'react'

import observer from '@/utils/observer'

export default function useViewImage() {
  useEffect(() => {
    const imgs = document.querySelectorAll('#main img')
    imgs.forEach((v) => {
      v.addEventListener('click', () => {
        observer.dispatch('checkPhoto', v.currentSrc)
      })
    })
  }, [])
}
