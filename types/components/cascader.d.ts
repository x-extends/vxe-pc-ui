import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams, VxeComponentSizeType, ValueOf } from '@vxe-ui/core'
import { VxeListPropTypes } from './list'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeCascader: DefineVxeComponentApp<VxeCascaderProps, VxeCascaderEventProps, VxeCascaderSlots, VxeCascaderMethods>
export type VxeCascaderComponent = DefineVxeComponentOptions<VxeCascaderProps, VxeCascaderEventProps>

export type VxeCascaderInstance = DefineVxeComponentInstance<VxeCascaderProps, VxeCascaderConstructor>

export interface VxeCascaderConstructor extends VxeComponentBaseOptions, VxeCascaderMethods {
  props: VxeCascaderProps
  context: SetupContext<VxeCascaderEmits>
  reactData: CascaderReactData
  getRefMaps(): CascaderPrivateRef
  getComputeMaps(): CascaderPrivateComputed
  renderVN: RenderFunction
}

export interface CascaderPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeCascaderPrivateRef extends CascaderPrivateRef {}

export namespace VxeCascaderPropTypes {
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
   * 当没有选项时，显示的文字
   */
  export type EmptyText = string
  /**
   * 限制最大可选数量，默认无限制
   */
  export type Max = number | string
  /**
   * 附加 className
   */
  export type ClassName = string | ((params: { $cascader: VxeCascaderConstructor }) => string)
  /**
   * 是否多选
   */
  export type Multiple = boolean
  /**
   * 前缀图标
   */
  export type PrefixIcon = string
  /**
   * 是否启用过滤功能
   */
  export type Filterable = boolean
  /**
   * 根据指定值来筛选数据
   */
  type FilterValue = string | number | null | undefined
  /**
   * 搜索配置项
   */
  export interface FilterConfig<D = any> {
    /**
     * 过滤后是否自动展开节点的方式
     */
    autoExpandMode?: 'first' | 'last' | ''
    /**
     * 过滤之前的方法
     */
    beforeFilterMethod?(params: { $cascader: VxeCascaderConstructor; filterValue: FilterValue }): void
    /**
     * 自定义查找方法，当触发过滤时会调用该函数，返回是否有效
     */
    filterMethod?: (params: { $cascader: VxeCascaderConstructor; node: D; filterValue: FilterValue }) => boolean
    /**
     * 过滤之后的方法
     */
    afterFilterMethod?(params: { $cascader: VxeCascaderConstructor; filterValue: FilterValue }): void
  }
  /**
   * 输入框中是否显示选中值的完整路径
   */
  export type ShowFullLabel = boolean
  /**
   * 用于分隔选项的字符
   */
  export type Separator = string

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
  }
  /**
   * 是否启用远程搜索
   */
  export type Remote = boolean
  /**
   * 是否显示单选框
   */
  export type ShowRadio = boolean
  /**
   * 单选框配置项
   */
  export interface RadioConfig<D = any> {
    strict?: boolean
    visibleMode?: 'all' | 'first' | 'last' | '' | null
    visibleMethod?: (params: { $cascader: VxeCascaderConstructor; node: D }) => boolean
    checkMode?: 'all' | 'first' | 'last' | '' | null
    checkMethod?: (params: { $cascader: VxeCascaderConstructor; node: D }) => boolean
    trigger?: '' | 'default' | 'node'
  }
  /**
   * 是否显示复选框
   */
  export type ShowCheckbox = boolean
  /**
   * 复选框配置项
   */
  export interface CheckboxConfig<D = any> {
    checkStrictly?: boolean
    visibleMode?: 'all' | 'first' | 'last' | '' | null
    visibleMethod?: (params: { $cascader: VxeCascaderConstructor; node: D }) => boolean
    checkMode?: 'all' | 'first' | 'last' | '' | null
    checkMethod?: (params: { $cascader: VxeCascaderConstructor; node: D }) => boolean
    trigger?: '' | 'default' | 'node'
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
     * 当列表为空时，是否默认自动调用远程查询方法
     */
    autoLoad?: boolean
    /**
     * 远程查询方法
     */
    queryMethod?(params: { $cascader: VxeCascaderConstructor; searchValue: string; value: ModelValue | undefined }): Promise<void> | void
  }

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
    trigger?: 'default' | 'icon' | 'manual' | '' | null
    /**
     * 是否将弹框容器插入于 body 内（对于嵌入到表格或者弹窗中被遮挡时需要设置为 true）
     */
    transfer?: boolean
    /**
     * 挂载到指定元素下
     */
    appendTo?: string | HTMLElement | ((params: {}) => string | HTMLElement)
    /**
     * 高度
     */
    height?: number | string
    /**
     * 节点宽度
     */
    nodeWidth?: number | string
    /**
     * 节点高度
     */
    nodeHeight?: number | string
    /**
     * 附加 className
     */
    className?: string | ((params: { $cascader: VxeCascaderConstructor }) => string)
    /**
     * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
     */
    zIndex?: number
  }
  /**
   * 树形结构配置项
   */
  export interface TreeConfig<D = any> {
    transform?: boolean
    lazy?: boolean
    parentField?: string
    keyField?: string
    childrenField?: string
    hasChildField?: string
    mapChildrenField?: string
    rootParentValue?: string | number | null
    rootValues?: (string | number)[]
    trigger?: '' | 'default' | 'node' | 'icon'
    showIcon?: boolean
    iconOpen?: string
    iconClose?: string
    iconLoaded?: string
    toggleMethod?(params: { $cascader: VxeCascaderConstructor; expanded: boolean; node: D }): boolean
    loadMethod?(params: { $cascader: VxeCascaderConstructor; node: D }): Promise<any[]>
  }
}

export interface VxeCascaderProps<D = any> {
  /**
   * 尺寸
   */
  size?: VxeCascaderPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxeCascaderPropTypes.ModelValue
  /**
   * 权限码
   */
  permissionCode?: VxeCascaderPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeCascaderPropTypes.PermissionMethod
  /**
   * 当有值时，是否在右侧显示清除按钮
   */
  clearable?: VxeCascaderPropTypes.Clearable
  /**
   * 当值为空时，显示的占位符
   */
  placeholder?: VxeCascaderPropTypes.Placeholder
  /**
   * 是否只读
   */
  readonly?: VxeCascaderPropTypes.Readonly
  /**
   * 是否加载中
   */
  loading?: VxeCascaderPropTypes.Loading
  /**
   * 是否禁用
   */
  disabled?: VxeCascaderPropTypes.Disabled
  /**
   * 点击全选按钮是否自动关闭下拉面板
   */
  checkedClosable?: VxeCascaderPropTypes.CheckedClosable
  /**
   * 点击清除按钮是否自动关闭下拉面板
   */
  clearClosable?: VxeCascaderPropTypes.ClearClosable
  /**
   * 是否显示关闭按钮
   */
  showCloseButton?: VxeCascaderPropTypes.ShowCloseButton
  /**
   * 是否显示已选数量按钮
   */
  showTotalButton?: VxeCascaderPropTypes.ShowTotalButton
  /**
   * 是否显示全选按钮
   */
  showCheckedButton?: VxeCascaderPropTypes.ShowCheckedButton
  /**
   * 是否显示清除按钮
   */
  showClearButton?: VxeCascaderPropTypes.ShowClearButton
  /**
   * 当没有选项时，显示的文字
   */
  emptyText?: VxeCascaderPropTypes.EmptyText
  /**
   * 限制最大可选数量，默认无限制
   */
  max?: VxeCascaderPropTypes.Max
  /**
   * 附加 className
   */
  className?: VxeCascaderPropTypes.ClassName
  /**
   * 是否多选
   */
  multiple?: VxeCascaderPropTypes.Multiple
  /**
   * 前缀图标
   */
  prefixIcon?: VxeCascaderPropTypes.PrefixIcon
  /**
   * 是否启用过滤功能
   */
  filterable?: VxeCascaderPropTypes.Filterable
  /**
   * 搜索配置项
   */
  filterConfig?: VxeCascaderPropTypes.FilterConfig
  /**
   * 输入框中是否显示选中值的完整路径
   */
  showFullLabel?: VxeCascaderPropTypes.ShowFullLabel
  /**
   * 用于分隔选项的字符
   */
  separator?: VxeCascaderPropTypes.Separator
  /**
   * 当使用懒加载或其他方式渲染绑定的值为不存在的数据，无法正确回显时可以使用该参数，允许使用额外的选项列表用来回显数据
   */
  lazyOptions?: VxeCascaderPropTypes.LazyOptions<D>
  /**
   * 下拉选项列表
   */
  options?: VxeCascaderPropTypes.Options<D>
  /**
   * 选项属性参数配置
   */
  optionProps?: VxeCascaderPropTypes.OptionProps
  /**
   * 是否启用远程搜索
   */
  remote?: VxeCascaderPropTypes.Remote
  /**
   * 是否显示单选框
   */
  showRadio?: VxeCascaderPropTypes.ShowRadio
  radioConfig?: VxeCascaderPropTypes.RadioConfig
  /**
   * 是否显示复选框
   */
  showCheckbox?: VxeCascaderPropTypes.ShowCheckbox
  checkboxConfig?: VxeCascaderPropTypes.CheckboxConfig
  /**
   * 远程配置项
   */
  remoteConfig?: VxeCascaderPropTypes.RemoteConfig
  /**
   * 下拉面板配置项
   */
  popupConfig?: VxeCascaderPropTypes.PopupConfig
  /**
   * 树形结构配置项
   */
  treeConfig?: VxeCascaderPropTypes.TreeConfig<D>
}

export interface CascaderPrivateComputed {}
export interface VxeCascaderPrivateComputed extends CascaderPrivateComputed {}

export interface CascaderReactData {
  initialized: boolean
  searchValue: string
  searchLoading: boolean
  currentCunkList: any[][]
  currentItems: string[]
  currentNode: any
  panelIndex: number
  panelStyle: any
  panelPlacement: any
  triggerFocusPanel: boolean
  visiblePanel: boolean
  isAniVisible: boolean
  isActivated: boolean
  selectRadioKey: any
  treeList: any[]
  updateExpandedFlag: number
  updateCheckboxFlag: number
  fullOptFlag: number
  lazyOptFlag: number
}

export interface CascaderInternalData {
  hpTimeout?: undefined | number
  listVirtualYOpts: VxeListPropTypes.VirtualYConfig
  afterTreeList: any[]
  treeFullData: any[]
  afterVisibleList: any[]
  nodeMaps: Map<string | number, VxeCascaderDefines.NodeCacheItem>
  fullNodeMaps: Map<string | number, VxeCascaderDefines.NodeCacheItem>
  lazyNodeMaps: Map<string | number, VxeCascaderDefines.NodeCacheItem>
  lastFilterValue?: string
  indeterminateRowMaps: Map<string | number, any>
  selectCheckboxMaps: Map<string | number, any>
  treeExpandedMaps: Set<string | number>
  treeExpandLazyLoadedMaps: Set<string | number>
  isUpdateMode?: boolean
}

export interface CascaderMethods {
  dispatchEvent(type: ValueOf<VxeCascaderEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeCascaderMethods extends CascaderMethods {}

export interface CascaderPrivateMethods {
  /**
   * 内部属性，不能被使用
   * @private
   */
  loadChildrenNode(node: any, childRecords: any[]): Promise<any>
  /**
   * 内部属性，不能被使用
   * @private
   */
  isCheckedByCheckboxNodeId(nodeKey: string | number | null): boolean
}
export interface VxeCascaderPrivateMethods extends CascaderPrivateMethods {}

export type VxeCascaderEmits = ['update:modelValue', 'change', 'all-change', 'clear', 'blur', 'focus', 'click', 'node-click', 'node-expand', 'current-change', 'radio-change', 'checkbox-change', 'load-success', 'load-error', 'visible-change']

export namespace VxeCascaderDefines {
  export interface NodeCacheItem {
    item: any
    index: number
    $index: number
    _index: number
    items: any[]
    nodes: any[]
    parent: any
    level: number
    treeIndex: number
    lineCount: number
    treeLoaded: boolean
    fullLabel: string
  }

  export interface CascaderEventParams extends VxeComponentEventParams {
    $cascader: VxeCascaderConstructor
  }

  export interface ChangeEventParams<D = any> extends CascaderEventParams {
    value: any
    option: D
  }

  export interface ClearEventParams extends CascaderEventParams {
    value: any
  }

  export interface FocusEventParams extends CascaderEventParams {}
  export interface BlurEventParams extends CascaderEventParams {}
  export interface ClickEventParams extends CascaderEventParams {}

  export interface VisibleChangeEventParams extends CascaderEventParams {
    visible: boolean
  }
}

export interface VxeCascaderEventProps<D = any> {
  'onUpdate:modelValue'?: VxeCascaderEvents.UpdateModelValue
  onChange?: VxeCascaderEvents.Change<D>
  onClear?: VxeCascaderEvents.Clear
  onFocus?: VxeCascaderEvents.Focus
  onBlur?: VxeCascaderEvents.Blur
  onClick?: VxeCascaderEvents.Click
  onVisibleChange?: VxeCascaderEvents.VisibleChange
}

export interface VxeCascaderListeners<D = any> {
  'update:modelValue'?: VxeCascaderEvents.UpdateModelValue
  /**
   * 在值发生改变时触发该事件
   */
  change?: VxeCascaderEvents.Change<D>
  clear?: VxeCascaderEvents.Clear
  focus?: VxeCascaderEvents.Focus
  blur?: VxeCascaderEvents.Blur
  click?: VxeCascaderEvents.Click
  /**
   * 下拉面板显示或隐藏时会触发该事件
   */
  visibleChange?: VxeCascaderEvents.VisibleChange
}

export namespace VxeCascaderEvents {
  export type UpdateModelValue = (modelValue: VxeCascaderPropTypes.ModelValue) => void
  export type Change<D = any> = (params: VxeCascaderDefines.ChangeEventParams<D>) => void
  export type Clear = (params: VxeCascaderDefines.ClearEventParams) => void
  export type Focus = (params: VxeCascaderDefines.FocusEventParams) => void
  export type Blur = (params: VxeCascaderDefines.BlurEventParams) => void
  export type Click = (params: VxeCascaderDefines.ClickEventParams) => void
  export type VisibleChange = (params: VxeCascaderDefines.VisibleChangeEventParams) => void
}

export namespace VxeCascaderSlotTypes {
  export interface DefaultSlotParams {}
  export interface EmptySlotParams {}
  export interface PrefixSlotParams {}
  export interface HeaderSlotParams {}
  export interface FooterSlotParams {}
  export interface IconSlotParams {
    node: any
  }
  export interface TitleSlotParams extends IconSlotParams {}
}

export interface VxeCascaderSlots {
  default?: (params: VxeCascaderSlotTypes.DefaultSlotParams) => any

  prefix?: (params: VxeCascaderSlotTypes.PrefixSlotParams) => any
  /**
   * 自定义图标插槽
   */
  icon?: (params: VxeCascaderSlotTypes.IconSlotParams) => any
  /**
   * 自定义标题模板
   */
  title?: (params: VxeCascaderSlotTypes.TitleSlotParams) => any
  /**
   * 自定义头部模板
   */
  header?: (params: VxeCascaderSlotTypes.HeaderSlotParams) => any
  /**
   * 自定义尾部模板
   */
  footer?: (params: VxeCascaderSlotTypes.FooterSlotParams) => any
  /**
   * 自定义空数据模板
   */
  empty?: (params: VxeCascaderSlotTypes.EmptySlotParams) => any
}

export const Cascader: typeof VxeCascader
export default VxeCascader
