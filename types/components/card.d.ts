import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, ValueOf, VxeComponentSizeType, VxeComponentIsVScrollbar } from '@vxe-ui/core'
import { VxeScrollbarProps } from './scrollbar'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeCard: DefineVxeComponentApp<VxeCardProps, VxeCardEventProps, VxeCardSlots, VxeCardMethods>
export type VxeCardComponent = DefineVxeComponentOptions<VxeCardProps, VxeCardEventProps>

export type VxeCardInstance = DefineVxeComponentInstance<VxeCardProps, VxeCardConstructor>

export interface VxeCardConstructor extends VxeComponentBaseOptions, VxeCardMethods {
  props: VxeCardProps
  context: SetupContext<VxeCardEmits>
  reactData: CardReactData
  getRefMaps(): CardPrivateRef
  getComputeMaps(): CardPrivateComputed
  renderVN: RenderFunction
}

export interface CardPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeCardPrivateRef extends CardPrivateRef {}

export namespace VxeCardPropTypes {
  /**
   * 标题
   */
  export type Title = string | number
  /**
   * 标题是否溢出隐藏
   */
  export type ShowTitleOverflow = boolean
  /**
   * 高度
   */
  export type Height = string | number
  /**
   * 宽度
   */
  export type Width = string | number
  /**
   * 显示边框
   */
  export type Border = boolean
  /**
   * 是否加载中
   */
  export type Loading = boolean
  /**
   * 显示阴影
   */
  export type Shadow = boolean
  /**
   * 显示边距
   */
  export type Padding = boolean
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
  /**
   * 是否使用虚拟滚动条
   */
  export type UseScrollbar = VxeComponentIsVScrollbar
  /**
   * 滚动条配置项
   */
  export interface ScrollbarConfig extends Pick<VxeScrollbarProps, 'xConfig' | 'yConfig' | 'padding' | 'autoHide' | 'fluentOverlay' | 'visible' | 'className' | 'viewAttrs' | 'viewClassName' | 'viewInnerClassName'> {
    /**
     * 宽度
     */
    width?: number | string
    /**
     * 高度
     */
    height?: number | string
  }
}

export type VxeCardProps = {
  /**
   * 标题
   */
  title?: VxeCardPropTypes.Title
  /**
   * 标题是否溢出隐藏
   */
  showTitleOverflow?: VxeCardPropTypes.ShowTitleOverflow
  /**
   * 高度
   */
  height?: VxeCardPropTypes.Height
  /**
   * 宽度
   */
  width?: VxeCardPropTypes.Width
  /**
   * 显示边框
   */
  border?: VxeCardPropTypes.Border
  /**
   * 是否加载中
   */
  loading?: VxeCardPropTypes.Loading
  /**
   * 显示阴影
   */
  shadow?: VxeCardPropTypes.Shadow
  /**
   * 显示边距
   */
  padding?: VxeCardPropTypes.Padding
  /**
   * 尺寸大小
   */
  size?: VxeCardPropTypes.Size
  /**
   * 是否使用虚拟滚动条
   */
  useScrollbar?: VxeCardPropTypes.UseScrollbar
  /**
   * 滚动条配置项
   */
  scrollbarConfig?: VxeCardPropTypes.ScrollbarConfig
}

export interface CardPrivateComputed {}
export interface VxeCardPrivateComputed extends CardPrivateComputed {}

export interface CardReactData {}

export interface CardMethods {
  dispatchEvent(type: ValueOf<VxeCardEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeCardMethods extends CardMethods {}

export interface CardPrivateMethods {}
export interface VxeCardPrivateMethods extends CardPrivateMethods {}

export type VxeCardEmits = []

export namespace VxeCardDefines {
  export interface CardEventParams extends VxeComponentEventParams {
    $card: VxeCardConstructor
  }
}

export type VxeCardEventProps = {}

export interface VxeCardListeners {}

export namespace VxeCardEvents {}

export namespace VxeCardSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeCardSlots {
  /**
   * 自定义内容模板
   */
  default?: (params: VxeCardSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义头部模板
   */
  header?: (params: VxeCardSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义头部标题模板
   */
  title?: (params: VxeCardSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义头部右上角模板
   */
  extra?: (params: VxeCardSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义尾部模板
   */
  footer?: (params: VxeCardSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义左侧模板
   */
  left?: (params: VxeCardSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义右侧模板
   */
  right?: (params: VxeCardSlotTypes.DefaultSlotParams) => any
}

export const Card: typeof VxeCard
export default VxeCard
