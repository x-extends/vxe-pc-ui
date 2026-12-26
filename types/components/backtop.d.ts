import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, ValueOf, VxeComponentStatusType, VxeComponentSizeType } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeBacktop: DefineVxeComponentApp<VxeBacktopProps, VxeBacktopEventProps, VxeBacktopSlots, VxeBacktopMethods>
export type VxeBacktopComponent = DefineVxeComponentOptions<VxeBacktopProps, VxeBacktopEventProps>

export type VxeBacktopInstance = DefineVxeComponentInstance<VxeBacktopProps, VxeBacktopConstructor>

export interface VxeBacktopConstructor extends VxeComponentBaseOptions, VxeBacktopMethods {
  props: VxeBacktopProps
  context: SetupContext<VxeBacktopEmits>
  internalData: BacktopInternalData
  reactData: BacktopReactData
  getRefMaps(): BacktopPrivateRef
  getComputeMaps(): BacktopPrivateComputed
  renderVN: RenderFunction
}

export interface BacktopPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeBacktopPrivateRef extends BacktopPrivateRef {}

export namespace VxeBacktopPropTypes {
  /**
   * 目标元素，例如 #id
   */
  export type Target = string
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
  /**
   * 坐标样式 right
   */
  export type Right = string | number
  /**
   * 坐标样式 bottom
   */
  export type Bottom = string | number
  /**
   * 圆形
   */
  export type Circle = boolean
  /**
   * 图标
   */
  export type Icon = string
  /**
   * 是否显示图标
   */
  export type ShowIcon = boolean
  /**
   * 是否显示顶部
   */
  export type ShowTop = boolean
  /**
   * 是否显示底部
   */
  export type ShowBottom = boolean
  /**
   * 内容
   */
  export type Content = string | number
  /**
   * 是否显示内容
   */
  export type ShowContent = boolean
  /**
   * 显示阴影
   */
  export type Shadow = boolean
  /**
   * 状态颜色
   */
  export type Status = VxeComponentStatusType
  /**
   * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
   */
  export type ZIndex = string | number
  /**
   * 滚动高度达到该值后显示回到顶部按钮
   */
  export type Threshold = string | number
  /**
   * 定位类型，如果是页面滚动条建议设置 fixed 模式，如果是页面内的滚动条可以设置 absolute 模式
   */
  export type Position = null | '' | 'absolute' | 'fixed'
}

export interface VxeBacktopProps {
  /**
   * 目标元素，例如 #id
   */
  target?: VxeBacktopPropTypes.Target
  /**
   * 尺寸大小
   */
  size?: VxeBacktopPropTypes.Size
  /**
   * 坐标样式 right
   */
  right?: VxeBacktopPropTypes.Right
  /**
   * 坐标样式 bottom
   */
  bottom?: VxeBacktopPropTypes.Bottom
  /**
   * 圆形
   */
  circle?: VxeBacktopPropTypes.Circle
  /**
   * 图标
   */
  icon?: VxeBacktopPropTypes.Icon
  /**
   * 是否显示图标
   */
  showIcon?: VxeBacktopPropTypes.ShowIcon
  /**
   * 是否显示顶部
   */
  showTop?: VxeBacktopPropTypes.ShowTop
  /**
   * 是否显示底部
   */
  showBottom?: VxeBacktopPropTypes.ShowBottom
  /**
   * 内容
   */
  content?: VxeBacktopPropTypes.Content
  /**
   * 是否显示内容
   */
  showContent?: VxeBacktopPropTypes.ShowContent
  /**
   * 显示阴影
   */
  shadow?: VxeBacktopPropTypes.Shadow
  /**
   * 状态颜色
   */
  status?: VxeBacktopPropTypes.Status
  /**
   * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
   */
  zIndex?: VxeBacktopPropTypes.ZIndex
  /**
   * 滚动高度达到该值后显示回到顶部按钮
   */
  threshold?: VxeBacktopPropTypes.Threshold
  /**
   * 定位类型，如果是页面滚动条建议设置 fixed 模式，如果是页面内的滚动条可以设置 absolute 模式
   */
  position?: VxeBacktopPropTypes.Position
}

export interface BacktopPrivateComputed {}
export interface VxeBacktopPrivateComputed extends BacktopPrivateComputed {}

export interface BacktopInternalData {
  targetEl: HTMLElement | null
}

export interface BacktopReactData {
  showBtn: boolean
  backtopZindex: number
}

export interface BacktopMethods {
  dispatchEvent(type: ValueOf<VxeBacktopEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeBacktopMethods extends BacktopMethods {}

export interface BacktopPrivateMethods {}
export interface VxeBacktopPrivateMethods extends BacktopPrivateMethods {}

export type VxeBacktopEmits = ['click']

export namespace VxeBacktopDefines {
  export interface BacktopEventParams extends VxeComponentEventParams {
    $backtop: VxeBacktopConstructor
  }

  export interface ClickEventParams extends BacktopEventParams {}
}

export type VxeBacktopEventProps = {
  onClick?: VxeBacktopEvents.Click
}

export interface VxeBacktopListeners {
  /**
   * 在单击时触发该事件
   */
  click?: VxeBacktopEvents.Click
}

export namespace VxeBacktopEvents {
  export type Click = (params: VxeBacktopDefines.ClickEventParams) => void
}

export namespace VxeBacktopSlotTypes {
  export interface DefaultSlotParams {}
  export interface TopSlotParams {}
  export interface BottomParams {}
}

export interface VxeBacktopSlots {
  /**
   * 显示的内容
   */
  default?: (params: VxeBacktopSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义顶部插槽模板
   */
  top?: (params: VxeBacktopSlotTypes.TopSlotParams) => any
  /**
   * 自定义底部插槽模板
   */
  bottom?: (params: VxeBacktopSlotTypes.BottomParams) => any
}

export const Backtop: typeof VxeBacktop
export default VxeBacktop
