import React from 'react'
import calcFun from '@/utils/dltools/calc'
import { useEffect, useState } from 'react'

function getArrSame(arr1, arr2) {
  return arr1.filter((v) => arr2.indexOf(v) !== -1).length
}

// 开始，暂停，结束
// 预计时间、累计时间

// let timeId

const index = () => {
  const [record, setRecord] = useState([])
  const [total, setTotal] = useState({
    all: 0,
    0: 0,
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
    7: 0,
  })

  const correct = [11, 18, 21, 22, 33, 5, 6]
  const cbefore = correct.slice(0, 5).sort((a, b) => a - b)
  const cafter = correct.slice(-2).sort((a, b) => a - b)

  return (
    <div style={{ marginTop: 80 }}>
      <h1 style={{ textAlign: 'center', fontSize: 18 }}>
        当前日期：{new Date().toLocaleDateString()}
      </h1>
      <table
        style={{
          border: '1px solid #000',
          width: '100%',
          textAlign: 'center',
          marginTop: 20,
          borderSpacing: 10,
        }}
      >
        <thead>
          <tr>
            <th>类别</th>
            <th>前区</th>
            <th>后区</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>目标</td>
            <td>{cbefore.join(',')}</td>
            <td>{cafter.join(',')}</td>
          </tr>
          <tr>
            <td>生成({total.all})</td>
            <td>aaa</td>
            <td>bbb</td>
          </tr>
          <tr>
            <td>命中个数</td>
            <td>ccc</td>
            <td>ddd</td>
          </tr>
        </tbody>
      </table>
      <div style={{ marginTop: 10, textAlign: 'center' }}>
        <button style={{ width: 60, height: 30, borderRadius: 15, margin: 10 }}>
          生成
        </button>
        <button style={{ width: 60, height: 30, borderRadius: 15, margin: 10 }}>
          自动
        </button>
      </div>
      <div style={{ marginTop: 0, textAlign: 'center' }}>
        <button style={{ width: 60, height: 30, borderRadius: 15, margin: 10 }}>
          记录
        </button>
        <button style={{ width: 60, height: 30, borderRadius: 15, margin: 10 }}>
          统计
        </button>
      </div>
    </div>
  )
}

export default index
