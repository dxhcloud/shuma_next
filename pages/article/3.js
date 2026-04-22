import React from 'react'

import ArticleLayout from '@/components/article/WrapLayout'
import articleData from '@/seeds/article.json'
// import ShopCard from '@/components/common/ShopCard'

const data = articleData['phone']['3']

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
        <p>手机的处理器与电脑的处理器在大体上是相同的，但是又有一些不同。</p>
        <h3>集成处理单元</h3>
        <p>
          电脑的核心是CPU，也就是中央处理器，这个大家应该知道，我们在电脑上说的处理器在很多时候就是指的是电脑的CPU。
        </p>
        <p>
          与电脑的处理器不同，手机的处理器是一个集成单元，也就是手机的处理器里不仅仅只有CPU的功能，下面这张图就表示了手机处理器的主要构成。有一个专有名词叫做Soc，指的就是集成处理单元，但具体来说，Soc所指的内容更加多。麒麟990
          5G就是一款Soc，而骁龙865不是，具体为什么，我们下文分解。
        </p>
        <img
          alt=""
          src="http://cdn.3cyuanli.com/phone/v2-5ff200f848cecd3bbbe6f3632d87327d_720w.jpg"
        />
        <p>
          这是麒麟990
          5G的内部架构图，可以看到，除了CPU之外，这个处理器内部还有诸如GPU,NPU,ISP等等等听上去不明觉厉的东西，看不懂？没关系，你不就是因为想看懂所以才来的吗？请继续看下去。至于为什么手机处理器内部要集成那么多处理单元，这也能在下文得到解答。
        </p>
        <img
          alt=""
          src="http://cdn.3cyuanli.com/phone/v2-497fe43ddbdce8e981570af2483f12cf_720w.jpg"
        />
        <h3>CPU</h3>
        <p>
          与电脑相同，手机的CPU单元也是最重要的模块，这关系到手机日常使用的流畅程度以及一定的游戏优化，强大的CPU性能自然能给你更好的体验，那么CPU的性能与什么有关呢？
        </p>
        <p>
          这个问题先暂且不表，等介绍完手机处理器里面的模块后，我们再一起回答，因为其他模块的性能的高低影响因素与CPU是一样的。
        </p>
        <h3>GPU</h3>
        <p>
          也与电脑相同，GPU（Graphics Processing
          Unit）图形处理器，对于电脑或者说其他需要大量的图像处理的场景来说，发挥着主要作用。一般来说，手机游戏的运行流畅程度基本与GPU模块有关。
        </p>
        <h3>NPU</h3>
        <p>
          这个是目前在电脑上没有被普遍搭载的模块，但是在手机等移动端上已经被普及，因为其是作为一个模块被集成在手机处理器当中的，类比在电脑端的话，大概与神经加速棒相似。
        </p>
        <img
          alt=""
          src="http://cdn.3cyuanli.com/phone/v2-1fa4afd26bf756a750582d3b02aeed04_720w.jpg"
        />
        <p>
          NPU（neural-network processing
          units）嵌入式神经网络处理器，通俗来说，这是让你的手机变得更加聪明的部分，也就是一般所理解的人工智能。在没有NPU以前，人工智能的计算是与CPU部分共享算力，有了NPU后，就有了专门针对AI的算力，可以让AI计算变得更为高效。同时，也能节省CPU的算力，使系统能更好的调配算力。
        </p>
        <p>目前来说，NPU目前在手机上的应用主要集中在摄影成像方面。</p>
        <h3>Modem</h3>
        <p>
          Modem调制解调器，也就是我们通常所理解的通信模块或者说基带，这可以说是手机处理器当中最能体现技术水平的模块，世界上目前也只有华为，三星，高通，联发科等屈指可数的半导体公司可以设计通信技术。
        </p>
        <img
          alt=""
          src="http://cdn.3cyuanli.com/phone/v2-a689091cbce16492cf52f6d66d0882a5_720w.jpg"
        />
        <p>
          既然是通信基带，这必然要求设计芯片的公司本身掌握有通信技术，所以这才是手机处理器最为难突破的部分，至于为什么不是其他部分，后文会讲到。
        </p>
        <p>
          通信基带的好坏直接决定一台手机最基本功能，信号的稳定性与强弱直接被其决定，而苹果一直被诟病的信号问题也与其使用的基带有关。具体的细节可以私聊我，以免有人说我引战。
        </p>
        <img
          alt=""
          src="http://cdn.3cyuanli.com/phone/v2-f93b6734e7a7063f7b4d05a9f5a7e013_720w.jpg"
        />
        <h3>内存接口</h3>
        <p>
          与电脑一样，作为计算机的手机也需要运行内存（RAM）和闪存（ROM），对于手机存储的性能强弱，我会在后面的存储篇中详细提到。
        </p>
        <p>
          而对于内存来说，需要物理接口来连接手机处理器，而这种物理接口就是处理器里的内存接口，这种接口决定了手机使用什么样的内存，下图就是麒麟990
          5G的内存接口。
        </p>
        <img
          alt=""
          src="http://cdn.3cyuanli.com/phone/v2-f2fe32249d722c8f66fd30986d08c964_720w.png"
        />
        <p>
          这就决定了搭载麒麟990 5G的手机最高可以使用LPDDR 4X的内存和UFS
          3.0的闪存。
        </p>
        <h3>ISP</h3>
        <p>
          ISP(Image Signal Processing)
          图像信号处理单元，我想这应该是广大女性群体在购买手机时应该考虑的因素。
        </p>
        <p>
          顾名思义，图像信号处理，就是跟拍摄有关，一台手机摄影的质量不仅与镜头本身有关，优秀的ISP甚至可以将素质较差的摄像头优化得比摄像头素质较好的手机更好。关于ISP，我会在后面的摄影篇中着重提到。
        </p>
        <p>
          当然，对于ISP来说，在同一个品牌的芯片当中，只要是旗舰芯片，它的ISP必然不可能会有多差。
        </p>
        <h3>其他</h3>
        <p>
          其他的还有诸如音频芯片，这些大概不是普通的消费者回去关注的，因为这些都大差不差。
        </p>
      </div>
    </ArticleLayout>
  )
}

export default index
