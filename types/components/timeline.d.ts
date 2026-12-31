import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, ValueOf, DefineVxeComponentInstance, VxeComponentSizeType, VxeComponentBaseOptions, VxeComponentEventParams } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeTimeline: DefineVxeComponentApp<VxeTimelineProps, VxeTimelineEventProps, VxeTimelineSlots, VxeTimelineMethods>
export type VxeTimelineComponent = DefineVxeComponentOptions<VxeTimelineProps, VxeTimelineEventProps>

export type VxeTimelineInstance = DefineVxeComponentInstance<VxeTimelineProps, VxeTimelineConstructor>

export interface VxeTimelineConstructor extends VxeComponentBaseOptions, VxeTimelineMethods {
  props: VxeTimelineProps
  context: SetupContext<VxeTimelineEmits>
  reactData: TimelineReactData
  internalData: TimelineInternalData
  getRefMaps(): TimelinePrivateRef
  getComputeMaps(): TimelinePrivateComputed
  renderVN: RenderFunction
}

export interface TimelinePrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeTimelinePrivateRef extends TimelinePrivateRef {}

export namespace VxeTimelinePropTypes {
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
  /**
   * 是否逆序排序
   */
  export type Reverse = boolean
  /**
   * 是否垂直布局
   */
  export type Vertical = boolean
  /**
   * 选项属性参数配置
   */
  export interface OptionProps {
    title?: string
    content?: string
    status?: string
    icon?: string
    time?: string
  }
  type Option = Record<string, any>
  /**
   * 配置列表
   */
  export type Options = Option[]
}

export interface VxeTimelineProps {
  /**
   * 尺寸大小
   */
  size?: VxeTimelinePropTypes.Size
  /**
   * 配置列表
   */
  options?: VxeTimelinePropTypes.Options
  /**
   * 是否逆序排序
   */
  reverse?: VxeTimelinePropTypes.Reverse
  /**
   * 是否垂直布局
   */
  vertical?: VxeTimelinePropTypes.Vertical
  /**
   * 选项属性参数配置
   */
  optionProps?: VxeTimelinePropTypes.OptionProps
}

export interface TimelinePrivateComputed {}
export interface VxeTimelinePrivateComputed extends TimelinePrivateComputed {}

export interface TimelineReactData {
  itemList: any[]
  staticItems: VxeTimelineDefines.ItemInfo[]
  isOptConf: boolean
}
export interface TimelineInternalData {
  fullData: any[]
}

export interface TimelineMethods {
  dispatchEvent(type: ValueOf<VxeTimelineEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeTimelineMethods extends TimelineMethods {}

export interface TimelinePrivateMethods {}
export interface VxeTimelinePrivateMethods extends TimelinePrivateMethods {}

export type VxeTimelineEmits = ['click']

export namespace VxeTimelineDefines {
  export interface ItemInfo {
    id: string
    title?: string | number
    content?: string | number
    [key: string]: any
  }

  export interface TimelineEventParams extends VxeComponentEventParams {
    $timeline: VxeTimelineConstructor
  }

  export interface ClickEventParams extends TimelineEventParams {
    item: any
    option: any
    index: number
  }
}

export type VxeTimelineEventProps = {
  onClick?: VxeTimelineEvents.Click
}

export interface VxeTimelineListeners {
  /**
   * 在点击节点时会触发该事件
   */
  click?: VxeTimelineEvents.Click
}

export namespace VxeTimelineEvents {
  export type Click = (params: VxeTimelineDefines.ClickEventParams) => void
}

export namespace VxeTimelineSlotTypes {
  export interface TitleSlotParams {
    item: any
  }
  export interface ContentSlotParams {
    item: any
  }
  export interface TimeSlotParams {
    item: any
  }
}

export interface VxeTimelineSlots {
  default?: (params: Record<string, any>) => any
  /**
   * 自定义标题插槽模板
   */
  title?: (params: VxeTimelineSlotTypes.TitleSlotParams) => any
  /**
   * 自定义内容插槽模板
   */
  content?: (params: VxeTimelineSlotTypes.ContentSlotParams) => any
  /**
   * 自定义时间插槽模板
   */
  time?: (params: VxeTimelineSlotTypes.TimeSlotParams) => any
}

export const Timeline: typeof VxeTimeline
export default VxeTimeline
