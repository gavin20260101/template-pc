// preventRequest.js
import qs from "qs";
import { md5 } from 'js-md5'
import { AxiosRequestConfig } from "axios";
// 缓存请求的接口信息
let requestMap: string[] = [];

/**
 * 检查是不是重复请求
 * @param {Object} config
 */
const checkRepeatRequest = (map: string[], config: AxiosRequestConfig) => {
  const requestInfo = getRequestInfo(config);
  return map.includes(requestInfo);
};

/**
 * 添加请求
 * @param {Object} config
 */
const addRequest = (config: AxiosRequestConfig) => {
  // 获取当前请求信息
  if (config?.headers && !config?.headers.noRepeat) return;
  const requestInfo = getRequestInfo(config);
  requestMap.push(requestInfo);
};
/**
 * 移除请求
 * @param {Object} config
 */
const removeRequest = (config: AxiosRequestConfig) => {
  if (config?.headers && !config?.headers.noRepeat) return;
  const requestInfo = getRequestInfo(config);
  const requestIndex = requestMap.indexOf(requestInfo);
  if (requestIndex > -1) {
    requestMap.splice(requestIndex, 1);
  }
};

/**
 * 获取请求信息
 * @param {Object} config
 */
function getRequestInfo(config: AxiosRequestConfig) {
  const { url, data, method, headers, params } = config;
  const obj = {
    ...data,
    url: url,
    headers,
    method,
    params,
  };
  const sign = md5(qs.stringify(obj)).toUpperCase(); // 这样才能区分是不是同接口且同参数
  return sign;
}

/**
 * 清空请求数组
 */
function clearRequestMap() {
  requestMap = [];
}

export {
  checkRepeatRequest,
  addRequest,
  getRequestInfo,
  removeRequest,
  clearRequestMap,
};
