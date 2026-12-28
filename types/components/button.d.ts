import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, VxeComponentBaseOptions, DefineVxeComponentInstance, VxeComponentAlignType, VxeComponentEventParams, VxeComponentPermissionCodeType, VxeComponentStatusType, VxeComponentSizeType, VxeComponentStyleType, ValueOf } from '@vxe-ui/core'
import { VxeTooltipDefines } from './tooltip'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeButton: DefineVxeComponentApp<VxeButtonProps, VxeButtonEventProps, VxeButtonSlots, VxeButtonMethods>
export type VxeButtonComponent = DefineVxeComponentOptions<VxeButtonProps, VxeButtonEventProps>

export type VxeButtonInstance = DefineVxeComponentInstance<VxeButtonProps, VxeButtonConstructor>

export interface VxeButtonConstructor extends VxeComponentBaseOptions, VxeButtonMethods {
  props: VxeButtonProps
  context: SetupContext<VxeButtonEmits>
  reactData: ButtonReactData
  internalData: ButtonInternalData
  getRefMaps(): ButtonPrivateRef
  getComputeMaps(): ButtonPrivateComputed
  renderVN: RenderFunction
}

export interface ButtonPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeButtonPrivateRef extends ButtonPrivateRef {}

export namespace VxeButtonPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * 不建议使用，请使用 popup-config.placement
   */
  export type ZIndex = number
  /**
   * 原生按钮类型
   */
  export type Type = string
  /**
   * 按钮模式，支持文本和按钮
   */
  export type Mode = null | '' | 'button' | 'text'
  /**
   * 给展示容器附加 className
   */
  export type ClassName = string | ((params: { $button: VxeButtonConstructor }) => string)
  /**
   * 不建议使用，请使用 popup-config.className
   */
  export type PopupClassName = string | ((params: { $button: VxeButtonConstructor }) => string)
  /**
   * 用来标识这一项
   */
  export type Name = string | number
  /**
   * 对应 vue-router 路由配置
   */
  export type RouterLink = {
    path?: string
    /**
     * 用来标识这一项
     */
    name?: string | number | null
    query?: any
    params?: any
    target?: null | '' | '_blank' | '_self' | '_parent' | '_top'
  }
  /**
   * 权限码
   */
  export type PermissionCode = VxeComponentPermissionCodeType
  /**
   * 自定义权限判断方法
   */
  export type PermissionMethod = VxeComponentPermissionMethod
  /**
   * 内容（支持开启国际化）
   */
  export type Content = string | number
  /**
   * 不建议使用，请使用 popup-config.placement
   */
  export type Placement = '' | 'top' | 'bottom'
  /**
   * 按钮的状态
   */
  export type Status = VxeComponentStatusType
  /**
   * 标题
   */
  export type Title = string
  /**
   * 是否显示阴影
   */
  export type Shadow = boolean

  /**
   * 前缀图标，参数 prefix-icon 的简写
   */
  export type Icon = string
  /**
   * 前缀图标，参数 prefix-render 的简写
   */
  export interface IconRender {
    /**
     * 用来标识这一项
     */
    name: string
    /**
     * 渲染的参数（请查看对应组件的 Props）
     */
    props?: { [key: string]: any }
    /**
     * 渲染组件的事件（请查看对应组件的 Events）
     */
    events?: { [key: string]: (...args: any[]) => any }
  }
  /**
   * 前缀图标
   */
  export type PrefixIcon = string
  /**
   * 前缀图标渲染器配置项
   */
  export interface PrefixRender extends IconRender {}
  /**
   * 后缀图标
   */
  export type SuffixIcon = string
  /**
   * 前缀图标渲染器配置项
   */
  export interface SuffixRender extends IconRender {}

  /**
   * 圆角边框
   */
  export type Round = boolean
  /**
   * 圆角按钮
   */
  export type Circle = boolean
  /**
   * 是否禁用
   */
  export type Disabled = boolean
  /**
   * 是否加载中
   */
  export type Loading = boolean
  /**
   * 触发方式
   */
  export type Trigger = 'manual' | 'hover' | 'click' | '' | null
  /**
   * 对齐方式
   */
  export type Align = VxeComponentAlignType
  /**
   * 下拉按钮列表
   */
  export type Options = VxeButtonDefines.DownButtonOption[]

  /**
   * 前缀提示
   */
  export type PrefixTooltip = VxeTooltipDefines.TooltipHelperOption
  /**
   * 后缀提示
   */
  export type SuffixTooltip = VxeTooltipDefines.TooltipHelperOption

  /**
   * 是否显示下拉按钮的图标
   */
  export type ShowDropdownIcon = boolean
  /**
   * 自定义下拉按钮打开时的图标
   */
  export type DropdownOpenIcon = string
  /**
   * 自定义下拉按钮关闭时的图标
   */
  export type DropdownCloseIcon = string

  /**
   * 在下拉容器关闭时销毁内容
   */
  export type DestroyOnClose = boolean
  /**
   * 下拉面板配置项
   */
  export interface PopupConfig {
    /**
     * 默认显示下拉面板的方向
     */
    defaultPlacement?: 'top' | 'bottom' | '' | null
    /**
     * 不建议使用，请使用 popup-config.placement
     */
    placement?: 'top' | 'bottom' | '' | null
    /**
     * 不建议使用，请使用 popup-config.transfer
     */
    transfer?: boolean
    /**
     * 挂载到指定元素下，默认 body
     */
    appendTo?: string | HTMLElement | ((params: {}) => string | HTMLElement)
    /**
     * 不建议使用，请使用 popup-config.placement
     */
    zIndex?: number | string
    /**
     * 弹框容器附加 className
     */
    className?: string | ((params: { $button: VxeButtonConstructor }) => string)
  }
  /**
   * 不建议使用，请使用 popup-config.transfer
   */
  export type Transfer = boolean
}

export interface VxeButtonProps {
  /**
   * 尺寸
   */
  size?: VxeButtonPropTypes.Size
  /**
   * 不建议使用，请使用 popup-config.placement
   */
  zIndex?: VxeButtonPropTypes.ZIndex
  /**
   * 原生按钮类型
   */
  type?: VxeButtonPropTypes.Type
  /**
   * 按钮模式，支持文本和按钮
   */
  mode?: VxeButtonPropTypes.Mode
  /**
   * 给展示容器附加 className
   */
  className?: VxeButtonPropTypes.ClassName
  /**
   * 不建议使用，请使用 popup-config.className
   */
  popupClassName?: VxeButtonPropTypes.PopupClassName
  /**
   * 用来标识这一项
   */
  name?: VxeButtonPropTypes.Name
  /**
   * 对应 vue-router 路由配置
   */
  routerLink?: VxeButtonPropTypes.RouterLink
  /**
   * 权限码
   */
  permissionCode?: VxeButtonPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeButtonPropTypes.PermissionMethod
  /**
   * 标题
   */
  title?: VxeButtonPropTypes.Title
  /**
   * 是否显示阴影
   */
  shadow?: VxeButtonPropTypes.Shadow
  /**
   * 内容（支持开启国际化）
   */
  content?: VxeButtonPropTypes.Content
  /**
   * 不建议使用，请使用 popup-config.placement
   */
  placement?: VxeButtonPropTypes.Placement
  /**
   * 按钮的状态
   */
  status?: VxeButtonPropTypes.Status
  /**
   * 前缀图标，参数 prefix-icon 的简写
   */
  icon?: VxeButtonPropTypes.Icon
  /**
   * 前缀图标，参数 prefix-render 的简写
   */
  iconRender?: VxeButtonPropTypes.IconRender
  /**
   * 前缀图标
   */
  prefixIcon?: VxeButtonPropTypes.PrefixIcon
  /**
   * 前缀图标渲染器配置项
   */
  prefixRender?: VxeButtonPropTypes.PrefixRender
  /**
   * 后缀图标
   */
  suffixIcon?: VxeButtonPropTypes.SuffixIcon
  /**
   * 前缀图标渲染器配置项
   */
  suffixRender?: VxeButtonPropTypes.SuffixRender
  /**
   * 圆角边框
   */
  round?: VxeButtonPropTypes.Round
  /**
   * 圆角按钮
   */
  circle?: VxeButtonPropTypes.Circle
  /**
   * 是否禁用
   */
  disabled?: VxeButtonPropTypes.Disabled
  /**
   * 是否加载中
   */
  loading?: VxeButtonPropTypes.Loading
  /**
   * 触发方式
   */
  trigger?: VxeButtonPropTypes.Trigger
  align?: VxeButtonPropTypes.Align

  /**
   * 下拉按钮列表
   */
  options?: VxeButtonPropTypes.Options

  /**
   * 前缀提示
   */
  prefixTooltip?: VxeButtonPropTypes.PrefixTooltip
  /**
   * 后缀提示
   */
  suffixTooltip?: VxeButtonPropTypes.SuffixTooltip
  /**
   * 是否显示下拉按钮的图标
   */
  showDropdownIcon?: VxeButtonPropTypes.ShowDropdownIcon
  /**
   * 自定义下拉按钮打开时的图标
   */
  dropdownOpenIcon?: VxeButtonPropTypes.DropdownOpenIcon
  /**
   * 自定义下拉按钮关闭时的图标
   */
  dropdownCloseIcon?: VxeButtonPropTypes.DropdownCloseIcon
  /**
   * 在下拉容器关闭时销毁内容
   */
  destroyOnClose?: VxeButtonPropTypes.DestroyOnClose
  /**
   * 不建议使用，请使用 popup-config.transfer
   */
  transfer?: VxeButtonPropTypes.Transfer
  /**
   * 下拉面板配置项
   */
  popupConfig?: VxeButtonPropTypes.PopupConfig
}

export interface ButtonPrivateComputed {}
export interface VxeButtonPrivateComputed extends ButtonPrivateComputed {}

export interface ButtonReactData {
  initialized: boolean
  visiblePanel: boolean
  isAniVisible: boolean
  isActivated: boolean
  panelIndex: number
  panelStyle: VxeComponentStyleType
  panelPlacement: any
}

export interface ButtonInternalData {
  showTime: number | undefined
  tooltipTimeout: number | undefined
}

export interface ButtonMethods {
  dispatchEvent(type: ValueOf<VxeButtonEmits>, params: Record<string, any>, evnt: Event | null): void
  openPanel(): Promise<any>
  closePanel(): Promise<any>
  /**
   * 获取焦点
   */
  focus(): Promise<any>
  /**
   * 失去焦点
   */
  blur(): Promise<any>
}
export interface VxeButtonMethods extends ButtonMethods {}

export interface ButtonPrivateMethods {}
export interface VxeButtonPrivateMethods extends ButtonPrivateMethods {}

export type VxeButtonEmits = ['click', 'mouseenter', 'mouseleave', 'dropdown-click', 'dropdownClick', 'contextmenu']

export namespace VxeButtonDefines {
  export interface ButtonEventParams extends VxeComponentEventParams {
    $button: VxeButtonConstructor
  }

  export type DownButtonOption = Pick<VxeButtonProps, 'type' | 'mode' | 'className' | 'name' | 'routerLink' | 'permissionCode' | 'title' | 'content' | 'status' | 'icon' | 'round' | 'circle' | 'disabled' | 'loading' | 'align'>

  export interface ClickParams {}
  export interface ClickEventParams extends ButtonEventParams, ClickParams {
    $event: MouseEvent
  }

  export interface MouseenterParams {}
  export interface MouseenterEventParams extends ButtonEventParams, MouseenterParams {}

  export interface MouseleaveParams {}
  export interface MouseleaveEventParams extends ButtonEventParams, MouseleaveParams {}

  export interface DropdownClickParams {
    name: VxeButtonPropTypes.Name
    option: VxeButtonDefines.DownButtonOption | null
  }
  export interface DropdownClickEventParams extends ButtonEventParams, DropdownClickParams {}

  export interface ContextmenuEventParams extends ButtonEventParams {
    $event: MouseEvent
  }
}

export type VxeButtonEventProps = {
  onClick?: VxeButtonEvents.Click
  onMouseenter?: VxeButtonEvents.Mouseenter
  onMouseleave?: VxeButtonEvents.Mouseleave
  onDropdownClick?: VxeButtonEvents.DropdownClick
  onContextmenu?: VxeButtonEvents.Contextmenu
}

export interface VxeButtonListeners {
  /**
   * 在单击按钮时触发该事件
   */
  click?: VxeButtonEvents.Click
  mouseenter?: VxeButtonEvents.Mouseenter
  mouseleave?: VxeButtonEvents.Mouseleave
  /**
   * 下拉列表按钮点击时会触发该事件
   */
  dropdownClick?: VxeButtonEvents.DropdownClick
  contextmenu?: VxeButtonEvents.Contextmenu
}

export namespace VxeButtonEvents {
  export type Click = (params: VxeButtonDefines.ClickEventParams) => void
  export type Mouseenter = (params: VxeButtonDefines.MouseenterEventParams) => void
  export type Mouseleave = (params: VxeButtonDefines.MouseleaveEventParams) => void
  export type DropdownClick = (params: VxeButtonDefines.DropdownClickEventParams) => void
  export type Contextmenu = (params: VxeButtonDefines.ContextmenuEventParams) => void
}

export namespace VxeButtonSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeButtonSlots {
  /**
   * 按钮内容
   */
  default?: (params: VxeButtonSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义前缀模板
   */
  prefix?: (params: VxeButtonSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义后缀模板
   */
  suffix?: (params: VxeButtonSlotTypes.DefaultSlotParams) => any
  /**
   * 下拉按钮
   */
  dropdowns?: (params: VxeButtonSlotTypes.DefaultSlotParams) => any

  /**
   * 被 prefix 替换
   */
  icon?: (params: VxeButtonSlotTypes.DefaultSlotParams) => any
}

export const Button: typeof VxeButton
export default VxeButton
