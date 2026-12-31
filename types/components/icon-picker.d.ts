import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentIsVScrollbar, VxeComponentEventParams, ValueOf, VxeComponentStyleType, VxeComponentSizeType } from '@vxe-ui/core'
import { VxeIconPropTypes } from './icon'
import { VxeScrollbarProps } from './scrollbar'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeIconPicker: DefineVxeComponentApp<VxeIconPickerProps, VxeIconPickerEventProps, VxeIconPickerSlots, VxeIconPickerMethods>
export type VxeIconPickerComponent = DefineVxeComponentOptions<VxeIconPickerProps, VxeIconPickerEventProps>

export type VxeIconPickerInstance = DefineVxeComponentInstance<VxeIconPickerProps, VxeIconPickerConstructor>

export interface VxeIconPickerConstructor extends VxeComponentBaseOptions, VxeIconPickerMethods {
  props: VxeIconPickerProps
  context: SetupContext<VxeIconPickerEmits>
  reactData: IconPickerReactData
  getRefMaps(): IconPickerPrivateRef
  getComputeMaps(): IconPickerPrivateComputed
  renderVN: RenderFunction
}

export interface IconPickerPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeIconPickerPrivateRef extends IconPickerPrivateRef {}

export namespace VxeIconPickerPropTypes {
  /**
   * v-model 绑定值
   */
  export type ModelValue = string | null
  /**
   * 当值为空时，显示的占位符
   */
  export type Placeholder = string
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * 宽度
   */
  export type Width = string | number
  /**
   * 附加 className
   */
  export type ClassName = string | ((params: { $iconPicker: VxeIconPickerConstructor }) => string)
  /**
   * 不建议使用，请使用 popup-config.className
   */
  export type PopupClassName = string | ((params: { $iconPicker: VxeIconPickerConstructor }) => string)
  /**
   * 是否只读
   */
  export type Readonly = boolean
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
   * 图标选项配置项
   */
  export type Option = {
    title?: string | number
    icon: string
    iconRender?: VxeIconPickerDefines.OptionIconRender
  }
  /**
   * 自定义图标列表
   */
  export type Icons = VxeIconPropTypes.Name[] | Option[]
  /**
   * 当有值时，是否在右侧显示清除按钮
   */
  export type Clearable = boolean
  /**
   * 是否显示图标的标题
   */
  export type ShowIconTitle = boolean
  /**
   * 是否启用过滤功能
   */
  export type Filterable = boolean
  /**
   * 搜索配置项
   */
  export interface FilterConfig {
    /**
     * 自定义查找方法
     */
    filterMethod?: (params: { $iconPicker: VxeIconPickerConstructor; option: VxeIconPickerDefines.IconItemObj; searchValue: string; value: ModelValue | undefined }) => boolean
  }
  /**
   * 不建议使用，请使用 popup-config.placement
   */
  export type Placement = 'top' | 'bottom' | '' | null
  /**
   * 下拉面板配置项
   */
  export interface PopupConfig {
    /**
     * 不建议使用，请使用 popup-config.placement
     */
    placement?: 'top' | 'bottom' | '' | null
    /**
     * 默认显示下拉面板的方向
     */
    defaultPlacement?: 'top' | 'bottom' | '' | null
    /**
     * 触发方式
     */
    trigger?: 'default' | 'icon' | 'manual' | '' | null
    /**
     * 不建议使用，请使用 popup-config.transfer
     */
    transfer?: boolean
    /**
     * 挂载到指定元素下，默认 body
     */
    appendTo?: string | HTMLElement | ((params: {}) => string | HTMLElement)
    /**
     * 分块显示多少个图标
     */
    chunkSize?: number
    /**
     * 每个图标的宽度
     */
    chunkWidth?: number | string
    /**
     * 宽度
     */
    width?: number | string
    /**
     * 高度
     */
    height?: number | string
    /**
     * 最大高度
     */
    maxHeight?: number | string
    /**
     * 不建议使用，请使用 popup-config.placement
     */
    zIndex?: number | string
    /**
     * 弹框容器附加 className
     */
    className?: string | ((params: { $iconPicker: VxeIconPickerConstructor }) => string)
  }
  /**
   * 不建议使用，请使用 popup-config.transfer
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
     * 滚动条高度
     */
    height?: number | string
  }
  /**
   * 当没有图标时，显示的文字
   */
  export type EmptyText = string
}

export type VxeIconPickerProps = {
  /**
   * v-model 绑定值
   */
  modelValue?: VxeIconPickerPropTypes.ModelValue
  /**
   * 权限码
   */
  permissionCode?: VxeIconPickerPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeIconPickerPropTypes.PermissionMethod
  /**
   * 当值为空时，显示的占位符
   */
  placeholder?: VxeIconPickerPropTypes.Placeholder
  /**
   * 尺寸
   */
  size?: VxeIconPickerPropTypes.Size
  /**
   * 附加 className
   */
  className?: VxeIconPickerPropTypes.ClassName
  /**
   * 不建议使用，请使用 popup-config.className
   */
  popupClassName?: VxeIconPickerPropTypes.PopupClassName
  /**
   * 宽度
   */
  width?: VxeIconPickerPropTypes.Width
  /**
   * 是否只读
   */
  readonly?: VxeIconPickerPropTypes.Readonly
  /**
   * 是否禁用
   */
  disabled?: VxeIconPickerPropTypes.Disabled
  /**
   * 自定义图标列表
   */
  icons?: VxeIconPickerPropTypes.Icons
  /**
   * 当有值时，是否在右侧显示清除按钮
   */
  clearable?: VxeIconPickerPropTypes.Clearable
  /**
   * 是否显示图标的标题
   */
  showIconTitle?: VxeIconPickerPropTypes.ShowIconTitle
  /**
   * 是否启用过滤功能
   */
  filterable?: VxeIconPickerPropTypes.Filterable
  /**
   * 搜索配置项
   */
  filterConfig?: VxeIconPickerPropTypes.FilterConfig
  /**
   * 不建议使用，请使用 popup-config.placement
   */
  placement?: VxeIconPickerPropTypes.Placement
  /**
   * 下拉面板配置项
   */
  popupConfig?: VxeIconPickerPropTypes.PopupConfig
  /**
   * 不建议使用，请使用 popup-config.transfer
   */
  transfer?: VxeIconPickerPropTypes.Transfer
  /**
   * 是否使用虚拟滚动条
   */
  useScrollbar?: VxeIconPickerPropTypes.UseScrollbar
  /**
   * 滚动条配置项
   */
  scrollbarConfig?: VxeIconPickerPropTypes.ScrollbarConfig
  /**
   * 当没有图标时，显示的文字
   */
  emptyText?: VxeIconPickerPropTypes.EmptyText
}

export interface IconPickerPrivateComputed {}
export interface VxeIconPickerPrivateComputed extends IconPickerPrivateComputed {}

export interface IconPickerReactData {
  initialized: boolean
  selectIcon: VxeIconPickerPropTypes.ModelValue
  panelIndex: number
  panelStyle: VxeComponentStyleType
  panelPlacement: any
  visiblePanel: boolean
  isAniVisible: boolean
  isActivated: boolean
  searchValue: string
  iconList: VxeIconPickerDefines.IconItemObj[]
}

export interface IconPickerInternalData {
  hpTimeout?: undefined | number
  fullList: VxeIconPickerDefines.IconItemObj[]
}

export interface IconPickerMethods {
  dispatchEvent(type: ValueOf<VxeIconPickerEmits>, params: Record<string, any>, evnt: Event | null): void
  /**
   * 判断下拉面板是否可视
   */
  isPanelVisible(): boolean
  /**
   * 切换下拉面板
   */
  togglePanel(): Promise<any>
  /**
   * 显示下拉面板
   */
  showPanel(): Promise<any>
  /**
   * 隐藏下拉面板
   */
  hidePanel(): Promise<any>
  /**
   * 获取焦点
   */
  focus(): Promise<any>
  /**
   * 失去焦点
   */
  blur(): Promise<any>
}
export interface VxeIconPickerMethods extends IconPickerMethods {}

export interface IconPickerPrivateMethods {}
export interface VxeIconPickerPrivateMethods extends IconPickerPrivateMethods {}

export type VxeIconPickerEmits = ['update:modelValue', 'change', 'clear', 'click']

export namespace VxeIconPickerDefines {
  export interface IconPickerEventParams extends VxeComponentEventParams {
    $iconPicker: VxeIconPickerConstructor
  }

  export interface OptionIconRender {
    /**
     * 渲染器名称
     */
    name: string
    /**
     * 目标组件渲染的参数
     */
    props?: { [key: string]: any }
    /**
     * 目标组件渲染的事件
     */
    events?: { [key: string]: (...args: any[]) => any }
  }

  export interface IconItemObj {
    title: string
    icon: string
    iconRender?: OptionIconRender
  }
}

export type VxeIconPickerEventProps = {
  'onUpdate:modelValue'?: VxeIconPickerEvents.UpdateModelValue
}

export interface VxeIconPickerListeners {
  'update:modelValue'?: VxeIconPickerEvents.UpdateModelValue
}

export namespace VxeIconPickerEvents {
  export type UpdateModelValue = (modelValue: VxeIconPickerPropTypes.ModelValue) => void
}

export namespace VxeIconPickerSlotTypes {
  export interface DefaultSlotParams {}
  export interface EmptySlotParams {}
}

export interface VxeIconPickerSlots {
  default: (params: VxeIconPickerSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义空数据模板
   */
  empty?: (params: VxeIconPickerSlotTypes.EmptySlotParams) => any
}

export const IconPicker: typeof VxeIconPicker
export default VxeIconPicker
