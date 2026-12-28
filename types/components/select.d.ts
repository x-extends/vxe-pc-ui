import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams, VxeComponentSizeType, VxeComponentStyleType, ValueOf, VxeComponentIsVScrollbar, VxeUseInitVScrollbarReactData, VxeUseInitVScrollbarInternalData } from '@vxe-ui/core'
import { VxeOptgroupProps } from './optgroup'
import { VxeOptionProps, VxeOptionPropTypes } from './option'
import { VxeScrollbarProps } from './scrollbar'
import { VxeBadgePropTypes } from './badge'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeSelect: DefineVxeComponentApp<VxeSelectProps, VxeSelectEventProps, VxeSelectSlots, VxeSelectMethods>
export type VxeSelectComponent = DefineVxeComponentOptions<VxeSelectProps, VxeSelectEventProps>

export type VxeSelectInstance = DefineVxeComponentInstance<VxeSelectProps, VxeSelectConstructor>

export interface VxeSelectConstructor extends VxeComponentBaseOptions, VxeSelectMethods {
  props: VxeSelectProps
  context: SetupContext<VxeSelectEmits>
  reactData: SelectReactData
  internalData: SelectInternalData
  getRefMaps(): SelectPrivateRef
  getComputeMaps(): SelectPrivateComputed
  renderVN: RenderFunction
}

export interface SelectPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeSelectPrivateRef extends SelectPrivateRef {}

export namespace VxeSelectPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * v-model 绑定值
   */
  export type ModelValue = string | number | boolean | null | undefined | (string | number | boolean)[]
  /**
   * 当清空时的值，默认为 null，可以自定义设置
   */
  export type EmptyValue = ModelValue
  /**
   * 默认值配置项（当值为 null 或 undefined 时且首次初始化时自动触发默认值行为）
   */
  export interface DefaultConfig {
    /**
     * 默认选择模式，默认选中行为只会在初始化时触发一次
     */
    selectMode?: 'all' | 'first' | 'last'
  }
  /**
   * 当有值时，是否在右侧显示清除按钮
   */
  export type Clearable = boolean
  /**
   * 不建议使用，请使用 popup-config.placement
   */
  export type ZIndex = number
  /**
   * 空值显示的占位符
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
   * 是否显示清除按钮
   */
  export type ShowClearButton = boolean
  /**
   * 给选择器附加 className
   */
  export type ClassName = string | ((params: { $select: VxeSelectConstructor }) => string)
  /**
   * 宽度
   */
  export type Width = string | number
  /**
   * 不建议使用，请使用 popup-config.className
   */
  export type PopupClassName = string | ((params: { $select: VxeSelectConstructor }) => string)
  /**
   * 是否多选
   */
  export type Multiple = boolean
  /**
   * 只对 multiple 有效，设置多选中显示选中项的最大个数，如果超出显示省略号；如果为 -1 则关闭
   */
  export type MultiCharOverflow = number | string
  /**
   * 头部图标
   */
  export type PrefixIcon = string
  /**
   * 是否允许手动新增选项
   */
  export type AllowCreate = boolean
  /**
   * 不建议使用，请使用 popup-config.placement
   */
  export type Placement = 'top' | 'bottom' | ''
  /**
   * 当使用远程加载或其他方式渲染绑定的值为不存在的数据，无法正确回显时可以使用该参数，允许使用额外的选项列表用来回显数据
   */
  export type LazyOptions = VxeSelectDefines.SelectOptions[]
  /**
   * 下拉选项列表
   */
  export type Options = VxeSelectDefines.SelectOptions[]
  /**
   * 下拉选项属性参数配置
   */
  export type OptionProps = {
    /**
     * v-model 绑定值
     */
    value?: string
    label?: string
    /**
     * 是否禁用
     */
    disabled?: string
  }
  /**
   * 下拉分组选项列表
   */
  export type OptionGroups = VxeSelectDefines.SelectOptgroups[]
  /**
   * 下拉分组选项属性参数配置
   */
  export type OptionGroupProps = {
    /**
     * 下拉选项列表
     */
    options?: string
    label?: string
    key?: string
  }
  /**
   * 是否显示单选框
   */
  export type ShowRadio = boolean
  /**
   * 单选框配置项
   */
  export interface RadioConfig {
    /**
     * 显示图标
     */
    showIcon?: boolean
    /**
     * 触发方式
     */
    trigger?: '' | 'default' | 'icon' | 'option'
  }
  /**
   * 是否显示复选框
   */
  export type ShowCheckbox = boolean
  /**
   * 复选框配置项
   */
  export interface CheckboxConfig {
    /**
     * 显示图标
     */
    showIcon?: boolean
    /**
     * 触发方式
     */
    trigger?: '' | 'default' | 'icon' | 'option'
  }
  /**
   * 是否启用下拉过滤功能
   */
  export type Filterable = boolean
  /**
   * 已废弃，被 filter-config.filterMethod 替换
   */
  export type FilterMethod = (params: {
    $select: VxeSelectConstructor
    group: any
    option: any
    filterValue: string
    /**
     * v-model 绑定值
     */
    value: ModelValue | undefined
    /**
     * 请使用 filterValue
     * @deprecated
     */
    searchValue: string
  }) => boolean
  /**
   * 是否启用远程搜索
   */
  export type Remote = boolean

  /**
   * 筛选配置项
   */
  export interface FilterConfig {
    /**
     * 是否在关闭下拉面板时自动清空筛选条件
     */
    clearOnClose?: boolean
    /**
     * 自定义查找方法
     */
    filterMethod?: (params: {
      $select: VxeSelectConstructor
      group: any
      option: any
      filterValue: string
      /**
       * v-model 绑定值
       */
      value: ModelValue | undefined
      /**
       * 请使用 filterValue
       * @deprecated
       */
      searchValue: string
    }) => boolean
  }

  /**
   * 远程配置项
   */
  export interface RemoteConfig {
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 当列表为空时，是否默认自动调用远程方法
     */
    autoLoad?: boolean
    /**
     * 是否在关闭下拉面板时自动清空筛选条件
     */
    clearOnClose?: boolean
    /**
     * 远程方法
     */
    queryMethod?(params: { $select: VxeSelectConstructor; searchValue: string; value: ModelValue | undefined }): Promise<void> | void
  }

  /**
   * 显示徽标
   */
  export type ShowBadge = boolean
  /**
   * 徽标配置项
   */
  export interface BadgeConfig {
    /**
     * 显示数量
     */
    count?: VxeBadgePropTypes.Count
    /**
     * 显示文字
     */
    text?: VxeBadgePropTypes.Text
    /**
     * 显示小圆点
     */
    dot?: VxeBadgePropTypes.Dot
    /**
     * 限制最大可选数量，默认无限制
     */
    max?: VxeBadgePropTypes.Max
  }

  /**
   * 限制最大可选数量，默认无限制
   */
  export type Max = number | string
  /**
   * 选项配置信息
   */
  export interface OptionConfig {
    /**
     * 是否需要为每一选项的 VNode 设置 key 属性
     */
    useKey?: boolean
    /**
     * 自定义选项数据唯一主键的字段名（默认自动生成）
     */
    keyField?: string
    /**
     * 自定义选项高度
     */
    height?: number | string
  }
  /**
   * 当没有选项时，显示的文字
   */
  export type EmptyText = string
  /**
   * 已废弃，被 option-config.keyField 替换
   */
  export type OptionId = string
  /**
   * 已废弃，被 option-config.useKey 替换
   */
  export type OptionKey = boolean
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
    className?: string | ((params: { $select: VxeSelectConstructor }) => string)
  }

  /**
   * 纵向滚动配置
   */
  export interface VirtualYConfig {
    /**
     * 指定大于指定行时自动启动纵向虚拟滚动，如果为 0 则总是启用；如果需要关闭，可以设置 enabled 为 false（注：启用纵向虚拟滚动之后将不能支持动态行高）
     */
    gt?: number
    /**
     * 指定每次渲染的数据额外数据，额外数据越大渲染次数就越少，但每次渲染耗时就越久
     */
    oSize?: number
    /**
     * 纵向滚动配置
     */
    enabled?: boolean
  }

  /**
   * 已废弃，被 remote-config.queryMethod 替换
   */
  export type RemoteMethod = (params: { searchValue: string }) => Promise<void> | void
  /**
   * 已废弃，请使用 virtual-y-config
   */
  export interface ScrollY extends VirtualYConfig {}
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
}

export interface VxeSelectProps {
  /**
   * 尺寸
   */
  size?: VxeSelectPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxeSelectPropTypes.ModelValue
  /**
   * 权限码
   */
  permissionCode?: VxeSelectPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeSelectPropTypes.PermissionMethod
  /**
   * 当清空时的值，默认为 null，可以自定义设置
   */
  emptyValue?: VxeSelectPropTypes.EmptyValue
  /**
   * 默认值配置项（当值为 null 或 undefined 时且首次初始化时自动触发默认值行为）
   */
  defaultConfig?: VxeSelectPropTypes.DefaultConfig
  /**
   * 当有值时，是否在右侧显示清除按钮
   */
  clearable?: VxeSelectPropTypes.Clearable
  /**
   * 不建议使用，请使用 popup-config.placement
   */
  zIndex?: VxeSelectPropTypes.ZIndex
  /**
   * 空值显示的占位符
   */
  placeholder?: VxeSelectPropTypes.Placeholder
  /**
   * 是否只读
   */
  readonly?: VxeSelectPropTypes.Readonly
  /**
   * 是否加载中
   */
  loading?: VxeSelectPropTypes.Loading
  /**
   * 是否禁用
   */
  disabled?: VxeSelectPropTypes.Disabled
  /**
   * 点击全选按钮是否自动关闭下拉面板
   */
  checkedClosable?: VxeSelectPropTypes.CheckedClosable
  /**
   * 点击清除按钮是否自动关闭下拉面板
   */
  clearClosable?: VxeSelectPropTypes.ClearClosable
  /**
   * 是否显示关闭按钮
   */
  showCloseButton?: VxeSelectPropTypes.ShowCloseButton
  /**
   * 是否显示已选数量按钮
   */
  showTotalButton?: VxeSelectPropTypes.ShowTotalButton
  /**
   * 是否显示全选按钮
   */
  showCheckedButton?: VxeSelectPropTypes.ShowCheckedButton
  /**
   * 是否显示清除按钮
   */
  showClearButton?: VxeSelectPropTypes.ShowClearButton
  /**
   * 给选择器附加 className
   */
  className?: VxeSelectPropTypes.ClassName
  /**
   * 宽度
   */
  width?: VxeSelectPropTypes.Width
  /**
   * 不建议使用，请使用 popup-config.className
   */
  popupClassName?: VxeSelectPropTypes.PopupClassName
  /**
   * 是否多选
   */
  multiple?: VxeSelectPropTypes.Multiple
  /**
   * 只对 multiple 有效，设置多选中显示选中项的最大个数，如果超出显示省略号；如果为 -1 则关闭
   */
  multiCharOverflow?: VxeSelectPropTypes.MultiCharOverflow
  /**
   * 头部图标
   */
  prefixIcon?: VxeSelectPropTypes.PrefixIcon
  /**
   * 是否允许手动新增选项
   */
  allowCreate?: VxeSelectPropTypes.AllowCreate
  /**
   * 不建议使用，请使用 popup-config.placement
   */
  placement?: VxeSelectPropTypes.Placement
  /**
   * 当使用远程加载或其他方式渲染绑定的值为不存在的数据，无法正确回显时可以使用该参数，允许使用额外的选项列表用来回显数据
   */
  lazyOptions?: VxeSelectPropTypes.LazyOptions
  /**
   * 下拉选项列表
   */
  options?: VxeSelectPropTypes.Options
  /**
   * 下拉选项属性参数配置
   */
  optionProps?: VxeSelectPropTypes.OptionProps
  /**
   * 下拉分组选项列表
   */
  optionGroups?: VxeSelectPropTypes.OptionGroups
  /**
   * 下拉分组选项属性参数配置
   */
  optionGroupProps?: VxeSelectPropTypes.OptionGroupProps
  /**
   * 选项配置信息
   */
  optionConfig?: VxeSelectPropTypes.OptionConfig
  /**
   * 当没有选项时，显示的文字
   */
  emptyText?: VxeSelectPropTypes.EmptyText
  /**
   * 是否显示单选框
   */
  showRadio?: VxeSelectPropTypes.ShowRadio
  /**
   * 单选框配置项
   */
  radioConfig?: VxeSelectPropTypes.RadioConfig
  /**
   * 是否显示复选框
   */
  showCheckbox?: VxeSelectPropTypes.ShowCheckbox
  /**
   * 复选框配置项
   */
  checkboxConfig?: VxeSelectPropTypes.CheckboxConfig
  /**
   * 是否启用下拉过滤功能
   */
  filterable?: VxeSelectPropTypes.Filterable
  /**
   * 已废弃，被 filter-config.filterMethod 替换
   */
  filterMethod?: VxeSelectPropTypes.FilterMethod
  /**
   * 筛选配置项
   */
  filterConfig?: VxeSelectPropTypes.FilterConfig
  /**
   * 是否启用远程搜索
   */
  remote?: VxeSelectPropTypes.Remote
  /**
   * 远程配置项
   */
  remoteConfig?: VxeSelectPropTypes.RemoteConfig
  /**
   * 限制最大可选数量，默认无限制
   */
  max?: VxeSelectPropTypes.Max
  /**
   * 不建议使用，请使用 popup-config.transfer
   */
  transfer?: VxeSelectPropTypes.Transfer
  /**
   * 显示徽标
   */
  showBadge?: VxeSelectPropTypes.ShowBadge
  /**
   * 徽标配置项
   */
  badgeConfig?: VxeSelectPropTypes.BadgeConfig
  /**
   * 下拉面板配置项
   */
  popupConfig?: VxeSelectPropTypes.PopupConfig
  /**
   * 纵向滚动配置
   */
  virtualYConfig?: VxeSelectPropTypes.VirtualYConfig
  /**
   * 是否使用虚拟滚动条
   */
  useScrollbar?: VxeSelectPropTypes.UseScrollbar
  /**
   * 滚动条配置项
   */
  scrollbarConfig?: VxeSelectPropTypes.ScrollbarConfig

  /**
   * 已废弃，被 remote-config.queryMethod 替换
   */
  remoteMethod?: VxeSelectPropTypes.RemoteMethod
  /**
   * 已废弃，被 option-config.keyField 替换
   */
  optionId?: VxeSelectPropTypes.OptionId
  /**
   * 已废弃，被 option-config.useKey 替换
   */
  optionKey?: VxeSelectPropTypes.OptionKey
  /**
   * 已废弃，请使用 virtual-y-config
   */
  scrollY?: VxeSelectPropTypes.ScrollY
}

export interface SelectPrivateComputed {}
export interface VxeSelectPrivateComputed extends SelectPrivateComputed {}

export interface SelectReactData extends VxeUseInitVScrollbarReactData {
  initialized: boolean
  scrollYLoad: boolean
  bodyHeight: number
  topSpaceHeight: number
  optList: any[]
  staticOptions: any[]
  reactFlag: number

  currentOption: any
  searchValue: string
  searchLoading: boolean

  panelIndex: number
  panelStyle: VxeComponentStyleType
  panelPlacement: any
  triggerFocusPanel: boolean
  visiblePanel: boolean
  isAniVisible: boolean
  isActivated: boolean
}

export interface SelectInternalData extends VxeUseInitVScrollbarInternalData {
  isLoaded?: boolean
  synchData: any[]
  fullData: any[]
  afterVisibleList: any[]
  optAddMaps: Map<string | number | boolean, any>
  optGroupKeyMaps: Map<string | number | boolean, any>
  optFullValMaps: Map<string | number | boolean, VxeSelectDefines.OptCacheItem>
  remoteValMaps: Map<string | number | boolean, VxeSelectDefines.OptCacheItem>
  lastScrollLeft: number
  lastScrollTop: number
  scrollYStore: {
    startIndex: number
    endIndex: number
    visibleSize: number
    offsetSize: number
    rowHeight: number
  }
  lastScrollTime: number
  hpTimeout?: undefined | number
}

export interface SelectMethods {
  dispatchEvent(type: ValueOf<VxeSelectEmits>, params: Record<string, any>, evnt: Event | null): void
  /**
   * 获取滚动视图元素
   */
  getScrollViewElem(): HTMLElement | null | undefined
  /**
   * 加载数据
   * @param data 列表数据
   */
  loadData(data: any[]): Promise<any>
  /**
   * 加载数据
   * @param data 列表数据
   */
  reloadData(data: any[]): Promise<any>
  /**
   * 重新计算列表
   */
  recalculate(): Promise<void>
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
   * 刷新选项，当选项被动态显示/隐藏时可能会用到
   */
  refreshOption(): Promise<any>
  /**
   * 手动清除滚动相关信息，还原到初始状态
   */
  clearScroll(): Promise<void>
  /**
   * 获取焦点
   */
  focus(): Promise<any>
  /**
   * 失去焦点
   */
  blur(): Promise<any>
}
export interface VxeSelectMethods extends SelectMethods {}

export interface SelectPrivateMethods {}
export interface VxeSelectPrivateMethods extends SelectPrivateMethods {}

export type VxeSelectEmits = ['update:modelValue', 'change', 'default-change', 'all-change', 'clear', 'blur', 'focus', 'click', 'scroll', 'visible-change']

export namespace VxeSelectDefines {
  export class OptionInfo {
    id: string

    value: any
    label: VxeOptionPropTypes.Label
    visible: VxeOptionPropTypes.Visible
    className: VxeOptionPropTypes.ClassName
    disabled: VxeOptionPropTypes.Disabled

    options: OptionInfo[]
  }

  export interface OptCacheItem<D = any> {
    key: string
    _index: number
    item: D
  }

  export interface SelectOptions extends VxeOptionProps {
    slots?: VxeOptionPropTypes.Slots

    [key: string]: any
  }

  export interface SelectOptgroups extends VxeOptgroupProps {
    options?: VxeOptionProps[]
    slots?: VxeOptionPropTypes.Slots

    [key: string]: any
  }

  interface SelectEventParams extends VxeComponentEventParams {
    $select: VxeSelectConstructor
  }

  export interface ChangeEventParams extends SelectEventParams {
    value: any
  }
  export interface DefaultChangeEventParams extends ChangeEventParams {}
  export interface AllChangeEventParams extends ChangeEventParams {}

  export interface ClearEventParams extends SelectEventParams {
    value: any
  }

  export interface FocusEventParams extends SelectEventParams {}
  export interface BlurEventParams extends SelectEventParams {}
  export interface ClickEventParams extends SelectEventParams {
    triggerButton: boolean
    visible: boolean
  }
  export interface ScrollEventParams extends SelectEventParams {}
  export interface VisibleChangeEventParams extends SelectEventParams {
    visible: boolean
  }
}

export type VxeSelectEventProps = {
  'onUpdate:modelValue'?: VxeSelectEvents.UpdateModelValue
  onChange?: VxeSelectEvents.Change
  onDefaultChange?: VxeSelectEvents.DefaultChange
  onAllChange?: VxeSelectEvents.AllChange
  onClear?: VxeSelectEvents.Clear
  onFocus?: VxeSelectEvents.Focus
  onBlur?: VxeSelectEvents.Blur
  onClick?: VxeSelectEvents.Click
  onScroll?: VxeSelectEvents.Scroll
  onVisibleChange?: VxeSelectEvents.VisibleChange
}

export interface VxeSelectListeners {
  'update:modelValue'?: VxeSelectEvents.UpdateModelValue
  /**
   * 在值发生改变时触发该事件
   */
  change?: VxeSelectEvents.Change
  /**
   * 用于 default-config，当触发默认值改变时会触发该事件
   */
  defaultChange?: VxeSelectEvents.DefaultChange
  /**
   * 用于 show-checked-button 在点击全选时会触发该事件
   */
  allChange?: VxeSelectEvents.AllChange
  /**
   * 在点击右侧清除按钮时触发该事件
   */
  clear?: VxeSelectEvents.Clear
  /**
   * 在输入框聚焦时触发该事件
   */
  focus?: VxeSelectEvents.Focus
  /**
   * 在输入框失焦时触发该事件
   */
  blur?: VxeSelectEvents.Blur
  /**
   * 在点击时触发该事件
   */
  click?: VxeSelectEvents.Click
  scroll?: VxeSelectEvents.Scroll
  /**
   * 下拉面板显示或隐藏时会触发该事件
   */
  visibleChange?: VxeSelectEvents.VisibleChange
}

export namespace VxeSelectEvents {
  export type UpdateModelValue = (modelValue: VxeSelectPropTypes.ModelValue) => void
  export type Change = (params: VxeSelectDefines.ChangeEventParams) => void
  export type DefaultChange = (params: VxeSelectDefines.DefaultChangeEventParams) => void
  export type AllChange = (params: VxeSelectDefines.AllChangeEventParams) => void
  export type Clear = (params: VxeSelectDefines.ClearEventParams) => void
  export type Focus = (params: VxeSelectDefines.FocusEventParams) => void
  export type Blur = (params: VxeSelectDefines.BlurEventParams) => void
  export type Click = (params: VxeSelectDefines.ClickEventParams) => void
  export type Scroll = (params: VxeSelectDefines.ScrollEventParams) => void
  export type VisibleChange = (params: VxeSelectDefines.VisibleChangeEventParams) => void
}

export namespace VxeSelectSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeSelectSlots {
  /**
   * 自定义插槽模板
   */
  [key: string]: ((params: { option: any; group: any; [key: string]: any }) => any) | undefined

  /**
   * 自定义前缀图标模板
   */
  prefix?: (params: { [key: string]: any }) => any
  /**
   * 自定义弹窗容器头部模板
   */
  header?: (params: { [key: string]: any }) => any
  /**
   * 自定义弹窗容器选项模板
   */
  option?: ((params: { option: any; group: any; [key: string]: any }) => any) | undefined
  /**
   * 自定义弹窗容器底部模板
   */
  footer?: ((params: { [key: string]: any }) => any) | undefined
}

export const Select: typeof VxeSelect
export default VxeSelect
