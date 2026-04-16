export interface registerFormField {
  email: string;
  emailPassword: string;
  emailPasswordConfirm: string;
  username: string;
  password: string;
  passwordConfirm: string;
  parentUserInviteCode: string;
}
export interface registerForm {
  username: string;
  password: string;
  passwordConfirm?: string;
  parentUserInviteCode?: string;
}
export interface loginFormField {
  email: string;
  username: string;
  emailPassword: string;
  password: string;
}
export interface loginForm {
  username: string;
  password: string;
}

export interface userInfoResponse {
  allProfit: number;
  avatar: string;
  balance: string;
  balanceLicai: number;
  balanceYuebao: number;
  creditScore: number;
  directCnt: number;
  fundPassword: string;
  invietCode: string;
  isProfit: boolean;
  levelName: string;
  perCurrMonthAmount: string;
  perTotalAmount: string;
  rateYuebao: number;
  realName: string;
  teamAmount: string;
  teamCnt: number;
  todayProfit: number;
  userId: number;
  userName: string;
  whetherSetFunPassword: boolean;
  isOrder: boolean;
  phonenumber: string;
  area: string;
  isTest: boolean;
  agentCustomerLink: string;
  withdrawableBalance: number;
  totalRecharge: number;
  isWithdrawalCode: boolean;
  expensesCountByCard: number;
  showIndexTradePage: boolean;
  showDhl: boolean;
  showTrn: boolean;
  isLogisticsExist: boolean;
  isDeliveryAddressExist: boolean;
  isFirstDeposit: boolean; //是否首充
  isFirstBet: boolean; // 是否第一次下注
  firstDepositAmount: boolean; // 首充金额
  isFundTransfer: boolean; // 是否资金转移
  levelImgUrl: string;
  realNameReviewerStatus: number;
}
export type menuListType = {
  name: string;
  routeName: string;
  img?: string;
  type?: string;
  expand?: boolean;
  callback?: () => void;
};
export interface loginResponse {
  code: number;
  msg: string;
  token: string;
}

export interface phoneDataForm {
  phone?: string;
  code?: string;
}
export interface changePwdForm {
  password: string;
  prePwd: string;
  confirmPassword?: string;
}
export interface forgetPwdForm {
  password: string;
  code: string;
  email: string;
}
export interface getSmsForm {
  phone: string;
  code?: string;
  area?: string;
}

export interface changeWalletPwdForm {
  fundPassword: string;
  preFundPassword: string;
  confirmPassword?: string;
}
export interface userMessageType {
  id: number;
  title: string;
  content: string;
  frontUserId: string;
  createTime: string;
  createBy: number;
  updateTime: string;
  isDel: boolean;
}
export interface vipInfoType {
  createTime: string;
  everydayTotalAmount: number;
  id: number;
  img: string;
  levelCode: number;
  name: string;
  singleMaxAmount: number;
  singleMinAmount: number;
  totalRecharge: number;
  withdrawalCount: number;
}
export interface userTronType {
  network: string;
  address: string;
  symbol: string;
  img: string;
}
export interface messageItemType {
  id: number;
  title: string;
  content: string;
  frontUserId: string;
  frontUserType: {
    code: string;
    name: string;
  };
  createBy: number;
  createTime: string;
  updateBy: number;
  updateTime: string;
  isDel: boolean;
}
export interface realNameAuthParams {
  fontImg: string;
  backImg: string;
  id?: string | number;
  realName: string;
  docType: string;
  docNum: string;
  typeName: string;
}
export interface UserKycInfoType {
  id: number;
  userId: number;
  userName: string;

  realName: string;
  docType: string;
  docNum: string;

  fontImg: string; // 证件正面
  backImg: string; // 证件背面

  status: number; // 审核状态
  remark: string;

  reviewer: number;
  reviewerTime: string;

  createBy: string;
  createTime: string;
  updateBy: string;
  updateTime: string;

  isDel: number; // 0-未删除 1-已删除
  params: Record<string, any>;
  searchValue: string;
}
