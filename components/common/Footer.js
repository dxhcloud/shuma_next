import React from 'react'
import Link from 'next/link'

const Footer = () => {
  const date = new Date()
  const year = date.getFullYear()
  return (
    <footer className="m-footer">
      <p>
        © {year} 数码原理 -{' '}
        <Link href="https://beian.miit.gov.cn">
          <a target="_blank">豫ICP备2021024970号-1</a>
        </Link>
      </p>
      <p>
        <img alt="" className="img-police" src="/images/police.png" />
        <Link href="http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=41152802000123">
          <a target="_blank">豫公网安备 41152802000123号</a>
        </Link>
      </p>
    </footer>
  )
}

export default Footer
