import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, ValueOf } from '@vxe-ui/core'
import { VxeCarouselItemPropTypes, VxeCarouselItemProps, VxeCarouselItemSlots } from './carousel-item'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeCarousel: DefineVxeComponentApp<VxeCarouselProps, VxeCarouselEventProps, VxeCarouselSlots, VxeCarouselMethods>
export type VxeCarouselComponent = DefineVxeComponentOptions<VxeCarouselProps, VxeCarouselEventProps>

export type VxeCarouselInstance = DefineVxeComponentInstance<VxeCarouselProps, VxeCarouselConstructor>

export interface VxeCarouselConstructor extends VxeComponentBaseOptions, VxeCarouselMethods {
  props: VxeCarouselProps
  context: SetupContext<VxeCarouselEmits>
  reactData: CarouselReactData
  getRefMaps(): CarouselPrivateRef
  getComputeMaps(): CarouselPrivateComputed
  renderVN: RenderFunction
}

export interface CarouselPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeCarouselPrivateRef extends CarouselPrivateRef {}

export namespace VxeCarouselPropTypes {
  /**
   * v-model 绑定值
   */
  export type ModelValue = VxeCarouselItemPropTypes.Name
  /**
   * 图片配置项
   */
  export interface Option extends VxeCarouselItemProps {
    slots?: VxeCarouselItemSlots
  }
  /**
   * 图片列表配置
   */
  export type Options = Option[]
  /**
   * 是否加载中
   */
  export type Loading = boolean
  /**
   * 高度
   */
  export type Height = number | string
  /**
   * 宽度
   */
  export type Width = number | string
  /**
   * 是否自动切换
   */
  export type AutoPlay = boolean
  /**
   * 自动切换间隔时间
   */
  export type Interval = number | string
  /**
   * 是否循环切换
   */
  export type Loop = boolean
  /**
   * 纵向滚动
   */
  export type Vertical = boolean
  /**
   * 是否显示指示器
   */
  export type ShowIndicators = boolean
  /**
   * 是否开启图片预览
   */
  export type ShowPreview = boolean
  /**
   * 是否显示打印按钮
   */
  export type ShowPrintButton = boolean
  /**
   * 是否显示下载按钮
   */
  export type ShowDownloadButton = boolean
}

export type VxeCarouselProps = {
  /**
   * v-model 绑定值
   */
  modelValue?: VxeCarouselPropTypes.ModelValue
  /**
   * 图片列表配置
   */
  options?: VxeCarouselPropTypes.Options
  loading?: VxeCarouselPropTypes.Loading
  /**
   * 高度
   */
  height?: VxeCarouselPropTypes.Height
  /**
   * 宽度
   */
  width?: VxeCarouselPropTypes.Width
  /**
   * 是否自动切换
   */
  autoPlay?: VxeCarouselPropTypes.AutoPlay
  /**
   * 是否循环切换
   */
  loop?: VxeCarouselPropTypes.Loop
  /**
   * 自动切换间隔时间
   */
  interval?: VxeCarouselPropTypes.Interval
  /**
   * 纵向滚动
   */
  vertical?: VxeCarouselPropTypes.Vertical
  /**
   * 是否显示指示器
   */
  showIndicators?: VxeCarouselPropTypes.ShowIndicators
  /**
   * 是否开启图片预览
   */
  showPreview?: VxeCarouselPropTypes.ShowPreview
  /**
   * 是否显示打印按钮
   */
  showPrintButton?: VxeCarouselPropTypes.ShowPrintButton
  /**
   * 是否显示下载按钮
   */
  showDownloadButton?: VxeCarouselPropTypes.ShowDownloadButton
}

export interface CarouselPrivateComputed {}
export interface VxeCarouselPrivateComputed extends CarouselPrivateComputed {}

export interface CarouselReactData {
  activeName: VxeCarouselPropTypes.ModelValue | undefined
  staticItems: VxeCarouselDefines.ItemConfig[]
  itemWidth: number
  itemHeight: number
  isTransition: boolean
}

export interface CarouselInternalData {
  apTimeout?: number
  stopFlag?: boolean
  animating?: boolean
}

export interface CarouselMethods {
  dispatchEvent(type: ValueOf<VxeCarouselEmits>, params: Record<string, any>, evnt: Event | null): void
  /**
   * 切换到上一个
   */
  prev(): Promise<any>
  /**
   * 切换到下一个
   */
  next(): Promise<any>
}
export interface VxeCarouselMethods extends CarouselMethods {}

export interface CarouselPrivateMethods {}
export interface VxeCarouselPrivateMethods extends CarouselPrivateMethods {}

export type VxeCarouselEmits = [
  'update:modelValue',
  'click',
  'change'
]

export namespace VxeCarouselDefines {
  export interface CarouselEventParams extends VxeComponentEventParams {
    $carousel: VxeCarouselConstructor
  }

  export interface ItemConfig {
    id: string
    name: VxeCarouselItemPropTypes.Name | undefined
    url: VxeCarouselItemPropTypes.Url | undefined
    className: VxeCarouselItemPropTypes.ClassName | undefined
    slots: VxeCarouselItemSlots
  }

  export interface ItemObj extends ItemConfig {
    _value?: number
  }

  export interface ChangeEventParams extends CarouselEventParams {
    value: VxeCarouselPropTypes.ModelValue
  }
}

export type VxeCarouselEventProps = {
  'onUpdate:modelValue'?: VxeCarouselEvents.UpdateModelValue
  onChange?: VxeCarouselEvents.Change
}

export interface VxeCarouselListeners {
  'update:modelValue'?: VxeCarouselEvents.UpdateModelValue
  /**
   * 值改变时触发该事件
   */
  change?: VxeCarouselEvents.Change
}

export namespace VxeCarouselEvents {
  export type UpdateModelValue = (modelValue: VxeCarouselPropTypes.ModelValue) => void
  export type Change = (params: VxeCarouselDefines.ChangeEventParams) => void
}

export namespace VxeCarouselSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeCarouselSlots {
  default?: (params: VxeCarouselSlotTypes.DefaultSlotParams) => any
}

export const Carousel: typeof VxeCarousel
export default VxeCarousel
