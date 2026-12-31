import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentSizeType, VxeComponentStatusType, VxeComponentBaseOptions, VxeComponentEventParams } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeBadge: DefineVxeComponentApp<VxeBadgeProps, VxeBadgeEventProps, VxeBadgeSlots, VxeBadgeMethods>
export type VxeBadgeComponent = DefineVxeComponentOptions<VxeBadgeProps, VxeBadgeEventProps>

export type VxeBadgeInstance = DefineVxeComponentInstance<VxeBadgeProps, VxeBadgeConstructor>

export interface VxeBadgeConstructor extends VxeComponentBaseOptions, VxeBadgeMethods {
  props: VxeBadgeProps
  context: SetupContext<VxeBadgeEmits>
  reactData: BadgeReactData
  getRefMaps(): BadgePrivateRef
  getComputeMaps(): BadgePrivateComputed
  renderVN: RenderFunction
}

export interface BadgePrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeBadgePrivateRef extends BadgePrivateRef {}

export namespace VxeBadgePropTypes {
  /**
   * 显示徽标数量
   */
  export type Count = string | number
  /**
   * 徽标文本
   */
  export type Text = string | number
  /**
   * 显示小圆点
   */
  export type Dot = boolean
  /**
   * 内容
   */
  export type Content = string | number
  /**
   * 只对 count 有效，最大值，超过最大值会显示 {max}+
   */
  export type Max = string | number
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
  /**
   * 状态颜色
   */
  export type Status = VxeComponentStatusType
  /**
   * 徽标图标
   */
  export type Icon = string
  /**
   * 数量为 0 时是否显示徽标
   */
  export type ShowZero = boolean
  /**
   * 徽标位置
   */
  export type Placement = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'
  /**
   * 徽标偏移量，[x, y] 或 { x, y }
   */
  export type Offset = [number | string, number | string] | { x?: number | string; y?: number | string }
}

export interface VxeBadgeProps {
  /**
   * 显示徽标数量
   */
  count?: VxeBadgePropTypes.Count
  /**
   * 徽标文本
   */
  text?: VxeBadgePropTypes.Text
  /**
   * 显示小圆点
   */
  dot?: VxeBadgePropTypes.Dot
  /**
   * 内容
   */
  content?: VxeBadgePropTypes.Content
  /**
   * 只对 count 有效，最大值，超过最大值会显示 {max}+
   */
  max?: VxeBadgePropTypes.Max
  /**
   * 尺寸大小
   */
  size?: VxeBadgePropTypes.Size
  /**
   * 状态颜色
   */
  status?: VxeBadgePropTypes.Status
  /**
   * 徽标图标
   */
  icon?: VxeBadgePropTypes.Icon
  /**
   * 数量为 0 时是否显示徽标，默认 false
   */
  showZero?: VxeBadgePropTypes.ShowZero
  /**
   * 徽标位置，默认 top-right
   */
  placement?: VxeBadgePropTypes.Placement
  /**
   * 徽标偏移量，[x, y] 或 { x, y }
   */
  offset?: VxeBadgePropTypes.Offset
}

export interface BadgePrivateComputed {}
export interface VxeBadgePrivateComputed extends BadgePrivateComputed {}

export interface BadgeReactData {}

export interface BadgeMethods {}
export interface VxeBadgeMethods extends BadgeMethods {}

export interface BadgePrivateMethods {}
export interface VxeBadgePrivateMethods extends BadgePrivateMethods {}

export type VxeBadgeEmits = []

export namespace VxeBadgeDefines {
  export interface BadgeEventParams extends VxeComponentEventParams {
    $badge: VxeBadgeConstructor
  }
}

export type VxeBadgeEventProps = {}

export interface VxeBadgeListeners {}

export namespace VxeBadgeEvents {}

export namespace VxeBadgeSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeBadgeSlots {
  default?: (params: VxeBadgeSlotTypes.DefaultSlotParams) => any
}

export const Badge: typeof VxeBadge
export default VxeBadge
