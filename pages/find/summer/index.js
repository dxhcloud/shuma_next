// 夏季必备
import React from 'react'

import FindLayout from '@/components/find/WrapLayout'
import WaterFall from '@/components/find/waterfall'
import sceneData from '@/seeds/scene.json'

const data = [
  sceneData['summer']['1'],
  sceneData['summer']['2'],
  sceneData['summer']['3'],
  sceneData['summer']['4'],
  sceneData['summer']['5'],
  sceneData['summer']['6'],
  sceneData['summer']['2'],
  sceneData['summer']['3'],
]

const Find = () => {
  return (
    <FindLayout title="夏季必备">
      <div className="find" id="iScroll-wrapper-find">
        <WaterFall data={data} />
      </div>
    </FindLayout>
  )
}

export default Find
