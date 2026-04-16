import service from '@/utils/request'
import { NORMAL_API, AUTH_API } from '@/api/apiMap'
import {
  loginForm,
  registerForm,
  loginResponse,
  userInfoResponse,
  changePwdForm,
  changeWalletPwdForm,
  vipInfoType,
  getSmsForm,
  userTronType,
  forgetPwdForm,
  phoneDataForm,
  messageItemType,
  realNameAuthParams,
  UserKycInfoType,
} from '@/types/user'
import { apiResponse, pageQueryForm, ListResponse } from '@/types'
import qs from 'qs'

export const login = async (formData: loginForm) => {
  return await service.post<any, loginResponse>(NORMAL_API.LOGIN, formData)
}

export const register = async (formData: registerForm) => {
  return await service.post<any, apiResponse>(
    NORMAL_API.REGISTER + '?' + qs.stringify(formData)
  )
}

export const getUserInfo = async () => {
  return await service.post<any, apiResponse<userInfoResponse>>(
    AUTH_API.GET_USER_INFO
  )
}

export const changePwd = async (form: changePwdForm) => {
  return await service.post<any, apiResponse>(
    AUTH_API.CHANGE_USER_PASSWORD,
    form
  )
}

export const forgetPwd = async (form: forgetPwdForm) => {
  return await service.post<any, apiResponse>(NORMAL_API.FORGET_PASSWORD, form)
}

export const changeWalletPwd = async (form: changeWalletPwdForm) => {
  return await service.post<any, apiResponse>(
    AUTH_API.SET_WALLET_PASSWORD,
    form
  )
}

export const changeAvatar = async (url: string) => {
  return await service.post<any, apiResponse>(AUTH_API.CHANGE_AVATAR, {
    avatar: url,
  })
}

export const getDefaultAvatar = async () => {
  return await service.get<any, apiResponse>(AUTH_API.GET_DEFAULT_AVATAR)
}

export const getSms = async (phone: string, area: string) => {
  return await service.get<any, apiResponse>(
    NORMAL_API.GET_SMS + '?' + qs.stringify({ phone, area })
  )
}

export const getEmailCode = async (email: string) => {
  return await service.get<any, apiResponse>(
    NORMAL_API.GET_EMAIL_CODE + '?' + qs.stringify({ email })
  )
}

export const setPhone = async (params: getSmsForm) => {
  return await service.post<any, apiResponse>(AUTH_API.SET_PHONE, {
    ...params,
  })
}

export const addRealNameCert = async (params: realNameAuthParams) => {
  return await service.post<any, apiResponse>(
    AUTH_API.ADD_REAL_NAME_CERT,
    params
  )
}

export const updateRealNameCert = async (params: realNameAuthParams) => {
  return await service.post<any, apiResponse>(
    AUTH_API.UPDATE_REAL_NAME_CERT,
    params
  )
}

export const getRealNameCert = async () => {
  return await service.get<any, apiResponse<UserKycInfoType>>(
    AUTH_API.GET_REAL_NAME_CERT
  )
}

export const getUserMessage = async (pageQueryForm: pageQueryForm) => {
  return await service.get<any, ListResponse<messageItemType>>(
    AUTH_API.GET_USER_MESSAGE,
    {
      params: pageQueryForm,
    }
  )
}

export const getVipDetail = async () => {
  return await service.get<any, apiResponse<vipInfoType[]>>(
    AUTH_API.GET_VIP_INFORMATION
  )
}

export const getUserTron = async () => {
  return await service.get<any, apiResponse<userTronType[]>>(
    AUTH_API.GET_USER_TRON
  )
}

export const logout = async () => {
  return await service.post<any, apiResponse>(AUTH_API.LOGOUT)
}
