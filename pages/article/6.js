import React from 'react'

import ArticleLayout from '@/components/article/WrapLayout'
import articleData from '@/seeds/article.json'
// import ShopCard from '@/components/common/ShopCard'

const data = articleData['phone']['6']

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
        <p>
          我们通常在说起手机内存的时候，大多数人会比较关注的是手机的只读内存（ROM），也就是我们在买手机的时候看到的储存。但其实，手机的运行内存（RAM）也十分的重要。
        </p>
        <p>下面，我来分别讲讲这两者以及介绍最新的顶级内存。</p>
        <h3>LPDDR</h3>
        <p>
          随机存取存储器（Random Access
          Memory），顾名思义，计算机（广义上的计算机）利用它来对下文提到的ROM（只读存储器Read-Only
          Memory）进行修改。在运行程序的时候，RAM发挥着主要作用。
        </p>
        <p>
          如果空有强大的处理器，但是没有与之匹配的RAM，那么这个处理器也发挥不出十分强大的性能。
        </p>
        <p>
          相比较于PC端，手机作为便捷的移动工具的属性决定了手机不可能使用类似于PC端的内存条，所以，就有了针对功耗要求极高的设备所推出的RAM：这就是我们接下来要讲到的LPDDR。
        </p>
        <p>
          LPPDDR（Low Power Double Data Rate
          SDRAM）低功耗内存，是美国JEDEC固态技术协会（JEDEC Solid State
          Technology
          Association）面向低功耗内存而制定的通信标准，以低功耗和小体积著称，专门用于移动式电子产品。
        </p>
        <p>
          LPPDR的不断发展，或者说内存的发展就是不断地降低功耗的同时提高它的性能，而内存条的性能与频率有关，所以就是在降低功耗的同时提高频率。
        </p>
        <p>为什么要提高频率呢？</p>
        <p>
          打个比方，比如你要写一篇文章，你单位时间内写的字数越多，那么写文章的时间是不是就被缩短了？所以，频率可以简单地被理解为效率(这个1比喻可能不是特别的恰当）。
        </p>
        <p>
          降低功耗就更不用说了，移动设备对于功耗地要求可以说是目前为止世界上最严苛的电子设备。
        </p>
        <p>
          目前来说，基本上所有的手机都使用了LPDDR
          4X以上的内存规格，旗舰机则是配备了最新的LPDDR
          5技术，当然，对比于我们下文要提到的从UFS 3.0到UFS
          3.1来说，这种提升对于绝大多数人来说，感知并不是特别的强。
        </p>
        <h3>UFS</h3>
        <p>
          一台计算机只有处理器还有RAM并不能进行工作，下面的这幅图很好的描述了计算机的工作原理。
        </p>
        <p>其中，处理速度最高的就是处理器，次之为内存，最慢的就是存储。</p>
        <img
          alt=""
          src="http://cdn.3cyuanli.com/phone/v2-c373eece9178e24268951233705ae1f9_720w.jpg"
        />
        <p>对于手机来说，存储器的好坏也影响着手机运行的流畅程度。</p>
        <p>在目前，手机上使用的存储主要有UFS和EMMC。</p>
        <p>
          UFS（Universal Flash Storage，通用闪存存储）和EMMC（Embedded Multi
          Media
          Card，嵌入式多媒体控制器)。前者是现在一般手机的标配，而EMMC现在一般被使用在800元以下的入门机当中。
        </p>
        <p>
          关于两者的技术细节，需要用很多的文字去说明，而这些技术细节对于我们选购手机来说是完全用不上的，所以在这里，我就不对两者进行赘述，我来重点讲一下UFS。
        </p>
        <p>UFS技术发展到今天，最新技术版本是UFS 3.1。</p>
        <p>
          2020年的旗舰机里面，UFS 3.1是标配，而在2019年末，UFS
          3.0则是标配。目前的中端机则普遍使用了UFS 2.1。
        </p>
        <img
          alt=""
          src="http://cdn.3cyuanli.com/phone/v2-3e10cec519d00dd0f6b225d4fcfbc8d4_720w.png"
        />
        <p>
          这张对比图显示出了UFS 2.1与UFS
          3.0的巨大差别，而这种差异反映在具体应用上，感知最明显的就是安装应用，可以节省2倍以上的时间。
        </p>
        <p>UFS 2.1到UFS 3.0的提升如此明显，那么UFS3.0到UFS 3.1的提升明显吗？</p>
        <p>我们来看看IQOO 3所提供的数据：</p>
        <p>
          最低也有14.5%的提升！而且感知最强的安装应用所用到写入更是提升了37.5%！
        </p>
        <p>
          所以，如果你要买一台安卓机 的话，UFS3.1或者说UFS
          3.0是十分有必要的，因为这是保证手机久用如新的关键。
        </p>
        <h3>UFS 3.0相比于UFS 3.1的提升</h3>
        <p>简单来说：USF3.1增加了3个功能：1.Write Turbo 2.Deep Sleep 3.HPB</p>
        <p>
          Write
          Turbo这个从字面意思就可以理解，就是提高设备的写入速度。有了这个特性，会大幅增加闪存的写入速率。UFS3.1的写入速度提升至700MB/s，而UFS3.0的顺序写入最高为500MB/s。
        </p>
        <p>
          DEEP Sleep（深度睡眠），顾名思义，降低消耗。DEEP
          Sleep可以让闪存在空闲时间段进入低功耗的睡眠状态，确保手机在闲置时更加省电降低设备功耗，这对手机闲置时间的功耗控制有所帮助，间接提升了手机续航。
        </p>
        <p>
          使用安卓手机的人估计都会吐槽一件事，那就是用的久了，就越用越卡，当然，这是所有手机的通病，只不过苹果的手机的系统卡顿的时间要久于安卓手机。为了解决这个问题，就有了HPB技术。
        </p>
        <p>
          Host Performance
          Booster（HPB、主机性能增强器）。前面讲过，内存的速度要远高于存储，那么我们可不可以利用内存来模拟储存呢？所以，HPB利用手机的RAM来进行缓存以提升读性能，尤其是长时间使用后的随机读取能力。
        </p>
        <p>
          UFS 3.1相比于UFS
          3.0的提升主要是这三项技术的加入，其中感知最为明显的就是第一项。所以，针对这点，现在的中端UFS
          2.1很多都加入了Write Turbo技术，这就是现在所谓的UFS
          2.2技术了，少数的UFS 2.1+Write Turbo能达到UFS
          3.0的末流水平，足以证明这项技术的厉害了。
        </p>
        <p>
          总的来说，手机内存的发展都是朝着提高速度，降低功耗这一方向去的。绝对的硬件也不一定决定它的水平，比如华为系的手机对内存的优化应当是目前最优秀的，也就是说，相同的内存规格下，华为系的手机的内存能达到更高一个层次的水平。
        </p>
      </div>
    </ArticleLayout>
  )
}

export default index
