// 订阅模式：

const observer = {
  list: {}, // 收集所有函数
  subscribe(key, callback) {
    // 接收dispatch触发的函数的方法
    this.list[key] = callback
  },
  dispatch(key, data) {
    // 触发事件的方法
    if (this.list[key]) this.list[key](data)
  },
}

export default observer
