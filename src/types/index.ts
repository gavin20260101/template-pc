import { ComputedRef } from 'vue'

interface apiResponse<T = any> {
  code: number
  data: T
  msg: string
}

export interface loginResponse {
  token: string
  code: string
  msg: string
}

interface ListResponse<T = any> {
  code: number
  msg: string
  rows: T[]
  total: number
}

export interface uploadFileResponse {
  code: number
  msg: string
  fileName: string
  url: string
}

interface filterColumnProps {
  text: string
  value: string | number
  disabled?: boolean
  [propName: string]: any
}

interface pageQueryForm {
  pageSize?: number
  pageNum: number
}

interface getRecordForm extends pageQueryForm {
  startTime?: string
  endTime?: string
}

type CurrentTime = {
  days: number
  hours: number
  total: number
  minutes: number
  seconds: number
  milliseconds: number
}

type CountDown = {
  start: () => void
  pause: () => void
  reset: (totalTime: number) => void
  current: ComputedRef<CurrentTime>
}

interface formErrorInfoType {
  name: string
  message: string
}

export type {
  filterColumnProps,
  apiResponse,
  ListResponse,
  pageQueryForm,
  getRecordForm,
  CurrentTime,
  CountDown,
  formErrorInfoType,
}