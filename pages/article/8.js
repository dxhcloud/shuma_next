import React from 'react'

import ArticleLayout from '@/components/article/WrapLayout'
import articleData from '@/seeds/article.json'
// import ShopCard from '@/components/common/ShopCard'

const data = articleData['phone']['8']

const related = {
  prev: { title: '2021年如何选购显示器？', id: '4' },
  next: { title: '如何判断电脑屏幕好坏？', id: '4' },
  rlArticle: [],
  rlAsk: [],
}

const index = () => {
  return (
    <ArticleLayout data={data} related={related}>
      <div className="art-rich">
        <p>手机的屏幕材质大致分为OLED和LCD两种，其中，OLED目前主要还是被使用在旗舰机上，而LCD屏幕则被大量的使用在中低端机上。</p>
        <p>OLED与LCD屏幕有什么区别呢？请看下图：</p>
        <img alt="" src="http://cdn.3cyuanli.com/phone/v2-a953cf14eafd0c1ed182d10925259720_720w.jpg" />
        <p>我们可以看到，在LCD的下方，有一块背光版，也就是白色的光源，然后光源穿过上面有像素点的薄膜，通过Liqiud crystal也就是控制器调节进光量，就可以混合不同的色光，从而显示画面。</p>
        <p>而对于OLED来说，每个像素点都是可以自发光的，所以不需要背光板，像素点只要通电就会发光，就可以显示画面了。</p>
        <p>说到这，好像除了OLED会薄一点之外，没有啥优势对吧？接着看下去吧。</p>
        <h3>OLED与LCD的优劣对比</h3>
        <p>前面说过，LCD是通过背光板发光的，那么问题来了，控制器可以完全调节进光量吗？我们来显示黑色：</p>
        <img alt="" src="http://cdn.3cyuanli.com/phone/v2-cb9fd279665e67f70a24bf1353e649c9_720w.jpg" />
        <p>如图，左图是LCD显示的黑色，右图是OLED显示的黑色，看出差距了吧？</p>
        <p>控制器无法完全挡住光线，所以会有漏光的现象，而OLED只需要关闭那个像素点就可以了，这是完全的不发光！所以OLED的对比度可以随随便便达到几百万。而LCD几千都费劲。</p>
        <img alt="" src="http://cdn.3cyuanli.com/phone/v2-fe2dbc8b2bf7416c97fb8a5e03e20820_720w.jpg" />
        <p>而由于高对比度，所以OLED在显示画面时能显示更多的颜色，也就是覆盖的色域会更加多。颜色会更加的艳丽。</p>
        <p>另外，在室外光线强烈的场景下，因为自发光的缘故，OLED能获得更大的亮度。</p>
        <p>在不同的页面中切换的时候，因为LCD的特性，在显示颜色的时候，需要调节进光量，所以会有一个过程，就会有拖影，在相同的情况下，LCD的流畅程度显然不及OLED。下图当中提到的刷新率将会在下文当中提到。</p>
        <img alt="" src="http://cdn.3cyuanli.com/phone/v2-488dc80dbfb0e24bbd64ee32792ee2bf_720w.jpg" />
        <p>而且，由于背光板的常亮，所以LCD绝对比OLED要耗电。</p>
        <p>那么，LCD就彻底没救了？不一定。</p>
        <p>OLED使用的是有机材料，而有机的东西天生寿命要比无机的东西短，所以OLED的像素点比较容易损坏。而因为自发光的缘故，有些像素点显示的时间比较长，有些比较短，那么有些像素点坏了，有些还好。</p>
        <p>为了解决这个问题，工程师们想出了一个问题，让相邻的子像素点共用那些比较容易烧坏的像素点（因为扩大了这1像素点的面积，所以寿命变大了）这样就能最大程度上避免烧屏的问题。但是与之带来了一个新的问题，这样屏幕显示的精度就下降了啊！看图：</p>
        <img alt="" src="http://cdn.3cyuanli.com/phone/v2-e3858b0f995e3595b06e38e3255be092_720w.jpg" />
        <p>这是标准的RGB排列，多好看，对吧？但是现在一般都是LCD在用，OLED的画风是这样的：</p>
        <img alt="" src="http://cdn.3cyuanli.com/phone/v2-a33f7176a11a52d7cf37312e0a762508_720w.jpg" />
        <p>是这样的：</p>
        <img alt="" src="http://cdn.3cyuanli.com/phone/v2-9bc9affc40e5b746c2235bba66414386_720w.jpg" />
        <p>还有一个是这样的：</p>
        <img alt="" src="http://cdn.3cyuanli.com/phone/v2-47198e1a23b530ed21e1f8c5e95b2346_720w.jpg" />
        <p>所以看出来了吗？这些像素点实际上子像素点的数量是没有标准的RG排列多的，那么这些像素实际上的分辨率肯定要低，所以精细度不如LCD。</p>
        <p>为了解决这些问题，工程师们又发挥了无比的想象力，就发明了上面各种奇奇怪怪的排列方式，但是始终都没有完全解决问题，所以有一句话叫做无2K，不A屏（AMOLED，其实就是OLED）。</p>
        <p>目前来说，世界上最好的解决方案就是三星的OLED（钻石排列），国内最好的是华星光电的类钻石排列。可能有人要问了：既然是最好的，为什么还要自研呢？因为专利。</p>
        <p>BOE（京东方）有一种排列叫做Delta 排列，就是这样：</p>
        <img alt="" src="http://cdn.3cyuanli.com/phone/v2-32972b62979111f46c0abf67982b8529_720w.jpg" />
        <p>因为这种图案，被网友亲切的称为周冬雨排列，至于为什么，这个问题连周冬雨都亲自问了</p>
        <p>嗯，这种排列的精细度不如钻石排列。</p>
        <h3>刷新率</h3>
        <p>下面再来讲讲刷新率。高刷新率的最早在移动设备上使用应该是苹果的IPad Pro上面，高刷给手写笔带来更加顺畅的体验。下面来讲讲啥叫刷新率。</p>
        <p>你可以这么理解,刷新率就是屏幕每秒画面被刷新的次数。</p>
        <p>例如：看电影时我们看到的其实是一副一副静止的画面，就像放幻灯片，为什么我们感觉画面在动，那是因为人的眼睛有视觉停留效应，前一副画面留在大脑中的印象还没消失，紧接着后一副画面就跟上来了，而且两副画面间的差别很小，一个动作要用很多副画面来显示，这样我们就感觉画面在动了。</p>
        <p>这一副一副的更换画面，就是在刷新，假设一个动作由20张画面完成，我们看上去就有点象动画片，而这个动作增加到30张的话，看上去就自然多了，这就是刷新率。</p>
        <p>高刷新率就是提高每秒显示的画面数量，以此来达到更流畅的体验。</p>
        <p>放个对比图：</p>
        <p>是不是特别流畅？特别在刷知乎，刷微博这种信息流的APP时候，会让眼睛更加的舒服。在2020年的今天，高刷新率已经是一个趋势，没有高刷的手机就是耍流氓！当然，前面说过，即使同样的刷新率，LCD的显示效果要比OLED的差，就是这张图：</p>
        <img alt="" src="http://cdn.3cyuanli.com/phone/v2-488dc80dbfb0e24bbd64ee32792ee2bf_720w.jpg" />
        <p>所以，要尽量买OLED高刷。</p>
      </div>
    </ArticleLayout>
  )
}

export default index
