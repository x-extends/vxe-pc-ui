import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams, VxeComponentSizeType, VxeComponentStyleType, ValueOf, VxeComponentIsVScrollbar } from '@vxe-ui/core'
import { VxeIconPropTypes } from './icon'
import { VxeScrollbarProps } from './scrollbar'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeTooltip: DefineVxeComponentApp<VxeTooltipProps, VxeTooltipEventProps, VxeTooltipSlots, VxeTooltipMethods>
export type VxeTooltipComponent = DefineVxeComponentOptions<VxeTooltipProps, VxeTooltipEventProps>

export type VxeTooltipInstance = DefineVxeComponentInstance<VxeTooltipProps, VxeTooltipConstructor>

export interface VxeTooltipConstructor extends VxeComponentBaseOptions, VxeTooltipMethods {
  props: VxeTooltipProps
  context: SetupContext<VxeTooltipEmits>
  reactData: TooltipReactData
  getRefMaps(): TooltipPrivateRef
  getComputeMaps(): TooltipPrivateComputed
  renderVN: RenderFunction
}

export interface TooltipPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeTooltipPrivateRef extends TooltipPrivateRef {}

export namespace VxeTooltipPropTypes {
  /**
   * 权限码
   */
  export type PermissionCode = VxeComponentPermissionCodeType
  /**
   * 自定义权限判断方法
   */
  export type PermissionMethod = VxeComponentPermissionMethod
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * 是否显示
   */
  export type ModelValue = boolean
  /**
   * 触发显示的目标元素
   */
  export type Selector = string | HTMLElement
  /**
   * 触发方式
   */
  export type Trigger = 'hover' | 'click' | 'manual' | '' | null
  /**
   * 主题样式
   */
  export type Theme = '' | 'light' | 'dark'
  /**
   * 显示内容
   */
  export type Content = string | number
  /**
   * 显示为 HTML 标签
   */
  export type UseHtml = boolean
  /**
   * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
   */
  export type ZIndex = string | number
  /**
   * 给下拉容器附加 className
   */
  export type PopupClassName = string | ((params: { $tooltip: VxeTooltipConstructor }) => string)
  /**
   * 宽度
   */
  export type Width = string | number
  /**
   * 高度
   */
  export type Height = string | number
  /**
   * 最小宽度
   */
  export type MinWidth = string | number
  /**
   * 最小高度
   */
  export type MinHeight = string | number
  /**
   * 最大宽度
   */
  export type MaxWidth = string | number
  /**
   * 最大高度
   */
  export type MaxHeight = string | number
  /**
   * 固定方向
   */
  export type Placement = 'top' | 'bottom' | ''
  /**
   * 默认方向
   */
  export type DefaultPlacement = 'top' | 'bottom' | ''
  /**
   * 是否显示箭头
   */
  export type IsArrow = boolean
  /**
   * 鼠标是否可进入到 tooltip 中
   */
  export type Enterable = boolean
  /**
   * 鼠标移入后延时多少才显示 tooltip
   */
  export type EnterDelay = number
  /**
   * 鼠标移出后延时多少才隐藏 tooltip
   */
  export type LeaveDelay = number
  /**
   * 鼠标移出时是否隐藏 tooltip 的自定义判断方法
   */
  export type LeaveMethod = (params: { $event: MouseEvent }) => boolean
  /**
   * 挂载到指定元素下，默认 body
   */
  export type AppendTo = string | HTMLElement | ((params: {}) => string | HTMLElement)
  /**
   * 是否将弹框容器插入于 body 内（对于嵌入到表格或者弹窗中被遮挡时需要设置为 true）
   */
  export type Transfer = boolean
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

  /**
   * 已废弃，请使用 UseHtml
   * @deprecated
   */
  export type UseHTML = boolean
}

export interface VxeTooltipProps {
  /**
   * 尺寸
   */
  size?: VxeTooltipPropTypes.Size
  /**
   * 是否显示
   */
  modelValue?: VxeTooltipPropTypes.ModelValue
  /**
   * 权限码
   */
  permissionCode?: VxeTooltipPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeTooltipPropTypes.PermissionMethod
  /**
   * 触发显示的目标元素
   */
  selector?: VxeTooltipPropTypes.Selector
  /**
   * 触发方式
   */
  trigger?: VxeTooltipPropTypes.Trigger
  /**
   * 主题样式
   */
  theme?: VxeTooltipPropTypes.Theme
  /**
   * 显示内容
   */
  content?: VxeTooltipPropTypes.Content
  /**
   * 显示为 HTML 标签
   */
  useHtml?: VxeTooltipPropTypes.UseHtml
  /**
   * 已废弃，请使用 useHtml
   * @deprecated
   */
  useHTML?: VxeTooltipPropTypes.UseHTML
  /**
   * 给下拉容器附加 className
   */
  popupClassName?: VxeTooltipPropTypes.PopupClassName
  /**
   * 宽度
   */
  Width?: VxeTooltipPropTypes.Width
  /**
   * 高度
   */
  height?: VxeTooltipPropTypes.Height
  /**
   * 最小宽度
   */
  minWidth?: VxeTooltipPropTypes.MinWidth
  /**
   * 最小高度
   */
  minHeight?: VxeTooltipPropTypes.MinHeight
  /**
   * 最大宽度
   */
  maxWidth?: VxeTooltipPropTypes.MaxWidth
  /**
   * 最大高度
   */
  maxHeight?: VxeTooltipPropTypes.MaxHeight
  /**
   * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
   */
  zIndex?: VxeTooltipPropTypes.ZIndex
  /**
   * 固定方向
   */
  placement?: VxeTooltipPropTypes.Placement
  /**
   * 默认方向
   */
  defaultPlacement?: VxeTooltipPropTypes.DefaultPlacement
  /**
   * 是否显示箭头
   */
  isArrow?: VxeTooltipPropTypes.IsArrow
  /**
   * 鼠标是否可进入到 tooltip 中
   */
  enterable?: VxeTooltipPropTypes.Enterable
  /**
   * 鼠标移入后延时多少才显示 tooltip
   */
  enterDelay?: VxeTooltipPropTypes.EnterDelay
  /**
   * 鼠标移出后延时多少才隐藏 tooltip
   */
  leaveDelay?: VxeTooltipPropTypes.LeaveDelay
  /**
   * 鼠标移出时是否隐藏 tooltip 的自定义判断方法
   */
  leaveMethod?: VxeTooltipPropTypes.LeaveMethod
  /**
   * 是否将弹框容器插入于 body 内（对于嵌入到表格或者弹窗中被遮挡时需要设置为 true）
   */
  transfer?: VxeTooltipPropTypes.Transfer
  /**
   * 挂载到指定元素下，默认 body
   */
  appendTo?: VxeTooltipPropTypes.AppendTo
  /**
   * 是否使用虚拟滚动条
   */
  useScrollbar?: VxeTooltipPropTypes.UseScrollbar
  /**
   * 滚动条配置项
   */
  scrollbarConfig?: VxeTooltipPropTypes.ScrollbarConfig
}

export interface TooltipPrivateComputed {}
export interface VxeTooltipPrivateComputed extends TooltipPrivateComputed {}

export interface TooltipReactData {
  target: HTMLElement | null
  isUpdate: boolean
  visible: boolean
  tipPos: null | {
    x: number
    y: number
    oLeft: number
    oTop: number
  }
  tipContent: string | number | undefined
  tipActive: boolean
  tipTarget: HTMLElement | null
  tipZindex: number
  tipStore: {
    style: VxeComponentStyleType
    placement: any
    arrowStyle: VxeComponentStyleType
  }
}

export interface TooltipInternalData {
  scrollbarViewEl?: HTMLElement
  showDelayTip?(): void
}

export interface TooltipMethods {
  dispatchEvent(type: ValueOf<VxeTooltipEmits>, params: Record<string, any>, evnt: Event | null): void
  /**
   * 显示
   */
  openByEvent(evnt: Event, target?: any, content?: VxeTooltipPropTypes.Content): Promise<void>
  /**
   * 显示
   */
  open(target?: any, content?: VxeTooltipPropTypes.Content): Promise<void>
  /**
   * 已废弃，请使用 open
   * @deprecated
   */
  toVisible(target?: HTMLElement, content?: VxeTooltipPropTypes.Content): Promise<void>
  /**
   * 隐藏
   */
  close(): Promise<any>
  updatePlacement(): Promise<any>
  isActived(): boolean
  setActived(actived: boolean): void
}
export interface VxeTooltipMethods extends TooltipMethods {}

export interface TooltipPrivateMethods {
  handleCloseEvent(): void
}
export interface VxeTooltipPrivateMethods extends TooltipPrivateMethods {}

export type VxeTooltipEmits = ['update:modelValue', 'show', 'hide']

export namespace VxeTooltipDefines {
  export interface TooltipEventParams extends VxeComponentEventParams {
    $tooltip: VxeTooltipConstructor
  }

  export interface TooltipHelperOption {
    useHtml?: VxeTooltipPropTypes.UseHtml
    content?: VxeTooltipPropTypes.Content
    enterable?: VxeTooltipPropTypes.Enterable
    theme?: VxeTooltipPropTypes.Theme
    icon?: VxeIconPropTypes.ClassName
    iconStatus?: VxeIconPropTypes.Status

    /**
     * 已废弃，请使用 content
     * @deprecated
     */
    message?: string
    /**
     * 已废弃，请使用 useHtml
     * @deprecated
     */
    useHTML?: VxeTooltipPropTypes.UseHTML
  }
}

export type VxeTooltipEventProps = {
  'onUpdate:modelValue'?: VxeTooltipEvents.UpdateModelValue
}

export interface VxeTooltipListeners {
  'update:modelValue'?: VxeTooltipEvents.UpdateModelValue
}

export namespace VxeTooltipEvents {
  export type UpdateModelValue = (modelValue: VxeTooltipPropTypes.ModelValue) => void
}

export namespace VxeTooltipSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeTooltipSlots {
  /**
   * 自定义显示内容模板
   */
  default?: (params: VxeTooltipSlotTypes.DefaultSlotParams) => any
  content?: (params: VxeTooltipSlotTypes.DefaultSlotParams) => any
}

/**
 * 全局工具提示
 */
export interface TooltipController {
  /**
   * 打开
   */
  open(target: EventTarget | HTMLElement | null, options: Omit<VxeTooltipProps, 'transfer' | 'appendTo'>): Promise<void>
  /**
   * 关闭
   */
  close(): Promise<void>
  /**
   * 销毁
   */
  destroy(): Promise<void>
}

export const Tooltip: typeof VxeTooltip
export default VxeTooltip
