import React from 'react'
import calcFun from '@/utils/dltools/calc'
import { useEffect, useState } from 'react'

function getArrSame(arr1, arr2) {
  return arr1.filter((v) => arr2.indexOf(v) !== -1).length
}

let timeId

const index = () => {
  const [before, setBefore] = useState([])
  const [after, setAfter] = useState([])

  const [cNumBefore, setCNumBefore] = useState(0)
  const [cNumAfter, setCNumAfter] = useState(0)

  const [status, setStatus] = useState(false)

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

  const pause = () => {
    clearInterval(timeId)
  }

  const print = () => {
    console.log('record', record)
  }

  const statistics = () => {
    console.log('total', total)
  }

  const handleGenerate = () => {
    const result = calcFun()
    const nbefore = getArrSame(cbefore, result[0])
    const nafter = getArrSame(cafter, result[1])

    if (nbefore + nafter === 7) {
      pause()
      setStatus((prev) => !prev)
    }

    setBefore(result[0])
    setAfter(result[1])
    setCNumBefore(nbefore)
    setCNumAfter(nafter)
    setRecord((prev) => [...prev, [...result[0], ...result[1]]])
    setTotal((prev) => {
      return {
        ...prev,
        all: prev.all + 1,
        [nbefore + nafter]: prev[nbefore + nafter] + 1,
      }
    })
  }

  const autoGenerate = () => {
    if (!status) {
      timeId = setInterval(() => {
        handleGenerate()
      }, 10)
    } else {
      pause()
    }
    setStatus((prev) => !prev)
  }

  // useEffect(() => {
  //   if (cNumBefore + cNumAfter >= 3) {
  //     pause()
  //     setStatus((prev) => !prev)
  //     statistics()
  //   }
  // }, [cNumBefore, cNumAfter])

  useEffect(() => {
    handleGenerate()
  }, [])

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
            <td>{before.join(',')}</td>
            <td>{after.join(',')}</td>
          </tr>
          <tr>
            <td>命中个数</td>
            <td>{cNumBefore}</td>
            <td>{cNumAfter}</td>
          </tr>
        </tbody>
      </table>
      <div style={{ marginTop: 10, textAlign: 'center' }}>
        <button
          onClick={handleGenerate}
          style={{ width: 60, height: 30, borderRadius: 15, margin: 10 }}
        >
          生成
        </button>
        <button
          onClick={autoGenerate}
          style={{ width: 60, height: 30, borderRadius: 15, margin: 10 }}
        >
          {status ? '暂停' : '自动'}
        </button>
      </div>
      <div style={{ marginTop: 0, textAlign: 'center' }}>
        <button
          onClick={print}
          style={{ width: 60, height: 30, borderRadius: 15, margin: 10 }}
        >
          记录
        </button>
        <button
          onClick={statistics}
          style={{ width: 60, height: 30, borderRadius: 15, margin: 10 }}
        >
          统计
        </button>
      </div>
    </div>
  )
}

export default index
