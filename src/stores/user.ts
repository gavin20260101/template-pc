import { defineStore } from "pinia";
import {
  userInfoResponse,
  loginForm,
  registerForm,
  changePwdForm,
  changeWalletPwdForm,
  userMessageType,
} from "@/types/user";
import { debounce } from "lodash";
import {
  login,
  getUserInfo,
  register,
  changePwd,
  changeWalletPwd,
  logout,
} from "@/api/user";
import emitter from "@/utils/bus";
interface UserState {
  registerCode: { [propName: string]: string };
  loginCode: { [propName: string]: string };
  token: string;
  userInfo: userInfoResponse;
  userMessage: userMessageType[];
  readMessageIds: { [propName: string]: number[] };
  userMessageItem: userMessageType;
  logisticsInfoReload: boolean;
}

export const useUserStore = defineStore("user", {
  state: () =>
    ({
      registerCode: {
        img: "",
        uuid: "",
      },
      loginCode: {
        img: "",
        uuid: "",
      },
      token: "",
      userInfo: <userInfoResponse>{},
      userMessage: [],
      readMessageIds: {},
      userMessageItem: <userMessageType>{},
      logisticsInfoReload: true,
    }) as UserState,
  actions: {
    setLogisticsInfoReload(data: boolean) {
      this.logisticsInfoReload = data;
    },
    async getUserInfo() {
      if (this.token) {
        const res = await getUserInfo();
        if (res.data) {
          this.userInfo = res.data;
        }
      }
    },
    // /**
    //  * 获取注册图形验证码
    //  */
    // getRegisterVerifyCode: debounce(
    //   async function (this: any) {
    //     // const res = await verifyCode();
    //     // this.registerCode = {
    //     //   img: res.img,
    //     //   uuid: res.uuid,
    //     // };
    //   },
    //   300,
    //   { leading: true, trailing: false },
    // ),
    // /**
    //  * 获取登录图形验证码
    //  */
    // getLoginVerifyCode: debounce(
    //   async function (this: any) {
    //     // const res = await verifyCode();
    //     // this.loginCode = {
    //     //   img: res.img,
    //     //   uuid: res.uuid,
    //     // };
    //   },
    //   300,
    //   { leading: true, trailing: false },
    // ),

    /**
     * 注册
     * @param data
     */
    register: debounce(
      async function (this: any, data: registerForm) {
        try {
          const res = await register(data);
          this.setToken(res.data);
          await this.getUserInfo();
          window.sessionStorage.clear();
          emitter.emit("socket"); //初始化socket
        } catch (error) {
          console.log(error);
          throw error;
        }
      },
      300,
      { leading: true, trailing: false },
    ),

    /**
     * 登录
     * @param data
     */
    login: debounce(
      async function (this: any, data: loginForm) {
        try {
          const res = await login(data);
          this.setToken(res.token);
          await this.getUserInfo();
          window.sessionStorage.clear();
          emitter.emit("socket"); //初始化socket
        } catch (error) {
          console.log(error);
          throw error;
        }
      },
      300,
      { leading: true, trailing: false },
    ),

    /**
     * 设置token
     * @param token
     */
    setToken(token: string) {
      this.token = token;
    },

    /**
     * 退出登录
     */
    logOut() {
      return new Promise((resolve) => {
        logout().finally(() => {
          this.token = "";
          this.userInfo = <userInfoResponse>{};
          resolve("");
        });
      });
    },
    /**
     * 设置资金密码
     */
    modifyWalletPwd: debounce(
      async function (this: any, data: changeWalletPwdForm) {
        // eslint-disable-next-line no-useless-catch
        try {
          await changeWalletPwd(data);
        } catch (error) {
          throw error;
        }
      },
      500,
      { leading: true, trailing: false },
    ),
    modifyLoginPwd: debounce(
      async function (this: any, data: changePwdForm) {
        // eslint-disable-next-line no-useless-catch
        try {
          await changePwd(data);
        } catch (error) {
          throw error;
        }
      },
      500,
      { leading: true, trailing: false },
    ),
  },
  persist: [
    {
      paths: ["token", "userInfo", "readMessageIds"],
      storage: localStorage,
    },
    {
      paths: ["userMessageItem", "logisticsInfo"],
      storage: sessionStorage,
    },
  ],
});
