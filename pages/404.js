import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState, useEffect } from 'react'

const Custom404 = () => {
  const [count, setCount] = useState(3)
  const router = useRouter()
  useEffect(() => {
    const timeHandler = setInterval(() => {
      setCount((prev) => {
        const next = prev - 1
        if (next === 0) {
          clearInterval(timeHandler)
          router.push('/home/phone')
        }
        return next
      })
    }, 1000)
  }, [])

  return (
    <div style={{ textAlign: 'center', paddingTop: 100 }}>
      没有当前页面
      <br />
      <br />
      {count} 秒后自动返回首页
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <Link href="/home/phone">
        <a>点击手动返回首页</a>
      </Link>
    </div>
  )
}

export default Custom404
