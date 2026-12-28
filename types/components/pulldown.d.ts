import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams, VxeComponentSizeType, VxeComponentStyleType, ValueOf } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxePulldown: DefineVxeComponentApp<VxePulldownProps, VxePulldownEventProps, VxePulldownSlots, VxePulldownMethods>
export type VxePulldownComponent = DefineVxeComponentOptions<VxePulldownProps, VxePulldownEventProps>

export type VxePulldownInstance = DefineVxeComponentInstance<VxePulldownProps, VxePulldownConstructor>

export interface VxePulldownConstructor extends VxeComponentBaseOptions, VxePulldownMethods {
  props: VxePulldownProps
  context: SetupContext<VxePulldownEmits>
  reactData: PulldownReactData
  getRefMaps(): PulldownPrivateRef
  getComputeMaps(): PulldownPrivateComputed
  renderVN: RenderFunction
}

export interface PulldownPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxePulldownPrivateRef extends PulldownPrivateRef {}

export namespace VxePulldownPropTypes {
  /**
   * v-model 绑定值
   */
  export type ModelValue = boolean
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * 是否禁用
   */
  export type Disabled = boolean
  /**
   * 权限码
   */
  export type PermissionCode = VxeComponentPermissionCodeType
  /**
   * 自定义权限判断方法
   */
  export type PermissionMethod = VxeComponentPermissionMethod
  /**
   * 请使用 popup-config.placement
   */
  export type ZIndex = number
  /**
   * 请使用 popup-config.placement
   */
  export type Placement = '' | 'top' | 'bottom'
  /**
   * 触发方式
   */
  export type Trigger = '' | 'manual' | 'click'
  /**
   * 选项配置项
   */
  export interface Option {
    label?: string | number
    /**
     * v-model 绑定值
     */
    value?: string | number
    /**
     * 是否禁用
     */
    disabled?: string | number
    [key: string]: any
  }
  /**
   * 配置列表
   */
  export type Options = Option[]
  /**
   * 给展示容器附加 className
   */
  export type ClassName = string | ((params: { $pulldown: VxePulldownConstructor }) => string)
  /**
   * 请使用 popup-config.className
   */
  export type PopupClassName = string | ((params: { $pulldown: VxePulldownConstructor }) => string)
  /**
   * 下拉面板配置项
   */
  export interface PopupConfig {
    /**
     * 请使用 popup-config.placement
     */
    placement?: 'top' | 'bottom' | '' | null
    /**
     * 默认显示下拉面板的方向
     */
    defaultPlacement?: 'top' | 'bottom' | '' | null
    /**
     * 触发方式
     */
    trigger?: 'click' | 'manual' | 'default' | '' | null
    /**
     * 请使用 popup-config.transfer
     */
    transfer?: boolean
    /**
     * 挂载到指定元素下
     */
    appendTo?: string | HTMLElement | ((params: {}) => string | HTMLElement)
    /**
     * 宽度
     */
    width?: number | string
    /**
     * 高度
     */
    height?: number | string
    /**
     * 请使用 popup-config.placement
     */
    zIndex?: number | string
    /**
     * 弹框容器附加 className
     */
    className?: string | ((params: { $pulldown: VxePulldownConstructor }) => string)
  }
  /**
   * 显示阴影
   */
  export type ShowPopupShadow = boolean
  /**
   * 在下拉容器关闭时销毁内容
   */
  export type DestroyOnClose = boolean
  /**
   * 请使用 popup-config.transfer
   */
  export type Transfer = boolean
}

export interface VxePulldownProps {
  /**
   * 尺寸
   */
  size?: VxePulldownPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxePulldownPropTypes.ModelValue
  /**
   * 权限码
   */
  permissionCode?: VxePulldownPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxePulldownPropTypes.PermissionMethod
  /**
   * 是否禁用
   */
  disabled?: VxePulldownPropTypes.Disabled
  /**
   * 请使用 popup-config.placement
   */
  zIndex?: VxePulldownPropTypes.ZIndex
  /**
   * 配置列表
   */
  options?: VxePulldownPropTypes.Options
  /**
   * 给展示容器附加 className
   */
  className?: VxePulldownPropTypes.ClassName
  /**
   * 请使用 popup-config.className
   */
  popupClassName?: VxePulldownPropTypes.PopupClassName
  /**
   * 请使用 popup-config.placement
   */
  placement?: VxePulldownPropTypes.Placement
  /**
   * 触发方式
   */
  trigger?: VxePulldownPropTypes.Trigger
  /**
   * 下拉面板配置项
   */
  popupConfig?: VxePulldownPropTypes.PopupConfig
  /**
   * 显示阴影
   */
  showPopupShadow?: VxePulldownPropTypes.ShowPopupShadow
  /**
   * 在下拉容器关闭时销毁内容
   */
  destroyOnClose?: VxePulldownPropTypes.DestroyOnClose
  /**
   * 请使用 popup-config.transfer
   */
  transfer?: VxePulldownPropTypes.Transfer
}

export interface PulldownPrivateComputed {}
export interface VxePulldownPrivateComputed extends PulldownPrivateComputed {}

export interface PulldownReactData {
  initialized: boolean
  panelIndex: number
  panelStyle: VxeComponentStyleType
  panelPlacement: string | null
  visiblePanel: boolean
  isAniVisible: boolean
  isActivated: boolean
}

export interface PulldownInternalData {
  hpTimeout?: undefined | number
}

export interface PulldownMethods {
  dispatchEvent(type: ValueOf<VxePulldownEmits>, params: Record<string, any>, evnt: Event | null): void
  /**
   * 判断下拉面板是否可视
   */
  isPanelVisible(): boolean

  /**
   * 切换下拉面板
   */
  togglePanel(): Promise<void>

  /**
   * 显示下拉面板
   */
  showPanel(): Promise<void>

  /**
   * 隐藏下拉面板
   */
  hidePanel(): Promise<void>
}
export interface VxePulldownMethods extends PulldownMethods {}

export interface PulldownPrivateMethods {}
export interface VxePulldownPrivateMethods extends PulldownPrivateMethods {}

export type VxePulldownEmits = ['update:modelValue', 'click', 'option-click', 'show-panel', 'hide-panel', 'visible-change']

export namespace VxePulldownDefines {
  export interface PulldownEventParams extends VxeComponentEventParams {
    $pulldown: VxePulldownConstructor
  }

  export interface ClickEventParams extends PulldownEventParams {}

  export interface OptionClickEventParams extends PulldownEventParams {
    option: VxePulldownPropTypes.Option
  }

  export interface ShowPanelEventParams extends PulldownEventParams {}
  export interface HidePanelEventParams extends PulldownEventParams {}

  export interface VisibleChangeEventParams extends PulldownEventParams {
    visible: boolean
  }
}

export type VxePulldownEventProps = {
  onClick?: VxePulldownEvents.Click
  onOptionClick?: VxePulldownEvents.OptionClick
  onShowPanel?: VxePulldownEvents.ShowPanel
  onHidePanel?: VxePulldownEvents.HidePanel
  onVisibleChange?: VxePulldownEvents.VisibleChange
}

export interface VxePulldownListeners {
  click?: VxePulldownEvents.Click
  /**
   * 用于 options，在下拉选项被点击时触发该事件
   */
  optionClick?: VxePulldownEvents.OptionClick
  /**
   * 在下拉面板被点击显示时触发该事件
   */
  showPanel?: VxePulldownEvents.ShowPanel
  /**
   * 在下拉面板被点击隐藏时触发该事件
   */
  hidePanel?: VxePulldownEvents.HidePanel
  /**
   * 下拉面板显示或隐藏时会触发该事件
   */
  visibleChange?: VxePulldownEvents.VisibleChange
}

export namespace VxePulldownEvents {
  export type Click = (params: VxePulldownDefines.ClickEventParams) => void
  export type OptionClick = (params: VxePulldownDefines.OptionClickEventParams) => void
  export type ShowPanel = (params: VxePulldownDefines.ShowPanelEventParams) => void
  export type HidePanel = (params: VxePulldownDefines.HidePanelEventParams) => void
  export type VisibleChange = (params: VxePulldownDefines.VisibleChangeEventParams) => void
}

export namespace VxePulldownSlotTypes {
  export interface DefaultSlotParams {
    [key: string]: any
  }
  export interface OptionSlotParams {
    option: any
  }
}

export interface VxePulldownSlots {
  /**
   * 自定义弹窗容器头部模板
   */
  header?: (params: VxePulldownSlotTypes.DefaultSlotParams) => any
  /**
   * 显示的内容
   */
  default?: (params: VxePulldownSlotTypes.DefaultSlotParams) => any
  option?: (params: VxePulldownSlotTypes.OptionSlotParams) => any
  /**
   * 自定义弹窗容器底部模板
   */
  footer?: (params: VxePulldownSlotTypes.DefaultSlotParams) => any
  /**
   * 下拉面板显示的内容
   */
  dropdown?: (params: VxePulldownSlotTypes.DefaultSlotParams) => any
}

export const Pulldown: typeof VxePulldown
export default VxePulldown
