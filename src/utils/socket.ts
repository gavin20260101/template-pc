// WebSocket 服务 - 临时stub版本
// TODO: 需要安装 tools-vue3 和 tools-javascript 依赖
interface socketMessageType {
  code: string
  data: { [key: string]: any }
}

class SocketService {
  static socket = new SocketService()
  ws?: WebSocket
  init() {
    console.log('Socket service initialized (stub)')
  }
  close() {
    if (this.ws) {
      this.ws.close()
    }
  }
  send(_data: any) {
    console.log('Socket send (stub):', _data)
  }
}

export { SocketService }
export type { socketMessageType }