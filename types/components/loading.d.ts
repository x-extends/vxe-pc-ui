import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, VxeComponentSizeType, VxeComponentStatusType } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeLoading: DefineVxeComponentApp<VxeLoadingProps, VxeLoadingEventProps, VxeLoadingSlots, VxeLoadingMethods>
export type VxeLoadingComponent = DefineVxeComponentOptions<VxeLoadingProps, VxeLoadingEventProps>

export type VxeLoadingInstance = DefineVxeComponentInstance<VxeLoadingProps, VxeLoadingConstructor>

export interface VxeLoadingConstructor extends VxeComponentBaseOptions, VxeLoadingMethods {
  props: VxeLoadingProps
  context: SetupContext<VxeLoadingEmits>
  reactData: LoadingReactData
  getRefMaps(): LoadingPrivateRef
  getComputeMaps(): LoadingPrivateComputed
  renderVN: RenderFunction
}

export interface LoadingPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeLoadingPrivateRef extends LoadingPrivateRef {}

export namespace VxeLoadingPropTypes {
  /**
   * v-model 绑定值
   */
  export type ModelValue = boolean
  /**
   * 图标
   */
  export type Icon = string
  /**
   * 是否显示图标
   */
  export type ShowIcon = boolean
  /**
   * 内容
   */
  export type Text = string
  /**
   * 是否显示内容
   */
  export type ShowText = boolean
  /**
   * 状态颜色
   */
  export type Status = VxeComponentStatusType
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
}

export interface VxeLoadingProps {
  /**
   * v-model 绑定值
   */
  modelValue?: VxeLoadingPropTypes.ModelValue
  /**
   * 图标
   */
  icon?: VxeLoadingPropTypes.Icon
  /**
   * 是否显示图标
   */
  showIcon?: VxeLoadingPropTypes.ShowIcon
  /**
   * 内容
   */
  text?: VxeLoadingPropTypes.Text
  /**
   * 是否显示内容
   */
  showText?: VxeLoadingPropTypes.ShowText
  /**
   * 状态颜色
   */
  status?: VxeLoadingPropTypes.Status
  /**
   * 尺寸大小
   */
  size?: VxeLoadingPropTypes.Size
}

export interface LoadingPrivateComputed {}
export interface VxeLoadingPrivateComputed extends LoadingPrivateComputed {}

export interface LoadingReactData {
  initialized: boolean
}

export interface LoadingMethods {}
export interface VxeLoadingMethods extends LoadingMethods {}

export interface LoadingPrivateMethods {}
export interface VxeLoadingPrivateMethods extends LoadingPrivateMethods {}

export type VxeLoadingEmits = []

export namespace VxeLoadingDefines {
  export interface LoadingEventParams extends VxeComponentEventParams {
    $loading: VxeLoadingConstructor
  }
}

export type VxeLoadingEventProps = {}

export interface VxeLoadingListeners {}

export namespace VxeLoadingEvents {}

export namespace VxeLoadingSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeLoadingSlots {
  default: (params: VxeLoadingSlotTypes.DefaultSlotParams) => any
  icon: (params: VxeLoadingSlotTypes.DefaultSlotParams) => any
  text: (params: VxeLoadingSlotTypes.DefaultSlotParams) => any
}

/**
 * 全局加载中
 */
export interface LoadingController {
  /**
   * 打开
   * @param options 参数
   */
  open(options?: { icon?: VxeLoadingPropTypes.Icon; text?: VxeLoadingPropTypes.Text }): Promise<void>
  /**
   * 关闭
   */
  close(): Promise<void>
}

export const Loading: typeof VxeLoading
export default VxeLoading
