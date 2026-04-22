import condFun from './cond'

// 随机生成一个 [min, max] 返回的数字
function generateRandom(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min)
}

// 输入概率数组和范围，生成一个结果，并在原数组剔除结果
function getItem(probArr, originArr) {
  // probArr数值相加
  const max = probArr.reduce((prev, curr) => prev + curr)
  const target = generateRandom(1, max)
  // console.log(target)

  // 获取index
  let index = probArr.length - 1
  let flag = true
  probArr.reduce((prev, curr, i) => {
    if (flag && target <= prev) {
      flag = false
      index = i - 1
    }
    return prev + curr
  })
  // console.log(index)

  // 提取数据，剔除数组
  // console.log(originArr, index)
  const result = originArr.splice(index, 1)[0]
  probArr.splice(index, 1)
  // console.log(result)
  return result
}

// 遍历得到所有结果
function generateRes(num, prob, origin) {
  const arr = []
  for (let i = 0; i < num; i++) {
    arr.push(getItem(prob, origin))
  }
  return arr
}

// 生成一个完整的大乐透预测值
export default function calcFun(data) {
  const before = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
    22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35,
  ]
  const after = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]

  const beforeProb = [
    100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100,
    100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100,
    100, 100, 100, 100, 100,
  ]
  const afterProb = [100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100]

  condFun(data, beforeProb, afterProb)
  // console.log('beforeProb', beforeProb)
  // console.log('afterProb', afterProb)
  const beforeEnd = generateRes(5, beforeProb, before).sort((a, b) => a - b)
  const afterEnd = generateRes(2, afterProb, after).sort((a, b) => a - b)

  return [beforeEnd, afterEnd]
}
