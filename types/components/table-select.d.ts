import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentSizeType, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams } from '@vxe-ui/core'
import { VxeGridProps, VxeGridPropTypes, VxeGridDefines } from './grid'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeTableSelect: DefineVxeComponentApp<VxeTableSelectProps, VxeTableSelectEventProps, VxeTableSelectSlots, VxeTableSelectMethods>
export type VxeTableSelectComponent = DefineVxeComponentOptions<VxeTableSelectProps, VxeTableSelectEventProps>

export type VxeTableSelectInstance = DefineVxeComponentInstance<VxeTableSelectProps, VxeTableSelectConstructor>

export interface VxeTableSelectConstructor extends VxeComponentBaseOptions, VxeTableSelectMethods {
  props: VxeTableSelectProps
  context: SetupContext<VxeTableSelectEmits>
  reactData: TableSelectReactData
  getRefMaps(): TableSelectPrivateRef
  getComputeMaps(): TableSelectPrivateComputed
  renderVN: RenderFunction
}

export interface TableSelectPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeTableSelectPrivateRef extends TableSelectPrivateRef {}

export namespace VxeTableSelectPropTypes {
  /**
   * 尺寸大小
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
   * 附加 className
   */
  export type ClassName = string | ((params: { $tableSelect: VxeTableSelectConstructor }) => string)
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
   * 列配置
   */
  export type Columns<D = any> = VxeGridPropTypes.Columns<D>
  /**
   * 下拉选项列表
   */
  export type Options<D = any> = D[]
  /**
   * 当使用懒加载或其他方式渲染绑定的值为不存在的数据，无法正确回显时可以使用该参数，允许使用额外的选项列表用来回显数据
   */
  export type LazyOptions<D = any> = D[]
  /**
   * 下拉选项属性参数配置
   */
  export interface OptionProps {
    /**
     * v-model 绑定值
     */
    value?: string
    label?: string
    /**
     * 是否禁用
     */
    disabled?: string
    children?: string
  }
  /**
   * 是否启用过滤功能
   */
  export type Filterable = boolean

  /**
   * 搜索配置项
   */
  export interface FilterConfig<D = any> {
    /**
     * 是否显示过滤结果条数
     */
    showResultCount?: boolean
    /**
     * 是否在关闭下拉面板时自动清空筛选条件
     */
    clearOnClose?: boolean
    /**
     * 自定义查找方法，当触发过滤时会调用该函数，返回是否有效
     */
    filterMethod?: (params: { $tableSelect: VxeTableSelectConstructor; row: D; filterValue: string; value: ModelValue | undefined }) => boolean
  }

  /**
   * 是否启用远程搜索
   */
  export type Remote = boolean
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
    queryMethod?(params: { $tableSelect: VxeTableSelectConstructor; searchValue: string; value: ModelValue | undefined }): Promise<void> | void
  }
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
    className?: string | ((params: { $tableSelect: VxeTableSelectConstructor }) => string)
  }
  /**
   * 表格配置项
   */
  export type GridConfig<D = any> = Omit<VxeGridProps<D>, 'data' | 'height' | 'maxHeight' | 'minHeight' | 'size'>
  /**
   * 当没有选项时，显示的文字
   */
  export type EmptyText = string
  /**
   * 限制最大可选数量，默认无限制
   */
  export type Max = number | string
}

export interface VxeTableSelectProps<D = any> {
  /**
   * 尺寸大小
   */
  size?: VxeTableSelectPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxeTableSelectPropTypes.ModelValue
  /**
   * 权限码
   */
  permissionCode?: VxeTableSelectPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeTableSelectPropTypes.PermissionMethod
  /**
   * 当有值时，是否在右侧显示清除按钮
   */
  clearable?: VxeTableSelectPropTypes.Clearable
  /**
   * 当值为空时，显示的占位符
   */
  placeholder?: VxeTableSelectPropTypes.Placeholder
  /**
   * 是否只读
   */
  readonly?: VxeTableSelectPropTypes.Readonly
  /**
   * 是否加载中
   */
  loading?: VxeTableSelectPropTypes.Loading
  /**
   * 是否禁用
   */
  disabled?: VxeTableSelectPropTypes.Disabled
  /**
   * 附加 className
   */
  className?: VxeTableSelectPropTypes.ClassName
  /**
   * 是否多选
   */
  multiple?: VxeTableSelectPropTypes.Multiple
  /**
   * 前缀图标
   */
  prefixIcon?: VxeTableSelectPropTypes.PrefixIcon
  /**
   * 不建议使用，请使用 popup-config.placement
   */
  placement?: VxeTableSelectPropTypes.Placement
  /**
   * 列配置
   */
  columns?: VxeTableSelectPropTypes.Columns
  /**
   * 下拉选项列表
   */
  options?: VxeTableSelectPropTypes.Options<D>
  /**
   * 当使用懒加载或其他方式渲染绑定的值为不存在的数据，无法正确回显时可以使用该参数，允许使用额外的选项列表用来回显数据
   */
  lazyOptions?: VxeTableSelectPropTypes.LazyOptions
  /**
   * 下拉选项属性参数配置
   */
  optionProps?: VxeTableSelectPropTypes.OptionProps
  /**
   * 是否启用过滤功能
   */
  filterable?: VxeTableSelectPropTypes.Filterable
  /**
   * 搜索配置项
   */
  filterConfig?: VxeTableSelectPropTypes.FilterConfig<D>
  /**
   * 是否启用远程搜索
   */
  remote?: VxeTableSelectPropTypes.Remote
  /**
   * 远程配置项
   */
  remoteConfig?: VxeTableSelectPropTypes.RemoteConfig
  /**
   * 不建议使用，请使用 popup-config.transfer
   */
  transfer?: VxeTableSelectPropTypes.Transfer
  /**
   * 下拉面板配置项
   */
  popupConfig?: VxeTableSelectPropTypes.PopupConfig
  /**
   * 表格配置项
   */
  gridConfig?: VxeTableSelectPropTypes.GridConfig<D>

  /**
   * 不建议使用，请使用 popup-config.placement
   */
  zIndex?: VxeTableSelectPropTypes.ZIndex
  /**
   * 当没有选项时，显示的文字
   */
  emptyText?: VxeTableSelectPropTypes.EmptyText
  /**
   * 限制最大可选数量，默认无限制
   */
  max?: VxeTableSelectPropTypes.Max
}

export interface TableSelectPrivateComputed {}
export interface VxeTableSelectPrivateComputed extends TableSelectPrivateComputed {}

export interface TableSelectReactData {
  initialized: boolean
  searchValue: string
  searchLoading: boolean
  tableData: any[]
  tableColumns: VxeGridPropTypes.Columns
  panelIndex: number
  panelStyle: any
  panelPlacement: any
  triggerFocusPanel: boolean
  visiblePanel: boolean
  isAniVisible: boolean
  isActivated: boolean
}
export interface TableSelectInternalData {
  fullData: any[]
  afterVisibleList: any[]
  fullValMaps: Map<string, VxeTableSelectDefines.RowCacheObj>
  hpTimeout?: undefined | number
  vpTimeout?: undefined | number
}

export interface TableSelectMethods {}
export interface VxeTableSelectMethods extends TableSelectMethods {}

export interface TableSelectPrivateMethods {}
export interface VxeTableSelectPrivateMethods extends TableSelectPrivateMethods {}

export type VxeTableSelectEmits = [
  'update:modelValue',
  'change',
  'clear',
  'blur',
  'focus',
  'click',

  'form-submit',
  'form-reset',
  'form-collapse',
  'page-change',
  'visible-change'
]

export namespace VxeTableSelectDefines {
  export interface RowCacheObj {
    item: any
    index: number
    _index: number
    items: any[]
    parent: any
    nodes: any[]
  }

  export interface TableSelectEventParams extends VxeComponentEventParams {
    $tableSelect: VxeTableSelectConstructor
  }

  export interface ChangeEventParams<D = any> extends TableSelectEventParams {
    value: any
    row: D
  }

  export interface ClearEventParams extends TableSelectEventParams {
    value: any
  }

  export interface FocusEventParams extends TableSelectEventParams {}
  export interface BlurEventParams extends TableSelectEventParams {}
  export interface ClickEventParams extends TableSelectEventParams {}

  export interface FormSubmitEventParams<D = any> extends TableSelectEventParams, VxeGridDefines.FormSubmitEventParams<D> {}
  export interface FormResetEventParams<D = any> extends TableSelectEventParams, VxeGridDefines.FormResetEventParams<D> {}
  export interface FormCollapseEventParams<D = any> extends TableSelectEventParams, VxeGridDefines.FormCollapseEventParams<D> {}
  export interface PageChangeEventParams<D = any> extends TableSelectEventParams, VxeGridDefines.PageChangeEventParams<D> {}
}

export type VxeTableSelectEventProps<D = any> = {
  onChange?: VxeTableSelectEvents.Change<D>
  onClear?: VxeTableSelectEvents.Clear
  onFocus?: VxeTableSelectEvents.Focus
  onBlur?: VxeTableSelectEvents.Blur
  onClick?: VxeTableSelectEvents.Click

  onFormSubmit?: VxeTableSelectEvents.FormSubmit
  onFormReset?: VxeTableSelectEvents.FormReset
  onFormCollapse?: VxeTableSelectEvents.FormCollapse
  onPageChange?: VxeTableSelectEvents.PageChange
}

export interface VxeTableSelectListeners<D = any> {
  /**
   * 值改变时触发该事件
   */
  change?: VxeTableSelectEvents.Change<D>
  /**
   * 在点击右侧清除按钮时触发该事件
   */
  clear?: VxeTableSelectEvents.Clear
  /**
   * 在聚焦时触发该事件
   */
  focus?: VxeTableSelectEvents.Focus
  /**
   * 在失焦时触发该事件
   */
  blur?: VxeTableSelectEvents.Blur
  click?: VxeTableSelectEvents.Click

  /**
   * 只对 grid-config.form-config 配置时有效，表单提交时会触发该事件
   */
  formSubmit?: VxeTableSelectEvents.FormSubmit
  /**
   * 只对 grid-config.form-config 配置时有效，表单重置时会触发该事件
   */
  formReset?: VxeTableSelectEvents.FormReset
  /**
   * 只对 grid-config.form-config 配置时有效，当折叠按钮被手动点击时会触发该事件
   */
  formCollapse?: VxeTableSelectEvents.FormCollapse
  /**
   * 只对 grid-config.pager-config 配置时有效，分页发生改变时会触发该事件
   */
  pageChange?: VxeTableSelectEvents.PageChange
}

export namespace VxeTableSelectEvents {
  export type Change<D = any> = (params: VxeTableSelectDefines.ChangeEventParams<D>) => void
  export type Clear = (params: VxeTableSelectDefines.ClearEventParams) => void
  export type Focus = (params: VxeTableSelectDefines.FocusEventParams) => void
  export type Blur = (params: VxeTableSelectDefines.BlurEventParams) => void
  export type Click = (params: VxeTableSelectDefines.ClickEventParams) => void

  export type FormSubmit<D = any> = (params: VxeTableSelectDefines.FormSubmitEventParams<D>) => void
  export type FormReset<D = any> = (params: VxeTableSelectDefines.FormResetEventParams<D>) => void
  export type FormCollapse<D = any> = (params: VxeTableSelectDefines.FormCollapseEventParams<D>) => void
  export type PageChange<D = any> = (params: VxeTableSelectDefines.PageChangeEventParams<D>) => void
}

export namespace VxeTableSelectSlotTypes {
  export interface DefaultSlotParams {}
  export interface EmptySlotParams {}
}

export interface VxeTableSelectSlots {
  default?: (params: VxeTableSelectSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义空数据模板
   */
  empty?: (params: VxeTableSelectSlotTypes.EmptySlotParams) => any
}

export const TableSelect: typeof VxeTableSelect
export default VxeTableSelect
