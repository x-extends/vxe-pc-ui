import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, VxeComponentSlotType, ValueOf, VxeComponentPermissionCodeType } from '@vxe-ui/core'
import { VxeTableDefines, VxeTablePropTypes, VxeTableConstructor, VxeTablePrivateMethods, VxeTableSlotTypes } from './table'
import { VxeGridConstructor } from './grid'
import { VxeTooltipDefines } from './tooltip'
import { VxeGlobalRendererHandles } from '../ui'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeColumn: DefineVxeComponentApp<VxeColumnProps, VxeColumnEventProps, VxeColumnSlots, VxeColumnMethods>
export type VxeColumnComponent = DefineVxeComponentOptions<VxeColumnProps, VxeColumnEventProps>

export type VxeColumnInstance = DefineVxeComponentInstance<VxeColumnProps, VxeColumnConstructor>

export interface VxeColumnConstructor extends VxeComponentBaseOptions, VxeColumnMethods {
  props: VxeColumnProps
  context: SetupContext<VxeColumnEmits>
  reactData: ColumnReactData
  getRefMaps(): ColumnPrivateRef
  getComputeMaps(): ColumnPrivateComputed
  renderVN: RenderFunction
}

export interface ColumnPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeColumnPrivateRef extends ColumnPrivateRef {}

export namespace VxeColumnPropTypes {
  /**
   * 个性化列的唯一主键（注：列主键必须确保唯一，操作不正确将导致出现问题）
   */
  export type ColId = string | number
  /**
   * 列的类型（部分功能需要设置 column-config.useKey 或 row-config.useKey）
   */
  export type Type = 'seq' | 'radio' | 'checkbox' | 'expand' | 'html' | null
  /**
   * 列字段名（注：属性层级越深，渲染性能就越差，例如：aa.bb.cc.dd.ee）
   */
  export type Field = string
  /**
   * 列标题（支持开启国际化）
   */
  export type Title = string | number
  /**
   * 列宽度（如果为空则均匀分配剩余宽度，如果全部列固定了，可能会存在宽屏下不会铺满，可以配合 "%" 或者 "min-width" 布局）
   */
  export type Width = number | string
  /**
   * 最小列宽度；会自动将剩余空间按比例分配
   */
  export type MinWidth = number | string
  /**
   * 最大列宽度；会限制最大空间分配上限
   */
  export type MaxWidth = number | string
  /**
   * 列是否允许拖动列宽调整大小
   */
  export type Resizable = boolean
  /**
   * 将列固定在左侧或者右侧（注意：固定列应该放在左右两侧的位置）
   */
  export type Fixed = 'left' | 'right' | '' | null | undefined
  /**
   * 列对齐方式
   */
  export type Align = 'left' | 'center' | 'right' | '' | null | undefined
  /**
   * 表头列的对齐方式
   */
  export type HeaderAlign = Align
  /**
   * 表尾列的对齐方式
   */
  export type FooterAlign = Align
  /**
   * 当内容过长时显示为省略号
   */
  export type ShowOverflow = VxeTablePropTypes.ShowOverflow
  /**
   * 当表头内容过长时显示为省略号
   */
  export type ShowHeaderOverflow = ShowOverflow
  /**
   * 当表尾内容过长时显示为省略号
   */
  export type ShowFooterOverflow = ShowOverflow
  /**
   * 给单元格附加 className
   */
  export type ClassName<D = any> = string | ((params: VxeGlobalRendererHandles.RenderTableCellParams<D>) => string | any[] | { [key: string]: boolean })
  /**
   * 给表头的单元格附加 className
   */
  export type HeaderClassName<D = any> = string | ((params: VxeGlobalRendererHandles.RenderTableHeaderParams<D>) => string | any[] | { [key: string]: boolean })
  /**
   * 给表尾的单元格附加 className
   */
  export type FooterClassName<D = any> = string | ((params: VxeGlobalRendererHandles.RenderTableFooterParams<D>) => string | any[] | { [key: string]: boolean })
  /**
   * 显示边距
   */
  export type Padding = boolean | VxeTableDefines.PaddingConfig
  /**
   * 项垂直的对齐方式
   */
  export type VerticalAlign = '' | 'top' | 'center' | null

  /**
   * 列的校验规则
   */
  export type Rules<D = any> = VxeTableDefines.ValidatorRule<D>[]

  /**
   * 格式化显示内容
   */
  export type Formatter<D = any> = ((params: VxeColumnDefines.CellFormatterParams<D>) => string | number) | any[] | string

  /**
   * 格式化表头显示内容
   */
  export type HeaderFormatter = ((params: { cellTitle: any; cellValue: any; column: VxeTableDefines.ColumnInfo; _columnIndex: number }) => string | number) | any[] | string

  /**
   * 格式化表尾显示内容
   */
  export type FooterFormatter<D = any> = ((params: { cellValue: any; itemValue: any; column: VxeTableDefines.ColumnInfo; row: any; items: any[]; _columnIndex: number }) => string | number) | any[] | string

  /**
   * 数据排序，是否允许列排序
   */
  export type Sortable = boolean
  /**
   * 数据排序，只对 sortable 有效，指定排序的字段（当值 formatter 格式化后，可以设置该字段，使用值进行排序）
   */
  export type SortBy<D = any> = string | ((params: { row: D; column: VxeTableDefines.ColumnInfo }) => string | number)
  /**
   * 数据排序，排序的字段类型，比如字符串转数值等
   */
  export type SortType = 'auto' | 'string' | 'number' | null

  /**
   * 筛选项
   */
  export interface FilterItem<OD = any> {
    /**
     * 显示的值
     */
    label?: string | number
    /**
     * 实际的值
     */
    value?: any
    /**
     * 自定义渲染的数据值（当使用自定义模板时可能会用到）
     */
    data?: OD
    /**
     * 重置时的默认值
     */
    resetValue?: any
    /**
     * 默认是否选中
     */
    checked?: boolean
  }
  /**
   * 请使用 FilterItem
   * @deprecated
   */
  export interface Filter extends FilterItem {}
  /**
   * 数据筛选，配置筛选条件（注：筛选只能用于列表，如果是树结构则过滤根节点）
   */
  export type Filters<OD = any> = FilterItem<OD>[]

  /**
   * 数据筛选，只对 filters 有效，筛选是否允许多选
   */
  export type FilterMultiple = boolean

  interface FilterMethodParams<D = any> {
    $table: VxeTableConstructor<D>
    value: any
    option: VxeTableDefines.FilterOption
    cellValue: any
    row: D
    column: VxeTableDefines.ColumnInfo
  }
  /**
   * 数据筛选，只对 filters 有效，列的筛选方法，该方法的返回值用来决定该行是否显示
   */
  export type FilterMethod<D = any> = (params: FilterMethodParams<D>) => boolean

  interface FilterResetMethodParams<D = any> {
    $table: VxeTableConstructor<D>
    options: VxeTableDefines.FilterOption[]
    column: VxeTableDefines.ColumnInfo
  }
  /**
   * 数据筛选，只对 filters 有效，自定义筛选重置方法
   */
  export type FilterResetMethod<D = any> = (params: FilterResetMethodParams<D>) => void

  interface FilterRecoverMethodParams<D = any> {
    $table: VxeTableConstructor<D>
    option: VxeTableDefines.FilterOption
    column: VxeTableDefines.ColumnInfo
  }
  /**
   * 数据筛选，只对 filters 有效，自定义筛选复原方法（使用自定义筛选时可能会用到）
   */
  export type FilterRecoverMethod<D = any> = (params: FilterRecoverMethodParams<D>) => void

  /**
   * 数据筛选，筛选渲染器配置项
   */
  export interface FilterRender {
    /**
     * 渲染器名称
     */
    name?: string
    /**
     * 渲染的参数（请查看自定义的 Props）
     */
    props?: { [key: string]: any }
    /**
     * 目标组件渲染的属性
     */
    attrs?: { [key: string]: any }
    /**
     * 渲染组件的事件（请查看自定义的 Events）
     */
    events?: { [key: string]: (...args: any[]) => any }
    /**
     * 多目标渲染
     */
    children?: any[]

    startField?: string
    endField?: string

    enabled?: boolean
    options?: any[]
    optionProps?: VxeGlobalRendererHandles.RenderOptionProps
    optionGroups?: any[]
    optionGroupProps?: VxeGlobalRendererHandles.RenderOptionGroupProps
    /**
     * 渲染组件的内容（仅用于特殊组件）
     */
    content?: string
    /**
     * 只对特定功能有效，单元格值类型（例如：导出数据类型设置）
     */
    cellType?: VxeColumnPropTypes.CellType
  }

  /**
   * 显示浮动筛选，在表头下方额外的单元格用来渲染筛选
   */
  export type FloatingFilters = boolean

  /**
   * 设置为分组节点
   */
  export type RowGroupNode = boolean
  /**
   * 只对 tree-config 配置时有效，指定为树节点
   */
  export type TreeNode = boolean
  /**
   * 用于 row-config.drag，指定列显示拖拽按钮
   */
  export type DragSort = boolean
  /**
   * 设置为行高拖拽
   */
  export type RowResize = boolean
  /**
   * 默认是否显示
   */
  export type Visible = boolean

  /**
   * 指定聚合函数
   */
  export type AggFunc = VxeTableDefines.AggFuncType | boolean | '' | null | undefined

  interface ExportMethodParams<D = any> {
    $table: VxeTableConstructor<D>
    row: D
    column: VxeTableDefines.ColumnInfo
    options: VxeTablePropTypes.ExportHandleOptions
  }
  /**
   * 自定义单元格数据导出方法，返回自定义的值
   */
  export type ExportMethod<D = any> = (params: ExportMethodParams<D>) => string | number

  interface HeaderExportParams<D = any> {
    $table: VxeTableConstructor<D>
    column: VxeTableDefines.ColumnInfo
    options: VxeTablePropTypes.ExportHandleOptions
  }
  /**
   * 自定义表头单元格数据导出方法，返回自定义的标题
   */
  export type HeaderExportMethod<D = any> = (params: HeaderExportParams<D>) => string | number

  interface FooterExportParams<D = any> {
    $table: VxeTableConstructor<D>
    /**
     * @deprecated
     */
    items: any[]
    /**
     * @deprecated
     */
    itemIndex: number
    row: any
    column: VxeTableDefines.ColumnInfo
    _columnIndex: number
    options: VxeTablePropTypes.ExportHandleOptions
  }
  /**
   * 自定义表尾单元格数据导出方法，返回自定义的值
   */
  export type FooterExportMethod<D = any> = (params: FooterExportParams<D>) => string | number

  /**
   * 已废弃，请使用 title.prefix
   */
  export type TitleHelp = VxeTooltipDefines.TooltipHelperOption

  /**
   * 标题前缀图标配置项
   */
  export type TitlePrefix = VxeTooltipDefines.TooltipHelperOption
  /**
   * 标题后缀图标配置项
   */
  export type TitleSuffix = VxeTooltipDefines.TooltipHelperOption

  /**
   * 只对特定功能有效，单元格值类型（例如：导出数据类型设置）
   */
  export type CellType = 'auto' | 'number' | 'string' | 'date' | '' | null

  /**
   * 默认的渲染器配置项
   */
  export interface CellRender<D = any, P = Record<string, any>> {
    /**
     * 渲染器名称
     */
    name?: string
    /**
     * 渲染的参数（请查看自定义的 Props）
     */
    props?: P
    /**
     * 目标组件渲染的属性
     */
    attrs?: Record<string, any>
    /**
     * 多目标渲染
     */
    children?: any[]
    enabled?: boolean

    startField?: string
    endField?: string

    /**
     * 渲染组件的事件（请查看自定义的 Events）
     */
    events?: Record<string, (cellParams: VxeColumnSlotTypes.DefaultSlotParams<D>, ...args: any[]) => any>
    /**
     * 下拉选项列表
     */
    options?: any[]
    /**
     * 下拉选项属性参数配置
     */
    optionProps?: VxeGlobalRendererHandles.RenderOptionProps
    /**
     * 下拉分组选项列表
     */
    optionGroups?: any[]
    /**
     * 下拉分组选项属性参数配置
     */
    optionGroupProps?: VxeGlobalRendererHandles.RenderOptionGroupProps
    /**
     * 渲染组件的内容（仅用于特殊组件）
     */
    content?: string

    /**
     * 当值为负数时，自动显示为红色（仅用于特殊组件）
     */
    showNegativeStatus?: boolean
  }

  /**
   * 可编辑渲染器配置项
   */
  export interface EditRender<D = any, P = Record<string, any>> {
    /**
     * 渲染器名称
     */
    name?: string
    /**
     * 渲染的参数（请查看自定义的 Props）
     */
    props?: P
    /**
     * 目标组件渲染的属性
     */
    attrs?: Record<string, any>
    /**
     * 多目标渲染
     */
    children?: any[]

    startField?: string
    endField?: string

    /**
     * 渲染组件的事件（请查看自定义的 Events）
     */
    events?: Record<string, (cellParams: VxeColumnSlotTypes.EditSlotParams<D>, ...args: any[]) => any>
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 下拉选项列表
     */
    options?: any[]
    /**
     * 下拉选项属性参数配置
     */
    optionProps?: VxeGlobalRendererHandles.RenderOptionProps
    /**
     * 下拉分组选项列表
     */
    optionGroups?: any[]
    /**
     * 下拉分组选项属性参数配置
     */
    optionGroupProps?: VxeGlobalRendererHandles.RenderOptionGroupProps
    /**
     * 设置激活编辑之后自动聚焦的元素，如果为 true，则自动匹配，如果为字符串则为 css 选择器
     */
    autoFocus?: boolean | string
    /**
     * 是否在激活编辑之后自动选中输入框内容
     */
    autoSelect?: boolean
    /**
     * 默认值，插入数据时列的默认值（如果是对象类型，一个通过方法来返回值）
     */
    defaultValue?: ((params: { column: VxeTableDefines.ColumnInfo }) => any) | null | undefined | string | number | RegExp | object | any[] | Date
    /**
     * 输入值实时同步更新（默认情况下单元格编辑的值只会在被触发时同步，如果需要实时同步可以设置为 true）
     */
    immediate?: boolean
    /**
     * 渲染组件的内容（仅用于特殊组件）
     */
    content?: string
    /**
     * 单元格占位符，但单元格为空值时显示的占位符
     */
    placeholder?: string

    /**
     * 当值为负数时，自动显示为红色（仅用于特殊组件）
     */
    showNegativeStatus?: boolean

    /**
     * 不建议使用，如果是自定义渲染可以指定聚焦的选择器，例如 .my-input
     */
    autofocus?: string
    /**
     * 不建议使用，是否在激活编辑之后自动选中输入框内容
     */
    autoselect?: boolean
  }

  /**
   * 内容渲染配置项
   */
  export interface ContentRender<D = any, P = Record<string, any>> {
    /**
     * 渲染器名称
     */
    name?: string
    /**
     * 渲染的参数（请查看自定义的 Props）
     */
    props?: P
    /**
     * 目标组件渲染的属性
     */
    attrs?: Record<string, any>
    /**
     * 渲染组件的事件（请查看自定义的 Events）
     */
    events?: Record<string, (cellParams: VxeColumnSlotTypes.ContentSlotParams<D>, ...args: any[]) => any>
    /**
     * 多目标渲染
     */
    children?: any[]

    options?: any[]
    optionProps?: VxeGlobalRendererHandles.RenderOptionProps
    optionGroups?: any[]
    optionGroupProps?: VxeGlobalRendererHandles.RenderOptionGroupProps
  }

  /**
   * 控件渲染器配置项
   */
  export interface WidgetRender<D = any, P = Record<string, any>> {
    /**
     * 渲染器名称
     */
    name?: string
    /**
     * 目标组件渲染的参数
     */
    props?: P
  }

  /**
   * 用于 clip-config.isCopy，重写单元格复制取值的方法，将单元格复制到剪贴板
   */
  export type CopyMethod<D = any> = (params: VxeColumnDefines.CellCopyParams<D>) => string

  /**
   * 用于 clip-config.isCut，重写单元格剪贴值清除的方法，将剪贴单元格的值清除
   */
  export type CutMethod<D = any> = (params: VxeColumnDefines.CellCutParams<D>) => void

  /**
   * 用于 clip-config.isPaste，重写单元格粘贴赋值的方法，从剪贴板赋值到单元格
   */
  export type PasteMethod<D = any> = (params: VxeColumnDefines.CellPasteParams<D>) => void

  /**
   * 权限码
   */
  export type PermissionCode = VxeComponentPermissionCodeType

  /**
   * 额外的参数（可以用来存放一些私有参数）
   */
  export type Params = any

  /**
   * 自定义插槽模板
   */
  export type Slots<D = any> = {
    /**
     * 列标题（支持开启国际化）
     */
    title?: string | ((params: VxeColumnSlotTypes.TitleSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null
    /**
     * 只对 sortable 有效，自定义表头排序的模板
     */
    sort?: string | ((params: VxeColumnSlotTypes.SortSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null
    /**
     * 只对 type=radio 有效，自定义单选框模板
     */
    radio?: string | ((params: VxeColumnSlotTypes.RadioSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null
    /**
     * 只对 type=checkbox 有效，自定义复选框模板
     */
    checkbox?: string | ((params: VxeColumnSlotTypes.CheckboxSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null
    /**
     * 自定义显示内容模板
     */
    default?: string | ((params: VxeColumnSlotTypes.DefaultSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null
    /**
     * 自定义表头内容的模板
     */
    header?: string | ((params: VxeColumnSlotTypes.HeaderSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null
    /**
     * 自定义表尾内容的模板
     */
    footer?: string | ((params: VxeColumnSlotTypes.FooterSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null
    /**
     * 只对 type=expand 有效，自定义展开后的内容模板
     */
    content?: string | ((params: VxeColumnSlotTypes.ContentSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null
    /**
     * 只对 filter-render 启用时有效，自定义筛选模板
     */
    filter?: string | ((params: VxeColumnSlotTypes.FilterSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null
    /**
     * 只对 floating-filters 和 filter-render 启用时有效，自定义浮动筛选模板
     */
    floatingFilter?: string | ((params: VxeColumnSlotTypes.FloatingFilterSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null
    'floating-filter'?: string | ((params: VxeColumnSlotTypes.FloatingFilterSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null
    /**
     * 只对 edit-render 启用时有效，自定义可编辑组件模板
     */
    edit?: string | ((params: VxeColumnSlotTypes.EditSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null
    /**
     * 只对 edit-render 启用时有效，自定义可编辑组件模板
     */
    valid?: string | ((params: VxeColumnSlotTypes.ValidSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null
    /**
     * 只对 row-config.drag 开启后有效，自定义行拖拽按钮图标
     */
    rowDragIcon?: string | ((params: VxeTableSlotTypes.RowDragIconSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null
    'row-drag-icon'?: string | ((params: VxeTableSlotTypes.RowDragIconSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null
    /**
     * 只对 column-config.drag 开启后有效，自定义列拖拽按钮图标
     */
    columnDragIcon?: string | ((params: VxeTableSlotTypes.ColumnDragIconSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null
    'column-drag-icon'?: string | ((params: VxeTableSlotTypes.ColumnDragIconSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null
    /**
     * 只对 aggregate-config 开启后有效，自定义分组列内容模板
     */
    groupContent?: string | ((params: VxeTableSlotTypes.ColumnGroupContentSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null
    'group-content'?: string | ((params: VxeTableSlotTypes.ColumnGroupContentSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null
    /**
     * 只对 agg-func 开启后有效，自定义分组列聚合数据模板
     */
    groupValues?: string | ((params: VxeTableSlotTypes.ColumnGroupValuesSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null
    'group-values'?: string | ((params: VxeTableSlotTypes.ColumnGroupValuesSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null

    /**
     * 已废弃
     * @deprecated
     */
    icon?: string | ((params: VxeColumnSlotTypes.IconSlotParams<D>) => VxeComponentSlotType[] | VxeComponentSlotType) | null
  }
}

export interface VxeColumnProps<D = any> {
  /**
   * 个性化列的唯一主键（注：列主键必须确保唯一，操作不正确将导致出现问题）
   */
  colId?: VxeColumnPropTypes.ColId
  /**
   * 列的类型（部分功能需要设置 column-config.useKey 或 row-config.useKey）
   */
  type?: VxeColumnPropTypes.Type
  /**
   * 列字段名（注：属性层级越深，渲染性能就越差，例如：aa.bb.cc.dd.ee）
   */
  field?: VxeColumnPropTypes.Field
  /**
   * 列标题（支持开启国际化）
   */
  title?: VxeColumnPropTypes.Title
  /**
   * 列宽度（如果为空则均匀分配剩余宽度，如果全部列固定了，可能会存在宽屏下不会铺满，可以配合 "%" 或者 "min-width" 布局）
   */
  width?: VxeColumnPropTypes.Width
  /**
   * 最小列宽度；会自动将剩余空间按比例分配
   */
  minWidth?: VxeColumnPropTypes.MinWidth
  /**
   * 最大列宽度；会限制最大空间分配上限
   */
  maxWidth?: VxeColumnPropTypes.MaxWidth
  /**
   * 列是否允许拖动列宽调整大小
   */
  resizable?: VxeColumnPropTypes.Resizable
  /**
   * 将列固定在左侧或者右侧（注意：固定列应该放在左右两侧的位置）
   */
  fixed?: VxeColumnPropTypes.Fixed
  /**
   * 列对齐方式
   */
  align?: VxeColumnPropTypes.Align
  /**
   * 表头列的对齐方式
   */
  headerAlign?: VxeColumnPropTypes.HeaderAlign
  /**
   * 表尾列的对齐方式
   */
  footerAlign?: VxeColumnPropTypes.FooterAlign
  /**
   * 当内容过长时显示为省略号
   */
  showOverflow?: VxeColumnPropTypes.ShowOverflow
  /**
   * 当表头内容过长时显示为省略号
   */
  showHeaderOverflow?: VxeColumnPropTypes.ShowHeaderOverflow
  /**
   * 当表尾内容过长时显示为省略号
   */
  showFooterOverflow?: VxeColumnPropTypes.ShowFooterOverflow
  /**
   * 给单元格附加 className
   */
  className?: VxeColumnPropTypes.ClassName<D>
  /**
   * 给表头的单元格附加 className
   */
  headerClassName?: VxeColumnPropTypes.HeaderClassName<D>
  /**
   * 给表尾的单元格附加 className
   */
  footerClassName?: VxeColumnPropTypes.FooterClassName<D>
  /**
   * 格式化显示内容
   */
  formatter?: VxeColumnPropTypes.Formatter<D>
  /**
   * 格式化表头显示内容
   */
  headerFormatter?: VxeColumnPropTypes.HeaderFormatter
  /**
   * 格式化表尾显示内容
   */
  footerFormatter?: VxeColumnPropTypes.FooterFormatter<D>
  /**
   * 显示边距
   */
  padding?: VxeColumnPropTypes.Padding
  /**
   * 项垂直的对齐方式
   */
  verticalAlign?: VxeColumnPropTypes.VerticalAlign
  /**
   * 数据排序，是否允许列排序
   */
  sortable?: VxeColumnPropTypes.Sortable
  /**
   * 数据排序，只对 sortable 有效，指定排序的字段（当值 formatter 格式化后，可以设置该字段，使用值进行排序）
   */
  sortBy?: VxeColumnPropTypes.SortBy<D>
  /**
   * 数据排序，排序的字段类型，比如字符串转数值等
   */
  sortType?: VxeColumnPropTypes.SortType
  /**
   * 数据筛选，配置筛选条件（注：筛选只能用于列表，如果是树结构则过滤根节点）
   */
  filters?: VxeColumnPropTypes.Filters
  /**
   * 数据筛选，只对 filters 有效，筛选是否允许多选
   */
  filterMultiple?: VxeColumnPropTypes.FilterMultiple
  /**
   * 数据筛选，只对 filters 有效，列的筛选方法，该方法的返回值用来决定该行是否显示
   */
  filterMethod?: VxeColumnPropTypes.FilterMethod<D>
  /**
   * 数据筛选，筛选渲染器配置项
   */
  filterRender?: VxeColumnPropTypes.FilterRender
  /**
   * 数据筛选，只对 filters 有效，自定义筛选重置方法
   */
  filterResetMethod?: VxeColumnPropTypes.FilterResetMethod
  /**
   * 数据筛选，只对 filters 有效，自定义筛选复原方法（使用自定义筛选时可能会用到）
   */
  filterRecoverMethod?: VxeColumnPropTypes.FilterRecoverMethod
  /**
   * 显示浮动筛选，在表头下方额外的单元格用来渲染筛选
   */
  floatingFilters?: VxeColumnPropTypes.FloatingFilters
  /**
   * 列的校验规则
   */
  rules?: VxeColumnPropTypes.Rules<D>
  /**
   * 设置为分组节点
   */
  rowGroupNode?: VxeColumnPropTypes.RowGroupNode
  /**
   * 只对 tree-config 配置时有效，指定为树节点
   */
  treeNode?: VxeColumnPropTypes.TreeNode
  /**
   * 用于 row-config.drag，指定列显示拖拽按钮
   */
  dragSort?: VxeColumnPropTypes.DragSort
  /**
   * 设置为行高拖拽
   */
  rowResize?: VxeColumnPropTypes.RowResize
  /**
   * 默认是否显示
   */
  visible?: VxeColumnPropTypes.Visible
  /**
   * 指定聚合函数
   */
  aggFunc?: VxeColumnPropTypes.AggFunc
  /**
   * 自定义表头单元格数据导出方法，返回自定义的标题
   */
  headerExportMethod?: VxeColumnPropTypes.HeaderExportMethod<D>
  /**
   * 自定义单元格数据导出方法，返回自定义的值
   */
  exportMethod?: VxeColumnPropTypes.ExportMethod<D>
  /**
   * 自定义表尾单元格数据导出方法，返回自定义的值
   */
  footerExportMethod?: VxeColumnPropTypes.FooterExportMethod<D>
  /**
   * 已废弃，请使用 title.prefix
   */
  titleHelp?: VxeColumnPropTypes.TitleHelp
  /**
   * 标题前缀图标配置项
   */
  titlePrefix?: VxeColumnPropTypes.TitlePrefix
  /**
   * 标题后缀图标配置项
   */
  titleSuffix?: VxeColumnPropTypes.TitleSuffix
  /**
   * 只对特定功能有效，单元格值类型（例如：导出数据类型设置）
   */
  cellType?: VxeColumnPropTypes.CellType
  /**
   * 默认的渲染器配置项
   */
  cellRender?: VxeColumnPropTypes.CellRender<D>
  /**
   * 可编辑渲染器配置项
   */
  editRender?: VxeColumnPropTypes.EditRender<D>
  /**
   * 内容渲染配置项
   */
  contentRender?: VxeColumnPropTypes.ContentRender
  /**
   * 用于 clip-config.isCopy，重写单元格复制取值的方法，将单元格复制到剪贴板
   */
  copyMethod?: VxeColumnPropTypes.CopyMethod
  /**
   * 用于 clip-config.isCut，重写单元格剪贴值清除的方法，将剪贴单元格的值清除
   */
  cutMethod?: VxeColumnPropTypes.CutMethod
  /**
   * 用于 clip-config.isPaste，重写单元格粘贴赋值的方法，从剪贴板赋值到单元格
   */
  pasteMethod?: VxeColumnPropTypes.PasteMethod
  /**
   * 权限码
   */
  permissionCode?: VxeColumnPropTypes.PermissionCode
  /**
   * 额外的参数（可以用来存放一些私有参数）
   */
  params?: VxeColumnPropTypes.Params
}

export interface ColumnPrivateComputed {}
export interface VxeColumnPrivateComputed extends ColumnPrivateComputed {}

export interface ColumnReactData {}

export interface ColumnMethods {
  dispatchEvent(type: ValueOf<VxeColumnEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeColumnMethods extends ColumnMethods {}

export interface ColumnPrivateMethods {}
export interface VxeColumnPrivateMethods extends ColumnPrivateMethods {}

export type VxeColumnEmits = []

export namespace VxeColumnDefines {
  export interface ColumnEventParams extends VxeComponentEventParams {
    $table: VxeTableConstructor
  }

  export interface CellFormatterParams<D = any> {
    $table: VxeTableConstructor<D> & VxeTablePrivateMethods<D>
    cellValue: any
    column: VxeTableDefines.ColumnInfo
    row: D
  }

  export interface CellCopyParams<D = any> {
    $table: VxeTableConstructor<D> & VxeTablePrivateMethods<D>
    $grid: VxeGridConstructor<D> | null | undefined
    isCut: boolean
    row: D
    column: VxeTableDefines.ColumnInfo
    cellValue: any
  }

  export interface CellCutParams<D = any> {
    $table: VxeTableConstructor<D> & VxeTablePrivateMethods<D>
    $grid: VxeGridConstructor<D> | null | undefined
    row: D
    column: VxeTableDefines.ColumnInfo
    cellValue: any
    clipData: {
      text?: string
      html?: string
    }
  }

  export interface CellPasteParams<D = any> {
    $table: VxeTableConstructor<D> & VxeTablePrivateMethods<D>
    $grid: VxeGridConstructor<D> | null | undefined
    isCut: boolean
    row: D
    column: VxeTableDefines.ColumnInfo
    cellValue: any
    clipData: {
      text?: string
      html?: string
    }
  }
}

export type VxeColumnEventProps = {}

export interface VxeColumnListeners {}

export namespace VxeColumnEvents {}

export namespace VxeColumnSlotTypes {
  export interface FilterSlotParams<D = any> {
    $panel: any
    column: {
      filters: VxeTableDefines.FilterOption[]
    } & VxeTableDefines.ColumnInfo
    columnIndex: number
    $columnIndex: number
    $rowIndex: number
    option: VxeColumnPropTypes.FilterItem
  }
  export interface FloatingFilterSlotParams<D = any> extends VxeTableDefines.CellFloatingFilterParams<D> {}

  export interface EditSlotParams<D = any> extends VxeTableDefines.CellRenderBodyParams<D> {}

  export interface FooterSlotParams<D = any> {
    row: D
    rowIndex: number
    column: VxeTableDefines.ColumnInfo
    columnIndex: number
    _columnIndex: number
    $columnIndex: number
    $rowIndex: number
    items: any[]
    data: D[][]
  }

  export interface HeaderSlotParams<D = any> extends VxeTableDefines.CellRenderHeaderParams<D> {}
  export interface TitleSlotParams<D = any> extends HeaderSlotParams<D> {}
  export interface SortSlotParams<D = any> extends HeaderSlotParams<D> {}

  export interface ContentSlotParams<D = any> extends VxeTableDefines.CellRenderBodyParams<D> {}

  export interface DefaultSlotParams<D = any> extends VxeTableDefines.CellRenderBodyParams<D> {}

  export interface CheckboxSlotParams<D = any> extends DefaultSlotParams<D> {
    checked: boolean
    indeterminate: boolean
    disabled: boolean
  }
  export interface RadioSlotParams<D = any> extends DefaultSlotParams<D> {
    checked: boolean
    disabled: boolean
  }
  export interface IconSlotParams<D = any> extends DefaultSlotParams<D> {}

  export interface ValidSlotParams<D = any> extends DefaultSlotParams<D> {
    rule: VxeTableDefines.ValidatorRule<D>
    content: string
  }
}

export interface VxeColumnSlots<D = any> {
  /**
   * 自定义显示内容模板
   */
  default?: (params: VxeColumnSlotTypes.DefaultSlotParams<D>) => any
  /**
   * 自定义表头内容的模板
   */
  header?: (params: VxeColumnSlotTypes.HeaderSlotParams<D>) => any
  /**
   * 自定义表尾内容的模板（只有传 footerData 才有对应参数 row, rowIndex, $rowIndex）
   */
  footer?: (params: VxeColumnSlotTypes.FooterSlotParams<D>) => any
  /**
   * 只对 type=checkbox,radio 有效，自定义标题模板
   */
  title?: (params: VxeColumnSlotTypes.TitleSlotParams<D>) => any
  /**
   * 只对 sortable 有效，自定义标题模板
   */
  sort?: (params: VxeColumnSlotTypes.SortSlotParams<D>) => any
  /**
   * 只对 type=checkbox 有效，自定义复选框模板
   */
  checkbox?: (params: VxeColumnSlotTypes.CheckboxSlotParams<D>) => any
  /**
   * 只对 type=radio 有效，自定义单选框模板
   */
  radio?: (params: VxeColumnSlotTypes.RadioSlotParams<D>) => any
  /**
   * 只对 type=expand 有效，自定义展开后的内容模板
   */
  content?: (params: VxeColumnSlotTypes.ContentSlotParams<D>) => any
  /**
   * 只对 filter-render 启用时有效，自定义筛选模板
   */
  filter?: (params: VxeColumnSlotTypes.FilterSlotParams<D>) => any
  /**
   * 只对 floating-filters 和 filter-render 启用时有效，自定义浮动筛选模板
   */
  floatingFilter?: (params: VxeColumnSlotTypes.FloatingFilterSlotParams<D>) => any
  'floating-filter'?: (params: VxeColumnSlotTypes.FloatingFilterSlotParams<D>) => any
  /**
   * 只对 edit-render 启用时有效，自定义可编辑组件模板
   */
  edit?: (params: VxeColumnSlotTypes.EditSlotParams<D>) => any
  /**
   * 只对 edit-rules 与 edit-render 启用时有效，自定义校验提示模板
   */
  valid?: (params: VxeColumnSlotTypes.ValidSlotParams<D>) => any
  /**
   * 自定义行拖拽按钮插槽模板
   */
  rowDragIcon?: (params: VxeTableSlotTypes.RowDragIconSlotParams<D>) => any
  /**
   * 自定义行拖拽按钮插槽模板
   */
  'row-drag-icon'?: (params: VxeTableSlotTypes.RowDragIconSlotParams<D>) => any
  /**
   * 自定义列拖拽按钮插槽模板
   */
  columnDragIcon?: (params: VxeTableSlotTypes.ColumnDragIconSlotParams<D>) => any
  /**
   * 自定义列拖拽按钮插槽模板
   */
  'column-drag-icon'?: (params: VxeTableSlotTypes.ColumnDragIconSlotParams<D>) => any
  /**
   * 只对 aggregate-config 开启后有效，自定义分组列内容模板
   */
  groupContent?: (params: VxeTableSlotTypes.ColumnGroupContentSlotParams<D>) => any
  /**
   * 只对 aggregate-config 开启后有效，自定义分组列内容模板
   */
  'group-content'?: (params: VxeTableSlotTypes.ColumnGroupContentSlotParams<D>) => any
  /**
   * 只对 agg-func 开启后有效，自定义分组列聚合数据模板
   */
  groupValues?: (params: VxeTableSlotTypes.ColumnGroupValuesSlotParams<D>) => any
  /**
   * 只对 agg-func 开启后有效，自定义分组列聚合数据模板
   */
  'group-values'?: (params: VxeTableSlotTypes.ColumnGroupValuesSlotParams<D>) => any

  /**
   * 已废弃
   * @deprecated
   */
  icon?: (params: VxeColumnSlotTypes.IconSlotParams<D>) => any
}

export const Column: typeof VxeColumn
export default VxeColumn
