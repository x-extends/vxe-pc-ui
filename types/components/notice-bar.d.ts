import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, VxeComponentBaseOptions, VxeComponentPermissionCodeType, DefineVxeComponentInstance, VxeComponentEventParams, VxeComponentSizeType, VxeComponentStatusType, ValueOf } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeNoticeBar: DefineVxeComponentApp<VxeNoticeBarProps, VxeNoticeBarEventProps, VxeNoticeBarSlots, VxeNoticeBarMethods>
export type VxeNoticeBarComponent = DefineVxeComponentOptions<VxeNoticeBarProps, VxeNoticeBarEventProps>

export type VxeNoticeBarInstance = DefineVxeComponentInstance<VxeNoticeBarProps, VxeNoticeBarConstructor>

export interface VxeNoticeBarConstructor extends VxeComponentBaseOptions, VxeNoticeBarMethods {
  props: VxeNoticeBarProps
  context: SetupContext<VxeNoticeBarEmits>
  reactData: NoticeBarReactData
  getRefMaps(): NoticeBarPrivateRef
  getComputeMaps(): NoticeBarPrivateComputed
  renderVN: RenderFunction
}

export interface NoticeBarPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeNoticeBarPrivateRef extends NoticeBarPrivateRef {}

export namespace VxeNoticeBarPropTypes {
  /**
   * 权限码
   */
  export type PermissionCode = VxeComponentPermissionCodeType
  /**
   * 自定义权限判断方法
   */
  export type PermissionMethod = VxeComponentPermissionMethod
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
  /**
   * 自定义动画时间（例如：'15s'）
   */
  export type Duration = string | number
  /**
   * 是否循环滚动
   */
  export type Loop = boolean
  /**
   * 通知内容
   */
  export type Content = string
  /**
   * 滚动速度
   */
  export type Speed = '' | 'default' | 'fast' | 'slow'
  /**
   * 滚动方向（水平：left/right，垂直：top/bottom）
   */
  export type Direction = '' | 'left' | 'right' | 'top' | 'bottom'
  /**
   * 是否垂直滚动
   */
  export type Vertical = boolean
  /**
   * 状态颜色
   */
  export type Status = VxeComponentStatusType
  /**
   * 是否显示关闭按钮
   */
  export type ShowClose = boolean
  /**
   * 已废弃，请使用 show-close
   * @deprecated
   */
  export type Closable = boolean
}

export type VxeNoticeBarProps = {
  /**
   * 权限码
   */
  permissionCode?: VxeNoticeBarPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeNoticeBarPropTypes.PermissionMethod
  /**
   * 尺寸大小
   */
  size?: VxeNoticeBarPropTypes.Size
  /**
   * 自定义动画时间（例如：'15s'）
   */
  duration?: VxeNoticeBarPropTypes.Duration
  /**
   * 是否循环滚动
   */
  loop?: VxeNoticeBarPropTypes.Loop
  /**
   * 通知内容
   */
  content?: VxeNoticeBarPropTypes.Content
  /**
   * 滚动速度
   */
  speed?: VxeNoticeBarPropTypes.Speed
  /**
   * 滚动方向
   */
  direction?: VxeNoticeBarPropTypes.Direction
  /**
   * 是否垂直滚动
   */
  vertical?: VxeNoticeBarPropTypes.Vertical
  /**
   * 状态颜色
   */
  status?: VxeNoticeBarPropTypes.Status
  /**
   * 是否显示关闭按钮
   */
  showClose?: VxeNoticeBarPropTypes.ShowClose
  /**
   * 已废弃，请使用 show-close
   * @deprecated
   */
  closable?: VxeNoticeBarPropTypes.Closable
}

export interface NoticeBarPrivateComputed {}
export interface VxeNoticeBarPrivateComputed extends NoticeBarPrivateComputed {}

export interface NoticeBarReactData {
  animationStatus: boolean
  animationDuration: number
  closed: boolean
}

export interface NoticeBarMethods {
  dispatchEvent(type: ValueOf<VxeNoticeBarEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeNoticeBarMethods extends NoticeBarMethods {}

export interface NoticeBarPrivateMethods {}
export interface VxeNoticeBarPrivateMethods extends NoticeBarPrivateMethods {}

export type VxeNoticeBarEmits = ['start', 'end', 'close']

export namespace VxeNoticeBarDefines {
  export interface NoticeBarEventParams extends VxeComponentEventParams {
    $noticeBar: VxeNoticeBarConstructor
  }

  export interface StartEventParams {
    status: boolean
  }
  export interface EndEventParams extends StartEventParams {}
  export interface CloseEventParams extends NoticeBarEventParams {}
}

export type VxeNoticeBarEventProps = {
  onStart?: VxeNoticeBarEvents.Start
  onEnd?: VxeNoticeBarEvents.End
  onClose?: VxeNoticeBarEvents.Close
}

export interface VxeNoticeBarListeners {
  /**
   * 在动画滚动开始时会触发该事件
   */
  start?: VxeNoticeBarEvents.Start
  /**
   * 在动画滚动结束时会触发该事件
   */
  end?: VxeNoticeBarEvents.End
  /**
   * 在关闭时会触发该事件
   */
  close?: VxeNoticeBarEvents.Close
}

export namespace VxeNoticeBarEvents {
  export type Start = (params: VxeNoticeBarDefines.StartEventParams) => void
  export type End = (params: VxeNoticeBarDefines.EndEventParams) => void
  export type Close = (params: VxeNoticeBarDefines.CloseEventParams) => void
}

export namespace VxeNoticeBarSlotTypes {
  export interface DefaultSlotParams {}
  export interface PrefixSlotParams {}
  export interface SuffixSlotParams {}
}

export interface VxeNoticeBarSlots {
  /**
   * 自定义内容插槽模板
   */
  default?: (params: VxeNoticeBarSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义前缀模板
   */
  prefix?: (params: VxeNoticeBarSlotTypes.PrefixSlotParams) => any
  /**
   * 自定义后缀模板
   */
  suffix?: (params: VxeNoticeBarSlotTypes.SuffixSlotParams) => any
}

export const NoticeBar: typeof VxeNoticeBar
export default VxeNoticeBar
