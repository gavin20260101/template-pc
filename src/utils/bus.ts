import mitt, { Emitter } from "mitt";
type Events = {
  socket: void; //初始化socket
  getMessage: void; //获取消息
  updateBalance: void; //更新余额
  isOrder: boolean; //是否禁止下注
};
const emitter: Emitter<Events> = mitt<Events>();
export default emitter;
