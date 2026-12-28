import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, VxeComponentPermissionCodeType, VxeComponentSizeType, VxeComponentStatusType, ValueOf } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeTip: DefineVxeComponentApp<VxeTipProps, VxeTipEventProps, VxeTipSlots, VxeTipMethods>
export type VxeTipComponent = DefineVxeComponentOptions<VxeTipProps, VxeTipEventProps>

export type VxeTipInstance = DefineVxeComponentInstance<VxeTipProps, VxeTipConstructor>

export interface VxeTipConstructor extends VxeComponentBaseOptions, VxeTipMethods {
  props: VxeTipProps
  context: SetupContext<VxeTipEmits>
  reactData: TipReactData
  getRefMaps(): TipPrivateRef
  getComputeMaps(): TipPrivateComputed
  renderVN: RenderFunction
}

export interface TipPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeTipPrivateRef extends TipPrivateRef {}

export namespace VxeTipPropTypes {
  /**
   * 标题
   */
  export type Title = string | number
  /**
   * 内容
   */
  export type Content = string | number
  /**
   * 状态颜色
   */
  export type Status = VxeComponentStatusType
  /**
   * 是否显示图标
   */
  export type ShowIcon = boolean
  /**
   * 是否显示关闭按钮
   */
  export type ShowClose = boolean
  /**
   * 图标
   */
  export type Icon = string
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
  /**
   * 权限码
   */
  export type PermissionCode = VxeComponentPermissionCodeType
  /**
   * 自定义权限判断方法
   */
  export type PermissionMethod = VxeComponentPermissionMethod
}

export interface VxeTipProps {
  /**
   * 标题
   */
  title?: VxeTipPropTypes.Title
  /**
   * 内容
   */
  content?: VxeTipPropTypes.Content
  /**
   * 状态颜色
   */
  status?: VxeTipPropTypes.Status
  /**
   * 是否显示图标
   */
  showIcon?: VxeTipPropTypes.ShowIcon
  /**
   * 是否显示关闭按钮
   */
  showClose?: VxeTipPropTypes.ShowClose
  /**
   * 图标
   */
  icon?: VxeTipPropTypes.Icon
  /**
   * 尺寸大小
   */
  size?: VxeTipPropTypes.Size
  /**
   * 权限码
   */
  permissionCode?: VxeTipPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeTipPropTypes.PermissionMethod
}

export interface TipPrivateComputed {}
export interface VxeTipPrivateComputed extends TipPrivateComputed {}

export interface TipReactData {}

export interface TipMethods {
  dispatchEvent(type: ValueOf<VxeTipEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeTipMethods extends TipMethods {}

export interface TipPrivateMethods {}
export interface VxeTipPrivateMethods extends TipPrivateMethods {}

export type VxeTipEmits = ['close']

export namespace VxeTipDefines {
  export interface TipEventParams extends VxeComponentEventParams {
    $tip: VxeTipConstructor
  }
}

export type VxeTipEventProps = {}

export interface VxeTipListeners {}

export namespace VxeTipEvents {}

export namespace VxeTipSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeTipSlots {
  /**
   * 自定义内容插槽
   */
  default?: (params: VxeTipSlotTypes.DefaultSlotParams) => any
  title?: (params: VxeTipSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义图标插槽
   */
  icon?: (params: VxeTipSlotTypes.DefaultSlotParams) => any
}

export const Tip: typeof VxeTip
export default VxeTip
