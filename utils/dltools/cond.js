// 大乐透
// 自然概率
// 2    5
// 3    20
// 4    200
// 5    3000
// 6    100000
// 7    10000000

// 1.制定边界规律
// 2.输入往期35期数据a
// 3.将数据a分成5组, 算出5组边界（概率因子）
// 4.根据5组数据a和5组边界，分别跑出5组数据b(每组50万个), 从数据b中得出命中5个的概率范围
// 5.根据最新30期数据，及最新边界值，跑出一组50万数据，从这50万数据中，找出命中5个的概率范围在上述里面的数据并输出

// 修正

// 前区条件1：上期出现过的-5
function dealBeforeCon1(data, prob) {
  data, prob
  // const target = data[data.length - 1]
  // target.forEach((v) => {
  //   prob[v - 1] = prob[v - 1] - 10
  // })
}
// 前区条件2：
// function dealBeforeCon2(data, prob) {}

// 前区条件3：
// function dealBeforeCon3(data, prob) {}

// 后区条件1：
function dealAfterCon1(data, prob) {
  data, prob
}
// 后区条件2：
// function dealAfterCon2(data, prob) {}
// 后区条件3：
// function dealAfterCon3(data, prob) {}

// 条件处理，即改变概率数组
export default function condFun(data, beforeProb, afterProb) {
  const beforeData = data.map((v) => v.slice(0, 5))
  const afterData = data.map((v) => v.slice(-2))
  // // console.log(beforeData, afterData)
  dealBeforeCon1(beforeData, beforeProb)
  // dealBeforeCon2(beforeData, beforeProb)
  // dealBeforeCon3(beforeData, beforeProb)

  dealAfterCon1(afterData, afterProb)
  // dealAfterCon2(afterData, afterProb)
  // dealAfterCon3(afterData, afterProb)
  return []
}
