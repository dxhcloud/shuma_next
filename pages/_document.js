import React from 'react'
import Document, { Html, Head, Main, NextScript } from 'next/document'

export default class MyDocument extends Document {
  render() {
    return (
      <Html>
        <Head>
          {/* <meta charSet="UTF-8" />
          <meta content="True" name="HandheldFriendly" />
          <meta content="320" name="MobileOptimized" />
          <meta
            content="width=device-width, user-scalable=no,initial-scale=1, minimal-ui"
            name="viewport"
          />
          <meta content="duitang.com" name="Copyright" />
          <meta
            content="f022f3f24da5446851b9bffbd4dcf77d_1598588475"
            name="shenma-site-verification"
          /> */}
          {/* 下面两行代码可以用于在手机使用控制台 */}
          {/* <script src="//cdn.bootcdn.net/ajax/libs/eruda/2.3.3/eruda.js"></script>
          <script>eruda.init();</script> */}
          {/* <script
            dangerouslySetInnerHTML={{
              __html: `var _hmt = _hmt || [];
              (function() {
                var hm = document.createElement("script");
                _hmt.push('_requirePlugin',  'UrlChangeTracker',  {
                  shouldTrackUrlChange:  function (newPath, oldPath)  {
                  newPath = newPath.split('?')[0];
                  oldPath = oldPath.split('?')[0];
                  return newPath != oldPath;
                }
                });
                hm.src = "https://hm.baidu.com/hm.js?d8276dcc8bdfef6bb9d5bc9e3bcfcaf4";
                var s = document.getElementsByTagName("script")[0];
                s.parentNode.insertBefore(hm, s);
              })();`,
            }}
          ></script>
          <script
            dangerouslySetInnerHTML={{
              __html: `window._digy = window._digy || [];
              (function() {
                var trace = document.createElement('script'); trace.type = 'text/javascript'; trace.async = true;
                trace.className = "cms-embed";
                trace.src = '//a.dtstatic.com/static/sakura/modules/js/dtrace.e9c6b89f.js';
                var s = document.getElementsByTagName('script')[0]; s.parentNode.insertBefore(trace, s);
              })();`,
            }}
          ></script>
          <script
            async="async"
            defer="defer"
            src="//cpro.baidustatic.com/cpro/ui/cm.js"
            type="text/javascript"
          ></script> */}
          {/* <meta content="index,follow" name="Baiduspider" /> */}
          {/* <meta content="mobile" name="applicable-device"></meta> */}
        </Head>
        <body>
          <Main />
          <NextScript />
          {/* <script
            dangerouslySetInnerHTML={{ __html: 'console.log("document");' }}
          ></script> */}
        </body>
      </Html>
    )
  }
}
