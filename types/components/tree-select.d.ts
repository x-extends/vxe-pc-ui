import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams, VxeComponentSizeType, ValueOf, VxeComponentSlotType } from '@vxe-ui/core'
import { VxeTreeProps, VxeTreePropTypes, VxeTreeSlotTypes } from './tree'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeTreeSelect: DefineVxeComponentApp<VxeTreeSelectProps, VxeTreeSelectEventProps, VxeTreeSelectSlots, VxeTreeSelectMethods>
export type VxeTreeSelectComponent = DefineVxeComponentOptions<VxeTreeSelectProps, VxeTreeSelectEventProps>

export type VxeTreeSelectInstance = DefineVxeComponentInstance<VxeTreeSelectProps, VxeTreeSelectConstructor>

export interface VxeTreeSelectConstructor extends VxeComponentBaseOptions, VxeTreeSelectMethods {
  props: VxeTreeSelectProps
  context: SetupContext<VxeTreeSelectEmits>
  reactData: TreeSelectReactData
  getRefMaps(): TreeSelectPrivateRef
  getComputeMaps(): TreeSelectPrivateComputed
  renderVN: RenderFunction
}

export interface TreeSelectPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeTreeSelectPrivateRef extends TreeSelectPrivateRef {}

export namespace VxeTreeSelectPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * v-model 绑定值
   */
  export type ModelValue = any
  /**
   * 当有值时，是否在右侧显示清除按钮
   */
  export type Clearable = boolean
  /**
   * 不建议使用，请使用 popup-config.placement
   */
  export type ZIndex = number
  /**
   * 当值为空时，显示的占位符
   */
  export type Placeholder = string
  /**
   * 是否只读
   */
  export type Readonly = boolean
  /**
   * 是否加载中
   */
  export type Loading = boolean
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
   * 输入框中是否显示选中值的完整路径
   */
  export type ShowFullLabel = boolean
  /**
   * 用于分隔选项的字符
   */
  export type Separator = string
  /**
   * 已废弃，被 checked-closable, clear-closable 替换
   */
  export type AutoClose = boolean
  /**
   * 点击全选按钮是否自动关闭下拉面板
   */
  export type CheckedClosable = boolean
  /**
   * 点击清除按钮是否自动关闭下拉面板
   */
  export type ClearClosable = boolean
  /**
   * 是否显示关闭按钮
   */
  export type ShowCloseButton = boolean
  /**
   * 是否显示已选数量按钮
   */
  export type ShowTotalButton = boolean
  /**
   * 是否显示全选按钮
   */
  export type ShowCheckedButton = boolean
  /**
   * 是否显示展开与收起按钮
   */
  export type ShowExpandButton = boolean
  /**
   * 是否显示清除按钮
   */
  export type ShowClearButton = boolean
  /**
   * 附加 className
   */
  export type ClassName = string | ((params: { $treeSelect: VxeTreeSelectConstructor }) => string)
  /**
   * 不建议使用，请使用 popup-config.className
   */
  export type PopupClassName = string | ((params: { $treeSelect: VxeTreeSelectConstructor }) => string)
  /**
   * 是否多选
   */
  export type Multiple = boolean
  /**
   * 前缀图标
   */
  export type PrefixIcon = string
  /**
   * 不建议使用，请使用 popup-config.placement
   */
  export type Placement = 'top' | 'bottom'
  /**
   * 是否启用过滤功能
   */
  export type Filterable = boolean
  /**
   * 搜索配置项
   */
  export interface FilterConfig<D = any> extends VxeTreePropTypes.FilterConfig<D> {
    /**
     * 是否在关闭下拉面板时自动清空筛选条件
     */
    clearOnClose?: boolean
  }
  /**
   * 选项列表配置项
   */
  export interface Option {
    /**
     * v-model 绑定值
     */
    value?: string | number
    /**
     * 显示内容
     */
    label?: string | number
    /**
     * 子选项
     */
    children?: Option[]

    [key: string]: any
  }
  /**
   * 当使用懒加载或其他方式渲染绑定的值为不存在的数据，无法正确回显时可以使用该参数，允许使用额外的选项列表用来回显数据
   */
  export type LazyOptions<D = Option> = D[]
  /**
   * 下拉选项列表
   */
  export type Options<D = Option> = D[]
  /**
   * 选项属性参数配置
   */
  export interface OptionProps {
    /**
     * v-model 绑定值
     */
    value?: string
    /**
     * 自定义显示内容字段名
     */
    label?: string
    /**
     * 是否禁用
     */
    disabled?: string
    /**
     * 自定义子节点字段名
     */
    children?: string

    /**
     * @deprecated
     */
    hasChild?: string
    /**
     * @deprecated
     */
    parent?: string
  }
  /**
   * 是否启用远程搜索
   */
  export type Remote = boolean
  /**
   * 已废弃，被 remote-config.queryMethod 替换
   * @deprecated
   */
  export type RemoteMethod = (params: { searchValue: string }) => Promise<void> | void
  /**
   * 远程配置项
   */
  export interface RemoteConfig {
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 当列表为空时，是否默认自动调用远程查询方法
     */
    autoLoad?: boolean
    /**
     * 远程查询方法
     */
    queryMethod?(params: { $treeSelect: VxeTreeSelectConstructor; searchValue: string; value: ModelValue | undefined }): Promise<void> | void
  }

  /**
   * 是否显示单选框
   */
  export type ShowRadio = boolean
  /**
   * 单选框配置项
   */
  export interface RadioConfig<D = any> extends VxeTreePropTypes.RadioConfig<D> {}
  /**
   * 是否显示复选框
   */
  export type ShowCheckbox = boolean
  /**
   * 复选框配置项
   */
  export interface CheckboxConfig<D = any> extends VxeTreePropTypes.CheckboxConfig<D> {}

  /**
   * 不建议使用，请使用 popup-config.transfer
   */
  export type Transfer = boolean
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
     * 宽度
     */
    width?: number | string
    /**
     * 高度
     */
    height?: number | string
    /**
     * 不建议使用，请使用 popup-config.placement
     */
    zIndex?: number | string
    /**
     * 附加 className
     */
    className?: string | ((params: { $treeSelect: VxeTreeSelectConstructor }) => string)
  }
  /**
   * 树形结构配置项
   */
  export interface TreeConfig<D = any> extends Omit<VxeTreeProps<D>, 'data' | 'size' | 'menuConfig' | 'showRadio' | 'showCheckbox'> {
    /**
     * 是否显示单选框
     */
    showRadio?: boolean
    /**
     * 是否显示复选框
     */
    showCheckbox?: boolean
    /**
     * 自定义树节点插槽模板
     */
    slots?: {
      /**
       * 自定义树节点图标模板
       */
      icon?: string | ((params: VxeTreeSlotTypes.IconSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
      /**
       * 自定义树节点标题的模板
       */
      title?: string | ((params: VxeTreeSlotTypes.TitleSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
      /**
       * 自定义树节点右侧模板
       */
      extra?: string | ((params: VxeTreeSlotTypes.ExtraSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
      /**
       * 自定义空数据模板
       */
      empty?: string | ((params: VxeTreeSlotTypes.EmptySlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
    }
  }
  /**
   * 右键菜单配置项
   */
  export interface MenuConfig<D = any> extends VxeTreePropTypes.MenuConfig<D> {}

  /**
   * 纵向虚拟滚动配置项
   */
  export interface VirtualYConfig {
    /**
     * 指定大于指定节点时自动启动纵向虚拟滚动，如果为 0 则总是启用；如果需要关闭，可以设置 enabled 为 false
     */
    gt?: number
    /**
     * 指定每次渲染更多的数据，值越大渲染耗时就越久
     */
    oSize?: number
    /**
     * 是否启用
     */
    enabled?: boolean
  }
  /**
   * 当没有选项时，显示的文字
   */
  export type EmptyText = string
  /**
   * 限制最大可选数量，默认无限制
   */
  export type Max = number | string
}

export interface VxeTreeSelectProps<D = any> {
  /**
   * 尺寸
   */
  size?: VxeTreeSelectPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxeTreeSelectPropTypes.ModelValue
  /**
   * 权限码
   */
  permissionCode?: VxeTreeSelectPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeTreeSelectPropTypes.PermissionMethod
  /**
   * 当有值时，是否在右侧显示清除按钮
   */
  clearable?: VxeTreeSelectPropTypes.Clearable
  /**
   * 当值为空时，显示的占位符
   */
  placeholder?: VxeTreeSelectPropTypes.Placeholder
  /**
   * 是否只读
   */
  readonly?: VxeTreeSelectPropTypes.Readonly
  /**
   * 是否加载中
   */
  loading?: VxeTreeSelectPropTypes.Loading
  /**
   * 是否禁用
   */
  disabled?: VxeTreeSelectPropTypes.Disabled
  /**
   * 输入框中是否显示选中值的完整路径
   */
  showFullLabel?: VxeTreeSelectPropTypes.ShowFullLabel
  /**
   * 用于分隔选项的字符
   */
  separator?: VxeTreeSelectPropTypes.Separator
  /**
   * 已废弃，被 checked-closable, clear-closable 替换
   */
  autoClose?: VxeTreeSelectPropTypes.AutoClose
  /**
   * 点击全选按钮是否自动关闭下拉面板
   */
  checkedClosable?: VxeTreeSelectPropTypes.CheckedClosable
  /**
   * 点击清除按钮是否自动关闭下拉面板
   */
  clearClosable?: VxeTreeSelectPropTypes.ClearClosable
  /**
   * 是否显示关闭按钮
   */
  showCloseButton?: VxeTreeSelectPropTypes.ShowCloseButton
  /**
   * 是否显示已选数量按钮
   */
  showTotalButton?: VxeTreeSelectPropTypes.ShowTotalButton
  /**
   * 是否显示全选按钮
   */
  showCheckedButton?: VxeTreeSelectPropTypes.ShowCheckedButton
  /**
   * 是否显示清除按钮
   */
  showClearButton?: VxeTreeSelectPropTypes.ShowClearButton
  /**
   * 是否显示展开与收起按钮
   */
  showExpandButton?: VxeTreeSelectPropTypes.ShowExpandButton
  /**
   * 附加 className
   */
  className?: VxeTreeSelectPropTypes.ClassName
  /**
   * 是否多选
   */
  multiple?: VxeTreeSelectPropTypes.Multiple
  /**
   * 前缀图标
   */
  prefixIcon?: VxeTreeSelectPropTypes.PrefixIcon
  /**
   * 不建议使用，请使用 popup-config.placement
   */
  placement?: VxeTreeSelectPropTypes.Placement
  /**
   * 是否启用过滤功能
   */
  filterable?: VxeTreeSelectPropTypes.Filterable
  /**
   * 搜索配置项
   */
  filterConfig?: VxeTreeSelectPropTypes.FilterConfig<D>
  /**
   * 当使用懒加载或其他方式渲染绑定的值为不存在的数据，无法正确回显时可以使用该参数，允许使用额外的选项列表用来回显数据
   */
  lazyOptions?: VxeTreeSelectPropTypes.LazyOptions<D>
  /**
   * 下拉选项列表
   */
  options?: VxeTreeSelectPropTypes.Options<D>
  /**
   * 选项属性参数配置
   */
  optionProps?: VxeTreeSelectPropTypes.OptionProps
  /**
   * 是否启用远程搜索
   */
  remote?: VxeTreeSelectPropTypes.Remote
  /**
   * 远程配置项
   */
  remoteConfig?: VxeTreeSelectPropTypes.RemoteConfig
  /**
   * 是否显示单选框
   */
  showRadio?: VxeTreeSelectPropTypes.ShowRadio
  /**
   * 单选框配置项
   */
  radioConfig?: VxeTreeSelectPropTypes.RadioConfig<D>
  /**
   * 是否显示复选框
   */
  showCheckbox?: VxeTreeSelectPropTypes.ShowCheckbox
  /**
   * 复选框配置项
   */
  checkboxConfig?: VxeTreeSelectPropTypes.CheckboxConfig<D>
  /**
   * 不建议使用，请使用 popup-config.transfer
   */
  transfer?: VxeTreeSelectPropTypes.Transfer
  /**
   * 下拉面板配置项
   */
  popupConfig?: VxeTreeSelectPropTypes.PopupConfig
  /**
   * 树形结构配置项
   */
  treeConfig?: VxeTreeSelectPropTypes.TreeConfig<D>
  /**
   * 右键菜单配置项
   */
  menuConfig?: VxeTreeSelectPropTypes.MenuConfig<D>
  /**
   * 纵向虚拟滚动配置项
   */
  virtualYConfig?: VxeTreeSelectPropTypes.VirtualYConfig

  /**
   * 不建议使用，请使用 popup-config.placement
   */
  zIndex?: VxeTreeSelectPropTypes.ZIndex
  /**
   * 已废弃，被 remote-config.queryMethod 替换
   * @deprecated
   */
  remoteMethod?: VxeTreeSelectPropTypes.RemoteMethod
  /**
   * 不建议使用，请使用 popup-config.className
   */
  popupClassName?: VxeTreeSelectPropTypes.PopupClassName
  /**
   * 当没有选项时，显示的文字
   */
  emptyText?: VxeTreeSelectPropTypes.EmptyText
  /**
   * 限制最大可选数量，默认无限制
   */
  max?: VxeTreeSelectPropTypes.Max
}

export interface TreeSelectPrivateComputed {}
export interface VxeTreeSelectPrivateComputed extends TreeSelectPrivateComputed {}

export interface TreeSelectReactData {
  initialized: boolean
  searchValue: string
  searchLoading: boolean
  panelIndex: number
  panelStyle: any
  panelPlacement: any
  triggerFocusPanel: boolean
  visiblePanel: boolean
  isAniVisible: boolean
  isActivated: boolean

  fullOptFlag: number
  lazyOptFlag: number
}

export interface TreeSelectInternalData {
  hpTimeout?: undefined | number
  fullOptionList: any[]
  fullNodeMaps: Map<string | number, VxeTreeSelectDefines.NodeCacheObj>
  lazyNodeMaps: Map<string | number, VxeTreeSelectDefines.NodeCacheObj>
}

export interface TreeSelectMethods {
  dispatchEvent(type: ValueOf<VxeTreeSelectEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeTreeSelectMethods extends TreeSelectMethods {}

export interface TreeSelectPrivateMethods {}
export interface VxeTreeSelectPrivateMethods extends TreeSelectPrivateMethods {}

export type VxeTreeSelectEmits = ['update:modelValue', 'change', 'all-change', 'clear', 'blur', 'focus', 'click', 'node-click', 'visible-change']

export namespace VxeTreeSelectDefines {
  export interface NodeCacheObj {
    item: any
    index: number
    items: any[]
    parent: any
    nodes: any[]
    fullLabel: string
  }

  export interface TreeSelectEventParams extends VxeComponentEventParams {
    $treeSelect: VxeTreeSelectConstructor
  }

  export interface ChangeEventParams<D = any> extends TreeSelectEventParams {
    value: any
    option: D
  }

  export interface ClearEventParams extends TreeSelectEventParams {
    value: any
  }

  export interface FocusEventParams extends TreeSelectEventParams {}
  export interface BlurEventParams extends TreeSelectEventParams {}
  export interface ClickEventParams extends TreeSelectEventParams {}
  export interface VisibleChangeEventParams extends TreeSelectEventParams {
    visible: boolean
  }
}

export interface VxeTreeSelectEventProps<D = any> {
  'onUpdate:modelValue'?: VxeTreeSelectEvents.UpdateModelValue
  onChange?: VxeTreeSelectEvents.Change<D>
  onClear?: VxeTreeSelectEvents.Clear
  onFocus?: VxeTreeSelectEvents.Focus
  onBlur?: VxeTreeSelectEvents.Blur
  onClick?: VxeTreeSelectEvents.Click
  onVisibleChange?: VxeTreeSelectEvents.VisibleChange
}

export interface VxeTreeSelectListeners<D = any> {
  'update:modelValue'?: VxeTreeSelectEvents.UpdateModelValue
  /**
   * 在值发生改变时触发该事件
   */
  change?: VxeTreeSelectEvents.Change<D>
  clear?: VxeTreeSelectEvents.Clear
  focus?: VxeTreeSelectEvents.Focus
  blur?: VxeTreeSelectEvents.Blur
  click?: VxeTreeSelectEvents.Click
  /**
   * 下拉面板显示或隐藏时会触发该事件
   */
  visibleChange?: VxeTreeSelectEvents.VisibleChange
}

export namespace VxeTreeSelectEvents {
  export type UpdateModelValue = (modelValue: VxeTreeSelectPropTypes.ModelValue) => void
  export type Change<D = any> = (params: VxeTreeSelectDefines.ChangeEventParams<D>) => void
  export type Clear = (params: VxeTreeSelectDefines.ClearEventParams) => void
  export type Focus = (params: VxeTreeSelectDefines.FocusEventParams) => void
  export type Blur = (params: VxeTreeSelectDefines.BlurEventParams) => void
  export type Click = (params: VxeTreeSelectDefines.ClickEventParams) => void
  export type VisibleChange = (params: VxeTreeSelectDefines.VisibleChangeEventParams) => void
}

export namespace VxeTreeSelectSlotTypes {
  export interface DefaultSlotParams {
    node: any
    isExpand: boolean
  }

  export interface EmptySlotParams {}
  export interface PrefixSlotParams {}
  export interface HeaderSlotParams {}
  export interface FooterSlotParams {}
}

export interface VxeTreeSelectSlots {
  [key: string]: ((params: VxeTreeSelectSlotTypes.DefaultSlotParams) => any) | undefined

  prefix?: (params: VxeTreeSelectSlotTypes.PrefixSlotParams) => any
  /**
   * 自定义头部模板
   */
  header?: (params: VxeTreeSelectSlotTypes.HeaderSlotParams) => any
  /**
   * 自定义尾部模板
   */
  footer?: (params: VxeTreeSelectSlotTypes.FooterSlotParams) => any
  /**
   * 自定义空数据模板
   */
  empty?: (params: VxeTreeSelectSlotTypes.EmptySlotParams) => any
}

export const TreeSelect: typeof VxeTreeSelect
export default VxeTreeSelect
