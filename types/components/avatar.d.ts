import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentStatusType, VxeComponentSizeType, VxeComponentBaseOptions, VxeComponentEventParams } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeAvatar: DefineVxeComponentApp<VxeAvatarProps, VxeAvatarEventProps, VxeAvatarSlots, VxeAvatarMethods>
export type VxeAvatarComponent = DefineVxeComponentOptions<VxeAvatarProps, VxeAvatarEventProps>

export type VxeAvatarInstance = DefineVxeComponentInstance<VxeAvatarProps, VxeAvatarConstructor>

export interface VxeAvatarConstructor extends VxeComponentBaseOptions, VxeAvatarMethods {
  props: VxeAvatarProps
  context: SetupContext<VxeAvatarEmits>
  reactData: AvatarReactData
  getRefMaps(): AvatarPrivateRef
  getComputeMaps(): AvatarPrivateComputed
  renderVN: RenderFunction
}

export interface AvatarPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeAvatarPrivateRef extends AvatarPrivateRef {}

export namespace VxeAvatarPropTypes {
  /**
   * 显示徽标数量
   */
  export type Count = string | number
  /**
   * 显示小圆点
   */
  export type Dot = boolean
  /**
   * 内容
   */
  export type Content = string | number
  /**
   * 图标
   */
  export type Icon = string
  /**
   * 图片链接
   */
  export type Src = string
  /**
   * 宽度
   */
  export type Width = string | number
  /**
   * 高度
   */
  export type Height = string | number
  /**
   * 圆形
   */
  export type Circle = boolean
  /**
   * 状态颜色
   */
  export type Status = VxeComponentStatusType
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
}

export interface VxeAvatarProps {
  /**
   * 显示徽标数量
   */
  count?: VxeAvatarPropTypes.Count
  /**
   * 显示小圆点
   */
  dot?: VxeAvatarPropTypes.Dot
  /**
   * 内容
   */
  content?: VxeAvatarPropTypes.Content
  /**
   * 图标
   */
  icon?: VxeAvatarPropTypes.Icon
  /**
   * 图片链接
   */
  src?: VxeAvatarPropTypes.Src
  /**
   * 宽度
   */
  width?: VxeAvatarPropTypes.Width
  /**
   * 高度
   */
  height?: VxeAvatarPropTypes.Height
  /**
   * 圆形
   */
  circle?: VxeAvatarPropTypes.Circle
  /**
   * 状态颜色
   */
  status?: VxeAvatarPropTypes.Status
  /**
   * 尺寸大小
   */
  size?: VxeAvatarPropTypes.Size
}

export interface AvatarPrivateComputed {}
export interface VxeAvatarPrivateComputed extends AvatarPrivateComputed {}

export interface AvatarReactData {}

export interface AvatarMethods {}
export interface VxeAvatarMethods extends AvatarMethods {}

export interface AvatarPrivateMethods {}
export interface VxeAvatarPrivateMethods extends AvatarPrivateMethods {}

export type VxeAvatarEmits = []

export namespace VxeAvatarDefines {
  export interface AvatarEventParams extends VxeComponentEventParams {
    $avatar: VxeAvatarConstructor
  }
}

export type VxeAvatarEventProps = {}

export interface VxeAvatarListeners {}

export namespace VxeAvatarEvents {}

export namespace VxeAvatarSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeAvatarSlots {
  default?: (params: VxeAvatarSlotTypes.DefaultSlotParams) => any
}

export const Avatar: typeof VxeAvatar
export default VxeAvatar
