// 装机指南
import React from 'react'

import FindLayout from '@/components/find/WrapLayout'
import WaterFall from '@/components/find/waterfall'
import sceneData from '@/seeds/scene.json'

const data = [sceneData['1']]

const Find = () => {
  return (
    <FindLayout title="装机指南">
      <div className="find" id="iScroll-wrapper-find">
        <WaterFall data={data} />
      </div>
    </FindLayout>
  )
}

export default Find
