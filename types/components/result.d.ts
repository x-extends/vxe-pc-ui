import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentStyleType, VxeComponentStatusType, VxeComponentBaseOptions, VxeComponentEventParams } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeResult: DefineVxeComponentApp<VxeResultProps, VxeResultEventProps, VxeResultSlots, VxeResultMethods>
export type VxeResultComponent = DefineVxeComponentOptions<VxeResultProps, VxeResultEventProps>

export type VxeResultInstance = DefineVxeComponentInstance<VxeResultProps, VxeResultConstructor>

export interface VxeResultConstructor extends VxeComponentBaseOptions, VxeResultMethods {
  props: VxeResultProps
  context: SetupContext<VxeResultEmits>
  reactData: ResultReactData
  getRefMaps(): ResultPrivateRef
  getComputeMaps(): ResultPrivateComputed
  renderVN: RenderFunction
}

export interface ResultPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeResultPrivateRef extends ResultPrivateRef {}

export namespace VxeResultPropTypes {
  /**
   * 图片链接
   */
  export type ImageUrl = string
  /**
   * 图片样式
   */
  export type ImageStyle = VxeComponentStyleType
  /**
   * 图标
   */
  export type Icon = string
  /**
   * 类型
   */
  export type Type = 'success' | 'error' | 'info' | 'warning' | 'question' | 'loading'
  /**
   * 状态颜色
   */
  export type Status = VxeComponentStatusType
  /**
   * 标题
   */
  export type Title = number | string
  /**
   * 内容
   */
  export type Content = number | string
}

export interface VxeResultProps {
  /**
   * 图片链接
   */
  imageUrl?: VxeResultPropTypes.ImageUrl
  /**
   * 图片样式
   */
  imageStyle?: VxeResultPropTypes.ImageStyle
  /**
   * 图标
   */
  icon?: VxeResultPropTypes.Icon
  /**
   * 类型
   */
  type?: VxeResultPropTypes.Type
  /**
   * 状态颜色
   */
  status?: VxeResultPropTypes.Status
  /**
   * 标题
   */
  title?: VxeResultPropTypes.Title
  /**
   * 内容
   */
  content?: VxeResultPropTypes.Content
}

export interface ResultPrivateComputed {}
export interface VxeResultPrivateComputed extends ResultPrivateComputed {}

export interface ResultReactData {}

export interface ResultMethods {}
export interface VxeResultMethods extends ResultMethods {}

export interface ResultPrivateMethods {}
export interface VxeResultPrivateMethods extends ResultPrivateMethods {}

export type VxeResultEmits = []

export namespace VxeResultDefines {
  export interface ResultEventParams extends VxeComponentEventParams {
    $result: VxeResultConstructor
  }
}

export type VxeResultEventProps = {}

export interface VxeResultListeners {}

export namespace VxeResultEvents {}

export namespace VxeResultSlotTypes {
  export interface DefaultSlotParams {}
  export interface ExtraSlotParams {}
}

export interface VxeResultSlots {
  default?: (params: VxeResultSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义额外模板模板
   */
  extra?: (params: VxeResultSlotTypes.ExtraSlotParams) => any
}

export const Result: typeof VxeResult
export default VxeResult
