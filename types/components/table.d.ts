import { RenderFunction, SetupContext, Ref, ComputedRef, ComponentPublicInstance, VNode } from 'vue'
import {
  DefineVxeComponentApp,
  DefineVxeComponentOptions,
  DefineVxeComponentInstance,
  VxeComponentBaseOptions,
  VxeComponentEventParams,
  VxeComponentSizeType,
  ValueOf,
  VxeGlobalConfig,
  VxeComponentStyleType,
  VxeComponentSlotType,
  VxeComponentAlignType,
  VxeGlobalRendererOptions,
  VxeComponentIsVScrollbar,
  VxeUseSizeResult,
  VxeUseVScrollbarResult,
  VxeUseInitVScrollbarResult,
  VxeUseInitVScrollbarReactData,
  VxeUseInitVScrollbarInternalData,
  VxeComponentPermissionCodeType
} from '@vxe-ui/core'
import { VxeColumnPropTypes, VxeColumnProps, VxeColumnSlotTypes } from './column'
import { VxeTableExtendCellAreaDefines, VxeTableExtendCellAreaEmits } from './table-plugins'
import { VxeGridConstructor } from './grid'
import { VxeTooltipInstance, VxeTooltipPropTypes } from './tooltip'
import { VxeModalPropTypes } from './modal'
import { VxeDrawerPropTypes } from './drawer'
import { VxeToolbarConstructor, VxeToolbarInstance } from './toolbar'
import { VxeTableCustomPanelConstructor } from './table-module/custom'
import { VxeGanttConstructor, VxeGanttPrivateMethods } from './gantt'
import { VxeGanttViewConstructor, VxeGanttViewInstance, VxeGanttViewPrivateMethods } from './gantt-module/gantt-view'
import { VxeScrollbarPropTypes } from './scrollbar'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeTable: DefineVxeComponentApp<VxeTableProps, VxeTableEventProps, VxeTableSlots, VxeTableMethods>
export type VxeTableComponent = DefineVxeComponentOptions<VxeTableProps, VxeTableEventProps>

export type VxeTableInstance<D = any> = DefineVxeComponentInstance<VxeTableProps<D>, VxeTableConstructor<D>>

export interface VxeTableConstructor<D = any> extends VxeComponentBaseOptions, VxeTableMethods<D> {
  props: VxeTableProps
  context: SetupContext<VxeTableEmits>
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  reactData: TableReactData
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  internalData: TableInternalData
  getRefMaps(): TablePrivateRef
  getComputeMaps(): TablePrivateComputed
  renderVN: RenderFunction

  xeGrid: VxeGridConstructor | null | undefined
  xeGantt: VxeTableDefines.InjectGanttType | null | undefined

  /**
   * @deprecated
   */
  xegrid: VxeGridConstructor | null | undefined
}

export interface TablePrivateRef {
  refElem: Ref<HTMLDivElement>
  refTooltip: Ref<VxeTooltipInstance>
  refValidTooltip: Ref<VxeTooltipInstance>
  refTableFilter: Ref<any>
  refTableCustom: Ref<VxeTableCustomPanelConstructor>
  refTableMenu: Ref<any>
  refTableHeader: Ref<ComponentPublicInstance>
  refTableBody: Ref<ComponentPublicInstance>
  refTableFooter: Ref<ComponentPublicInstance>
  refTableLeftHeader: Ref<ComponentPublicInstance>
  refTableLeftBody: Ref<ComponentPublicInstance>
  refTableLeftFooter: Ref<ComponentPublicInstance>
  refTableRightHeader: Ref<ComponentPublicInstance>
  refTableRightBody: Ref<ComponentPublicInstance>
  refTableRightFooter: Ref<ComponentPublicInstance>
  refLeftContainer: Ref<HTMLDivElement>
  refRightContainer: Ref<HTMLDivElement>
  refColResizeBar: Ref<HTMLDivElement>
  refRowResizeBar: Ref<HTMLDivElement>
  refCustomContainerElem: Ref<HTMLDivElement | undefined>
  refScrollXVirtualElem: Ref<HTMLDivElement | undefined>
  refScrollYVirtualElem: Ref<HTMLDivElement | undefined>
  refScrollXHandleElem: Ref<HTMLDivElement | undefined>
  refScrollYHandleElem: Ref<HTMLDivElement | undefined>
  refScrollXSpaceElem: Ref<HTMLDivElement | undefined>
  refScrollYSpaceElem: Ref<HTMLDivElement | undefined>
}

export interface VxeTablePrivateRef extends TablePrivateRef {}

/**
 * 已废弃，被 VxeTablePropTypes.Row 替换
 * @deprecated
 */
export type VxeTableDataRow = VxeTablePropTypes.Row

export namespace VxeTablePropTypes {
  /**
   * 表格的尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * 唯一标识（被某些特定的功能所依赖）
   */
  export type ID<D = any> = string | ((params: { $table: VxeTableConstructor; $grid: VxeGridConstructor | null | undefined; $gantt: VxeGanttConstructor | null | undefined }) => string | number | null)

  /**
   * 行数据
   */
  export interface Row {
    [key: string]: any
  }

  /**
   * 表格数据
   */
  export type Data<T = Row> = T[]
  /**
   * 表格的高度；支持铺满父容器或者固定高度
   */
  export type Height = number | string
  /**
   * 表格最小高度
   */
  export type MinHeight = number | string
  /**
   * 表格的最大高度
   */
  export type MaxHeight = number | string
  /**
   * 已废弃，被 column-config.resizable 替换
   */
  export type Resizable = boolean
  /**
   * 是否带有斑马纹样式
   */
  export type Stripe = boolean
  /**
   * 是否为圆角边框
   */
  export type Round = boolean
  /**
   * 已废弃，请使用 cell-config.padding
   */
  export type Padding = boolean
  /**
   * 是否带有边框
   */
  export type Border = boolean | 'default' | 'full' | 'outer' | 'inner' | 'none' | ''
  /**
   * 表格是否显示加载中
   */
  export type Loading = boolean
  /**
   * 所有的列对齐方式
   */
  export type Align = VxeComponentAlignType
  /**
   * 所有的表头列的对齐方式
   */
  export type HeaderAlign = Align
  /**
   * 所有的表尾列的对齐方式
   */
  export type FooterAlign = Align
  /**
   * 是否显示表头
   */
  export type ShowHeader = boolean
  /**
   * 已废弃，被 row-config.isCurrent 替换
   */
  export type HighlightCurrentRow = boolean
  /**
   * 已废弃，被 row-config.isHover 替换
   */
  export type HighlightHoverRow = boolean
  /**
   * 已废弃，被 column-config.isCurrent 替换
   */
  export type HighlightCurrentColumn = boolean
  /**
   * 已废弃，被 column-config.isHover 替换
   */
  export type HighlightHoverColumn = boolean
  /**
   * 已废弃，是否高亮当前单元格
   * @deprecated
   */
  export type HighlightCell = boolean
  /**
   * 是否显示表尾
   */
  export type ShowFooter = boolean
  /**
   * 表尾数据
   */
  export type FooterData = Record<string, any>[]

  /**
   * 不建议使用，表尾的数据获取方法，返回一个二维数组
   */
  export type FooterMethod<D = any> = (params: { $table: VxeTableConstructor<D>; $grid: VxeGridConstructor<D> | null | undefined; $gantt: VxeGanttConstructor<D> | null | undefined; columns: VxeTableDefines.ColumnInfo[]; data: D[] }) => Array<string | number | null>[] | any[]

  /**
   * 给行附加 className
   */
  export type RowClassName<D = VxeTablePropTypes.Row> = string | ((params: { $table: VxeTableConstructor<D>; row: D; rowIndex: number; $rowIndex: number; _rowIndex: number }) => void | null | string | { [key: string]: boolean | null | undefined })

  /**
   * 给单元格附加 className
   */
  export type CellClassName<D = VxeTablePropTypes.Row> =
    | string
    | ((params: { $table: VxeTableConstructor<D>; row: D; rowIndex: number; $rowIndex: number; _rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number; $columnIndex: number; _columnIndex: number }) => void | null | string | { [key: string]: boolean | null | undefined })

  /**
   * 给表头的行附加 className
   */
  export type HeaderRowClassName<D = VxeTablePropTypes.Row> = string | ((params: { $table: VxeTableConstructor<D>; $rowIndex: number; fixed: VxeColumnPropTypes.Fixed; type: string }) => void | null | string | { [key: string]: boolean | null | undefined })

  /**
   * 给表头的单元格附加 className
   */
  export type HeaderCellClassName<D = VxeTablePropTypes.Row> =
    | string
    | ((params: { $table: VxeTableConstructor<D>; $rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number; $columnIndex: number; _columnIndex: number; fixed: VxeColumnPropTypes.Fixed; type: string }) => void | null | string | { [key: string]: boolean | null | undefined })

  /**
   * 给表尾的行附加 className
   */
  export type FooterRowClassName<D = VxeTablePropTypes.Row> = string | ((params: { $table: VxeTableConstructor<D>; row: D; $rowIndex: number; _rowIndex: number; fixed: VxeColumnPropTypes.Fixed; type: string }) => void | null | string | { [key: string]: boolean | null | undefined })

  /**
   * 给表尾的单元格附加 className
   */
  export type FooterCellClassName<D = VxeTablePropTypes.Row> =
    | string
    | ((params: { $table: VxeTableConstructor<D>; row: D; $rowIndex: number; _rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number; $columnIndex: number; _columnIndex: number }) => void | null | string | { [key: string]: boolean | null | undefined })

  /**
   * 不建议使用，给单元格附加样式
   */
  export type CellStyle<D = VxeTablePropTypes.Row> =
    | Partial<CSSStyleDeclaration>
    | ((params: { row: D; rowIndex: number; $rowIndex: number; _rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number; $columnIndex: number; _columnIndex: number }) => void | null | Partial<CSSStyleDeclaration> | VxeComponentStyleType)

  /**
   * 不建议使用，给表头单元格附加样式
   */
  export type HeaderCellStyle<D = VxeTablePropTypes.Row> = Partial<CSSStyleDeclaration> | ((params: { $table: VxeTableConstructor<D>; $rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number; _columnIndex: number }) => void | null | Partial<CSSStyleDeclaration> | VxeComponentStyleType)

  /**
   * 不建议使用，给表尾单元格附加样式
   */
  export type FooterCellStyle<D = any> = VxeComponentStyleType | ((params: { $table: VxeTableConstructor<D>; row: D; $rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number; $columnIndex: number; _columnIndex: number }) => void | null | Partial<CSSStyleDeclaration> | VxeComponentStyleType)

  /**
   * 不建议使用，给行附加样式，也可以是函数
   */
  export type RowStyle<D = VxeTablePropTypes.Row> = Partial<CSSStyleDeclaration> | ((params: { $table: VxeTableConstructor<D>; row: D; rowIndex: number; $rowIndex: number; _rowIndex: number }) => void | null | Partial<CSSStyleDeclaration> | VxeComponentStyleType)

  /**
   * 不建议使用，给表头行附加样式
   */
  export type HeaderRowStyle<D = VxeTablePropTypes.Row> = Partial<CSSStyleDeclaration> | ((params: { $table: VxeTableConstructor<D>; $rowIndex: number; fixed: VxeColumnPropTypes.Fixed; type: string }) => void | null | Partial<CSSStyleDeclaration> | VxeComponentStyleType)

  /**
   * 不建议使用，给表尾行附加样式
   */
  export type FooterRowStyle<D = any> = Partial<CSSStyleDeclaration> | ((params: { $table: VxeTableConstructor<D>; row: D; $rowIndex: number; _rowIndex: number; fixed: VxeColumnPropTypes.Fixed; type: string }) => void | null | Partial<CSSStyleDeclaration> | VxeComponentStyleType)

  /**
   * 用于分组表头，显示为自定义列头，配合 mergeHeaderCells 灵活实现自定义合并
   */
  export type ShowCustomHeader = boolean

  /**
   * 临时合并指定的表头单元格
   */
  export type MergeHeaderCells = VxeTableDefines.MergeOptions[]
  /**
   * 临时合并指定的单元格 (不能用于展开行，不建议用于固定列、树形结构)
   */
  export type MergeCells<D = VxeTablePropTypes.Row> = VxeTableDefines.MergeOptions<D>[]
  /**
   * 临时合并指定的表尾单元格
   */
  export type MergeFooterCells<D = any> = VxeTableDefines.MergeOptions<D>[]

  /**
   * @deprecated
   */
  export type MergeCell<D = VxeTablePropTypes.Row> = VxeTableDefines.MergeOptions<D>
  /**
   * @deprecated
   */
  export type MergeFooterItem<D = any> = VxeTableDefines.MergeOptions<D>
  /**
   * 临时合并表尾 (不能用于展开行，不建议用于固定列、树形结构)
   */
  export type MergeFooterItems<D = any> = VxeTableDefines.MergeOptions<D>[]

  /**
   * 不建议使用，自定义当前合并函数，该函数只用于合并已渲染的单元格，返回计算后的值（如果是虚拟滚动、展开行，不建议用于固定列、树形结构的场景，不能同时跨行与跨列）
   */
  export type SpanMethod<D = VxeTablePropTypes.Row> = (params: {
    $table: VxeTableConstructor<D>
    column: VxeTableDefines.ColumnInfo
    columnIndex: number
    $columnIndex: number
    row: D
    rowIndex: number
    $rowIndex: number
    _rowIndex: number
    isHidden: boolean
    fixed: VxeColumnPropTypes.Fixed
    type: string
    visibleData: D[]
  }) => void | { rowspan: number; colspan: number }

  /**
   * 不建议使用，表尾合并行或列，该函数只用于合并已渲染的单元格，返回计算后的值 （如果是虚拟滚动、展开行，不建议用于固定列、树形结构的场景，不能同时跨行与跨列）
   */
  export type FooterSpanMethod<D = any> = (params: { $table: VxeTableConstructor<D>; column: VxeTableDefines.ColumnInfo; columnIndex: number; _columnIndex: number; $columnIndex: number; row: D; $rowIndex: number; _rowIndex: number; items: any[]; data: D[][] }) => void | { rowspan: number; colspan: number }

  /**
   * 设置所有内容过长时显示为省略号（如果是固定列建议设置该值，提升渲染速度）
   */
  export type ShowOverflow = boolean | 'ellipsis' | 'title' | 'tooltip' | '' | null
  /**
   * 设置表头所有内容过长时显示为省略号
   */
  export type ShowHeaderOverflow = ShowOverflow
  /**
   * 设置表尾所有内容过长时显示为省略号
   */
  export type ShowFooterOverflow = ShowOverflow
  /**
   * 已废弃，被 column-config.useKey 替换
   */
  export type ColumnKey = boolean
  /**
   * 已废弃，被 row-config.useKey 替换
   */
  export type RowKey = boolean
  /**
   * 已废弃，被 row-config.keyField 替换
   */
  export type RowId = string
  /**
   * 保持原始值的状态，被某些功能所依赖，比如编辑状态、还原数据等（开启后影响性能，具体取决于数据量）
   */
  export type KeepSource = boolean
  /**
   * 自动监听父元素的变化去重新调用 recalculate  方法计算样式（对于父元素可能存在动态变化、显示隐藏的容器中、列宽异常等场景中的可能会用到）
   */
  export type AutoResize = boolean
  /**
   * 自动跟随某个属性的变化去重新计算样式，和手动调用 recalculate 方法是一样的效果（对于通过某个属性来控制显示/隐藏切换时可能会用到）
   */
  export type SyncResize = boolean | string | number

  /**
   * 不建议使用，响应式布局配置项
   */
  export interface ResizeConfig {
    /**
     * 不建议使用，只对 auto-resize 有效，刷新延时，当父容器发生变化时，至少多少毫秒刷新布局
     */
    refreshDelay?: number
  }
  /**
   * 响应式布局配置项
   */
  export interface ResizeOpts extends ResizeConfig {}

  /**
   * 列配置信息
   */
  export interface ColumnConfig<D = any> {
    /**
     * 是否需要为每一列的 VNode 设置 key 属性
     */
    useKey?: boolean
    /**
     * 当鼠标点击列头时，是否要高亮当前列
     */
    isCurrent?: boolean
    /**
     * 当鼠标移到列头时，是否要高亮当前头
     */
    isHover?: boolean
    /**
     * 已废弃，请使用 current-column-config.beforeSelectMethod
     */
    currentMethod?(params: { column: VxeTableDefines.ColumnInfo }): boolean
    /**
     * 已废弃，被 column-config.resizable 替换
     */
    resizable?: VxeColumnPropTypes.Resizable
    /**
     * 每一列的宽度，如果为 auto 则根据内容自适应宽度
     */
    width?: VxeColumnPropTypes.Width
    /**
     * 每一列的最小宽度
     */
    minWidth?: VxeColumnPropTypes.MinWidth
    /**
     * 每一列的最大宽度
     */
    maxWidth?: VxeColumnPropTypes.MaxWidth
    /**
     * 用于 column.width=auto,column.min-width=auto 自适应单元格宽度参数
     */
    autoOptions?: {
      /**
       * 是否启用自适应表头单元格宽度
       */
      isCalcHeader?: boolean
      /**
       * 是否启用自适应表体单元格宽度
       */
      isCalcBody?: boolean
      /**
       * 是否启用自适应表尾单元格宽度
       */
      isCalcFooter?: boolean
    }
    /**
     * 冻结列允许设置的最大数量（如果是分组，则一个分组算一个）
     */
    maxFixedSize?: number
    /**
     * 启用列拖拽调整顺序
     */
    drag?: boolean
    /**
     * 每一列的自定义表头单元格数据导出方法，返回自定义的标题
     */
    headerExportMethod?: VxeColumnPropTypes.HeaderExportMethod<any>
    /**
     * 每一列的自定义单元格数据导出方法，返回自定义的值
     */
    exportMethod?: VxeColumnPropTypes.ExportMethod<any>
    /**
     * 每一列的自定义表尾单元格数据导出方法，返回自定义的值
     */
    footerExportMethod?: VxeColumnPropTypes.FooterExportMethod<any>
  }
  /**
   * 列配置项
   */
  export interface ColumnOpts<D = any> extends ColumnConfig<D> {}

  /**
   * 行配置信息
   */
  export interface RowConfig<D = any> {
    /**
     * 是否需要为每一行的 VNode 设置 key 属性
     */
    useKey?: boolean
    /**
     * 自定义行数据唯一主键的字段名（默认自动生成）
     */
    keyField?: string
    /**
     * 自定义行主键生成的方法
     */
    createKeyMethod?(params: { row: D; keyField: string }): string | number
    /**
     * 当鼠标点击行时，是否要高亮当前行
     */
    isCurrent?: boolean
    /**
     * 当鼠标点击的行存在合并时，是否合并高亮显示
     */
    isMergeCurrent?: boolean
    /**
     * 已废弃，请使用 current-row-config.beforeSelectMethod
     */
    currentMethod?(params: { row: D }): boolean
    /**
     * 当鼠标移到行时，是否要高亮当前行
     */
    isHover?: boolean
    /**
     * 当鼠标移到行存在合并时，是否合并高亮显示
     */
    isMergeHover?: boolean
    /**
     * 已废弃，被 column-config.resizable 替换
     */
    resizable?: boolean
    /**
     * 表格的高度；支持铺满父容器或者固定高度
     */
    height?: number
    /**
     * 启用行拖拽调整顺序
     */
    drag?: boolean
  }
  /**
   * 行配置项
   */
  export interface RowOpts<D = any> extends RowConfig<D> {}

  /**
   * 数据聚合配置项
   */
  export interface AggregateConfig<D = any> {
    /**
     * 分组列展示方式
     */
    mode?: 'column' | 'combined' | 'default' | '' | null
    /**
     * 显示位置
     */
    placement?: 'left' | 'right' | 'top' | 'bottom' | 'default' | '' | null
    /**
     * 用于 mode=combined 有效，分组字段合并内容的分隔符
     */
    separator?: string
    /**
     * 按指定字段对数据进行分组
     */
    groupFields?: string[]
    /**
     * 已废弃，请使用 cell-config.padding
     */
    padding?: boolean
    /**
     * 对于同一级的节点，每次只能展开一个
     */
    accordion?: boolean
    /**
     * 分组节点的字段名
     */
    rowField?: string
    /**
     * 分组父节点的字段名
     */
    parentField?: string
    /**
     * 分组子节点的字段名
     */
    childrenField?: string
    /**
     * 分组子节点映射的字段名
     */
    mapChildrenField?: string
    /**
     * 默认展开所有分组行（只会在初始化时被触发一次）
     */
    expandAll?: boolean
    /**
     * 默认展开指定分组行（只会在初始化时被触发一次，需要有 row-config.keyField）
     */
    expandGroupFields?: string[]
    /**
     * 分组节点的缩进
     */
    indent?: number
    /**
     * 触发方式
     */
    trigger?: 'default' | 'row' | 'cell' | 'manual' | '' | null
    /**
     * 是否显示展开图标按钮
     */
    showIcon?: boolean
    /**
     * 自定义展开后显示的图标
     */
    iconOpen?: string
    /**
     * 自定义收起后显示的图标
     */
    iconClose?: string
    /**
     * 是否显示分组的统计
     */
    showTotal?: boolean
    /**
     * 是否显示聚合函数的列标题
     */
    showAggFuncTitle?: boolean
    /**
     * 聚合函数默认值初始化的方法，当聚合列被创建时会执行一次
     */
    initialAggFuncMethod?: (params: { $table: VxeTableConstructor<D>; column: VxeTableDefines.ColumnInfo }) => VxeTableDefines.AggFuncType
    /**
     * 数据分组允许设置的最大数量
     */
    maxGroupSize?: number
    /**
     * 指定哪些列允许拖拽到分组
     */
    includeGroupFields?: string[]
    /**
     * 排除哪些列允许拖拽到分组
     */
    excludeGroupFields?: string[]
    /**
     * 指定哪些列允许拖拽到值
     */
    includeValuesFields?: string[]
    /**
     * 排除哪些列允许拖拽到值
     */
    excludeValuesFields?: string[]
    /**
     * 自定义列聚合数据的计算方法
     */
    calcValuesMethod?: (params: { $table: VxeTableConstructor<D>; groupField: VxeColumnPropTypes.Field; groupColumn: VxeTableDefines.ColumnInfo; column: VxeTableDefines.ColumnInfo; groupValue: any; childCount: number; children: D[]; aggValue: number }) => number
    /**
     * 自定义列聚合数据的格式化方法，可以对 calcValuesMethod 的计算结果进行格式化显示
     */
    formatValuesMethod?: (params: { $table: VxeTableConstructor<D>; groupField: VxeColumnPropTypes.Field; groupColumn: VxeTableDefines.ColumnInfo; column: VxeTableDefines.ColumnInfo; groupValue: any; childCount: number; children: D[]; aggValue: number }) => number | string
    /**
     * 自定义分组的统计的方法
     */
    totalMethod?: (params: { $table: VxeTableConstructor<D>; groupField: VxeColumnPropTypes.Field; groupColumn: VxeTableDefines.ColumnInfo; column: VxeTableDefines.ColumnInfo; groupValue: any; childCount: number; children: D[] }) => number | string
    /**
     * 自定义分组单元格展示内容
     */
    contentMethod?: (params: { $table: VxeTableConstructor<D>; groupField: VxeColumnPropTypes.Field; groupColumn: VxeTableDefines.ColumnInfo; column: VxeTableDefines.ColumnInfo; groupValue: any }) => number | string

    /**
     * 已废弃，请使用 column.aggFunc
     * @deprecated
     */
    countFields?: string[]
    /**
     * 自定义数据聚合的方法
     */
    aggregateMethod?: (params: { $table: VxeTableConstructor<D>; groupField: VxeColumnPropTypes.Field; groupColumn: VxeTableDefines.ColumnInfo; column: VxeTableDefines.ColumnInfo; groupValue: any; childCount: number; aggValue: any; children: D[] }) => number
    /**
     * 已废弃，请使用 calcValuesMethod
     * @deprecated
     */
    countMethod?: (params: { $table: VxeTableConstructor<D>; groupField: VxeColumnPropTypes.Field; groupColumn: VxeTableDefines.ColumnInfo; column: VxeTableDefines.ColumnInfo; groupValue: any; childCount: number; children: D[] }) => number
  }

  /**
   * 聚合函数计算精度配置项
   */
  export interface AggregateAccuracyConfig<D = any> {
    [key: string]: VxeTableDefines.AggregateAccuracyObj<D>
  }

  /**
   * 已废弃，请使用 aggregate-config
   */
  export interface RowGroupConfig<D = any> extends AggregateConfig<D> {}

  /**
   * 当前行配置信息
   */
  export interface CurrentRowConfig<D = any> {
    /**
     * 触发方式
     */
    trigger?: 'default' | 'row' | 'manual' | '' | null
    /**
     * 严格模式，选中后不能取消
     */
    strict?: boolean
    /**
     * 只对 mouse-config.selected 启用有效，是否跟随单元格选中而移动高亮行
     */
    isFollowSelected?: boolean
    /**
     * 是否允许选中当前行的方法，该方法的返回值用来决定这一行是否可以选中
     */
    beforeSelectMethod?(params: { $table: VxeTableConstructor<D>; row: D; selected: boolean }): boolean
  }

  /**
   * 当前列配置信息
   */
  export interface CurrentColumnConfig<D = any> {
    /**
     * 触发方式
     */
    trigger?: 'default' | 'header' | 'cell' | 'manual' | '' | null
    /**
     * 严格模式，选中后不能取消
     */
    strict?: boolean
    /**
     * 只对 mouse-config.selected 启用有效，是否跟随单元格选中而移动高亮列
     */
    isFollowSelected?: boolean
    /**
     * 是否允许选中当前列的方法，该方法的返回值用来决定这一列是否可以选中
     */
    beforeSelectMethod?(params: { $table: VxeTableConstructor<D>; column: VxeTableDefines.ColumnInfo; selected: boolean }): boolean
  }

  /**
   * 单元格配置项
   */
  export interface CellConfig<D = any> {
    /**
     * 表格的高度；支持铺满父容器或者固定高度
     */
    height?: number
    /**
     * 表格最小高度
     */
    minHeight?: number
    /**
     * 表格的最大高度
     */
    maxHeight?: number
    /**
     * 已废弃，请使用 cell-config.padding
     */
    padding?: VxeColumnPropTypes.Padding
    /**
     * 垂直居中
     */
    verticalAlign?: VxeColumnPropTypes.VerticalAlign
  }

  /**
   * 表头单元格配置项
   */
  export interface HeaderCellConfig<D = any> {
    /**
     * 表格的高度；支持铺满父容器或者固定高度
     */
    height?: number | 'unset'
    /**
     * 已废弃，请使用 cell-config.padding
     */
    padding?: VxeColumnPropTypes.Padding
  }

  /**
   * 表尾单元格配置项
   */
  export interface FooterCellConfig<D = any> {
    /**
     * 表格的高度；支持铺满父容器或者固定高度
     */
    height?: number | 'unset'
    /**
     * 已废弃，请使用 cell-config.padding
     */
    padding?: VxeColumnPropTypes.Padding
  }

  /**
   * 已废弃，被 row-drag-config 替换
   */
  export interface DragConfig<D = any> {
    /**
     * 自定义图标
     * @deprecated
     */
    rowIcon?: string
    /**
     * 已废弃，被 row-drag-config.show-icon 替换
     */
    showRowIcon?: boolean
    /**
     * 已废弃，被 row-drag-config.disabled-method 替换
     */
    rowDisabledMethod?(params: { row: D; column: VxeTableDefines.ColumnInfo }): boolean
    /**
     * 已废弃，被 row-drag-config.visible-method 替换
     */
    rowVisibleMethod?(params: { row: D; column: VxeTableDefines.ColumnInfo }): boolean
    /**
     * 自定义提示内容
     * @deprecated
     */
    rowTooltipMethod?(params: { row: D }): string | number | null
    /**
     * 已废弃，被 row-drag-config.drag-start-method 替换
     */
    dragStartMethod?(params: VxeTableDefines.RowDragstartEventParams<D>): boolean
    /**
     * 已废弃，被 row-drag-config.drag-end-method 替换
     */
    dragEndMethod?(params: Omit<VxeTableDefines.RowDragendEventParams<D>, '_index'>): Promise<boolean> | boolean
    /**
     * 自定义插槽模板
     * @deprecated
     */
    slots?: {
      rowTip?: string | ((params: VxeTableDefines.RowDragSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
    }
  }

  /**
   * 行拖拽配置项
   */
  export interface RowDragConfig<D = any> {
    /**
     * 自定义图标
     */
    icon?: string
    /**
     * 显示触发按钮图标
     */
    showIcon?: boolean
    /**
     * 显示拖拽提示，拖拽过程中显示信息
     */
    showDragTip?: boolean
    /**
     * 触发方式，支持默认default、单元格cell、行row
     */
    trigger?: 'default' | 'cell' | 'row' | '' | null
    /**
     * 只对 tree-config 启用有效，是否允许同级行拖拽，用于树结构，启用后允许同层级之间进行拖拽
     */
    isPeerDrag?: boolean
    /**
     * 只对 tree-config 启用有效，是否跨节点拖拽，用于树结构，启用后允许跨级拖拽到其他的节点的子节点，除自身相邻节点之外
     */
    isCrossDrag?: boolean
    /**
     * 只对 tree-config 启用有效，是否允许拖拽成目标节点的子级
     */
    isToChildDrag?: boolean
    /**
     * 只对 tree-config 启用有效，是否允许将自己拖拽到子孙节点中
     */
    isSelfToChildDrag?: boolean
    /**
     * 用于 isToChildDrag 启用有效，只对 tree-config 和 tree-config.lazy 启用有效，是否在拖拽到未展开的懒加载树节点时，自动触发加载子级并将当前数据插入子级；如果已设置 isAutoExpandToChild 则该属性会被忽略
     */
    isAutoLazyLoadToChild?: boolean
    /**
     * 用于 isToChildDrag 启用有效，是否在拖拽成子级时自动展开目标节点
     */
    isAutoExpandToChild?: boolean
    /**
     * 是否允许在不同表格之间进行拖拽
     */
    isCrossTableDrag?: boolean
    /**
     * 是否显示拖拽辅助状态显示
     */
    showGuidesStatus?: boolean
    /**
     * 是否显示拖拽动画
     */
    animation?: boolean
    /**
     * 是否禁用拖拽按钮，该返回值决定是否为拖拽按钮禁用状态
     */
    disabledMethod?(params: { $table: VxeTableConstructor<D>; row: D; column: VxeTableDefines.ColumnInfo }): boolean
    /**
     * 是否显示拖拽按钮，该返回值决定该行是否显示拖拽按钮
     */
    visibleMethod?(params: { $table: VxeTableConstructor<D>; row: D; column: VxeTableDefines.ColumnInfo }): boolean
    /**
     * 自定义提示内容
     */
    tooltipMethod?(params: { $table: VxeTableConstructor<D>; row: D }): string | number | null
    /**
     * 拖拽开始时，可以通过返回值是否允许拖拽
     */
    dragStartMethod?(params: VxeTableDefines.RowDragstartEventParams<D>): boolean
    /**
     * 拖拽结束时，可以通过返回值是否插入目标位置
     */
    dragEndMethod?(params: Omit<VxeTableDefines.RowDragendEventParams<D>, '_index'>): Promise<boolean> | boolean
    /**
     * 用于 isToChildDrag，在拖拽完成后，该方法的返回值用于决定是否拖拽成子级
     */
    dragToChildMethod?(params: Omit<VxeTableDefines.RowDragToChildMethod<D>, '_index'>): boolean
    /**
     * 自定义插槽模板
     */
    slots?: {
      tip?: string | ((params: VxeTableDefines.RowDragSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
    }
  }

  /**
   * 列拖拽配置项
   */
  export interface ColumnDragConfig<D = any> {
    /**
     * 自定义图标
     */
    icon?: string
    /**
     * 显示触发按钮图标
     */
    showIcon?: boolean
    /**
     * 显示拖拽提示，拖拽过程中显示信息
     */
    showDragTip?: boolean
    /**
     * 触发方式，支持默认default、单元格cell
     */
    trigger?: 'default' | 'cell' | '' | null
    /**
     * 用于分组表头，是否允许同级列拖拽，启用后允许同层级列之间进行拖拽
     */
    isPeerDrag?: boolean
    /**
     * 用于分组表头，是否跨级拖拽，启用后允许跨级拖拽到其他的分组中，除自身相邻列之外
     */
    isCrossDrag?: boolean
    /**
     * 是否允许拖拽成目标列的子级
     */
    isToChildDrag?: boolean
    /**
     * 用于分组表头，是否允许将自己拖拽到子孙列中
     */
    isSelfToChildDrag?: boolean
    /**
     * 是否显示拖拽辅助状态显示
     */
    showGuidesStatus?: boolean
    /**
     * 是否显示拖拽动画
     */
    animation?: boolean
    /**
     * 是否禁用拖拽按钮，该返回值决定是否为拖拽按钮禁用状态
     */
    disabledMethod?(params: { $table: VxeTableConstructor<D>; column: VxeTableDefines.ColumnInfo }): boolean
    /**
     * 是否显示拖拽按钮，该返回值决定该行是否显示拖拽按钮
     */
    visibleMethod?(params: { $table: VxeTableConstructor<D>; column: VxeTableDefines.ColumnInfo }): boolean
    /**
     * 自定义提示内容
     */
    tooltipMethod?(params: { $table: VxeTableConstructor<D>; column: VxeTableDefines.ColumnInfo }): string | number | null
    /**
     * 拖拽开始时，可以通过返回值是否允许拖拽
     */
    dragStartMethod?(params: VxeTableDefines.ColumnDragstartEventParams<D>): boolean
    /**
     * 拖拽结束时，可以通过返回值是否插入目标位置
     */
    dragEndMethod?(params: Omit<VxeTableDefines.ColumnDragendEventParams<D>, '_index'>): Promise<boolean> | boolean
    /**
     * 用于 isToChildDrag，在拖拽完成后，该方法的返回值用于决定是否拖拽成子级
     */
    dragToChildMethod?(params: Omit<VxeTableDefines.ColumnDragToChildMethod<D>, '_index'>): boolean
    /**
     * 自定义插槽模板
     */
    slots?: {
      tip?: string | ((params: VxeTableDefines.ColumnDragSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
    }
  }

  /**
   * 个性化信息配置项
   */
  export interface CustomConfig<D = VxeTablePropTypes.Row> {
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 是否启用 localStorage 本地保存，会将列操作状态保留在本地（需要有 id）
     */
    storage?: boolean | VxeTableDefines.VxeTableCustomStorageObj
    /**
     * 只对 storage 有效，本地保存支持 indexedDB 和 localStorage，如果设置为 indexedDB，当运行环境不支持 indexedDB 时会自动降为 localStorage 模式
     */
    storeDriver?: 'indexedDB' | 'localStorage'
    /**
     * 只对 storage 有效，缓存项的配置
     */
    storeOptions?: VxeTableDefines.VxeTableCustomStorageObj
    /**
     * 只对 storage 有效，用于重写默认的恢复自定义配置逻辑，比如需要将服务器保持的个性化信息恢复到本地时可能会用到
     */
    restoreStore?(params: { $table: VxeTableConstructor<D>; id: string; type: 'restore'; storeData: VxeTableDefines.CustomStoreData }): VxeTableDefines.CustomStoreData | Promise<VxeTableDefines.CustomStoreData>
    /**
     * 只对 storage 有效，重写默认的保存方法，比如需要将个性化列信息保持到服务器时可能会用到
     */
    updateStore?(params: { $table: VxeTableConstructor<D>; id: string; type: VxeTableDefines.CustomEventType; storeData: VxeTableDefines.CustomStoreData }): Promise<any>
    /**
     * 操作模式，simple简化模式；popup 弹窗模式（只对 trigger=click 有效）
     */
    mode?: 'default' | 'modal' | 'drawer' | 'simple' | 'popup' | '' | null
    /**
     * 只对 mode=popup 有效，设置弹窗的参数
     */
    modalOptions?: {
      /**
       * 标题
       */
      title?: VxeModalPropTypes.Title
      /**
       * 给弹窗添加 class
       */
      className?: VxeModalPropTypes.ClassName
      /**
       * 宽度
       */
      width?: VxeModalPropTypes.Width
      /**
       * 表格的高度；支持铺满父容器或者固定高度
       */
      height?: VxeModalPropTypes.Height
      /**
       * 最小宽度
       */
      minWidth?: VxeModalPropTypes.MinWidth
      /**
       * 表格最小高度
       */
      minHeight?: VxeModalPropTypes.MinHeight
      /**
       * 是否显示遮罩层
       */
      mask?: VxeModalPropTypes.Mask
      /**
       * 是否锁住页面，不允许窗口之外的任何操作
       */
      lockView?: VxeModalPropTypes.LockView
      fullscreen?: VxeModalPropTypes.Fullscreen
      remember?: VxeModalPropTypes.Remember
      /**
       * 是否允许按 Esc 键关闭窗口
       */
      escClosable?: VxeModalPropTypes.EscClosable
      /**
       * 是否允许点击遮罩层关闭窗口
       */
      maskClosable?: VxeModalPropTypes.MaskClosable
      position?: VxeModalPropTypes.Position
      /**
       * 不建议使用，被 show-maximize 和 show-minimize 替换
       */
      showZoom?: VxeModalPropTypes.ShowZoom
      /**
       * 是否显示最大化按钮
       */
      showMaximize?: VxeModalPropTypes.ShowMaximize
      /**
       * 是否显示最小化按钮
       */
      showMinimize?: VxeModalPropTypes.ShowMinimize
      /**
       * 是否允许窗口边缘拖动调整窗口大小
       */
      resize?: VxeModalPropTypes.Resize
      destroyOnClose?: VxeModalPropTypes.DestroyOnClose
      /**
       * 是否显示表尾
       */
      showFooter?: VxeModalPropTypes.ShowFooter
      /**
       * 是否将弹框容器插入于 body 内
       */
      transfer?: VxeModalPropTypes.Transfer
      appendTo?: VxeModalPropTypes.AppendTo
    }
    /**
     * 抽屉配置项
     */
    drawerOptions?: {
      /**
       * 抽屉标题
       */
      title?: VxeDrawerPropTypes.Title
      /**
       * 设置抽屉的 className
       */
      className?: VxeDrawerPropTypes.ClassName
      /**
       * 抽屉的宽度
       */
      width?: VxeDrawerPropTypes.Width
      /**
       * 表格的高度；支持铺满父容器或者固定高度
       */
      height?: VxeDrawerPropTypes.Height
      minWidth?: VxeDrawerPropTypes.MinWidth
      /**
       * 表格最小高度
       */
      minHeight?: VxeDrawerPropTypes.MinHeight
      /**
       * 是否显示遮罩层
       */
      mask?: VxeDrawerPropTypes.Mask
      /**
       * 是否锁住页面，不允许抽屉之外的任何操作
       */
      lockView?: VxeDrawerPropTypes.LockView
      /**
       * 是否允许通过 Esc 按键关闭窗口
       */
      escClosable?: VxeDrawerPropTypes.EscClosable
      /**
       * 是否允许点击遮罩层关闭窗口
       */
      maskClosable?: VxeDrawerPropTypes.MaskClosable
      position?: VxeDrawerPropTypes.Position
      /**
       * 是否允许调整抽屉大小
       */
      resize?: VxeDrawerPropTypes.Resize
      destroyOnClose?: VxeDrawerPropTypes.DestroyOnClose
      /**
       * 是否显示表尾
       */
      showFooter?: VxeDrawerPropTypes.ShowFooter
      /**
       * 是否将弹框容器插入于 body 内
       */
      transfer?: VxeDrawerPropTypes.Transfer
      appendTo?: VxeDrawerPropTypes.AppendTo
    }
    /**
     * 默认模式配置项
     */
    popupOptions?: {
      /**
       * 弹出层展示模式，支持auto(自适应表格高度)、inside(最大为表格高度)、outside（允许超过表格高度显示）
       */
      mode?: 'inside' | 'outside' | 'auto' | '' | null
      /**
       * 宽度
       */
      width?: number | string
      /**
       * 最小宽度
       */
      minWidth?: number | string
      /**
       * 最大宽度
       */
      maxWidth?: number | string
      /**
       * 表格的最大高度
       */
      maxHeight?: number | string
      /**
       * 是否将弹框容器插入于 body 内（对于嵌入到表格或者弹窗中被遮挡时需要设置为 true）
       */
      transfer?: boolean
    }
    /**
     * 不建议使用，触发方式
     */
    trigger?: 'manual' | 'hover' | 'click' | '' | null
    /**
     * 是否实时同步操作
     */
    immediate?: boolean
    /**
     * 设置自定义弹窗面板的位置
     */
    placement?: 'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
    /**
     * 个性化列是否允许选中的方法，该方法的返回值用来决定这一列的 checkbox 是否可以选中
     */
    checkMethod?(params: { $table: VxeTableConstructor<D>; column: VxeTableDefines.ColumnInfo }): boolean
    /**
     * 个性化列是否的方法，该方法的返回值用来决定这一列是否显示
     */
    visibleMethod?(params: { $table: VxeTableConstructor<D>; column: VxeTableDefines.ColumnInfo }): boolean
    /**
     * 是否允许设置分页设置
     */
    allowPager?: boolean
    /**
     * 是否允许个性化列显示与隐藏
     */
    allowVisible?: boolean
    /**
     * 是否允许自定义列对齐方式
     */
    allowAlign?: boolean
    /**
     * 是否允许自定义表头列对齐方式
     */
    allowHeaderAlign?: boolean
    /**
     * 是否允许自定义表尾列对齐方式
     */
    allowFooterAlign?: boolean
    /**
     * 是否允许自定义冻结列
     */
    allowFixed?: boolean
    /**
     * 是否允许自定义排序
     */
    allowSort?: boolean
    /**
     * 是否允许自定义调整列宽
     */
    allowResizable?: boolean
    /**
     * 允许自定义聚合分组配置
     */
    allowGroup?: boolean
    /**
     * 允许自定义聚合函数配置
     */
    allowValues?: boolean
    /**
     * 允许自定义聚合函数小数精度配置
     */
    allowValueDigits?: boolean
    /**
     * 允许自定义聚合函数格式化配置
     */
    allowValueFormat?: boolean
    /**
     * 当拖拽数据分组或聚合列时，自动更新列可视状态
     */
    autoAggGroupValues?: boolean
    /**
     * 是否显示排序拖拽按钮
     */
    showSortDragButton?: boolean
    /**
     * 是否显示上移/下移排序按钮
     */
    showSortMoveButton?: boolean
    /**
     * 是否显示置顶/置尾排序按钮
     */
    showSortPutButton?: boolean
    /**
     * 是否显示表尾
     */
    showFooter?: boolean
    /**
     * 自定义图标
     */
    icon?: string
    /**
     * 重置按钮的文本内容
     */
    resetButtonText?: string
    closeButtonText?: string
    cancelButtonText?: string
    /**
     * 确定按钮的文本内容
     */
    confirmButtonText?: string

    /**
     * 自定义面板插槽
     */
    slots?: {
      /**
       * 自定义头部插槽
       */
      header?: string | ((params: VxeTableDefines.CustomSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
      /**
       * 自定义顶部插槽
       */
      top?: string | ((params: VxeTableDefines.CustomSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
      /**
       * 自定义底部插槽
       */
      bottom?: string | ((params: VxeTableDefines.CustomSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
      /**
       * 自定义面板默认插槽
       */
      default?: string | ((params: VxeTableDefines.CustomSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
      /**
       * 自定义尾部插槽
       */
      footer?: string | ((params: VxeTableDefines.CustomSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
    }
  }
  /**
   * 个性化信息配置项
   */
  export interface CustomOpts<D = VxeTablePropTypes.Row> extends CustomConfig<D> {}

  /**
   * 列宽拖动配置项
   */
  export interface ResizableConfig<D = VxeTablePropTypes.Row> {
    /**
     * 列宽拖拽模式，支持自适应和固定模式
     */
    dragMode?: 'auto' | 'fixed' | ''
    /**
     * 所有单元格默认允许拖拽调整行高
     */
    isAllRowDrag?: boolean
    /**
     * 所有单元格默认允许拖拽调整列宽
     */
    isAllColumnDrag?: boolean
    /**
     * 显示拖拽提示，拖拽过程中显示信息
     */
    showDragTip?: boolean
    /**
     * 双击自适应列宽，启用后双向拖拽线，自动根据整列的内容自适应调整列宽
     */
    isDblclickAutoWidth?: boolean
    /**
     * 双击自适应行高，启用后双击拖拽线，自动根据整列的内容自适应调整行高
     */
    isDblclickAutoHeight?: boolean
    /**
     * 当拖拽调整列宽时，是否自动同步更新所选区域的所有列宽
     */
    isSyncAutoWidth?: boolean
    /**
     * 当拖拽调整行高时，是否自动同步更新所选区域的所有行高
     */
    isSyncAutoHeight?: boolean
    /**
     * 自定义列宽拖动的最小行高限制
     */
    minHeight?: number | string | ((params: { $table: VxeTableConstructor<D>; column: VxeTableDefines.ColumnInfo; columnIndex: number; _columnIndex: number; $columnIndex: number; rowIndex: number; _rowIndex: number; $rowIndex: number; row: any }) => number | string)
    /**
     * 自定义列宽拖动的最大行高限制
     */
    maxHeight?: number | string | ((params: { $table: VxeTableConstructor<D>; column: VxeTableDefines.ColumnInfo; columnIndex: number; _columnIndex: number; $columnIndex: number; rowIndex: number; _rowIndex: number; $rowIndex: number; row: any }) => number | string)
    /**
     * 自定义列宽拖动的最小宽度限制，默认继承 column.min-width，该方式优先级最高，谨慎使用
     */
    minWidth?: number | string | ((params: { $table: VxeTableConstructor<D>; column: VxeTableDefines.ColumnInfo; columnIndex: number; _columnIndex: number; $columnIndex: number; rowIndex: number; _rowIndex: number; $rowIndex: number; cell?: HTMLElement }) => number | string)
    /**
     * 自定义列宽拖动的最大宽度限制，默认继承 column.max-width，该方式优先级最高，谨慎使用
     */
    maxWidth?: number | string | ((params: { $table: VxeTableConstructor<D>; column: VxeTableDefines.ColumnInfo; columnIndex: number; _columnIndex: number; $columnIndex: number; rowIndex: number; _rowIndex: number; $rowIndex: number; cell?: HTMLElement }) => number | string)
  }
  /**
   * 列宽拖动配置项
   */
  export interface ResizableOpts<D = VxeTablePropTypes.Row> extends ResizableConfig<D> {}

  /**
   * 序号配置项
   */
  export interface SeqConfig<D = VxeTablePropTypes.Row> {
    /**
     * 已废弃，请使用 seqMethod
     */
    startIndex?: number
    /**
     * 自定义序号的方法，返回处理后的值
     */
    seqMethod?(params: { $table: VxeTableConstructor<D>; column: VxeTableDefines.ColumnInfo; columnIndex: number; _columnIndex: number; $columnIndex: number; row: D; rowIndex: number; _rowIndex: number; $rowIndex: number }): number | string
  }
  /**
   * 序号配置项
   */
  export interface SeqOpts<D = VxeTablePropTypes.Row> extends SeqConfig<D> {}

  interface SortConfigDefaultSort {
    field: string
    order: SortOrder
  }

  /**
   * 排序配置项
   */
  export interface SortConfig<D = VxeTablePropTypes.Row> {
    /**
     * 默认排序（只会在初始化时被触发一次）
     */
    defaultSort?: SortConfigDefaultSort | SortConfigDefaultSort[]
    /**
     * 自定义轮转顺序
     */
    orders?: SortOrder[]
    /**
     * 全局排序方法，当触发排序时会调用该函数，返回排序后的列表
     */
    sortMethod?(params: { $table: VxeTableConstructor<D>; data: D[]; sortList: VxeTableDefines.SortCheckedParams[] }): any[]
    /**
     * 所有列是否使用服务端排序，如果设置为 true 则不会对数据进行处理
     */
    remote?: boolean
    /**
     * 是否启用多列排序
     */
    multiple?: boolean
    /**
     * 只对 multiple 有效，是否按照先后触发顺序进行排序
     */
    chronological?: boolean
    /**
     * 只对 allowBtn 有效，是否启用当点击排序图标时，如果与当前一致，则取消排序
     */
    allowClear?: boolean
    /**
     * 是否允许点击排序图标进行操作
     */
    allowBtn?: boolean
    /**
     * 触发方式（注：当多种功能重叠时，会同时触发）
     */
    trigger?: 'default' | 'cell'
    /**
     * 只对 tree-config.transform 有效，是否允许同时排序子孙层级
     */
    isDeep?: boolean
    /**
     * 是否显示列头排序图标
     */
    showIcon?: boolean
    /**
     * 排序按钮图标的显示方法，该方法的返回值用于决定该列是否显示排序按钮图标
     */
    iconVisibleMethod?(params: { $table: VxeTableConstructor<D>; column: VxeTableDefines.ColumnInfo }): boolean
    /**
     * 个性化列头升级按钮的 title 提示语
     */
    ascTitle?: string | number
    /**
     * 个性化列头倒序按钮的 title 提示语
     */
    descTitle?: string | number
    /**
     * 图标布局方式，支持纵向和横向
     */
    iconLayout?: 'horizontal' | 'vertical'
    /**
     * 自定义升序的图标
     */
    iconAsc?: string
    /**
     * 自定义降序的图标
     */
    iconDesc?: string
  }
  /**
   * 排序方式
   */
  export type SortOrder = 'asc' | 'desc' | '' | null
  /**
   * 排序配置项
   */
  export interface SortOpts<D = VxeTablePropTypes.Row> extends SortConfig<D> {
    orders: SortOrder[]
  }

  /**
   * 筛选配置项
   */
  export interface FilterConfig<D = VxeTablePropTypes.Row> {
    /**
     * 全局筛选方法，当触发筛选时会调用该函数，返回是否有效
     */
    filterMethod?: (params: { $table: VxeTableConstructor<D>; options: VxeTableDefines.FilterOption[]; values: any[]; cellValue: any; row: D; column: VxeTableDefines.ColumnInfo }) => any
    /**
     * 是否精确筛选到每一行，默认情况下是父级被匹配到则所有子级也被匹配；如果传 true 则会对每一行进行筛选
     */
    isEvery?: boolean
    /**
     * 所有列是否使用服务端筛选，如果设置为 true 则不会对数据进行处理
     */
    remote?: boolean
    /**
     * 是否允许多列筛选
     */
    multiple?: boolean
    /**
     * 是否显示列头筛选图标
     */
    showIcon?: boolean
    /**
     * 只对 tree-config.transform 有效，是否允许筛选排序子孙层级
     */
    isDeep?: boolean
    /**
     * 筛选按钮图标的显示方法，该方法的返回值用于决定该列是否显示筛选按钮图标
     */
    iconVisibleMethod?(params: { $table: VxeTableConstructor<D>; column: VxeTableDefines.ColumnInfo }): boolean
    /**
     * 筛选面板的 className
     */
    className?: string
    /**
     * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
     */
    zIndex?: number
    /**
     * 是否将弹框容器插入于 body 内
     */
    transfer?: boolean
    /**
     * 自定义无条件时显示的图标
     */
    iconNone?: string
    /**
     * 自定义带条件时显示的图标
     */
    iconMatch?: string
    /**
     * 表格的最大高度
     */
    maxHeight?: number
    /**
     * 在筛选面板被关闭时是否销毁内容
     */
    destroyOnClose?: boolean
    /**
     * 自定义确认按钮文本
     */
    confirmButtonText?: string
    /**
     * 自定义重置按钮文本
     */
    resetButtonText?: string
    /**
     * 是否显示表尾
     */
    showFooter?: boolean
    /**
     * 是否使用虚拟滚动条
     */
    useScrollbar?: VxeTooltipPropTypes.UseScrollbar
  }
  /**
   * 筛选配置项
   */
  export interface FilterOpts<D = VxeTablePropTypes.Row> extends FilterConfig<D> {}

  /**
   * 浮动筛选配置项
   */
  export interface FloatingFilterConfig<D = VxeTablePropTypes.Row> {
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 所有列头显示浮动筛选
     */
    floatingFilters?: VxeColumnPropTypes.FloatingFilters
    /**
     * 显示位置，支持显示表头的上方或下方
     */
    position?: 'top' | 'bottom' | ''
    /**
     * 给行附加 className
     */
    rowClassName?: string
    /**
     * 给单元格附加 className
     */
    cellClassName?: string
  }

  /**
   * 单选框配置项
   */
  export interface RadioConfig<D = VxeTablePropTypes.Row> {
    /**
     * 是否保留勾选状态，例如：数据被刷新或者分页之后还保留之前选中的状态（需要有 row-config.keyField）
     */
    reserve?: boolean
    /**
     * 单选框显示的字段名，可以直接显示在单选框中
     */
    labelField?: string
    /**
     * 默认选中指定行（只会在初始化时被触发一次，需要有 row-config.keyField）
     */
    checkRowKey?: string | number
    /**
     * 是否允许选中的方法，该方法的返回值用来决定这一行的 radio 是否可以选中
     */
    checkMethod?(params: { $table: VxeTableConstructor<D>; row: D }): boolean
    /**
     * 是否允许勾选的方法，该方法的返回值用来决定这一行的 radio 是否显示
     */
    visibleMethod?(params: { $table: VxeTableConstructor<D>; row: D }): boolean
    /**
     * 触发方式（注：当多种功能重叠时，会同时触发）
     */
    trigger?: 'default' | 'cell' | 'row' | 'manual' | '' | null
    /**
     * 高亮选中行
     */
    highlight?: boolean
    /**
     * 严格模式，选中后不能取消
     */
    strict?: boolean
  }
  /**
   * 单选框配置项
   */
  export interface RadioOpts<D = VxeTablePropTypes.Row> extends RadioConfig<D> {}

  /**
   * 复选框配置项
   */
  export interface CheckboxConfig<D = VxeTablePropTypes.Row> {
    /**
     * 个性化列头复选框的 title 提示语
     */
    headerTitle?: string | number
    /**
     * 是否保留勾选状态，对于某些场景可能会用到，比如数据被刷新之后还保留之前选中的状态（需要有 row-config.keyField）
     */
    reserve?: boolean
    /**
     * 是否显示保留勾选状态，启用后如果存在保留记录，则未勾选当前页数据也会显示未半选状态
     */
    showReserveStatus?: boolean
    /**
     * 复选框显示的字段名，可以直接显示在复选框中
     */
    labelField?: string
    /**
     * 绑定选中属性（行数据中必须存在该字段，否则无效）
     */
    checkField?: string
    /**
     * 绑定半选只读属性（仅有只读权限，行数据中必须存在该字段，否则无效）
     */
    indeterminateField?: string
    /**
     * 是否显示表头
     */
    showHeader?: boolean
    /**
     * 默认勾选所有（只会在初始化时被触发一次）
     */
    checkAll?: boolean
    /**
     * 默认勾选指定行（只会在初始化时被触发一次，需要有 row-config.keyField）
     */
    checkRowKeys?: string[] | number[]
    /**
     * 是否严格的遵循父子不互相关联的做法
     */
    checkStrictly?: boolean
    /**
     * 严格模式，当数据为空或全部禁用时，列头的复选框为禁用状态
     */
    strict?: boolean
    /**
     * 开启复选框指定行选择功能（启用后通过鼠标点击和 shift 键选取指定范围的行）
     */
    isShiftKey?: boolean
    /**
     * 是否允许勾选的方法，该方法的返回值用来决定这一行的 checkbox 是否可以勾选
     */
    checkMethod?(params: { $table: VxeTableConstructor<D>; row: D }): boolean
    /**
     * 是否允许勾选的方法，该方法的返回值用来决定这一行的 checkbox 是否显示
     */
    visibleMethod?(params: { $table: VxeTableConstructor<D>; row: D }): boolean
    /**
     * 触发方式（注：当多种功能重叠时，会同时触发）
     */
    trigger?: 'default' | 'cell' | 'row' | 'manual' | '' | null
    /**
     * 高亮勾选行
     */
    highlight?: boolean
    /**
     * 开启复选框范围选择功能（启用后通过鼠标在复选框的列内滑动选中或取消指定行）
     */
    range?: boolean

    /**
     * 请使用 indeterminateField
     * @deprecated
     */
    halfField?: string
  }
  /**
   * 复选框配置项
   */
  export interface CheckboxOpts<D = VxeTablePropTypes.Row> extends CheckboxConfig<D> {}

  /**
   * 透视表配置项
   */
  // export interface PivotConfig<D = any> {

  // }

  /**
   * tooltip 配置项
   */
  export interface TooltipConfig<D = VxeTablePropTypes.Row> {
    /**
     * 当设置 show-overflow=true 的默认值
     */
    mode?: 'ellipsis' | 'title' | 'tooltip' | '' | null
    /**
     * 所有单元格开启工具提示
     */
    showAll?: boolean
    /**
     * 主题颜色
     */
    theme?: VxeTooltipPropTypes.Theme
    isArrow?: VxeTooltipPropTypes.IsArrow
    /**
     * 鼠标是否可进入到工具提示中
     */
    enterable?: VxeTooltipPropTypes.Enterable
    /**
     * 鼠标移入后延时多少才显示工具提示
     */
    enterDelay?: VxeTooltipPropTypes.EnterDelay
    /**
     * 鼠标移出后延时多少才隐藏工具提示
     */
    leaveDelay?: VxeTooltipPropTypes.LeaveDelay
    /**
     * 宽度
     */
    width?: VxeTooltipPropTypes.Width
    /**
     * 表格的高度；支持铺满父容器或者固定高度
     */
    height?: VxeTooltipPropTypes.Height
    /**
     * 最小宽度
     */
    minWidth?: VxeTooltipPropTypes.MinWidth
    /**
     * 表格最小高度
     */
    minHeight?: VxeTooltipPropTypes.MinHeight
    /**
     * 最大宽度
     */
    maxWidth?: VxeTooltipPropTypes.MaxWidth
    /**
     * 表格的最大高度
     */
    maxHeight?: VxeTooltipPropTypes.MaxHeight
    /**
     * 显示为 HTML 标签
     */
    useHtml?: VxeTooltipPropTypes.UseHtml
    /**
     * 固定方向
     */
    placement?: VxeTooltipPropTypes.Placement
    appendTo?: VxeTooltipPropTypes.AppendTo
    zIndex?: VxeTooltipPropTypes.ZIndex
    /**
     * 默认方向
     */
    defaultPlacement?: VxeTooltipPropTypes.DefaultPlacement
    /**
     * 给容器附加 className
     */
    popupClassName?: VxeTooltipPropTypes.PopupClassName
    /**
     * 是否使用虚拟滚动条
     */
    useScrollbar?: VxeTooltipPropTypes.UseScrollbar
    /**
     * 该方法可以通过返回值来重写默认的提示内容，可以返回 null 使用默认的提示内容，可以返回空内容去掉指定单元格的提示内容
     */
    contentMethod?(params: { $table: VxeTableConstructor<D>; items: any[]; row: D; rowIndex: number; $rowIndex: number; _rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number; $columnIndex: number; _columnIndex: number; type: 'body'; cell: HTMLElement; $event: any }): string | boolean | null | void
    /**
     * 请使用 useHtml
     * @deprecated
     */
    useHTML?: VxeTooltipPropTypes.UseHTML
  }
  /**
   * 表头提示信息配置项
   */
  export interface HeaderTooltipConfig<D = VxeTablePropTypes.Row> extends Omit<TooltipConfig<D>, 'contentMethod'> {
    /**
     * 该方法可以通过返回值来重写默认的提示内容，可以返回 null 使用默认的提示内容，可以返回空内容去掉指定单元格的提示内容
     */
    contentMethod?(params: { $table: VxeTableConstructor<D>; $rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number; $columnIndex: number; _columnIndex: number; type: 'header'; cell: HTMLElement; $event: any }): string | boolean | null | void
  }
  /**
   * 表尾提示信息配置项
   */
  export interface FooterTooltipConfig<D = VxeTablePropTypes.Row> extends Omit<TooltipConfig<D>, 'contentMethod'> {
    /**
     * 该方法可以通过返回值来重写默认的提示内容，可以返回 null 使用默认的提示内容，可以返回空内容去掉指定单元格的提示内容
     */
    contentMethod?(params: { $table: VxeTableConstructor<D>; items: any[]; row: D; rowIndex: number; $rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number; $columnIndex: number; _columnIndex: number; type: 'footer'; cell: HTMLElement; $event: any }): string | boolean | null | void
  }

  /**
   * 展开行配置项
   */
  export interface ExpandConfig<D = any> {
    /**
     * 展开列显示的字段名，可以直接显示在单元格中
     */
    labelField?: string
    /**
     * 默认展开所有行（只会在初始化时被触发一次）
     */
    expandAll?: boolean
    /**
     * 默认展开指定行（只会在初始化时被触发一次，需要有 row-config.keyField）
     */
    expandRowKeys?: string[] | number[]
    /**
     * 每次只能展开一行
     */
    accordion?: boolean
    /**
     * 触发方式（注：当多种功能重叠时，会同时触发）
     */
    trigger?: 'default' | 'cell' | 'row' | 'manual' | '' | null
    /**
     * 是否使用懒加载
     */
    lazy?: boolean
    /**
     * 是否保留展开状态，对于某些场景可能会用到，比如数据被刷新之后还保留之前展开的状态（需要有 row-config.keyField）
     */
    reserve?: boolean
    /**
     * 表格的高度；支持铺满父容器或者固定高度
     */
    height?: number
    /**
     * 已废弃，请使用 cell-config.padding
     */
    padding?: boolean
    /**
     * 展开内容的显示模式
     */
    mode?: 'inside' | 'fixed' | '' | null
    /**
     * 当存在树结构时，展开内容的缩进，默认继承树配置
     */
    indent?: number
    /**
     * 该方法用于异步加载展开后的内容
     */
    loadMethod?(params: { $table: VxeTableConstructor<D>; row: D; rowIndex: number; $rowIndex: number }): Promise<void>
    /**
     * 该方法在展开或关闭触发之前调用，可以通过返回值来决定是否允许继续执行
     */
    toggleMethod?(params: { $table: VxeTableConstructor<D>; expanded: boolean; row: D; rowIndex: number; $rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number; $columnIndex: number }): boolean
    /**
     * 该函数的返回值用来决定是否允许显示展开按钮
     */
    visibleMethod?(params: VxeTableDefines.CellRenderBodyParams<D>): boolean
    /**
     * 是否显示图标按钮
     */
    showIcon?: boolean
    /**
     * 自定义展开后显示的图标
     */
    iconOpen?: string
    /**
     * 自定义收起后显示的图标
     */
    iconClose?: string
    /**
     * 自定义懒加载中显示的图标
     */
    iconLoaded?: string
  }
  /**
   * 展开行配置项
   */
  export interface ExpandOpts<D = any> extends ExpandConfig<D> {}

  /**
   * 树形结构配置项
   */
  export interface TreeConfig<D = any> {
    /**
     * 自动将列表转为树结构（支持虚拟滚动）
     */
    transform?: boolean
    /**
     * 用于 tree-config.transform，树节点的字段名
     */
    rowField?: string
    /**
     * 用于 tree-config.transform，树父节点的字段名
     */
    parentField?: string
    /**
     * 树子节点的字段名
     */
    childrenField?: string
    /**
     * 用于 tree-config.transform，树子节点映射的字段名
     */
    mapChildrenField?: string
    /**
     * 已废弃，请使用 cell-config.padding
     */
    padding?: boolean
    /**
     * 树节点的缩进
     */
    indent?: number
    /**
     * 展开按钮（图标）与节点内容之间的间距
     */
    iconIndent?: number
    /**
     * 树节点的连接线
     */
    showLine?: boolean
    /**
     * 连接线样式类型
     */
    lineType?: 'solid' | 'dashed' | 'dotted' | '' | null
    /**
     * 连接线宽度
     */
    lineWidth?: number | string
    /**
     * 连接线颜色
     */
    lineColor?: string
    /**
     * 只对 showLine 有效，显示树的根节点连接线
     */
    showRootLine?: boolean
    /**
     * 树结构序号显示模式，支持层级序号和自增序号（仅支持 transform）和固定序号
     */
    seqMode?: 'default' | 'increasing' | 'fixed' | '' | null
    /**
     * 默认展开所有子孙树节点（只会在初始化时被触发一次）
     */
    expandAll?: boolean
    /**
     * 默认展开指定树节点（只会在初始化时被触发一次，需要有 row-config.keyField）
     */
    expandRowKeys?: string[] | number[]
    /**
     * 对于同一级的节点，每次只能展开一个
     */
    accordion?: boolean
    /**
     * 触发方式（注：当多种功能重叠时，会同时触发）
     */
    trigger?: 'default' | 'cell' | 'row' | 'manual' | '' | null
    /**
     * 是否使用懒加载（启用后只有指定 hasChild 字段的节点才允许被点击）
     */
    lazy?: boolean
    /**
     * 只对 lazy 启用后有效，标识是否存在子节点，从而控制是否允许被点击
     */
    hasChildField?: string
    /**
     * 是否保留展开状态，对于某些场景可能会用到，比如数据被刷新之后还保留之前展开的状态（需要有 row-config.keyField）
     */
    reserve?: boolean
    /**
     * 该方法用于异步加载子节点
     */
    loadMethod?(params: { $table: VxeTableConstructor<D>; row: D }): Promise<any[]>
    /**
     * 该方法的返回值用来决定该树节点图标是否显示
     */
    visibleMethod?(params: { $table: VxeTableConstructor<D>; row: D; rowIndex: number; $rowIndex: number; _rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number; $columnIndex: number; _columnIndex: number }): boolean
    /**
     * 该方法在展开或关闭触发之前调用，可以通过返回值来决定是否允许继续执行
     */
    toggleMethod?(params: { $table: VxeTableConstructor<D>; expanded: boolean; row: D; column: VxeTableDefines.ColumnInfo; columnIndex: number; $columnIndex: number; _columnIndex: number }): boolean
    /**
     * 是否显示图标按钮
     */
    showIcon?: boolean
    /**
     * 自定义展开后显示的图标
     */
    iconOpen?: string
    /**
     * 自定义收起后显示的图标
     */
    iconClose?: string
    /**
     * 自定义懒加载中显示的图标
     */
    iconLoaded?: string

    /**
     * 已废弃，请使用 showLine
     */
    line?: boolean
    /**
     * 已废弃，请使用 hasChildField
     */
    hasChild?: string
    /**
     * 已废弃，请使用 childrenField
     */
    children?: string
  }
  /**
   * 树形结构配置项
   */
  export type TreeOpts<D = any> = Required<TreeConfig<D>>

  /**
   * 右键菜单配置项
   */
  export interface MenuConfig<D = any> {
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 表头的右键菜单
     */
    header?: VxeTableDefines.MenuOptions
    /**
     * 内容的右键菜单
     */
    body?: VxeTableDefines.MenuOptions
    /**
     * 表尾的右键菜单
     */
    footer?: VxeTableDefines.MenuOptions
    /**
     * 触发方式
     */
    trigger?: 'default' | 'cell' | '' | null
    /**
     * 菜单面板的 className
     */
    className?: string
    /**
     * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
     */
    zIndex?: number
    /**
     * 是否将弹框容器插入于 body 内
     */
    transfer?: boolean
    /**
     * 在菜单面板被关闭时是否销毁内容
     */
    destroyOnClose?: boolean
    /**
     * 菜单宽度
     */
    width?: number | string
    /**
     * 该函数的返回值用来决定是否允许显示右键菜单（对于需要对菜单进行权限控制时可能会用到）
     */
    visibleMethod?(params: { $table: VxeTableConstructor<D>; type: string; options: VxeTableDefines.MenuFirstOption[][]; columns: VxeTableDefines.ColumnInfo[]; row?: D; rowIndex?: number; column?: VxeTableDefines.ColumnInfo; columnIndex?: number }): boolean
  }
  /**
   * 右键菜单配置项
   */
  export type MenuOpts<D = any> = Required<MenuConfig<D>>

  /**
   * 鼠标配置项
   */
  export interface MouseConfig {
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 开启单元格选中功能（只对 edit-config.mode=cell 有效）
     */
    selected?: boolean
    /**
     * 如果功能被支持，则开启鼠标左键单元格区域选取功能，非连续的区域，同时按住 鼠标左键 + Ctrl 键，用鼠标逐一选取
     */
    area?: boolean
    /**
     * 只对 area 启用后有效，是否开启区域扩展选取功能，开启后可以通过鼠标左键按住区域内右下角扩展按钮，将区域横向或纵向扩大（支持扩大区域并复制值）
     */
    extension?: boolean
  }
  /**
   * 鼠标配置项
   */
  export interface MouseOpts extends MouseConfig {}

  /**
   * 区域选取配置项
   */
  export interface AreaConfig<D = any> {
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 是否显示区域选取操作提示消息
     */
    showActionMsg?: boolean
    /**
     * 自定义区域选取的所有操作提示消息
     */
    customModalMsg?: (params: { $table: VxeTableConstructor<D>; type: 'fnr' | 'clip' | 'merge' | 'selected'; message: string; status: VxeModalPropTypes.Status }) => void
    /**
     * 只对 mouse-config.area 启用后有效，启用多区域选取功能
     */
    multiple?: boolean
    /**
     * 只对 multiple 启用后有效，多区域选取模式（stack 叠加模式，subtract 扣除模式）
     */
    overlapMode?: 'stack' | 'subtract'
    /**
     * 用于指定哪些列允许被选取
     */
    includeFields?: string[]
    /**
     * 用于排除指定列允许不允许被选取
     */
    excludeFields?: string[]
    /**
     * 与 includeFields、excludeFields 行为一致，用于控制指定区域范围内的单元格是否被允许被选取
     */
    selectedMethod?(params: { $table: VxeTableConstructor<D>; row: D; column: VxeTableDefines.ColumnInfo; $grid: VxeGridConstructor<D> | null | undefined }): boolean
    /**
     * 只对 mouse-config.area 启用后有效，点击列头是否选取当前列的所有单元格
     */
    selectCellByHeader?: boolean
    /**
     * 只对 mouse-config.area 启用后有效，表格单元格选取功能
     */
    selectCellByBody?: boolean
    /**
     * 点击单元格后自动选取当前行的单元格;如果为 true，当选中第一列时联动选择当前行的单元格
     */
    selectCellToRow?: boolean
    /**
     * 显示列选取状态
     */
    showColumnStatus?: boolean
    /**
     * 显示行选取状态
     */
    showRowStatus?: boolean
    /**
     * 只对 mouse-config.area 启用后有效，将被选取区域的值复制到扩展区域中（同时按住 shift 键可取消值复制功能）
     */
    isFillByCopy?: boolean
    /**
     * 只对 mouse-config.extension 启用后有效，将被选取区域的值进行填充
     */
    extendByCopy?: boolean
    /**
     * 只对 mouse-config.extension 启用后有效，将被选取区域的值进行填充，如果是数字会自动识别数字规则进行计算（同时按住 ctrl 键可取消值自动识别数字功能）
     */
    extendByCalc?: boolean
    /**
     * 只对 mouse-config.extension 启用后有效，双击填充柄后自动根据两侧相邻列中连续数据最长的那一列得数据为基准进行向下填充
     */
    extendByDblclickCopy?: boolean
    /**
     * 只对 mouse-config.extension 启用后有效，双击填充柄后自动根据两侧相邻列中连续数据最长的那一列得数据为基准进行向下填充，如果是数字会自动识别数字规则进行计算
     */
    extendByDblclickCalc?: boolean
    /**
     * 只对 mouse-config.extension 启用后有效，扩展区域的方向控制
     */
    extendDirection?: | boolean | {
      /**
       * 是否允许向上扩展
       */
      top?: boolean
      /**
       * 是否允许向下扩展
       */
      bottom?: boolean
      /**
       * 是否允许向左扩展
       */
      left?: boolean
      /**
       * 是否允许向右扩展
       */
      right?: boolean
    }
    /**
     * 只对 mouse-config.extension 启用后有效，扩展区域之前的方法，可以通过返回 false 阻止扩展行为
     */
    beforeExtendMethod?(params: VxeTableExtendCellAreaDefines.CellAreaExtensionStartParams<D>): boolean
    /**
     * 只对 mouse-config.extension 启用后有效，扩展区域之后的方法
     */
    afterExtendMethod?(params: VxeTableExtendCellAreaDefines.CellAreaExtensionEndParams<D>): void
    /**
     * 当点击表格之外，是否自动清除单元格的选取状态
     */
    autoClear?: boolean
    /**
     * 只对 extendByCalc 启用后有效，重写单元格扩展区域计算值的方法
     */
    extendCalcMethod?(params: VxeTableExtendCellAreaDefines.ExtendCellAreaCalcBaseParams<D>): any[][]
    /**
     * 只对 extendByCopy 或 extendByCalc 启用后有效，重写单元格扩展区域赋值的方法
     */
    extendSetMethod?(
      params: {
        $table: VxeTableConstructor<D>
        cellValue: any
        row: D
        column: VxeTableDefines.ColumnInfo
      } & VxeTableExtendCellAreaDefines.ExtendCellAreaCalcBaseParams<D>
    ): void
    /**
     * 只对 extendByCopy 或 extendByCalc 启用后有效，自定义单元格扩展区域赋值之前的方法，可以通过返回 false 阻止扩展区域赋值行为
     */
    beforeExtendSetMethod?(params: VxeTableExtendCellAreaDefines.ExtendCellAreaCalcBaseParams<D>): boolean
    /**
     * 只对 extendByCopy 或 extendByCalc 启用后有效，自定义单元格扩展区域赋值之后的方法
     */
    afterExtendSetMethod?(
      params: {
        $table: VxeTableConstructor<D>
        extendValues: any[][]
      } & VxeTableExtendCellAreaDefines.ExtendCellAreaCalcBaseParams<D>
    ): void
  }
  /**
   * 区域选取配置项
   */
  export interface AreaOpts<D = any> extends AreaConfig<D> {}

  /**
   * 按键配置项
   */
  export interface KeyboardConfig<D = any> {
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 开启快捷键全选功能
     */
    isAll?: boolean
    /**
     * 开启方向键功能
     */
    isArrow?: boolean
    /**
     * 开启Esc键关闭编辑功能
     */
    isEsc?: boolean
    /**
     * 开启删除键功能，用于 edit-config.mode 和 column.editRender 编辑模式
     */
    isDel?: boolean
    /**
     * 是否启用 Backspace 键功能
     */
    isBack?: boolean
    /**
     * 开启回车键功能
     */
    isEnter?: boolean
    /**
     * 如果功能被支持，用于 mouse-config.area，开启同时按住方向键以活动区域为起始，向指定方向延伸单元格区域
     */
    isShift?: boolean
    /**
     * 开启 Tab 键功能
     */
    isTab?: boolean
    /**
     * 开启任意键进入编辑（功能键除外），用于 edit-config.mode 和 column.editRender 编辑模式
     */
    isEdit?: boolean
    /**
     * 如果功能被支持，用于 mouse-config.area，开启合并和取消合并功能
     */
    isMerge?: boolean
    /**
     * 如果功能被支持，用于 mouse-config.area，开启复制、剪贴、粘贴功能
     */
    isClip?: boolean
    /**
     * 如果功能被支持，用于 mouse-config.area，开启查找和替换功能
     */
    isFNR?: boolean
    /**
     * 是否开启撤销/重做功能
     */
    isUndoRedo?: boolean
    /**
     * 如果功能被支持，用于 column.type=checkbox,radio，开启空格键切换复选框或单选框状态功能
     */
    isChecked?: boolean
    /**
     * 用于 mouse-config.area 与 edit-config.mode=cell，方向键光标锁，开启后处于非聚焦式编辑状态，将支持在编辑状态中通过方向键切换单元格。（切换为聚焦编辑状态，可以按 F2 键或者鼠标左键点击输入框，就可以用方向键左右移动输入框的光标）
     */
    arrowCursorLock?: boolean
    /**
     * 是否将回车键行为改成 Tab 键行为
     */
    enterToTab?: boolean
    /**
     * 只有 isEdit 有效，编辑模式，支持覆盖式和末端插入式编辑
     */
    editMode?: 'coverage' | 'insert' | '' | null
    /**
     * 当活动单元格在最后一行时，按回车键自动在尾部追加一行
     */
    isLastEnterAppendRow?: boolean
    /**
     * 当在最后一行的最后一列按下Tab键时，自动插入新行
     */
    isLastTabAppendRow?: boolean
    /**
     * 只对 isEnter=true 有效，用于 mouse-config.selected 或 mouse-config.area 按键操作时回车键执行之前的方法，返回 false 可以阻止默认行为
     */
    beforeEnterMethod?(params: { $table: VxeTableConstructor<D>; row: D; rowIndex: number; $rowIndex: number; _rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number; $columnIndex: number; _columnIndex: number }): boolean
    /**
     * 只对 isEnter=true 有效，用于 mouse-config.selected 或 mouse-config.area 按键操作时重写回车键的方法
     */
    enterMethod?(params: { $table: VxeTableConstructor<D>; row: D; rowIndex: number; $rowIndex: number; _rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number; $columnIndex: number; _columnIndex: number }): void
    /**
     * 只对 isTab=true 有效，用于Tab键执行之前的方法，返回 false 可以阻止默认行为
     */
    beforeTabMethod?(params: { $table: VxeTableConstructor<D>; row: D; rowIndex: number; $rowIndex: number; _rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number; $columnIndex: number; _columnIndex: number }): boolean
    /**
     * 只对 isTab=true 有效，用于重写Tab键的方法
     */
    tabMethod?(params: { $table: VxeTableConstructor<D>; row: D; rowIndex: number; $rowIndex: number; _rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number; $columnIndex: number; _columnIndex: number }): void
    /**
     * 只对 isDel=true 有效，用于删除键清空单元格内容方法
     */
    delMethod?(params: { $table: VxeTableConstructor<D>; row: D; rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number }): void
    /**
     * 只对 isDel=true 有效，用于重写回退键清空单元格内容并激活为编辑状态方法
     */
    backMethod?(params: { $table: VxeTableConstructor<D>; row: D; rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number }): void
    /**
     * 只对 isEdit=true 有效，用于重写编辑单元格方法
     */
    editMethod?(params: { $table: VxeTableConstructor<D>; $grid: VxeGridConstructor<D> | null | undefined; row: D; rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number }): void
  }
  /**
   * 按键配置项
   */
  export interface KeyboardOpts<D = any> extends KeyboardConfig<D> {}

  /**
   * 复制/粘贴配置项
   */
  export interface ClipConfig<DT = any> {
    /**
     * 是否启用复制功能
     */
    isCopy?: boolean
    /**
     * 是否启用剪贴功能
     */
    isCut?: boolean
    /**
     * 是否启用粘贴功能
     */
    isPaste?: boolean
    /**
     * 用于 isCopy，当复制单元格时，是否为对应格式化后的值
     */
    isCopyToContent?: boolean
    /**
     * 已废弃，请使用 clip-config.trailingNewline
     */
    isTrimCopyContent?: boolean
    /**
     * 用于 isCopy，是否给复制到剪贴板的文本的末尾带一个换行符
     */
    trailingNewline?: boolean
    /**
     * 只对 area-config.multiple 有效，对相同列数的跨行选取多区域进行复制粘贴
     */
    isAcrossRow?: boolean
    /**
     * 只对 area-config.multiple 有效，对相同行数的跨列选取多区域进行复制粘贴
     */
    isAcrossColumn?: boolean
    /**
     * 是否同时复制列头
     */
    isCopyHeader?: boolean
    /**
     * 只对 isCopyHeader 有效，是否支持分组列头
     */
    isColgroup?: boolean
    /**
     * 只对 tree-config 启用有效，是否深层粘贴，用于树结构，启用后粘贴时会覆盖到子级数据进行粘贴
     */
    isDeepPaste?: boolean
    /**
     * 是否填充粘贴，如果启用了，当被选取的粘贴单元格与粘贴单元格的行与列数量不匹配时，会将内容强制粘贴所选的单元格
     */
    isFillPaste?: boolean
    /**
     * 是否启用行自增，当粘贴的行数超出表格时自动插入新行
     */
    isRowIncrement?: boolean
    /**
     * 是否启用列自增，当粘贴的列数超出表格时自动插入新列（需要注意自增的列自字段是否定义，否则将无法响应）
     */
    isColumnIncrement?: boolean
    /**
     * 用于指定哪些列允许被复制粘贴
     */
    includeFields?: string[]
    /**
     * 用于排除指定列允许不允许被复制粘贴
     */
    excludeFields?: string[]
    /**
     * 重写表头单元格复制取值的方法，将表头单元格复制到剪贴板
     */
    copyHeaderMethod?(params: { $table: VxeTableConstructor<DT> & VxeTablePrivateMethods; $grid: VxeGridConstructor<DT> | null | undefined; isCut: boolean; column: VxeTableDefines.ColumnInfo; cellTitle: string }): string
    /**
     * 重写单元格复制取值的方法，将单元格复制到剪贴板
     */
    copyMethod?: VxeColumnPropTypes.CopyMethod
    /**
     * 自定义单元格复制取值之前的方法，可以通过返回 false 阻止复制行为
     */
    beforeCopyMethod?(params: { $table: VxeTableConstructor<DT> & VxeTablePrivateMethods; $grid: VxeGridConstructor<DT> | null | undefined; isCut: boolean; activeArea: VxeTableExtendCellAreaDefines.MouseActiveCellArea; targetAreas: VxeTableExtendCellAreaDefines.CellAreaParams<DT>[] }): boolean
    /**
     * 自定义单元格复制到剪贴板之后的方法
     */
    afterCopyMethod?(params: { $table: VxeTableConstructor<DT> & VxeTablePrivateMethods; $grid: VxeGridConstructor<DT> | null | undefined; isCut: boolean; targetAreas: VxeTableExtendCellAreaDefines.CellAreaParams<DT>[] }): void
    /**
     * 重写单元格剪贴值清除的方法，将剪贴单元格的值清除
     */
    cutMethod?: VxeColumnPropTypes.CutMethod
    /**
     * 自定义单元格剪贴值清除之前的方法，可以通过返回 false 阻止清除行为
     */
    beforeCutMethod?: (params: {
      $table: VxeTableConstructor<DT> & VxeTablePrivateMethods
      $grid: VxeGridConstructor<DT> | null | undefined
      activeArea: VxeTableExtendCellAreaDefines.MouseActiveCellArea
      cutAreas: VxeTableExtendCellAreaDefines.CellAreaParams<DT>[]
      currentAreas: VxeTableExtendCellAreaDefines.CellAreaParams<DT>[]
      clipData: {
        text?: string
        html?: string
      }
    }) => boolean
    /**
     * 自定义单元格剪贴值清除之后的方法
     */
    afterCutMethod?: (params: { $table: VxeTableConstructor<DT> & VxeTablePrivateMethods; $grid: VxeGridConstructor<DT> | null | undefined; cutAreas: VxeTableExtendCellAreaDefines.CellAreaParams<DT>[]; currentAreas: VxeTableExtendCellAreaDefines.CellAreaParams<DT>[] }) => void
    /**
     * 重写单元格粘贴赋值的方法，从剪贴板赋值到单元格
     */
    pasteMethod?: VxeColumnPropTypes.PasteMethod
    /**
     * 自定义单元格粘贴赋值之前的方法，可以通过返回 false 阻止复制行为
     */
    beforePasteMethod?(params: {
      $table: VxeTableConstructor<DT> & VxeTablePrivateMethods
      $grid: VxeGridConstructor<DT> | null | undefined
      isCut: boolean
      activeArea: VxeTableExtendCellAreaDefines.MouseActiveCellArea
      cutAreas: VxeTableExtendCellAreaDefines.CellAreaParams<DT>[]
      currentAreas: VxeTableExtendCellAreaDefines.CellAreaParams<DT>[]
      targetAreas: VxeTableExtendCellAreaDefines.CellAreaParams<DT>[]
      cellValues: string[][]
      pasteCells: string[][]
      clipData: {
        text?: string
        html?: string
      }
    }): boolean
    /**
     * 自定义单元格粘贴赋值之后的方法
     */
    afterPasteMethod?(params: {
      $table: VxeTableConstructor<DT> & VxeTablePrivateMethods
      $grid: VxeGridConstructor<DT> | null | undefined
      isCut: boolean
      currentAreas: VxeTableExtendCellAreaDefines.CellAreaParams<DT>[]
      cutAreas: VxeTableExtendCellAreaDefines.CellAreaParams<DT>[]
      targetAreas: VxeTableExtendCellAreaDefines.CellAreaParams<DT>[]
      cellValues: any[][]
      pasteCells: string[][]
      insertRows: DT[]
      insertColumns: VxeTableDefines.ColumnInfo[]
    }): void
    /**
     * 只对 isRowIncrement 有效，自定义创建自增行数据的方法
     */
    createRowsMethod?(params: {
      $table: VxeTableConstructor<DT> & VxeTablePrivateMethods
      $grid: VxeGridConstructor<DT> | null | undefined
      currentAreas: VxeTableExtendCellAreaDefines.CellAreaParams<DT>[]
      targetAreas: VxeTableExtendCellAreaDefines.CellAreaParams<DT>[]
      cellValues: any[][]
      pasteCells: string[][]
      insertRows: DT[]
    }): DT[]
    /**
     * 只对 isColumnIncrement 有效，自定义创建自增列配置的方法
     */
    createColumnsMethod?(params: {
      $table: VxeTableConstructor<DT> & VxeTablePrivateMethods
      $grid: VxeGridConstructor<DT> | null | undefined
      currentAreas: VxeTableExtendCellAreaDefines.CellAreaParams<DT>[]
      targetAreas: VxeTableExtendCellAreaDefines.CellAreaParams<DT>[]
      cellValues: any[][]
      pasteCells: string[][]
      insertColumns: VxeTableDefines.ColumnOptions[]
    }): VxeTableDefines.ColumnOptions<DT>[]

    /**
     * 已废弃，请使用 isCopyToContent
     */
    copyToLabel?: boolean
  }
  /**
   * 复制/粘贴配置项
   */
  export interface ClipOpts<D = any> extends ClipConfig<D> {}

  /**
   * 查找/替换配置项
   */
  export interface FnrConfig<DT = any> {
    /**
     * 是否启用查找功能
     */
    isFind?: boolean
    /**
     * 自定义单元格查找方法
     */
    findMethod?(params: { $table: VxeTableConstructor<DT> & VxeTablePrivateMethods; $grid: VxeGridConstructor<DT> | null | undefined; cellValue: any; row: DT; column: VxeTableDefines.ColumnInfo; isWhole: boolean; isRE: boolean; isSensitive: boolean; findValue: string | null; findRE: RegExp | null }): boolean
    /**
     * 自定义单元格查找之前的方法，可以通过返回 false 阻止查找行为
     */
    beforeFindMethod?(params: { $table: VxeTableConstructor<DT> & VxeTablePrivateMethods; $grid: VxeGridConstructor<DT> | null | undefined; isAll: boolean; findValue: string | null }): boolean
    /**
     * 自定义单元格查找之后的方法
     */
    afterFindMethod?(params: { $table: VxeTableConstructor<DT> & VxeTablePrivateMethods; $grid: VxeGridConstructor<DT> | null | undefined; isAll: boolean; findValue: string | null; result: VxeTableExtendCellAreaDefines.FindAndReplaceResult[] }): void
    /**
     * 是否启用替换功能
     */
    isReplace?: boolean
    /**
     * 自定义单元格替换方法
     */
    replaceMethod?: (params: { $table: VxeTableConstructor<DT> & VxeTablePrivateMethods; $grid: VxeGridConstructor<DT> | null | undefined; row: DT; column: VxeTableDefines.ColumnInfo; cellValue: any; findValue: string; replaceValue: string }) => void
    /**
     * 自定义单元格替换之前的方法，可以通过返回 false 阻止替换行为
     */
    beforeReplaceMethod?: (params: { $table: VxeTableConstructor<DT> & VxeTablePrivateMethods; $grid: VxeGridConstructor<DT> | null | undefined; isAll: boolean; findValue: string; replaceValue: string }) => boolean
    /**
     * 自定义单元格替换之后的方法
     */
    afterReplaceMethod?: (params: { $table: VxeTableConstructor<DT> & VxeTablePrivateMethods; $grid: VxeGridConstructor<DT> | null | undefined; isAll: boolean; findValue: string; replaceValue: string; result: VxeTableExtendCellAreaDefines.FindAndReplaceResult[] }) => void
    /**
     * 匹配选项配置
     */
    matchOptions?: {
      /**
       * 是否启用正则表达式
       */
      isRE?: boolean
      /**
       * 是否启用全词匹配
       */
      isWhole?: boolean
      /**
       * 是否启用区分大小写
       */
      isSensitive?: boolean
    }
    /**
     * 列表配置项
     */
    listOptions?: {
      /**
       * 格式化列表的显示值
       */
      formatCellValue?(params: { item: VxeTableExtendCellAreaDefines.FNRSearch; cellValue: any }): string | number
    }
    /**
     * 弹窗配置项
     */
    modalOptions?: {
      /**
       * 窗口类型
       */
      title?: VxeModalPropTypes.Title
      /**
       * 给窗口附加 className
       */
      className?: VxeModalPropTypes.ClassName
      /**
       * 窗口的宽度
       */
      width?: VxeModalPropTypes.Width
      /**
       * 表格的高度；支持铺满父容器或者固定高度
       */
      height?: VxeModalPropTypes.Height
      /**
       * 窗口的最小宽度
       */
      minWidth?: VxeModalPropTypes.MinWidth
      /**
       * 表格最小高度
       */
      minHeight?: VxeModalPropTypes.MinHeight
      /**
       * 是否显示遮罩层
       */
      mask?: VxeModalPropTypes.Mask
      /**
       * 是否锁住页面，不允许窗口之外的任何操作
       */
      lockView?: VxeModalPropTypes.LockView
      fullscreen?: VxeModalPropTypes.Fullscreen
      remember?: VxeModalPropTypes.Remember
      /**
       * 是否允许按 Esc 键关闭窗口
       */
      escClosable?: VxeModalPropTypes.EscClosable
      /**
       * 是否允许点击遮罩层关闭窗口
       */
      maskClosable?: VxeModalPropTypes.MaskClosable
      position?: VxeModalPropTypes.Position
      /**
       * 不建议使用，被 show-maximize 和 show-minimize 替换
       */
      showZoom?: VxeModalPropTypes.ShowZoom
      /**
       * 是否显示最大化按钮
       */
      showMaximize?: VxeModalPropTypes.ShowMaximize
      /**
       * 是否显示最小化按钮
       */
      showMinimize?: VxeModalPropTypes.ShowMinimize
      /**
       * 是否允许窗口边缘拖动调整窗口大小
       */
      resize?: VxeModalPropTypes.Resize
      destroyOnClose?: VxeModalPropTypes.DestroyOnClose
      /**
       * 是否显示表尾
       */
      showFooter?: VxeModalPropTypes.ShowFooter
      /**
       * 是否启用元素挂载
       */
      transfer?: VxeModalPropTypes.Transfer
      appendTo?: VxeModalPropTypes.AppendTo
    }
  }
  /**
   * 查找/替换配置项
   */
  export interface FNROpts<DT = any> extends FnrConfig<DT> {}

  /**
   * 已废弃，请使用 FnrConfig
   * @deprecated
   */
  export interface FNRConfig<DT = any> extends FnrConfig<DT> {}

  /**
   * 可编辑配置项
   */
  export interface EditConfig<DT = any> {
    /**
     * 触发方式
     */
    trigger?: 'manual' | 'click' | 'dblclick' | '' | null
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 编辑模式
     */
    mode?: 'cell' | 'row' | '' | null
    /**
     * 自定义可编辑列的状态图标
     */
    icon?: string | ((params: {}) => VxeComponentSlotType[] | VxeComponentSlotType)
    /**
     * 是否显示列头编辑图标
     */
    showIcon?: boolean
    /**
     * 只对 keep-source 开启有效，是否显示单元格新增与修改状态
     */
    showStatus?: boolean
    /**
     * 只对 keep-source 开启有效，是否显示单元格修改状态
     */
    showUpdateStatus?: boolean
    /**
     * 只对 keep-source 开启有效，是否显示单元格新增状态
     */
    showInsertStatus?: boolean
    /**
     * 是否显示必填字段的红色星号
     */
    showAsterisk?: boolean
    /**
     * 当单元格被激活为编辑状态时自动聚焦
     */
    autoFocus?: boolean
    /**
     * 当单元格被激活为编辑状态时自动定位
     */
    autoPos?: boolean
    /**
     * 当点击表格之外或者非编辑列之后，是否自动清除单元格的激活状态
     */
    autoClear?: boolean
    /**
     * 是否启用缓存，启用后渲染性能的大幅提升，数据越大提升越好
     */
    cache?: boolean
    /**
     * 启用可复用渲染模式，对于全键盘方式编辑单元格时对中文输入法兼容性较好
     */
    isReuseKeep?: boolean
    /**
     * 自定义编辑之前逻辑，该方法的返回值用来决定该单元格是否允许编辑，不支持异步，支持按键编辑功能
     */
    beforeEditMethod?(params: { $table: VxeTableConstructor<DT> & VxeTablePrivateMethods; $grid: VxeGridConstructor<DT> | null | undefined; $gantt: VxeGanttConstructor<DT> | null | undefined; row: DT; rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number }): boolean
    /**
     * 自定义编辑之前逻辑，该方法的返回值用来决定该单元格是否允许编辑，支持异步，不支持按键编辑功能
     */
    beforeEditAsyncMethod?(params: { $table: VxeTableConstructor<DT> & VxeTablePrivateMethods; $grid: VxeGridConstructor<DT> | null | undefined; $gantt: VxeGanttConstructor<DT> | null | undefined; row: DT; rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number }): boolean | Promise<boolean>
    /**
     * 自定义激活编辑之后逻辑（激活编辑是单元格转为编辑状态之后，并不是指编辑完成）
     */
    afterEditMethod?(params: { $table: VxeTableConstructor<DT> & VxeTablePrivateMethods; $grid: VxeGridConstructor<DT> | null | undefined; $gantt: VxeGanttConstructor<DT> | null | undefined; row: DT; rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number }): void

    /**
     * 已废弃，请使用 beforeEditMethod
     */
    activeMethod?(params: { $table: VxeTableConstructor<DT> & VxeTablePrivateMethods; $grid: VxeGridConstructor<DT> | null | undefined; $gantt: VxeGanttConstructor<DT> | null | undefined; row: DT; rowIndex: number; column: VxeTableDefines.ColumnInfo; columnIndex: number }): boolean
  }
  /**
   * 可编辑配置项
   */
  export interface EditOpts<D = any> extends EditConfig<D> {}

  /**
   * 数据状态监听配置项
   */
  export interface EditDirtyConfig {
    /**
     * 监听数据额外的列的字段，如果同时指定 includeFields 则会被覆盖
     */
    extraFields?: string[]
    /**
     * 监听数据指定列的字段
     */
    includeFields?: string[]
    /**
     * 排除监听数据指定列的字段
     */
    excludeFields?: string[]
  }

  /**
   * 校验配置项
   */
  export interface ValidConfig<D = any> {
    /**
     * 是否自动定位到校验不通过的单元格
     */
    autoPos?: boolean
    /**
     * 是否显示错误提示内容
     */
    showErrorMessage?: boolean
    /**
     * 是否显示错误单元格背景色
     */
    showErrorBackground?: boolean
    /**
     * 校验消息提示方式
     */
    msgMode?: 'single' | 'full' | null | ''
    /**
     * 主题色，支持普通样式和高亮样式
     */
    theme?: 'normal' | 'beautify' | ''
    /**
     * 当点击表格之外或者其他列之后，是否自动清除单元格的校验消息
     */
    autoClear?: boolean
    /**
     * 不建议使用，校验提示框的最大宽度
     */
    maxWidth?: number
    /**
     * 给校验提示框附加 class
     */
    className?: string | ((params: VxeColumnSlotTypes.ValidSlotParams<D>) => string)

    /**
     * 已废弃，被 showErrorMessage 替换
     */
    showMessage?: boolean
    /**
     * 不建议使用，已废弃
     * @deprecated
     */
    message?: 'inline' | 'default' | 'tooltip' | '' | null
  }
  /**
   * 校验配置项
   */
  export interface ValidOpts<D = any> extends ValidConfig<D> {}

  /**
   * 校验规则配置项
   */
  export interface EditRules<D = any> {
    [field: string]: VxeTableDefines.ValidatorRule<D>[]
  }

  /**
   * 撤销/恢重做历史配置项
   */
  export interface UndoRedoHistoryConfig {
    /**
     * 栈的最大步数，最多保留多少步‌撤销/重做操作
     */
    stackSize?: number
  }

  /**
   * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
   */
  export type ZIndex = number
  /**
   * 空数据时显示的内容
   */
  export type EmptyText = string

  /**
   * 加载中配置项
   */
  export interface LoadingConfig {
    /**
     * 显示图标
     */
    icon?: string
    /**
     * 显示文字
     */
    text?: string
  }
  /**
   * 加载中配置项
   */
  export interface LoadingOpts extends LoadingConfig {}

  /**
   * 空内容渲染配置项，empty-render 的优先级大于 empty-text
   */
  export interface EmptyRender {
    /**
     * 渲染器名称
     */
    name?: string
    /**
     * 目标组件渲染的参数
     */
    props?: { [key: string]: any }
    /**
     * 目标组件渲染的属性
     */
    attrs?: { [key: string]: any }
    /**
     * 目标组件渲染的事件
     */
    events?: { [key: string]: (...args: any[]) => any }
  }
  /**
   * 空内容渲染配置项
   */
  export interface EmptyOpts extends EmptyRender {}

  /**
   * 已废弃，是否自动铺满剩余宽度
   * @deprecated
   */
  export type Fit = boolean
  /**
   * 已废弃，是否开启动画效果
   * @deprecated
   */
  export type Animat = boolean
  /**
   * 已废弃，滚动过程中不触发 hover 高亮的延迟时间（单位毫秒）
   * @deprecated
   */
  export type DelayHover = number

  /**
   * 已废弃，请使用 virtual-x-config
   */
  export interface ScrollX {
    /**
     * 已废弃，请使用 virtual-x-config.gt
     */
    gt?: number
    /**
     * 已废弃，请使用 virtual-x-config.oSize
     */
    oSize?: number
    /**
     * 已废弃，请使用 virtual-x-config.enabled
     */
    enabled?: boolean
    /**
     * 已废弃，请使用 virtual-x-config.immediate
     */
    immediate?: boolean
    /**
     * 已废弃，请使用 virtual-x-config.scrollToLeftOnChange
     */
    scrollToLeftOnChange?: boolean
    /**
     * 已废弃，请使用 virtual-x-config.threshold
     */
    threshold?: string | number
  }
  /**
   * 已废弃，横向滚动配置项，请使用 virtual-x-config
   */
  export interface SXOpts extends ScrollX {
    gt: number
    oSize: number
  }

  /**
   * 已废弃，请使用 virtual-y-config
   */
  export interface ScrollY {
    /**
     * 已废弃，请使用 virtual-y-config.mode
     */
    mode?: 'default' | 'scroll' | 'wheel' | ''
    /**
     * 已废弃，请使用 virtual-y-config.gt
     */
    gt?: number
    /**
     * 已废弃，请使用 virtual-y-config.oSize
     */
    oSize?: number
    /**
     * 已废弃，请使用 virtual-y-config.enabled
     */
    enabled?: boolean
    /**
     * 已废弃，请使用 virtual-y-config.immediate
     */
    immediate?: boolean
    /**
     * 已废弃，请使用 virtual-y-config.scrollToLeftOnChange
     */
    scrollToTopOnChange?: boolean
    /**
     * 已废弃，请使用 virtual-y-config.threshol
     */
    threshold?: string | number

    /**
     * 已废弃，请使用 row-config.height
     * @deprecated
     */
    rHeight?: number
    /**
     * 已废弃，不建议使用
     * @deprecated
     */
    adaptive?: boolean
  }
  /**
   * 已废弃，纵向滚动配置项，请使用 virtual-y-config
   */
  export interface SYOpts extends ScrollY {
    gt: number
    oSize: number
  }

  /**
   * 横向虚拟滚动配置项
   */
  export interface VirtualXConfig {
    /**
     * 指定大于指定列时自动启动横向虚拟滚动，如果为 0 则总是启用；如果需要关闭，可以设置 enabled 为 false，支持全局设置
     */
    gt?: number
    /**
     * 指定每次渲染更多的数据，值越大渲染耗时就越久
     */
    oSize?: number
    /**
     * 预加载数量
     */
    preSize?: number
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 启用实时渲染
     */
    immediate?: boolean
    /**
     * 当数据源被更改时，自动将纵向滚动条滚动到左侧
     */
    scrollToLeftOnChange?: boolean
    /**
     * 指定滚动到边界距离的阈值，当滚动位置达到时会触发 scroll-boundary 事件
     */
    threshold?: string | number
  }

  /**
   * 纵向虚拟滚动配置项
   */
  export interface VirtualYConfig {
    /**
     * 指定大于指定行时自动启动纵向虚拟滚动，如果为 0 则总是启用；如果需要关闭，可以设置 enabled 为 false，支持全局设置
     */
    gt?: number
    /**
     * 指定每次渲染更多的数据，值越大渲染耗时就越久
     */
    oSize?: number
    /**
     * 预加载数量
     */
    preSize?: number
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 启用实时渲染
     */
    immediate?: boolean
    /**
     * 当数据源被更改时，自动将纵向滚动条滚动到顶部
     */
    scrollToTopOnChange?: boolean
    /**
     * 滚指定滚动到边界距离的阈值，当滚动位置达到时会触发 scroll-boundary 事件
     */
    threshold?: string | number
    /**
     * 滚动模式，会在受支持的场景中使用该模式
     */
    mode?: 'default' | 'scroll' | 'wheel' | ''
  }

  /**
   * 横向滚动条配置项
   */
  export interface ScrollbarXConfig {
    /**
     * 表格的高度；支持铺满父容器或者固定高度
     */
    height?: number
    /**
     * 滚动条显示位置
     */
    position?: 'top' | 'bottom' | ''
    /**
     * 是否显示
     */
    visible?: 'auto' | 'visible' | 'hidden' | boolean
    /**
     * 是否自动隐藏滚动条
     */
    autoHide?: boolean
    /**
     * 滚动行为
     * @deprecated
     */
    overscrollBehavior?: 'contain' | 'none' | ''
  }
  /**
   * 纵向滚动条配置项
   */
  export interface ScrollbarYConfig {
    /**
     * 滚动条宽度
     */
    width?: number
    /**
     * 滚动条显示位置
     */
    position?: 'left' | 'right' | ''
    /**
     * 是否显示
     */
    visible?: 'auto' | 'visible' | 'hidden' | boolean
    /**
     * 是否自动隐藏滚动条
     */
    autoHide?: boolean
    /**
     * 滚动行为
     * @deprecated
     */
    overscrollBehavior?: 'contain' | 'none' | ''
  }
  /**
   * 是否使用虚拟滚动条
   */
  export type UseScrollbar = VxeComponentIsVScrollbar
  /**
   * 滚动条配置项
   */
  export interface ScrollbarConfig {
    /**
     * 滚动条宽度
     */
    width?: number
    /**
     * 表格的高度；支持铺满父容器或者固定高度
     */
    height?: number
    /**
     * 已废弃，请使用 cell-config.padding
     */
    padding?: boolean
    /**
     * 是否自动隐藏
     */
    autoHide?: boolean
    /**
     * 是否悬浮叠加滚动条，默认细线，鼠标悬浮上去滑块变宽
     */
    fluentOverlay?: boolean
    /**
     * 是否显示
     */
    visible?: boolean
    /**
     * 已废弃
     */
    overscrollBehavior?: 'contain' | 'none' | ''
    /**
     * 已废弃，请使用 xConfig
     */
    x?: ScrollbarXConfig
    /**
     * 横向滚动条
     */
    xConfig?: ScrollbarXConfig
    /**
     * 已废弃，请使用 yConfig
     */
    y?: ScrollbarYConfig
    /**
     * 纵向滚动条
     */
    yConfig?: ScrollbarYConfig
  }

  /**
   * 渲染器配置项
   */
  export type RendererConfig = Record<string, VxeGlobalRendererOptions>

  /**
   * 自定义参数（可以用来存放一些自定义的数据）
   */
  export type Params = any

  /**
   * 导入配置项
   */
  export interface ImportConfig<D = any> {
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    _typeMaps?: Record<string, number>

    /**
     * 导入的文件类型列表
     */
    types?: string[]
    /**
     * 导入数据的方式
     */
    mode?: string
    /**
     * 导入数据的方式列表
     */
    modes?: (
      | string
      | {
          label?: string | number
          value: string | number
        }
    )[]
    /**
     * 是否显示内置的消息提示
     */
    message?: boolean
    /**
     * 是否服务端导入
     */
    remote?: boolean
    /**
     * 导入的文件的编码类型
     */
    encoding?: string
    /**
     * 自定义参数（可以用来存放一些自定义的数据）
     */
    params?: Record<string, any>
    /**
     * 自定义导入方法
     */
    importMethod?(params: { $table: VxeTableConstructor; $grid: VxeGridConstructor | null | undefined; file: File; options: ImportHandleOptions }): Promise<any>
    /**
     * 该方法会在导入之前触发，可以通过返回 false 阻止导入行为
     */
    beforeImportMethod?(params: { $table: VxeTableConstructor; options: any }): boolean
    /**
     * 该方法会在导入之后触发
     */
    afterImportMethod?(params: { $table: VxeTableConstructor; options: any; status: boolean }): void

    /**
     * 弹窗参数
     */
    modelOptions?: {
      /**
       * 标题
       */
      title?: VxeModalPropTypes.Title
      className?: VxeModalPropTypes.ClassName
      /**
       * 宽度
       */
      width?: VxeModalPropTypes.Width
      /**
       * 表格的高度；支持铺满父容器或者固定高度
       */
      height?: VxeModalPropTypes.Height
      /**
       * 最小宽度
       */
      minWidth?: VxeModalPropTypes.MinWidth
      /**
       * 表格最小高度
       */
      minHeight?: VxeModalPropTypes.MinHeight
      /**
       * 是否显示遮罩层
       */
      mask?: VxeModalPropTypes.Mask
      /**
       * 是否锁住页面，不允许窗口之外的任何操作
       */
      lockView?: VxeModalPropTypes.LockView
      /**
       * 窗口打开时默认最大化显示（默认只会在首次打开触发一次，如果需要每次都发可以通过 remember 设置）
       */
      fullscreen?: VxeModalPropTypes.Fullscreen
      /**
       * 记忆功能，会记住最后操作状态，再次打开窗口时还原窗口状态
       */
      remember?: VxeModalPropTypes.Remember
      escClosable?: VxeModalPropTypes.EscClosable
      maskClosable?: VxeModalPropTypes.MaskClosable
      /**
       * 只对 type=modal 有效，窗口的默认位置，可以设置为 center 居中显示
       */
      position?: VxeModalPropTypes.Position
      /**
       * 已废弃，请使用 showMaximize 和 showMinimize
       * @deprecated
       */
      showZoom?: VxeModalPropTypes.ShowZoom
      /**
       * 是否显示最大化按钮
       */
      showMaximize?: VxeModalPropTypes.ShowMaximize
      /**
       * 是否显示最小化按钮
       */
      showMinimize?: VxeModalPropTypes.ShowMinimize
      /**
       * 是否允许窗口边缘拖动调整窗口大小
       */
      resize?: VxeModalPropTypes.Resize
      destroyOnClose?: VxeModalPropTypes.DestroyOnClose
      /**
       * 是否显示表尾
       */
      showFooter?: VxeModalPropTypes.ShowFooter
      /**
       * 是否启用元素挂载
       */
      transfer?: VxeModalPropTypes.Transfer
      appendTo?: VxeModalPropTypes.AppendTo
    }

    /**
     * 功能设置
     */
    settingOptions?: {
      /**
       * 是否显示导入模式
       */
      showMode?: boolean
    }

    /**
     * 自定义导入面板插槽
     */
    slots?: {
      /**
       * 自定义顶部插槽
       */
      top?: string | ((params: VxeTableDefines.ImportSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
      /**
       * 自定义底部插槽
       */
      bottom?: string | ((params: VxeTableDefines.ImportSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
      /**
       * 自定义面板默认插槽
       */
      default?: string | ((params: VxeTableDefines.ImportSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
      /**
       * 自定义面板尾部按钮插槽
       */
      footer?: string | ((params: VxeTableDefines.ImportSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
    }
  }
  /**
   * 导入配置项
   */
  export interface ImportOpts extends ImportConfig {}
  /**
   * 导入处理参数
   */
  export interface ImportHandleOptions extends ImportConfig {
    /**
     * 表格数据
     */
    data: any[]
    columns: VxeTableDefines.ColumnInfo[]
    colgroups: VxeTableDefines.ColumnInfo[][]
  }

  /**
   * 导出/打印列选项
   */
  export interface ExportOrPrintColumnOption {
    colid?: number
    type?: string
    field?: string
    width?: number | string
    children?: ExportOrPrintColumnOption[]
  }

  interface ExportAndPrintConfig<D = any> {
    /**
     * 文件名
     */
    filename?: string | ((params: { $table: VxeTableConstructor; $grid: VxeGridConstructor | null | undefined; $gantt: VxeGanttConstructor | null | undefined; options: ExportOpts }) => string)
    /**
     * 表名
     */
    sheetName?: string | ((params: { $table: VxeTableConstructor; $grid: VxeGridConstructor | null | undefined; $gantt: VxeGanttConstructor | null | undefined; options: ExportOpts }) => string)
    /**
     * 导出数据的方式
     */
    mode?: string
    /**
     * 导出数据的方式列表
     */
    modes?: (
      | string
      | {
          label?: string | number
          value: string | number
        }
    )[]
    /**
     * 是否为源数据
     */
    original?: boolean
    /**
     * 是否显示内置的消息提示
     */
    message?: boolean
    /**
     * 是否需要表头
     */
    isHeader?: boolean
    /**
     * 是否导出标题，如果为 false 则导出字段名
     */
    isTitle?: boolean
    /**
     * 是否需要表尾
     */
    isFooter?: boolean
    isMerge?: boolean
    isColgroup?: boolean
    /**
     * 是否展开所有树层级
     */
    isTreeAllExpanded?: boolean
    /**
     * 是否展开所有分组层级
     */
    isRowGroupAllExpanded?: boolean
    /**
     * 是否马上下载，如果设置为 false 则通过返回结果为内容的 Promise
     */
    download?: boolean
    /**
     * 表格数据
     */
    data?: any[]
    /**
     * 自定义列
     */
    columns?: VxeTableDefines.ColumnInfo[] | ExportOrPrintColumnOption[]
    /**
     * 额外的列，
     */
    extraFields?: string[]
    /**
     * 指定列
     */
    includeFields?: string[]
    /**
     * 排除列
     */
    excludeFields?: string[]
    /**
     * 是否允许列选中的方法，该方法的返回值用来决定这一列的 checkbox 是否可以选中
     */
    checkMethod?(params: { $table: VxeTableConstructor<D>; column: VxeTableDefines.ColumnInfo }): boolean
    /**
     * 列过滤方法
     */
    columnFilterMethod?(params: { $table: VxeTableConstructor; $grid: VxeGridConstructor | null | undefined; $gantt: VxeGanttConstructor | null | undefined; column: VxeTableDefines.ColumnInfo; $columnIndex: number }): boolean
    /**
     * 数据过滤方法
     */
    dataFilterMethod?(params: { $table: VxeTableConstructor; $grid: VxeGridConstructor | null | undefined; $gantt: VxeGanttConstructor | null | undefined; row: any; $rowIndex: number }): boolean
    /**
     * 表尾过滤方法
     */
    footerFilterMethod?(params: { $table: VxeTableConstructor; $grid: VxeGridConstructor | null | undefined; $gantt: VxeGanttConstructor | null | undefined; items: any[]; $rowIndex: number }): boolean
    /**
     * 自定义参数（可以用来存放一些自定义的数据）
     */
    params?: Record<string, any>

    /**
     * 面板参数配置项
     */
    modelOptions?: {
      title?: VxeModalPropTypes.Title
      className?: VxeModalPropTypes.ClassName
      width?: VxeModalPropTypes.Width
      /**
       * 表格的高度；支持铺满父容器或者固定高度
       */
      height?: VxeModalPropTypes.Height
      minWidth?: VxeModalPropTypes.MinWidth
      /**
       * 表格最小高度
       */
      minHeight?: VxeModalPropTypes.MinHeight
      mask?: VxeModalPropTypes.Mask
      lockView?: VxeModalPropTypes.LockView
      fullscreen?: VxeModalPropTypes.Fullscreen
      remember?: VxeModalPropTypes.Remember
      escClosable?: VxeModalPropTypes.EscClosable
      maskClosable?: VxeModalPropTypes.MaskClosable
      position?: VxeModalPropTypes.Position
      /**
       * 已废弃，请使用 showMaximize 和 showMinimize
       * @deprecated
       */
      showZoom?: VxeModalPropTypes.ShowZoom
      showMaximize?: VxeModalPropTypes.ShowMaximize
      showMinimize?: VxeModalPropTypes.ShowMinimize
      resize?: VxeModalPropTypes.Resize
      destroyOnClose?: VxeModalPropTypes.DestroyOnClose
      /**
       * 是否显示表尾
       */
      showFooter?: VxeModalPropTypes.ShowFooter
      /**
       * 是否启用元素挂载
       */
      transfer?: VxeModalPropTypes.Transfer
      appendTo?: VxeModalPropTypes.AppendTo
    }

    /**
     * 面板选项配置项
     */
    settingOptions?: {
      /**
       * 是否显示文件名
       */
      showFileName?: boolean
      /**
       * 是否显示标题
       */
      showSheet?: boolean
      /**
       * 是否显示文件类型
       */
      showType?: boolean
      /**
       * 是否显示选择数据
       */
      showMode?: boolean
      /**
       * 是否显示自定义列
       */
      showColumn?: boolean
      /**
       * 是否显示列宽模式
       */
      showWidthMode?: boolean
      /**
       * 是否显示参数设置
       */
      showParameter?: boolean
    }

    /**
     * 自定义高级导出窗口的插槽模板
     */
    slots?: {
      top?: string | ((params: VxeTableDefines.ExtortSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
      bottom?: string | ((params: VxeTableDefines.ExtortSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
      default?: string | ((params: VxeTableDefines.ExtortSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
      footer?: string | ((params: VxeTableDefines.ExtortSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
      parameter?: string | ((params: VxeTableDefines.ExtortSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
    }
  }

  /**
   * 导出配置项
   */
  export interface ExportConfig<D = any> extends ExportAndPrintConfig<D> {
    /**
     * 是否启用
     */
    enabled?: boolean
    // 内置属性
    _typeMaps?: Record<string, number>
    /**
     * 文件类型
     */
    type?: string
    /**
     * 可选文件类型列表
     */
    types?: string[]
    /**
     * 是否服务端导出
     */
    remote?: boolean
    /**
     * 只对 type=html,xlsx 有效，支持带样式
     */
    useStyle?: boolean
    /**
     * 只对 type=xlsx 有效，该函数用于自定义工作簿的单元格
     */
    sheetMethod?(params: VxeTableDefines.ExtortSheetMethodParams): void
    /**
     * 自定义导出方法
     */
    exportMethod?(params: { $table: VxeTableConstructor; $grid: VxeGridConstructor | null | undefined; $gantt: VxeGanttConstructor | null | undefined; options: ExportHandleOptions }): Promise<any>
    /**
     * 该方法会在导出之前触发，可以通过返回 false 阻止导出行为
     */
    beforeExportMethod?(params: { $table: VxeTableConstructor; $grid: VxeGridConstructor | null | undefined; $gantt: VxeGanttConstructor | null | undefined; options: ExportHandleOptions }): boolean
    /**
     * 该方法会在导出之后触发
     */
    afterExportMethod?(params: { $table: VxeTableConstructor; $grid: VxeGridConstructor | null | undefined; $gantt: VxeGanttConstructor | null | undefined; status: boolean; options: ExportHandleOptions }): void
  }
  /**
   * 导出配置项
   */
  export interface ExportOpts extends ExportConfig {}
  /**
   * 导出处理参数
   */
  export interface ExportHandleOptions extends Exclude<ExportConfig, 'filename' | 'sheetName'>, PrintConfig {
    filename: string
    sheetName: string
    /**
     * 表格数据
     */
    data: any[]
    columns: VxeTableDefines.ColumnInfo[]
    colgroups: VxeTableDefines.ColumnInfo[][]
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    _isCustomColumn?: boolean
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    _isCustomData?: boolean
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    _columnConfs?: VxeTableDefines.ColumnInfo[] | ExportOrPrintColumnOption[]
     /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    print?: boolean
  }

  /**
   * 打印配置项
   */
  export interface PrintConfig<D = any> extends ExportAndPrintConfig<D> {
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 列宽计算模式
     */
    widthMode?: 'default' | 'scale' | 'auto' | '' | null
    /**
     * 只对 type=html 有效，自定义文档的 css 样式信息
     */
    style?: string
    /**
     * 自定义打印内容
     */
    html?: string
    /**
     * 该方法会在打印之前触发，可以通过返回 false 阻止打印行为
     */
    beforePrintMethod?(params: {
      $table: VxeTableConstructor
      $grid: VxeGridConstructor | null | undefined
      $gantt: VxeGanttConstructor | null | undefined
      html: string
      options: PrintHandleOptions

      /**
       * 已被 html 替换
       * @deprecated
       */
      content: string
    }): string | boolean
    /**
     * 自定义打印方法，可以通过返回自定义打印的内容
     */
    printMethod?(params: {
      $table: VxeTableConstructor
      $grid: VxeGridConstructor | null | undefined
      $gantt: VxeGanttConstructor | null | undefined
      html: string
      options: PrintHandleOptions

      /**
       * 已被 html 替换
       * @deprecated
       */
      content: string
    }): string
    /**
     * 打印之后的方法
     */
    afterPrintMethod?(params: { $table: VxeTableConstructor; $grid: VxeGridConstructor | null | undefined; $gantt: VxeGanttConstructor | null | undefined; html: string; options: PrintHandleOptions }): string

    /**
     * 自定义打印的内容
     */
    content?: string
  }
  /**
   * 打印配置项
   */
  export interface PrintOpts extends PrintConfig {}
  /**
   * 打印处理参数
   */
  export interface PrintHandleOptions extends PrintConfig {}
}

export interface VxeTableProps<D = any> {
  /**
   * 表格的尺寸
   */
  size?: VxeTablePropTypes.Size
  /**
   * 唯一标识（被某些特定的功能所依赖）
   */
  id?: VxeTablePropTypes.ID<D>
  /**
   * 表格数据
   */
  data?: VxeTablePropTypes.Data<D>
  /**
   * 表格的高度；支持铺满父容器或者固定高度
   */
  height?: VxeTablePropTypes.Height
  /**
   * 表格最小高度
   */
  minHeight?: VxeTablePropTypes.MinHeight
  /**
   * 表格的最大高度
   */
  maxHeight?: VxeTablePropTypes.MaxHeight
  /**
   * 是否带有斑马纹样式
   */
  stripe?: VxeTablePropTypes.Stripe
  /**
   * 已废弃，请使用 cell-config.padding
   */
  padding?: VxeTablePropTypes.Padding
  /**
   * 是否为圆角边框
   */
  round?: VxeTablePropTypes.Round
  /**
   * 是否带有边框
   */
  border?: VxeTablePropTypes.Border
  /**
   * 表格是否显示加载中
   */
  loading?: VxeTablePropTypes.Loading
  /**
   * 所有的列对齐方式
   */
  align?: VxeTablePropTypes.Align
  /**
   * 所有的表头列的对齐方式
   */
  headerAlign?: VxeTablePropTypes.HeaderAlign
  /**
   * 所有的表尾列的对齐方式
   */
  footerAlign?: VxeTablePropTypes.FooterAlign
  /**
   * 是否显示表头
   */
  showHeader?: VxeTablePropTypes.ShowHeader
  /**
   * 是否显示表尾
   */
  showFooter?: VxeTablePropTypes.ShowFooter
  /**
   * 表尾数据
   */
  footerData?: VxeTablePropTypes.FooterData
  /**
   * 不建议使用，表尾的数据获取方法，返回一个二维数组
   */
  footerMethod?: VxeTablePropTypes.FooterMethod<D>
  /**
   * 给行附加 className
   */
  rowClassName?: VxeTablePropTypes.RowClassName<D>
  /**
   * 给单元格附加 className
   */
  cellClassName?: VxeTablePropTypes.CellClassName<D>
  /**
   * 给表头的行附加 className
   */
  headerRowClassName?: VxeTablePropTypes.HeaderRowClassName<D>
  /**
   * 给表头的单元格附加 className
   */
  headerCellClassName?: VxeTablePropTypes.HeaderCellClassName<D>
  /**
   * 给表尾的行附加 className
   */
  footerRowClassName?: VxeTablePropTypes.FooterRowClassName<D>
  /**
   * 给表尾的单元格附加 className
   */
  footerCellClassName?: VxeTablePropTypes.FooterCellClassName<D>
  /**
   * 不建议使用，给单元格附加样式
   */
  cellStyle?: VxeTablePropTypes.CellStyle<D>
  /**
   * 不建议使用，给行附加样式，也可以是函数
   */
  rowStyle?: VxeTablePropTypes.RowStyle<D>
  /**
   * 不建议使用，给表头单元格附加样式
   */
  headerCellStyle?: VxeTablePropTypes.HeaderCellStyle<D>
  /**
   * 不建议使用，给表头行附加样式
   */
  headerRowStyle?: VxeTablePropTypes.HeaderRowStyle<D>
  /**
   * 不建议使用，给表尾行附加样式
   */
  footerRowStyle?: VxeTablePropTypes.FooterRowStyle<D>
  /**
   * 不建议使用，给表尾单元格附加样式
   */
  footerCellStyle?: VxeTablePropTypes.FooterCellStyle<D>
  /**
   * 用于分组表头，显示为自定义列头，配合 mergeHeaderCells 灵活实现自定义合并
   */
  showCustomHeader?: VxeTablePropTypes.ShowCustomHeader
  /**
   * 临时合并指定的表头单元格
   */
  mergeHeaderCells?: VxeTablePropTypes.MergeHeaderCells
  /**
   * 临时合并指定的单元格 (不能用于展开行，不建议用于固定列、树形结构)
   */
  mergeCells?: VxeTablePropTypes.MergeCells<D>
  /**
   * 临时合并指定的表尾单元格
   */
  mergeFooterCells?: VxeTablePropTypes.MergeFooterCells<D>
  /**
   * 临时合并表尾 (不能用于展开行，不建议用于固定列、树形结构)
   */
  mergeFooterItems?: VxeTablePropTypes.MergeFooterItems<D>
  /**
   * 不建议使用，自定义当前合并函数，该函数只用于合并已渲染的单元格，返回计算后的值（如果是虚拟滚动、展开行，不建议用于固定列、树形结构的场景，不能同时跨行与跨列）
   */
  spanMethod?: VxeTablePropTypes.SpanMethod<D>
  /**
   * 不建议使用，表尾合并行或列，该函数只用于合并已渲染的单元格，返回计算后的值 （如果是虚拟滚动、展开行，不建议用于固定列、树形结构的场景，不能同时跨行与跨列）
   */
  footerSpanMethod?: VxeTablePropTypes.FooterSpanMethod<D>
  /**
   * 设置所有内容过长时显示为省略号（如果是固定列建议设置该值，提升渲染速度）
   */
  showOverflow?: VxeTablePropTypes.ShowOverflow
  /**
   * 设置表头所有内容过长时显示为省略号
   */
  showHeaderOverflow?: VxeTablePropTypes.ShowHeaderOverflow
  /**
   * 设置表尾所有内容过长时显示为省略号
   */
  showFooterOverflow?: VxeTablePropTypes.ShowFooterOverflow
  /**
   * 保持原始值的状态，被某些功能所依赖，比如编辑状态、还原数据等（开启后影响性能，具体取决于数据量）
   */
  keepSource?: VxeTablePropTypes.KeepSource
  /**
   * 自动监听父元素的变化去重新调用 recalculate  方法计算样式（对于父元素可能存在动态变化、显示隐藏的容器中、列宽异常等场景中的可能会用到）
   */
  autoResize?: VxeTablePropTypes.AutoResize
  /**
   * 自动跟随某个属性的变化去重新计算样式，和手动调用 recalculate 方法是一样的效果（对于通过某个属性来控制显示/隐藏切换时可能会用到）
   */
  syncResize?: VxeTablePropTypes.SyncResize
  /**
   * 列配置信息
   */
  columnConfig?: VxeTablePropTypes.ColumnConfig<D>
  /**
   * 行配置信息
   */
  rowConfig?: VxeTablePropTypes.RowConfig<D>
  /**
   * 单元格配置项
   */
  cellConfig?: VxeTablePropTypes.CellConfig<D>
  /**
   * 表头单元格配置项
   */
  headerCellConfig?: VxeTablePropTypes.HeaderCellConfig<D>
  /**
   * 表尾单元格配置项
   */
  footerCellConfig?: VxeTablePropTypes.FooterCellConfig<D>
  /**
   * 数据聚合配置项
   */
  aggregateConfig?: VxeTablePropTypes.AggregateConfig<D>
  /**
   * 聚合函数计算精度配置项
   */
  aggregateAccuracyConfig?: VxeTablePropTypes.AggregateAccuracyConfig<D>
  /**
   * 已废弃，请使用 aggregate-config
   */
  rowGroupConfig?: VxeTablePropTypes.RowGroupConfig<D>
  /**
   * 当前行配置信息
   */
  currentRowConfig?: VxeTablePropTypes.CurrentRowConfig<D>
  /**
   * 当前列配置信息
   */
  currentColumnConfig?: VxeTablePropTypes.CurrentColumnConfig<D>
  /**
   * 已废弃，被 row-drag-config 替换
   */
  dragConfig?: VxeTablePropTypes.DragConfig<D>
  /**
   * 行拖拽配置项
   */
  rowDragConfig?: VxeTablePropTypes.RowDragConfig<D>
  /**
   * 列拖拽配置项
   */
  columnDragConfig?: VxeTablePropTypes.ColumnDragConfig<D>
  /**
   * 个性化信息配置项
   */
  customConfig?: VxeTablePropTypes.CustomConfig<D>
  /**
   * 不建议使用，响应式布局配置项
   */
  resizeConfig?: VxeTablePropTypes.ResizeConfig
  /**
   * 列宽拖动配置项
   */
  resizableConfig?: VxeTablePropTypes.ResizableConfig<D>
  /**
  /**
   * 序号配置项
   */
  seqConfig?: VxeTablePropTypes.SeqConfig<D>
  /**
   * 排序配置项
   */
  sortConfig?: VxeTablePropTypes.SortConfig<D>
  /**
   * 筛选配置项
   */
  filterConfig?: VxeTablePropTypes.FilterConfig<D>
  /**
   * 浮动筛选配置项
   */
  floatingFilterConfig?: VxeTablePropTypes.FloatingFilterConfig<D>
  /**
   * 单选框配置项
   */
  radioConfig?: VxeTablePropTypes.RadioConfig<D>
  /**
   * 复选框配置项
   */
  checkboxConfig?: VxeTablePropTypes.CheckboxConfig<D>
  /**
   * 表头提示信息配置项
   */
  headerTooltipConfig?: VxeTablePropTypes.HeaderTooltipConfig<D>
  /**
   * tooltip 配置项
   */
  tooltipConfig?: VxeTablePropTypes.TooltipConfig<D>
  /**
   * 表尾提示信息配置项
   */
  footerTooltipConfig?: VxeTablePropTypes.FooterTooltipConfig<D>
  /**
   * 导出配置项
   */
  exportConfig?: VxeTablePropTypes.ExportConfig<D>
  /**
   * 导入配置项
   */
  importConfig?: VxeTablePropTypes.ImportConfig<D>
  /**
   * 打印配置项
   */
  printConfig?: VxeTablePropTypes.PrintConfig<D>
  /**
   * 展开行配置项
   */
  expandConfig?: VxeTablePropTypes.ExpandConfig<D>
  /**
   * 树形结构配置项
   */
  treeConfig?: VxeTablePropTypes.TreeConfig<D>
  /**
   * 右键菜单配置项
   */
  menuConfig?: VxeTablePropTypes.MenuConfig<D>
  /**
   * 鼠标配置项
   */
  mouseConfig?: VxeTablePropTypes.MouseConfig
  /**
   * 区域选取配置项
   */
  areaConfig?: VxeTablePropTypes.AreaConfig<D>
  /**
   * 查找/替换配置项
   */
  fnrConfig?: VxeTablePropTypes.FnrConfig<D>
  /**
   * 按键配置项
   */
  keyboardConfig?: VxeTablePropTypes.KeyboardConfig<D>
  /**
   * 复制/粘贴配置项
   */
  clipConfig?: VxeTablePropTypes.ClipConfig<D>
  /**
   * 可编辑配置项
   */
  editConfig?: VxeTablePropTypes.EditConfig<D>
  /**
   * 数据状态监听配置项
   */
  editDirtyConfig?: VxeTablePropTypes.EditDirtyConfig
  /**
   * 校验配置项
   */
  validConfig?: VxeTablePropTypes.ValidConfig<D>
  /**
   * 校验规则配置项
   */
  editRules?: VxeTablePropTypes.EditRules<D>
  /**
   * 撤销/恢重做历史配置项
   */
  undoRedoHistoryConfig?: VxeTablePropTypes.UndoRedoHistoryConfig
  /**
   * 空数据时显示的内容
   */
  emptyText?: VxeTablePropTypes.EmptyText
  /**
   * 空内容渲染配置项，empty-render 的优先级大于 empty-text
   */
  emptyRender?: VxeTablePropTypes.EmptyRender
  /**
   * 加载中配置项
   */
  loadingConfig?: VxeTablePropTypes.LoadingConfig
  /**
   * 已废弃，请使用 virtual-x-config
   */
  scrollX?: VxeTablePropTypes.ScrollX
  /**
   * 已废弃，请使用 virtual-y-config
   */
  scrollY?: VxeTablePropTypes.ScrollY
  /**
   * 横向虚拟滚动配置项
   */
  virtualXConfig?: VxeTablePropTypes.VirtualXConfig
  /**
   * 纵向虚拟滚动配置项
   */
  virtualYConfig?: VxeTablePropTypes.VirtualYConfig
  /**
   * 是否使用虚拟滚动条
   */
  useScrollbar?: VxeTablePropTypes.UseScrollbar
  /**
   * 滚动条配置项
   */
  scrollbarConfig?: VxeTablePropTypes.ScrollbarConfig
  /**
   * 渲染器配置项
   */
  rendererConfig?: VxeTablePropTypes.RendererConfig
  /**
   * 自定义参数（可以用来存放一些自定义的数据）
   */
  params?: VxeTablePropTypes.Params

  /**
   * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
   */
  zIndex?: VxeTablePropTypes.ZIndex

  /**
   * 已废弃，被 column-config.resizable 替换
   */
  resizable?: VxeTablePropTypes.Resizable
  /**
   * 已废弃，被 row-config.isCurrent 替换
   */
  highlightCurrentRow?: VxeTablePropTypes.HighlightCurrentRow
  /**
   * 已废弃，被 row-config.isHover 替换
   */
  highlightHoverRow?: VxeTablePropTypes.HighlightHoverRow
  /**
   * 已废弃，被 column-config.isCurrent 替换
   */
  highlightCurrentColumn?: VxeTablePropTypes.HighlightCurrentColumn
  /**
   * 已废弃，被 column-config.isHover 替换
   */
  highlightHoverColumn?: VxeTablePropTypes.HighlightHoverColumn
  /**
   * 已废弃
   * @deprecated
   */
  highlightCell?: VxeTablePropTypes.HighlightCell
  /**
   * 已废弃，被 column-config.useKey 替换
   */
  columnKey?: VxeTablePropTypes.ColumnKey
  /**
   * 已废弃，被 row-config.useKey 替换
   */
  rowKey?: VxeTablePropTypes.RowKey
  /**
   * 已废弃，被 row-config.keyField 替换
   */
  rowId?: VxeTablePropTypes.RowId
  /**
   * 已废弃，已废弃
   * @deprecated
   */
  fit?: VxeTablePropTypes.Fit
  /**
   * 已废弃，已废弃
   * @deprecated
   */
  animat?: VxeTablePropTypes.Animat
  /**
   * 已废弃，已废弃
   * @deprecated
   */
  delayHover?: VxeTablePropTypes.DelayHover
}

export interface TablePrivateComputed<D = any> {
  computeSize: ComputedRef<VxeComponentSizeType>
  computeIsVScrollbar: ComputedRef<VxeComponentIsVScrollbar>
  computeTableId: ComputedRef<string>
  computeTableStyle: ComputedRef<VxeComponentStyleType>
  computeRowField: ComputedRef<string>
  computeEditDirtyOpts: ComputedRef<VxeTablePropTypes.EditDirtyConfig>
  computeValidOpts: ComputedRef<VxeTablePropTypes.ValidOpts<D>>
  computeVirtualXOpts: ComputedRef<VxeTablePropTypes.VirtualXConfig & { gt: number }>
  computeVirtualYOpts: ComputedRef<VxeTablePropTypes.VirtualYConfig & { gt: number }>
  computeScrollbarOpts: ComputedRef<VxeTablePropTypes.ScrollbarConfig>
  computeScrollbarXOpts: ComputedRef<VxeTablePropTypes.ScrollbarXConfig>
  computeScrollbarYOpts: ComputedRef<VxeTablePropTypes.ScrollbarYConfig>
  computeScrollXHeight: ComputedRef<number | undefined>
  computeScrollYWidth: ComputedRef<number | undefined>
  computeScrollXVisible: ComputedRef<'auto' | 'visible' | 'hidden' | boolean | undefined>
  computeScrollYVisible: ComputedRef<'auto' | 'visible' | 'hidden' | boolean | undefined>
  computeScrollXAutoHide: ComputedRef<VxeScrollbarPropTypes.AutoHide | undefined>
  computeScrollYAutoHide: ComputedRef<VxeScrollbarPropTypes.AutoHide | undefined>
  computeScrollbarXToTop: ComputedRef<boolean>
  computeScrollbarYToLeft: ComputedRef<boolean>
  computeScrollbarWrapperClss: ComputedRef<string>
  computeColumnOpts: ComputedRef<VxeTablePropTypes.ColumnOpts>
  computeCurrentColumnOpts: ComputedRef<VxeTablePropTypes.CurrentColumnConfig>
  computeScrollXThreshold: ComputedRef<number>
  computeScrollYThreshold: ComputedRef<number>
  computeRowHeightMaps: ComputedRef<{
    default: number
    medium: number
    small: number
    mini: number
  }>
  computeDefaultRowHeight: ComputedRef<number>
  computeCellOpts: ComputedRef<VxeTablePropTypes.CellConfig>
  computeHeaderCellOpts: ComputedRef<VxeTablePropTypes.HeaderCellConfig>
  computeFooterCellOpts: ComputedRef<VxeTablePropTypes.FooterCellConfig>
  computeRowOpts: ComputedRef<VxeTablePropTypes.RowOpts>
  computeAggregateOpts: ComputedRef<VxeTablePropTypes.AggregateConfig>
  computeAggregateAccuracyOpts: ComputedRef<VxeTablePropTypes.AggregateAccuracyConfig>
  computeCurrentRowOpts: ComputedRef<VxeTablePropTypes.CurrentRowConfig>
  computeRowDragOpts: ComputedRef<VxeTablePropTypes.RowDragConfig>
  computeColumnDragOpts: ComputedRef<VxeTablePropTypes.ColumnDragConfig>
  computeResizeOpts: ComputedRef<VxeTablePropTypes.ResizeOpts>
  computeResizableOpts: ComputedRef<VxeTablePropTypes.ResizableOpts<D>>
  computeSeqOpts: ComputedRef<VxeTablePropTypes.SeqOpts<D>>
  computeRadioOpts: ComputedRef<VxeTablePropTypes.RadioOpts<D>>
  computeCheckboxOpts: ComputedRef<VxeTablePropTypes.CheckboxOpts<D>>
  computeTooltipOpts: ComputedRef<VxeTablePropTypes.TooltipConfig<D>>
  computeHeaderTooltipOpts: ComputedRef<VxeTablePropTypes.HeaderTooltipConfig<D>>
  computeFooterTooltipOpts: ComputedRef<VxeTablePropTypes.FooterTooltipConfig<D>>
  computeEditOpts: ComputedRef<VxeTablePropTypes.EditOpts<D>>
  computeSortOpts: ComputedRef<VxeTablePropTypes.SortConfig<D>>
  computeFilterOpts: ComputedRef<VxeTablePropTypes.FilterOpts<D>>
  computeFloatingFilterOpts: ComputedRef<VxeTablePropTypes.FloatingFilterConfig<D>>
  computeMouseOpts: ComputedRef<VxeTablePropTypes.MouseOpts>
  computeAreaOpts: ComputedRef<VxeTablePropTypes.AreaOpts>
  computeKeyboardOpts: ComputedRef<VxeTablePropTypes.KeyboardOpts>
  computeClipOpts: ComputedRef<VxeTablePropTypes.ClipOpts<D>>
  computeFnrOpts: ComputedRef<VxeTablePropTypes.FNROpts<D>>
  computeHeaderMenu: ComputedRef<VxeTableDefines.MenuFirstOption>
  computeBodyMenu: ComputedRef<VxeTableDefines.MenuFirstOption>
  computeFooterMenu: ComputedRef<VxeTableDefines.MenuFirstOption>
  computeIsContentMenu: ComputedRef<boolean>
  computeMenuList: ComputedRef<any[]>
  computeMenuOpts: ComputedRef<VxeTablePropTypes.MenuOpts<D>>
  computeExportOpts: ComputedRef<VxeTablePropTypes.ExportOpts>
  computeImportOpts: ComputedRef<VxeTablePropTypes.ImportOpts>
  computePrintOpts: ComputedRef<VxeTablePropTypes.PrintOpts>
  computeExpandOpts: ComputedRef<VxeTablePropTypes.ExpandOpts<D>>
  computeTreeOpts: ComputedRef<VxeTablePropTypes.TreeOpts<D>>
  computeShowTreeLine: ComputedRef<boolean>
  computeShowTreeRootLine: ComputedRef<boolean>
  computeEmptyOpts: ComputedRef<VxeTablePropTypes.EmptyOpts>
  computeLoadingOpts: ComputedRef<VxeTablePropTypes.LoadingOpts>
  computeCellOffsetWidth: ComputedRef<number>
  computeCustomOpts: ComputedRef<VxeTablePropTypes.CustomOpts<D>>
  computeLeftFixedWidth: ComputedRef<number>
  computeRightFixedWidth: ComputedRef<number>
  computeBodyMergeCoverFixed: ComputedRef<boolean>
  computeFixedColumnSize: ComputedRef<number>
  computeIsMaxFixedColumn: ComputedRef<boolean>
  computeKeepFields: ComputedRef<string[]>
  computeIsAllCheckboxDisabled: ComputedRef<boolean>
  computeIsHeaderRenderOptimize: ComputedRef<boolean>
  computeIsBodyRenderOptimize: ComputedRef<boolean>
  computeIsFooterRenderOptimize: ComputedRef<boolean>
  computeVirtualScrollBars: ComputedRef<{
    x: boolean
    y: boolean
  }>
  computeRowGroupFields: ComputedRef<string[] | null | undefined>
  computeRowGroupColumns: ComputedRef<VxeTableDefines.ColumnInfo[]>
  computeAggFuncColumns: ComputedRef<VxeTableDefines.ColumnInfo[]>
  computeUndoRedoHistoryOpts: ComputedRef<VxeTablePropTypes.UndoRedoHistoryConfig>
  computeRendererOpts: ComputedRef<VxeTablePropTypes.RendererConfig>

  /**
   * @deprecated
   */
  computeIsMenu: ComputedRef<boolean>
  /**
   * @deprecated
   */
  computeFNROpts: ComputedRef<VxeTablePropTypes.FNROpts<D>>
  /**
   * @deprecated
   */
  computeRowGroupOpts: ComputedRef<VxeTablePropTypes.RowGroupConfig>
  /**
   * @deprecated
   */
  computeSXOpts: ComputedRef<VxeTablePropTypes.VirtualXConfig & { gt: number }>
  /**
   * @deprecated
   */
  computeSYOpts: ComputedRef<VxeTablePropTypes.VirtualYConfig & { gt: number }>
}
export interface VxeTablePrivateComputed extends TablePrivateComputed, VxeUseSizeResult, VxeUseVScrollbarResult {}

export interface TableReactData<D = any> extends VxeUseInitVScrollbarReactData {
  updateColFlag: number
  // 低性能的静态列
  staticColumns: any[]
  // 渲染的列分组
  tableGroupColumn: VxeTableDefines.ColumnInfo[]
  // 可视区渲染的列
  tableColumn: VxeTableDefines.ColumnInfo[]
  // 渲染中的数据
  tableData: D[]
  // 是否启用了横向 X 可视渲染方式加载
  scrollXLoad: boolean
  // 是否启用了纵向 Y 可视渲染方式加载
  scrollYLoad: boolean
  // 是否存在纵向滚动条
  overflowY: boolean
  // 是否存在横向滚动条
  overflowX: boolean
  // 纵向滚动条的宽度
  scrollbarWidth: number
  // 横向滚动条的高度
  scrollbarHeight: number

  /**
   * 行高
   * @deprecated
   */
  rowHeight: number
  // 表格父容器的高度
  parentHeight: number
  // 是否使用分组表头
  isGroup: boolean
  isAllOverflow: boolean
  // 复选框属性，是否全选
  isAllSelected: boolean
  // 复选框属性，有选中且非全选状态
  isIndeterminate: boolean
  // 单选框属性，选中行
  selectRadioRowId: string | number | null
  // 表尾合计数据
  footerTableData: any[][]
  // 行分组列信息
  rowGroupColumn: VxeTableDefines.ColumnInfo | null | undefined
  // 展开列信息
  expandColumn: VxeTableDefines.ColumnInfo | null | undefined
  checkboxColumn: VxeTableDefines.ColumnInfo | null | undefined
  radioColumn: VxeTableDefines.ColumnInfo | null | undefined
  hasFixedColumn: boolean
  // 树节点列信息
  treeNodeColumn: any
  // 刷新列标识，当列筛选被改变时，触发表格刷新数据
  upDataFlag: number
  // 刷新列标识，当列的特定属性被改变时，触发表格刷新列
  reColumnFlag: number
  // 初始化标识
  initStore: {
    filter: boolean
    import: boolean
    export: boolean
    custom: boolean
  }
  // 个性化设置相关的信息
  customStore: VxeTableDefines.VxeTableCustomStoreObj
  customColumnList: VxeTableDefines.ColumnInfo[]
  // 当前选中的筛选列
  filterStore: VxeTableDefines.FilterStoreObj
  // 存放列相关的信息
  columnStore: {
    leftList: VxeTableDefines.ColumnInfo[]
    centerList: VxeTableDefines.ColumnInfo[]
    rightList: VxeTableDefines.ColumnInfo[]
    resizeList: VxeTableDefines.ColumnInfo[]
    pxList: VxeTableDefines.ColumnInfo[]
    pxMinList: VxeTableDefines.ColumnInfo[]
    autoMinList: VxeTableDefines.ColumnInfo[]
    scaleList: VxeTableDefines.ColumnInfo[]
    scaleMinList: VxeTableDefines.ColumnInfo[]
    autoList: VxeTableDefines.ColumnInfo[]
    remainList: VxeTableDefines.ColumnInfo[]
  }
  // 存放快捷菜单的信息
  ctxMenuStore: {
    selected: any
    visible: boolean
    showChild: boolean
    selectChild: VxeTableDefines.MenuFirstOption | VxeTableDefines.MenuChildOption | null
    list: VxeTableDefines.MenuFirstOption[][]
    style: any
    [key: string]: any
  }
  // 存放可编辑相关信息
  editStore: {
    indexs: {
      columns: VxeTableDefines.ColumnInfo[]
    }
    titles: {
      columns: VxeTableDefines.ColumnInfo[]
    }
    // 选中源
    selected: {
      row: D | null
      column: VxeTableDefines.ColumnInfo | null
      [key: string]: any
    }
    // 已复制源
    copyed: {
      cut: boolean
      rows: D[]
      columns: VxeTableDefines.ColumnInfo[]
      [key: string]: any
    }
    // 激活
    actived: {
      row: D | null
      column: VxeTableDefines.ColumnInfo | null
      [key: string]: any
    }
    // 当前被强制聚焦单元格，只会在鼠标点击后算聚焦
    focused: {
      row: D | null
      column: VxeTableDefines.ColumnInfo | null
      [key: string]: any
    }
  }
  // 存放 tooltip 相关信息
  tooltipStore: {
    row: D | null
    column: VxeTableDefines.ColumnInfo | null
    content: string
    visible: boolean
    type: null | 'header' | 'body' | 'footer'
    currOpts: {
      useHtml?: VxeTooltipPropTypes.UseHtml
      /**
       * 请使用 useHtml
       * @deprecated
       */
      useHTML?: VxeTooltipPropTypes.UseHTML
      enterable?: VxeTooltipPropTypes.Enterable
      theme?: VxeTooltipPropTypes.Theme
    }
  }
  // 存放数据校验相关信息
  validStore: {
    visible: boolean
  }
  validErrorMaps: {
    [key: string]: {
      row: D
      column: VxeTableDefines.ColumnInfo
      rule: any
      content: string
    }
  }
  // 导入相关信息
  importStore: VxeTableDefines.ImportStoreObj
  importParams: VxeTableDefines.ImportParamsObj
  // 导出相关信息
  exportStore: VxeTableDefines.ExportStoreObj
  exportParams: VxeTableDefines.ExportParamsObj

  rowHeightStore: {
    xlarge: number
    large: number
    default: number
    medium: number
    small: number
    mini: number
  }

  visiblwRowsFlag: number

  isRowGroupStatus: boolean
  rowGroupList: VxeTableDefines.RowGroupItem[]
  aggHandleFields: string[]
  aggHandleAggColumns: VxeTableDefines.ColumnInfo[]

  rowGroupExpandedFlag: number
  rowExpandedFlag: number
  treeExpandedFlag: number
  updateCheckboxFlag: number
  updateLazyLoadFlag: number
  pendingRowFlag: number
  insertRowFlag: number
  removeRowFlag: number

  mergeHeadFlag: number
  mergeBodyFlag: number
  mergeFootFlag: number

  scrollVMLoading: boolean
  scrollYHeight: number
  scrollYTop: number
  isScrollYBig: boolean
  scrollXLeft: number
  scrollXWidth: number
  isScrollXBig: boolean

  lazScrollLoading: boolean

  rowExpandHeightFlag: number
  calcCellHeightFlag: number
  resizeHeightFlag: number
  resizeWidthFlag: number

  isCustomStatus: boolean
  isCustomDragStatus: boolean
  ctPopupFlag: number

  isCrossDragRow: Boolean
  dragRowId: string | number | null
  isCrossDragCol: boolean
  dragColId: string | null
  dragTipText: string

  isDragResize: boolean
  isRowLoading: boolean
  isColLoading: boolean

  currColFlag: number
}

export interface TableInternalData<D = any> extends VxeUseInitVScrollbarInternalData {
  tZindex: number
  currKeyField: string
  isCurrDeepKey: boolean
  elemStore: {
    [key: string]: Ref<HTMLElement> | Ref<ComponentPublicInstance> | null
  }
  // 存放横向 X 虚拟滚动相关的信息
  scrollXStore: {
    preloadSize: number
    offsetSize: number
    visibleSize: number
    visibleStartIndex: number
    visibleEndIndex: number
    startIndex: number
    endIndex: number
  }
  // 存放纵向 Y 虚拟滚动相关信息
  scrollYStore: {
    adaptive?: boolean
    preloadSize: number
    offsetSize: number
    visibleSize: number
    visibleStartIndex: number
    visibleEndIndex: number
    startIndex: number
    endIndex: number
  }
  // 表格宽度
  tableWidth: number
  // 表格高度
  tableHeight: number
  customHeight: number
  customMinHeight: number
  customMaxHeight: number

  selectRadioRowObj?: D | null

  // 当前 hover 行
  hoverRowObj: D | null
  hoverRowId: string | number | null
  hoverCol: VxeTableDefines.ColumnInfo[] | null
  // 当前行
  currentRowObj: D | null
  currentRowId: string | number | null
  currentCol: VxeTableDefines.ColumnInfo | null

  resizeObserver?: ResizeObserver

  // 单选框属性，已选中保留的行
  radioReserveRow: any
  // 复选框属性，已选中保留的行
  checkboxReserveRowMap: Map<string | number, D>
  // 行数据，已展开保留的行集合
  rowExpandedReserveRowMap: Map<string | number, D>
  // 树结构数据，已展开保留的行集合
  treeExpandedReserveRowMap: Map<string | number, D>
  // 树结构数据，不确定状态的集合
  treeIndeterminateRowMaps: Map<string | number, D>
  // 列表完整数据、条件处理后
  tableFullData: D[]
  afterFullData: D[]
  afterTreeFullData: D[]
  afterGroupFullData: D[]
  // 列表条件处理后数据集合
  afterFullRowMaps: Map<string | number, D>
  tableSynchData: D[]
  tableSourceData: D[]
  // 树的全量数据、条件处理后
  tableFullTreeData: D[]
  // 行分组全量数据、条件处理后
  tableFullGroupData: D[]
  // 收集的列配置（带分组）
  collectColumn: VxeTableDefines.ColumnInfo[]
  // 完整所有列（不带分组）
  tableFullColumn: VxeTableDefines.ColumnInfo[]
  // 渲染所有列
  visibleColumn: VxeTableDefines.ColumnInfo[]

  // 全量数据集（包括当前和已删除）
  fullAllDataRowIdData: Map<string | number, VxeTableDefines.RowCacheItem<D>>
  // 数据集（仅当前）
  fullDataRowIdData: Map<string | number, VxeTableDefines.RowCacheItem<D>>
  // 数据集（仅可视）
  visibleDataRowIdData: Map<string | number, D>

  headerFullDataColData: Map<string, VxeTableDefines.HeaderColCacheItem>
  footerFullDataRowData: Map<number, VxeTableDefines.FooterRowCacheItem>

  keepUpdateFieldMaps: Set<string>

  sourceDataRowIdData: Map<string | number, D>
  fullColumnIdData: Map<string, VxeTableDefines.ColumnCacheItem<D>>
  fullColumnFieldData: Map<string, VxeTableDefines.ColumnCacheItem<D>>
  fullCellHeightMaps: Map<string | number, Record<string, number>>

  fullCellStoreMaps: Map<
    string | number,
    Record<
      string,
      {
        value: any
        result: Record<string, any>
      }
    >
  >

  // 合并表头单元格的数据
  mergeHeaderList: VxeTableDefines.MergeItem<D>[]
  mergeHeaderMaps: Map<string, VxeTableDefines.MergeItem>
  // 已合并单元格数据集合
  mergeHeaderCellMaps: Map<string, VxeTableDefines.MergeCacheItem>
  mergeHeaderRowMaps: Map<string, VxeTableDefines.MergeCacheRow>
  mergeHeaderColMaps: Map<string, VxeTableDefines.MergeCacheCol>
  // 合并单元格的数据
  mergeBodyList: VxeTableDefines.MergeItem<D>[]
  mergeBodyMaps: Map<string, VxeTableDefines.MergeItem>
  // 已合并单元格数据集合
  mergeBodyCellMaps: Map<string, VxeTableDefines.MergeCacheItem>
  mergeBodyRowMaps: Map<string, VxeTableDefines.MergeCacheRow>
  mergeBodyColMaps: Map<string, VxeTableDefines.MergeCacheCol>
  // 合并表尾单元格的数据
  mergeFooterList: VxeTableDefines.MergeItem<D>[]
  mergeFooterMaps: Map<string, VxeTableDefines.MergeItem>
  mergeFooterRowMaps: Map<string, VxeTableDefines.MergeCacheRow>
  mergeFooterColMaps: Map<string, VxeTableDefines.MergeCacheCol>
  // 已合并表尾数据集合
  mergeFooterCellMaps: Map<string, VxeTableDefines.MergeCacheItem>

  // 已展开的行
  rowExpandedMaps: Map<string, D | null>
  // 懒加载中的展开行
  rowExpandLazyLoadedMaps: Set<string | number>
  // 已展开的分组行
  rowGroupExpandedMaps: Map<string | number, D | null>
  // 已展开树节点
  treeExpandedMaps: Map<string | number, D | null>
  // 懒加载中的树节点的集合
  treeExpandLazyLoadedMaps: Set<string | number>
  // 复选框属性，已选中的行集合
  selectCheckboxMaps: Map<string | number, D>
  // 已标记的对象集
  pendingRowMaps: Map<string | number, D | null>
  // 已新增的临时行
  insertRowMaps: Map<string | number, D | null>
  // 已删除行
  removeRowMaps: Map<string | number, D | null>

  // 单元格值缓存
  cvCacheMaps: Map<string | number, any>

  // 上一个拖动的行
  prevDragRow?: any
  // 上一个拖动的列
  prevDragCol?: VxeTableDefines.ColumnInfo | null
  prevDragToChild?: boolean
  prevDragPos?: 'top' | 'bottom' | 'left' | 'right' | ''

  dragRowlObj?: any
  dragColObj?: VxeTableDefines.ColumnInfo | null

  // 特殊标识
  inited: boolean
  tooltipTimeout: any
  initStatus: boolean
  isActivated: boolean

  keyCtxTimeout?: undefined | number

  // 刷新布局
  rceTimeout?: undefined | number
  rceRunTime?: undefined | number
  rceDelay: number

  rsePending?: boolean

  // 滚动属性
  intoRunScroll?: boolean
  inVirtualScroll?: boolean
  inWheelScroll?: boolean

  inHeaderScroll?: boolean
  inBodyScroll?: boolean
  inFooterScroll?: boolean
  scrollRenderType?: '' | 'left' | 'right'

  isSyncGanttScrollTop?: boolean

  // 同步滚动
  lcsTimeout?: undefined | number
  lcsRunTime?: undefined | number

  // 横向虚拟
  lxRunTime?: undefined | number
  lxTimeout?: undefined | number
  // 纵向虚拟
  lyRunTime?: undefined | number
  lyTimeout?: undefined | number

  // 动态高度
  chRunTime?: undefined | number
  chTimeout?: undefined | number

  isResizeCellHeight?: boolean

  autoHeightTimer1?: undefined | number
  autoHeightTimer2?: undefined | number

  // 展开手风琴
  treeEATime?: undefined | number

  // 甘特图
  xeGanttView?: VxeGanttViewConstructor & VxeGanttViewPrivateMethods

  // 表头高度
  tHeaderHeight: number
  // 表体高度
  tBodyHeight: number
  // 表尾高度
  tFooterHeight: number

  stackHistoryStore: {
    undoStacks: VxeTableDefines.HistoryStackObj<D>[]
    redoStacks: VxeTableDefines.HistoryStackObj<D>[]
  }

  teleportToWrapperElem: HTMLElement | null
  popupToWrapperElem: HTMLElement | null
  customPopupToElem: HTMLElement | null

  validRuleErr?: boolean

  // 最后滚动时间戳
  lastSTime: number

  // 内部属性
  _hasOjMp: boolean
  _sToTime?: any
  _lastResizeTime?: any
  _keyCtx?: any
  _lastCallTime?: any
  _importResolve?: ((...args: any[]) => any) | null
  _importReject?: ((...args: any[]) => any) | null
  _currFilterParams?: any
  _currMenuParams?: any
}

export interface TableMethods<DT = any> {
  dispatchEvent(type: ValueOf<VxeTableEmits>, params: Record<string, any>, evnt: Event | null): void
  /**
   * 获取根元素
   */
  getEl(): HTMLDivElement
  /**
   * 获取滚动视图元素
   */
  getScrollViewElem(): HTMLElement | null | undefined
  /**
   * 手动清除表格所有条件，还原到初始状态
   * 对于增删改查的场景中可能会用到，比如在数据保存之后清除表格缓存
   */
  clearAll(): Promise<void>
  /**
   * 该方法已废弃！！！
   * 同步 data 数据；如果用了该方法，那么组件将不再记录增删改的状态，只能自行实现对应逻辑
   * 对于某些特殊的场景，比如深层树节点元素发生变动时可能会用到
   * @deprecated
   */
  syncData(): Promise<void>
  /**
   * 手动处理数据，用于手动排序与筛选
   * 对于手动更改了排序、筛选...等条件后需要重新处理数据时可能会用到
   */
  updateData(): Promise<void>
  /**
   * 加载数据
   * @param data 数据
   */
  loadData(data: any[]): Promise<any>
  /**
   * 加载数据并恢复到初始状态
   * @param data 数据
   */
  reloadData(data: any[]): Promise<void>
  /**
   * 修改行数据
   * @param rows 行对象
   * @param record 新数据
   */
  setRow(rows: any | any[], record?: any): Promise<void>
  /**
   * 修改行数据并恢复到初始状态，比如编辑之后需要修改成未编辑状态
   * @param rows 行对象
   * @param record 新数据
   * @param field 指定字段名
   */
  reloadRow(rows: any | any[], record?: any, field?: string): Promise<void>
  /**
   * 获取自定义的 params 属性
   */
  getParams(): any
  /**
   * 用于树结构，给行数据加载子节点
   * @param row 行对象
   * @param children 子节点
   */
  loadTreeChildren(row: any, children: any[]): Promise<any[]>
  /**
   * 加载列配置
   * @param columns 列对象
   */
  loadColumn(columns: (VxeTableDefines.ColumnOptions | VxeTableDefines.ColumnInfo)[]): Promise<any>
  /**
   * 加载列配置并恢复到初始状态
   * @param columns 列对象
   */
  reloadColumn(columns: (VxeTableDefines.ColumnOptions | VxeTableDefines.ColumnInfo)[]): Promise<any>
  /**
   * 根据 tr 元素获取对应的 row 信息
   * @param tr 行节点元素
   */
  getRowNode(trElem: HTMLElement): {
    rowid: string
    item: any
    items: any[]
    index: number
    parent?: any
  } | null
  /**
   * 根据 th/td 元素获取对应的 column 信息
   * @param cell 单元格节点元素
   */
  getColumnNode(cellElem: HTMLElement): {
    colid: string
    item: VxeTableDefines.ColumnInfo
    items: VxeTableDefines.ColumnInfo[]
    index: number
    parent: VxeTableDefines.ColumnInfo | null
  } | null
  /**
   * 根据 row 获取表格内置的序号
   * @param row 行对象
   */
  getRowSeq(row: any): string | number
  /**
   * 根据 row 获取相对于 data 中的索引
   * @param row 行对象
   */
  getRowIndex(row: any): number
  /**
   * 根据 row 获取相对于当前数据中的索引
   * @param row 行对象
   */
  getVTRowIndex(row: any): number
  /**
   * 根据 row 获取渲染中的虚拟索引
   * @param row 行对象
   */
  getVMRowIndex(row: any): number
  /**
   * 根据 column 获取相对于 columns 中的索引
   * @param column 列对象
   */
  getColumnIndex(column: VxeTableDefines.ColumnInfo | null): number
  /**
   * 根据 column 获取相对于当前表格列中的索引
   * @param column 列对象
   */
  getVTColumnIndex(column: VxeTableDefines.ColumnInfo | null): number
  /**
   * 根据 column 获取渲染中的虚拟索引
   * @param column 列对象
   */
  getVMColumnIndex(column: VxeTableDefines.ColumnInfo | null): number
  /**
   * 创建 data 对象
   * 对于某些特殊场景可能会用到，会自动对数据的字段名进行检测，如果不存在就自动定义
   * @param records 数据
   */
  createData(records: any[]): Promise<any[]>
  /**
   * 创建 Row|Rows 对象
   * 对于某些特殊场景需要对数据进行手动插入时可能会用到
   * @param records 数据
   */
  createRow(records: any | any[]): Promise<any | any[]>
  // /**
  //  * 将表格数据转成原始数据
  //  * 会自动去掉主键等内部属性
  //  * @param rows
  //  */
  // toOriginalRecords(rows: any[]): DT[]
  /**
   * 只对 keep-source 开启有效，还原指定行 row 或者整个表格的数据
   * @param rows 指定行
   * @param field 字段名
   */
  revertData(rows?: any | any[], field?: string): Promise<any>
  /**
   * 手动清空单元格内容，如果不传参数，则清空整个表格内容，如果传了行则清空指定行内容，如果传了指定字段，则清空该字段内容
   * @param rows 指定行
   * @param field 字段名
   */
  clearData(rows?: any | any[], field?: string): Promise<any>
  /**
   * 处理单元格数据，会自动在值发生改变时执行（当需要对运算量较大的数据进行缓存时可能会用到）
   */
  effectCellData(row: any, column: VxeTableDefines.ColumnInfo, options: VxeTableDefines.CellCacheHandleOptions): VxeTableDefines.CellCacheResultObj
  /**
   * 获取单元格 td 元素
   */
  getCellElement(row: any, fieldOrColumn: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | null): HTMLElement | null
  /**
   * 获取单元格显示值
   */
  getCellLabel(row: any, fieldOrColumn: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | null): string | number | null
  /**
   * 更新单元格显示值
   */
  updateCellLabel(row: any, fieldOrColumn: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | null): string | number | null
  /**
   * 清除单元格格式化缓存
   */
  clearFormatterCache(isUpdate?: boolean): Promise<void>
  /**
   * 获取表头单元格显示值
   */
  getHeaderCellLabel(fieldOrColumn: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | null): string
  /**
   * 更新表头单元格显示值
   */
  updateHeaderCellLabel(fieldOrColumn: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | null): string
  /**
   * 清除表头单元格格式化缓存
   */
  clearHeaderFormatterCache(isUpdate?: boolean): Promise<void>
  /**
   * 获取表尾单元格显示值
   */
  getFooterCellLabel(row: any, fieldOrColumn: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | null): string | number | null
  /**
   * 更新表尾单元格显示值
   */
  updateFooterCellLabel(row: any, fieldOrColumn: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | null): string | number | null
  /**
   * 清除表尾单元格格式化缓存
   */
  clearFooterFormatterCache(isUpdate?: boolean): Promise<void>
  /**
   * 用于 edit-config，判断行是否为新增的临时数据
   * @param row 指定行
   */
  isInsertByRow(row: any | null): boolean
  /**
   * 判断行是否被删除
   * @param row 指定行
   */
  isRemoveByRow(row: any | null): boolean
  /**
   * 删除所有新增的临时数据
   */
  removeInsertRow(): Promise<{ row: any; rows: any[] }>
  /**
   * 只对 keep-source 开启有效，判断行数据是否发生改变
   * @param row 指定行
   * @param field 指定字段
   */
  isUpdateByRow(row: any, field?: string | null): boolean
  /**
   * 用于 edit-config，获取已修改的单元格数据
   */
  getUpdateCells(): VxeTableDefines.UpdateCellObj<DT>[]
  /**
   * 获取表格的可视列，也可以指定索引获取列
   * @param columnIndex 列索引
   */
  getColumns(): VxeTableDefines.ColumnInfo[]
  getColumns(columnIndex?: number): VxeTableDefines.ColumnInfo
  /**
   * 根据列获取列的唯一主键
   * @param fieldOrColumn
   */
  getColid(fieldOrColumn: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | null): string | null
  /**
   * 根据列的唯一主键获取列
   * @param colid 列主键
   */
  getColumnById(colid: string | null): VxeTableDefines.ColumnInfo | null
  /**
   * 根据列的字段名获取列
   * @param field 字段名
   */
  getColumnByField(field: VxeColumnPropTypes.Field | null): VxeTableDefines.ColumnInfo | null
  /**
   * 根据列获取列的唯一主键
   * @param fieldOrColumn
   */
  getParentColumn(fieldOrColumn: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | null): VxeTableDefines.ColumnInfo | null
  /**
   * 获取当前表格的列
   * 收集到的全量列、全量表头列、处理条件之后的全量表头列、当前渲染中的表头列
   */
  getTableColumn(): {
    collectColumn: VxeTableDefines.ColumnInfo[]
    fullColumn: VxeTableDefines.ColumnInfo[]
    visibleColumn: VxeTableDefines.ColumnInfo[]
    tableColumn: VxeTableDefines.ColumnInfo[]
  }
  /**
   * 移动列到指定列的位置
   * @param fieldOrColumn
   * @param targetFieldOrColumn 列对象、列字段、移动偏移量
   * @param options
   */
  moveColumnTo(
    fieldOrColumn: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo,
    targetFieldOrColumn: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | number,
    options?: {
      /**
       * 只对 row-drag-config.isCrossDrag 有效，允许跨层级移动
       */
      isCrossDrag?: boolean
      /**
       * 只对 column-drag-config.isToChildDrag 有效，移动成子级
       */
      dragToChild?: boolean
      /**
       * 移动到目标列的左边或右边位置
       */
      dragPos?: 'left' | 'right' | '' | null
    }
  ): Promise<{
    status: boolean
  }>
  /**
   * 移动行到指定行的位置
   * @param rowidOrRow
   * @param targetRowidOrRow 行对象、行主键、移动偏移量
   * @param options
   */
  moveRowTo(
    rowidOrRow: any,
    targetRowidOrRow: any,
    options?: {
      /**
       * 只对 row-drag-config.isCrossDrag 有效，允许跨层级移动
       */
      isCrossDrag?: boolean
      /**
       * 只对 row-drag-config.isToChildDrag 有效，移动成子级
       */
      dragToChild?: boolean
      /**
       * 移动到目标行的上方或下方位置
       */
      dragPos?: 'top' | 'bottom' | '' | null
    }
  ): Promise<{
    status: boolean
  }>
  /**
   * 获取表格的全量列
   */
  getFullColumns(): VxeTableDefines.ColumnInfo[]
  /**
   * 获取数据，和 data 的行为一致，也可以指定索引获取数据
   */
  getData(): DT[]
  getData(rowIndex: number): DT
  /**
   * 用于 type=checkbox，获取已选中的行数据；如果 isFull=true 则包含完整当前列表（包含筛选）；否则返回当前列表
   */
  getCheckboxRecords(isFull?: boolean): DT[]
  /**
   * 只对 tree-config 有效，用于树形结构，获取指定行的子级
   */
  getTreeRowChildren(rowOrRowid: any): DT[]
  /**
   * 只对 tree-config 有效，用于树形结构，获取指定行的层级
   */
  getTreeRowLevel(rowOrRowid: any): number
  /**
   * 只对 tree-config 有效，用于树形结构，获取指定行的父级
   */
  getTreeParentRow(rowOrRowid: any): DT | null
  /**
   * 已废弃，请使用 getTreeParentRow
   * @deprecated
   */
  getParentRow(rowOrRowid: any): DT | null
  /**
   * 根据行的唯一主键获取行
   * @param rowid 行主键
   */
  getRowById(rowid: string | number | null): DT | null
  /**
   * 根据行获取行的唯一主键
   * @param row 行对象
   */
  getRowid(row: any | null): string
  /**
   * 获取当前表格的数据
   * 完整的全量表体数据、处理条件之后的全量表体数据、当前渲染中的表体数据、当前渲染中的表尾数据
   */
  getTableData(): {
    fullData: DT[]
    visibleData: DT[]
    tableData: DT[]
    footerData: DT[]
  }
  /**
   * 获取表格的全量数据，如果是 tree-config 则返回带层级的树结构
   */
  getFullData(): DT[]
  /**
   * 设置指定列为固定列
   * @param fieldOrColumns 列对象或字段名,支持传多个
   */
  setColumnFixed(fieldOrColumns: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | VxeColumnPropTypes.Field[] | VxeTableDefines.ColumnInfo[], fixed: VxeColumnPropTypes.Fixed): Promise<void>
  /**
   * 取消指定的固定列
   * @param fieldOrColumns 列对象或字段名,支持传多个
   */
  clearColumnFixed(fieldOrColumns: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | VxeColumnPropTypes.Field[] | VxeTableDefines.ColumnInfo[]): Promise<void>
  /**
   * 隐藏指定列
   * @param fieldOrColumns 列对象或字段名,支持传多个
   */
  hideColumn(fieldOrColumns: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | VxeColumnPropTypes.Field[] | VxeTableDefines.ColumnInfo[]): Promise<void>
  /**
   * 显示指定列
   * @param fieldOrColumns 列对象或字段名,支持传多个
   */
  showColumn(fieldOrColumn: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | VxeColumnPropTypes.Field[] | VxeTableDefines.ColumnInfo[]): Promise<void>
  /**
   * 设置列宽
   * @param fieldOrColumns 列对象或字段名,支持传多个
   * @param width 宽度 %，px
   */
  setColumnWidth(fieldOrColumns: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | VxeColumnPropTypes.Field[] | VxeTableDefines.ColumnInfo[], width: number | string): Promise<{ status: boolean }>
  /**
   * 获取列宽
   * @param fieldOrColumn 列对象或字段名
   */
  getColumnWidth(fieldOrColumn: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo): number
  /**
   * 已废弃，被 resetCustom 替换
   * @deprecated
   */
  resetColumn(
    options?:
      | boolean
      | {
          visible?: boolean
          resizable?: boolean
          fixed?: boolean
          order?: boolean
        }
  ): Promise<void>
  /**
   * 刷新列配置
   * 对于动态修改属性、显示/隐藏列等场景下可能会用到
   * 如果传 true 则会检查列顺序并排序
   */
  refreshColumn(resiveOrder?: boolean): Promise<void>
  /**
   * 批量设置行高
   * @param heightConf
   */
  setRowHeightConf(heightConf: Record<string, number>): Promise<{ status: boolean }>
  /**
   * 批量获取行高
   */
  getRowHeightConf(isFull?: boolean): Record<string, number>
  /**
   * 设置行高
   * @param rowOrId 指定单行或多行
   * @param height 高度
   */
  setRowHeight(rowOrId: any | any[], height: number | string): Promise<{ status: boolean }>
  /**
   * 手动计算单元格高度，只对自定义行高时有效
   * @param rowOrId 指定单行或多行
   */
  recalcRowHeight(rowOrId: any | any[]): Promise<{ status: boolean }>
  /**
   * 获取指定行的高度
   * @param rowOrId
   */
  getRowHeight(rowOrId: any): number
  /**
   * 刷新滚动操作，手动同步滚动相关位置
   * 对于某些特殊的操作，比如滚动条错位、固定列不同步
   */
  refreshScroll(): Promise<void>
  /**
   * 重新计算表格，如果传 true 则进行完整计算
   * 对于某些特殊场景可能会用到，比如隐藏的表格、重新计算列宽...等
   */
  recalculate(refull?: boolean): Promise<void>
  /**
   * 打开 tooltip 提示
   * @param target 目标元素
   * @param content 内容
   */
  openTooltip(target: HTMLElement, content: string | number): Promise<any>
  /**
   * 关闭 tooltip 提示
   */
  closeTooltip(): Promise<any>
  /**
   * 用于 type=checkbox，设置行为选中状态，第二个参数为选中与否
   * @param rows 指定行
   * @param checked 是否选中
   */
  setCheckboxRow(rows: any | any[], checked: boolean | {
    /**
     * 是否勾选
     */
    checked: boolean
    /**
     * 如果存在子级，是否同步强制勾选
     */
    force: boolean
  }): Promise<any>
  /**
   * 已废弃，请使用 setCheckboxRowByKey
   * @deprecated
   */
  setCheckboxRowKey(keys: string | number | (string | number)[] | null | undefined, checked: boolean): Promise<any>
  /**
   * 用于 type=checkbox，设置行为选中状态，第二个参数为选中与否
   * @param keys 指定主键
   * @param checked 是否选中
   */
  setCheckboxRowByKey(keys: string | number | (string | number)[] | null | undefined, checked: boolean | {
    /**
     * 是否勾选
     */
    checked?: boolean
    /**
     * 如果存在子级，是否同步强制勾选
     */
    force?: boolean
  }): Promise<any>
  /**
   * 用于 type=checkbox，判断列头复选框是否被选中
   */
  isAllCheckboxChecked(): boolean
  /**
   * 用于 type=checkbox，判断列头复选框是否被半选
   */
  isAllCheckboxIndeterminate(): boolean
  /**
   * 用于 type=checkbox，判断复选行数据是否勾选
   * @param row 指定行
   */
  isCheckedByCheckboxRow(row: any): boolean
  /**
   * 用于 type=checkbox，判断复选行数据是否勾选
   * @param key 指定主键
   */
  isCheckedByCheckboxRowKey(key: string | number | null | undefined): boolean
  /**
   * 用于 type=checkbox，判断复选行数据是否半选
   * @param row 指定行
   */
  isIndeterminateByCheckboxRow(row: any): boolean
  /**
   * 用于 type=checkbox，判断复选行数据是否半选
   * @param key 指定主键
   */
  isIndeterminateByCheckboxRowKey(key: string | number | null | undefined): boolean
  /**
   * 用于 type=checkbox，切换某一行的选中状态
   * @param row 指定行
   */
  toggleCheckboxRow(row: any, options?: {
    /**
     * 如果存在子级，是否同步强制勾选
     */
    force?: boolean
  }): Promise<any>
  /**
   * 用于 type=checkbox，设置所有行的选中状态
   * @param checked 是否选中
   */
  setAllCheckboxRow(checked: boolean | {
    /**
     * 是否勾选
     */
    checked?: boolean
    /**
     * 如果存在子级，是否同步强制勾选
     */
    force?: boolean
  }): Promise<any>
  /**
   * 用于 radio-config.reserve，获取已保留选中的行数据
   */
  getRadioReserveRecord(isFull?: boolean): DT | null
  /**
   * 用于 radio-config.reserve，手动清空用户保留选中的行数据
   */
  clearRadioReserve(): Promise<any>
  /**
   * 用于 checkbox-config.reserve，获取已保留选中的行数据；如果 isFull=true 则包含完整当前列表（包含筛选）；否则返回当前列表
   */
  getCheckboxReserveRecords(isFull?: boolean): any[]
  /**
   * 用于 type=checkbox，获取半选状态的行数据；如果 isFull=true 则包含完整当前列表（包含筛选）；否则返回当前列表
   */
  getCheckboxIndeterminateRecords(isFull?: boolean): any[]
  /**
   * 用于 checkbox-config.reserve，手动清空用户保留选中的行数据
   */
  clearCheckboxReserve(): Promise<any>
  /**
   * 用于 type=checkbox，切换所有行的选中状态
   */
  toggleAllCheckboxRow(options?: {
    /**
     * 如果存在子级，是否同步强制勾选
     */
    force?: boolean
  }): Promise<any>
  /**
   * 用于 type=checkbox，手动清空用户的选择
   */
  clearCheckboxRow(): Promise<any>
  /**
   * 用于 row-config.isCurrent，设置某一行为高亮状态
   * @param row 指定行
   */
  setCurrentRow(row: any): Promise<any>
  /**
   * 用于 type=radio，判断单选行数据是否勾选
   * @param row 指定行
   */
  isCheckedByRadioRow(row: any | null): boolean
  /**
   * 用于 type=radio，判断单选行数据是否勾选
   * @param key 指定主键
   */
  isCheckedByRadioRowKey(key: string | number | null | undefined): boolean
  /**
   * 用于 type=radio，设置某一行为选中状态
   * @param row 指定行
   */
  setRadioRow(row: any): Promise<any>
  setRadioRowKey(key: string | number | null | undefined): Promise<any>
  /**
   * 用于 type=radio，设置某一行为选中状态
   * @param key 指定主键
   */
  setRadioByRowKey(key: string | number | null | undefined): Promise<any>
  /**
   * 将指定行设置为取消/标记待删除状态
   */
  setPendingRow(rows: any | any[], status: boolean): Promise<any>
  /**
   * 切换指定行的取消/标记待删除状态
   */
  togglePendingRow(rows: any | any[]): Promise<any>
  /**
   * 获取待删除状态的数据
   */
  getPendingRecords(): DT[]
  /**
   * 请使用 isPendingByRow
   * @deprecated
   */
  hasPendingByRow(row: any): boolean
  /**
   * 判断行是否为待删除状态
   * @param row 指定行
   */
  isPendingByRow(row: any): boolean
  /**
   * 清除所有标记状态
   */
  clearPendingRow(): Promise<any>
  /**
   * 手动清除临时合并的单元格
   */
  clearMergeCells(): Promise<any>
  /**
   * 手动清除临时合并的表头单元格
   */
  clearMergeHeaderCells(): Promise<any>
  /**
   * 手动清除临时合并的表尾单元格
   */
  clearMergeFooterCells(): Promise<any>
  clearMergeFooterItems(): Promise<any>
  /**
   * 用于 row-config.isCurrent，手动清空当前高亮的状态
   */
  clearCurrentRow(): Promise<any>
  /**
   * 用于 type=radio，手动清空用户的选择
   */
  clearRadioRow(): Promise<any>
  /**
   * 获取临时合并的单元格
   */
  getMergeCells(): VxeTableDefines.MergeInfo[]
  /**
   * 获取临时合并的表头单元格
   */
  getMergeHeaderCells(): VxeTableDefines.MergeInfo[]
  /**
   * 获取临时合并的表尾单元格
   */
  getMergeFooterCells(): VxeTableDefines.MergeInfo[]
  getMergeFooterItems(): VxeTableDefines.MergeInfo[]
  /**
   * 用于 column-config.isCurrent，获取当前列
   */
  getCurrentColumn(): VxeTableDefines.ColumnInfo | null
  /**
   * 用于 row-config.isCurrent，获取当前行的行数据
   */
  getCurrentRecord(isFull?: boolean): DT | null
  /**
   * 用于 type=radio，获取当已选中的行数据
   */
  getRadioRecord(isFull?: boolean): DT | null
  /**
   * 用于 column-config.isCurrent，设置某列行为高亮状态
   * @param columnOrField 列对象或字段名
   */
  setCurrentColumn(fieldOrColumn: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo): Promise<void>
  /**
   * 用于 column-config.isCurrent，手动清空当前高亮的状态
   */
  clearCurrentColumn(): Promise<void>
  /**
   * 手动对表格进行排序，建议使用 setSort 方法
   * @param sortConfs 字段名、多列排序
   * @param order 排序方式
   */
  sort(field: string, order?: VxeTablePropTypes.SortOrder): Promise<void>
  sort(sortConfs: VxeTableDefines.SortConfs, order?: VxeTablePropTypes.SortOrder): Promise<void>
  sort(sortConfs: VxeTableDefines.SortConfs[], order?: VxeTablePropTypes.SortOrder): Promise<void>

  /**
   * 手动对表格进行排序，update 是否同时更新数据，如果不传，则可以手动调用 updateData() 更新数据；如果需要同时触发对应的事件，请使用 setSortByEvent
   */
  setSort(sortConfs: VxeTableDefines.SortConfs | VxeTableDefines.SortConfs[], update?: boolean): Promise<void>
  /**
   * 区别就是会触发对应的事件
   */
  setSortByEvent(event: Event, sortConfs: VxeTableDefines.SortConfs | VxeTableDefines.SortConfs[]): Promise<void>
  /**
   * 手动清空排序条件，数据会恢复成未排序的状态；如果需要同时触发对应的事件，请使用 clearSortByEvent
   */
  clearSort(fieldOrColumn?: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | null): Promise<void>
  /**
   * 区别就是会触发对应的事件
   */
  clearSortByEvent(event: Event, fieldOrColumn?: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | null): Promise<void>
  /**
   * 判断指定列是否为排序状态，如果为空则判断所有列
   * @param columnOrField 列对象或字段名
   */
  isSort(fieldOrColumn: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo): boolean
  /**
   * 获取当前排序的列信息
   */
  getSortColumns(): VxeTableDefines.SortCheckedParams[]
  /**
   * 手动关闭筛选面板
   */
  closeFilter(): Promise<any>
  /**
   * 已废弃，请使用 isActiveFilterByColumn
   * @deprecated
   */
  isFilter(fieldOrColumn: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | null): boolean
  /**
   * 区别就是会触发对应的事件
   */
  setFilterByEvent(event: Event, fieldOrColumn: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo, options: VxeColumnPropTypes.Filters): Promise<void>
  /**
   * 区别就是会触发对应的事件
   */
  clearFilterByEvent(event: Event, fieldOrColumn?: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | null): Promise<void>
  /**
   * 判断指定列是否为筛选状态，如果为空则判断所有列
   * @param columnOrField 列对象或字段名
   */
  isActiveFilterByColumn(fieldOrColumn: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | null): boolean
  /**
   * 用于 expand-config.lazy，用于懒加载展开行，判断展开行是否懒加载完成
   * @param row 指定行
   */
  isRowExpandLoaded(row: any | null): boolean
  /**
   * 用于 expand-config.lazy，手动清空懒加载展开行的状态，数据会恢复成未展开的状态，当再次展开时会重新加载
   */
  clearRowExpandLoaded(row: any): Promise<void>
  /**
   * 重新懒加载展开行，并展开内容
   * @param row 指定行
   */
  reloadRowExpand(row: any): Promise<void>
  /**
   * @deprecated 已废弃，请使用 reloadRowExpand
   */
  reloadExpandContent(row: any): Promise<void>
  /**
   * 用于 type=expand，切换展开行的状态
   * @param row 指定行
   */
  toggleRowExpand(row: any): Promise<void>
  /**
   * 用于 expand-config，设置所有行的展开与否
   * 如果是关闭所有行，可以使用 clearRowExpand 快速清除
   * @param checked 是否选中
   */
  setAllRowExpand(checked: boolean): Promise<void>
  /**
   * 用于 expand-config，设置展开行，二个参数设置这一行展开与否
   * @param rows 指定行
   * @param expanded 是否展开
   */
  setRowExpand(rows: any | any[], expanded: boolean): Promise<void>
  /**
   * 用于 expand-config，判断行是否为展开状态
   * @param row 指定行
   */
  isRowExpandByRow(row: any | null): boolean
  /**
   * @deprecated 已废弃，请使用 isRowExpandByRow
   */
  isExpandByRow(row: any | null): boolean
  /**
   * 用于 type=expand，手动清空展开行状态，数据会恢复成未展开的状态
   */
  clearRowExpand(): Promise<void>
  /**
   * 用于 type=expand，手动清空用户保留行的展开状态
   */
  clearRowExpandReserve(): Promise<void>
  /**
   * 用于 expand-config，用于展开行，获取已展开的行数据
   */
  getRowExpandRecords(): DT[]
  /**
   * 设置行分组
   */
  setRowGroups(fieldOrColumns: (VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo)[] | VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | null): Promise<void>
  /**
   * 获取行分组列信息
   */
  getRowGroups(): (
    | {
        field: VxeColumnPropTypes.Field
      }
    | VxeTableDefines.ColumnInfo
  )[]
  /**
   * 获取行分组列字段
   */
  getRowGroupFields(): VxeColumnPropTypes.Field[]
  /**
   * 清除行分组
   */
  clearRowGroups(): Promise<void>
  /**
   * 用于行分组，设置行分组的展开状态，二个参数设置这一行展开与否
   * @param rows 指定行
   * @param expanded 是否展开
   */
  setRowGroupExpand(rows: any | any[], expanded: boolean): Promise<void>
  /**
   * 用于行分组，根据行分组字段设置分组的展开状态，二个参数设置这一行展开与否
   * @param groupFields 行分组字段
   * @param expanded 是否展开
   */
  setRowGroupExpandByField(groupFields: string | string[], expanded: boolean): Promise<void>
  /**
   * 用于行分组，设置所有行分组的展开状态
   * @param expanded 是否展开
   */
  setAllRowGroupExpand(expanded: boolean): Promise<void>
  /**
   * 用于行分组，手动清空所有行分组展开状态
   */
  clearRowGroupExpand(): Promise<void>
  /**
   * 已废弃，请使用 isAggregateExpandByRow
   * @deprecated
   */
  isRowGroupExpandByRow(row: any): boolean
  /**
   * 已废弃，请使用 isAggregateRecord
   * @deprecated
   */
  isRowGroupRecord(row: any): boolean
  /**
   * 用于数据聚合，判断是否展开
   */
  isAggregateExpandByRow(row: any): boolean
  /**
   * 用于数据聚合，判断是否展开
   */
  isAggregateExpandByRow(row: any): boolean
  /**
   * 用于数据聚合，判断是为否为聚合的行数据
   */
  isAggregateRecord(row: any): boolean
  /**
   * 用于数据聚合，获取分组行的内容
   */
  getAggregateContentByRow(row: any): string
  /**
   * 用于数据聚合，获取分组行的子行
   */
  getAggregateRowChildren(row: any): DT[]
  /**
   * 用于数据聚合，刷新聚合函数计算值
   */
  refreshAggregateCalcValues(): Promise<void>
  /**
   * 用于 tree-config，用于树表格，获取已展开的节点
   * 注意，即使父节点被收起，只要该节点还处于展开状态都能获取到
   */
  getTreeExpandRecords(): DT[]
  /**
   * 用于 tree-config.lazy，用于懒加载树表格，判断树节点是否懒加载完成
   */
  isTreeExpandLoaded(row: any | null): boolean
  /**
   * 用于 tree-config.lazy，手动清空懒加载树节点的状态，数据会恢复成未展开的状态，当再次展开时会重新加载
   */
  clearTreeExpandLoaded(rows: any | any[]): Promise<any>
  /**
   * 重新懒加载树节点，并展开该节点
   * @param rows 指定行
   * @param autoExpand 默认true，自动展开
   */
  reloadTreeExpand(row: any, autoExpand?: boolean): Promise<any>
  /**
   * @deprecated 已废弃，请使用 reloadTreeExpand
   */
  reloadTreeChilds(row: any): Promise<any>
  /**
   * 用于 tree-config，切换展开树形节点的状态
   * @param row 指定行
   */
  toggleTreeExpand(row: any): Promise<any>
  /**
   * 用于 tree-config，设置所有树节点的展开与否
   * 如果是关闭所有树节点，可以使用 clearTreeExpand 快速清除
   * @param checked 是否选中
   */
  setAllTreeExpand(checked: boolean): Promise<void>
  /**
   * 用于 tree-config，设置展开树形节点，二个参数设置这一行展开与否
   * @param rows 指定行
   * @param checked 是否选中
   */
  setTreeExpand(rows: any | any[], checked: boolean): Promise<void>
  /**
   * 用于 tree-config，判断行是否为树形节点展开状态
   * @param row 指定行
   */
  isTreeExpandByRow(row: any | null): boolean
  /**
   * 用于 tree-config，手动清空树形节点的展开状态，数据会恢复成未展开的状态
   */
  clearTreeExpand(): Promise<void>
  /**
   * 用于 tree-config.reserve，手动清空用户保留树节点的展开状态
   */
  clearTreeExpandReserve(): Promise<void>
  /**
   * 获取表格的滚动状态
   * @deprecated
   */
  getScroll(): {
    virtualX: boolean
    virtualY: boolean
    scrollTop: number
    scrollLeft: number
  }
  /**
   * 获取表格的滚动数据
   */
  getScrollData(): {
    virtualX: boolean
    virtualY: boolean
    isTop: boolean
    isBottom: boolean
    isLeft: boolean
    isRight: boolean
    scrollbarHeight: number
    scrollbarWidth: number
    scrollTop: number
    scrollLeft: number
    scrollHeight: number
    scrollWidth: number
    clientHeight: number
    clientWidth: number
  }
  /**
   * 如果有滚动条，则滚动到对应的位置
   */
  scrollTo(
    x:
      | {
          top?: number | null
          left?: number | null
        }
      | number
      | null
      | undefined,
    y?: number | null
  ): Promise<void>
  /**
   * 如果有滚动条，则滚动到对应的行
   */
  scrollToRow(rowOrRowid: any, fieldOrColumn?: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | null, options?: VxeTableDefines.ScrollToRowConfig): Promise<any>
  /**
   * 如果有滚动条，则滚动到第一行
   */
  scrollToStartRow(fieldOrColumn?: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | null, options?: VxeTableDefines.ScrollToRowConfig): Promise<any>
  /**
   * 如果有滚动条，则滚动到最后一行
   */
  scrollToEndRow(fieldOrColumn?: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo | null, options?: VxeTableDefines.ScrollToRowConfig): Promise<any>
  /**
   * 如果有滚动条，则滚动到对应的列
   */
  scrollToColumn(fieldOrColumn: VxeColumnPropTypes.Field | VxeTableDefines.ColumnInfo, options?: VxeTableDefines.ScrollToColumnConfig): Promise<any>
  /**
   * 如果有滚动条，则滚动到第一列
   */
  scrollToStartColumn(options?: VxeTableDefines.ScrollToColumnConfig): Promise<any>
  /**
   * 如果有滚动条，则滚动到最后一列
   */
  scrollToEndColumn(options?: VxeTableDefines.ScrollToColumnConfig): Promise<any>
  /**
   * 手动清除滚动相关信息，还原到初始状态
   */
  clearScroll(): Promise<any>
  /**
   * 手动更新表尾
   */
  updateFooter(): Promise<any>
  /**
   * 更新单元格状态
   * @param params 插槽对象
   */
  updateStatus(
    params: {
      row: DT
      column: VxeTableDefines.ColumnInfo
    },
    cellValue?: any
  ): Promise<any>
  /**
   * 取消单元格的临时合并状态，如果为数组，则取消多个合并
   */
  removeMergeCells(merges: VxeTableDefines.MergeOptions<any> | VxeTableDefines.MergeOptions<any>[]): Promise<VxeTableDefines.MergeInfo[]>
  /**
   * 取消表头单元格的临时合并状态，如果为数组，则取消多个合并
   */
  removeMergeHeaderCells(merges: VxeTableDefines.MergeOptions<any> | VxeTableDefines.MergeOptions<any>[]): Promise<VxeTableDefines.MergeInfo[]>
  /**
   * 取消表尾单元格的临时合并状态，如果为数组，则取消多个合并
   */
  removeMergeFooterCells(merges: VxeTableDefines.MergeOptions<any> | VxeTableDefines.MergeOptions<any>[]): Promise<VxeTableDefines.MergeInfo[]>
  removeMergeFooterItems(merges: VxeTableDefines.MergeOptions<any> | VxeTableDefines.MergeOptions<any>[]): Promise<VxeTableDefines.MergeInfo[]>
  /**
   * 临时合并单元格，如果为数组则合并多个
   */
  setMergeCells(merges: VxeTableDefines.MergeOptions<any> | VxeTableDefines.MergeOptions<any>[]): Promise<any>
  /**
   * 临时合并表头单元格，如果为数组则合并多个
   */
  setMergeHeaderCells(merges: VxeTableDefines.MergeOptions<any> | VxeTableDefines.MergeOptions<any>[]): Promise<any>
  /**
   * 临时合并表尾单元格，如果为数组则合并多个
   */
  setMergeFooterCells(merges: VxeTableDefines.MergeOptions<any> | VxeTableDefines.MergeOptions<any>[]): Promise<any>
  setMergeFooterItems(merges: VxeTableDefines.MergeOptions<any> | VxeTableDefines.MergeOptions<any>[]): Promise<any>
  /**
   * 用于 mouse-config.area，更新已选区域的单元格样式
   */
  updateCellAreas(): Promise<void>
  /**
   * 撤销
   */
  undo(): Promise<{ status: boolean }>
  /**
   * 重做
   */
  redo(): Promise<{ status: boolean }>
  /**
   * 清除历史记录，清除后不可撤销和重做
   */
  clearHistory(): Promise<void>
  /**
   * 已废弃，请使用 connectToolbar
   * @deprecated
   */
  connect($toolbar: VxeToolbarConstructor | VxeToolbarInstance): Promise<void>
  /**
   * 连接工具栏
   */
  connectToolbar($toolbar: VxeToolbarConstructor | VxeToolbarInstance): Promise<void>
  /**
   * 使表格获取焦点
   */
  focus(): Promise<void>
  /**
   * 使表格失去焦点
   */
  blur(): Promise<void>
  /**
   * 用于 custom-config，用于手动恢复个性化设置，恢复为初始状态
   */
  setCustomStoreData(storeData: VxeTableDefines.CustomStoreData | null): Promise<void>
  /**
   * 用于 custom-config，用于获取个性化设置，用于自定义保持
   */
  getCustomStoreData(): VxeTableDefines.CustomStoreData
}
export interface VxeTableMethods<D = any> extends TableMethods<D>, VxeUseInitVScrollbarResult {}

export interface TablePrivateMethods<D = any> {
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  getInternalData(): TableInternalData<D>
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  getReactData(): TableReactData<D>
  /**
   * 内部方法
   * @deprecated
   */
  getSetupOptions(): Required<VxeGlobalConfig>
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  updateAfterDataIndex(): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  callSlot<T>(slotFunc: ((params: T) => VxeComponentSlotType | VxeComponentSlotType[]) | string | null, params: T): VxeComponentSlotType[]
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  getParentElem(): HTMLElement | null
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  getParentHeight(): number
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  getExcludeHeight(): number
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  getCustomSimpleMode(): 'inside' | 'outside' | ''
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  defineField(records: any[]): any[]
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleTableData(force?: boolean): Promise<any>
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  cacheRowMap(isReset: boolean, isReLoaded: boolean): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  cacheSourceMap(fullData: any[]): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  saveCustomStore(type: VxeTableDefines.CustomEventType): Promise<any>
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  analyColumnWidth(): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  updateCheckboxStatus(): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  updateAllCheckboxStatus(): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  checkSelectionStatus(): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleBatchSelectRows(rows: any[], value: any, isForce?: boolean): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleColResizeMousedownEvent(evnt: MouseEvent, fixedType: 'left' | 'right' | '', params: VxeTableDefines.CellRenderHeaderParams | VxeTableDefines.CellRenderBodyParams | VxeTableDefines.CellRenderFooterParams): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleColResizeDblclickEvent(evnt: MouseEvent, params: VxeTableDefines.CellRenderHeaderParams | VxeTableDefines.CellRenderBodyParams | VxeTableDefines.CellRenderFooterParams): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleRowResizeMousedownEvent(evnt: MouseEvent, params: VxeTableDefines.CellRenderBodyParams): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleRowResizeDblclickEvent(evnt: MouseEvent, params: VxeTableDefines.CellRenderBodyParams): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleUpdateBodyMerge(): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleUpdateHeaderMerge(): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleUpdateFooterMerge(): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleAggregateSummaryData(): void
  /**
   * 内部方法
   * use handleBatchSelectRows
   * @deprecated
   */
  handleSelectRow(params: any, value: any, isForce?: boolean): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleCustom(): Promise<void>
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleUpdateDataQueue(): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleRefreshColumnQueue(): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleFilterOptions(column: VxeTableDefines.ColumnInfo): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  preventEvent(evnt: any, type: any, args?: any, next?: any, end?: any): any
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerHeaderTitleEvent(evnt: MouseEvent, iconParams: VxeColumnPropTypes.TitlePrefix | VxeColumnPropTypes.TitleSuffix, params: VxeTableDefines.CellRenderHeaderParams<any>): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerHeaderTooltipEvent(evnt: MouseEvent, params: VxeTableDefines.CellRenderHeaderParams<any>): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerBodyTooltipEvent(evnt: MouseEvent, params: VxeTableDefines.CellRenderBodyParams<any>): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerFooterTooltipEvent(evnt: MouseEvent, params: VxeTableDefines.CellRenderFooterParams<any>): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleTargetLeaveEvent(evnt: MouseEvent): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerHeaderCellClickEvent(evnt: MouseEvent, params: VxeTableDefines.CellRenderHeaderParams<any>): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerHeaderCellDblclickEvent(evnt: MouseEvent, params: VxeTableDefines.CellRenderHeaderParams<any>): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerCellClickEvent(evnt: MouseEvent, params: VxeTableDefines.CellRenderBodyParams<any>): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerCellDblclickEvent(evnt: MouseEvent, params: VxeTableDefines.CellRenderBodyParams<any>): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerFooterCellClickEvent(evnt: MouseEvent, params: VxeTableDefines.CellRenderFooterParams<any>): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerFooterCellDblclickEvent(evnt: MouseEvent, params: VxeTableDefines.CellRenderFooterParams<any>): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleToggleCheckRowEvent(evnt: Event | null, params: { row: any }): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerCheckRowEvent(evnt: Event, params: { row: any }, value: boolean): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerCheckAllEvent(evnt: MouseEvent | null, value: boolean): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerRadioRowEvent(evnt: Event, params: { row: any }): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerCurrentColumnEvent(
    evnt: Event,
    params: {
      column: VxeTableDefines.ColumnInfo
    }
  ): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerCurrentRowEvent(
    evnt: Event,
    params: {
      $table: VxeTableConstructor<any>
      row: any
      rowIndex: number
      $rowIndex: number
    }
  ): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerRowExpandEvent(evnt: Event, params: VxeTableDefines.CellRenderBodyParams<any>): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerRowGroupExpandEvent(evnt: Event, params: VxeTableDefines.CellRenderBodyParams<any>): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerTreeExpandEvent(evnt: Event, params: VxeTableDefines.CellRenderBodyParams<any>): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleColumnSortEvent(evnt: Event, column: VxeTableDefines.ColumnInfo): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerSortEvent(evnt: Event, column: VxeTableDefines.ColumnInfo, order: VxeTablePropTypes.SortOrder): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerHeaderCellMousedownEvent(evnt: any, params: any): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerCellMousedownEvent(evnt: MouseEvent, params: any): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerCellMouseupEvent(evnt: MouseEvent): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleRowDragSwapEvent(evnt: DragEvent | null, isSyncRow: boolean | undefined, dragRow: any, prevDragRow: any, prevDragPos: '' | 'top' | 'bottom' | 'left' | 'right' | undefined, prevDragToChild: boolean | undefined): Promise<{ status: boolean }>
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleRowDragDragstartEvent(evnt: DragEvent): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleRowDragDragendEvent(evnt: DragEvent): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleRowDragDragoverEvent(evnt: DragEvent): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleCrossTableRowDragInsertEvent(evnt: DragEvent): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleCrossTableRowDragCancelEvent(evnt: DragEvent): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleCrossTableRowDragFinishEvent(evnt: DragEvent): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleCrossTableRowDragoverEmptyEvent(evnt: DragEvent): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  hideCrossTableRowDropClearStatus(): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleCellDragMousedownEvent(
    evnt: MouseEvent,
    params: {
      row: any
      column: VxeTableDefines.ColumnInfo
    }
  ): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleCellDragMouseupEvent(evnt: MouseEvent): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleHeaderCellDragDragstartEvent(evnt: DragEvent): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleColDragSwapColumn(): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleColDragSwapEvent(
    evnt: DragEvent | null,
    isSyncColumn: boolean | undefined,
    dragCol: VxeTableDefines.ColumnInfo | null | undefined,
    prevDragCol: VxeTableDefines.ColumnInfo | null | undefined,
    prevDragPos: '' | 'top' | 'bottom' | 'left' | 'right' | undefined,
    prevDragToChild: boolean | undefined
  ): Promise<{ status: boolean }>
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleHeaderCellDragDragendEvent(evnt: DragEvent): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleHeaderCellDragDragoverEvent(evnt: DragEvent): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleHeaderCellDragMousedownEvent(
    evnt: MouseEvent,
    params: {
      column: VxeTableDefines.ColumnInfo
    }
  ): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleHeaderCellDragMouseupEvent(evnt: MouseEvent): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleScrollEvent(
    evnt: Event,
    isRollY: boolean,
    isRollX: boolean,
    scrollTop: number,
    scrollLeft: number,
    params: {
      type: string
      fixed: VxeColumnPropTypes.Fixed
    }
  ): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleCellRuleUpdateStatus(
    type: 'change' | 'blur',
    cellParams: {
      row: any
      column: VxeTableDefines.ColumnInfo
    },
    cellValue?: any
  ): Promise<any>
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  updateScrollbar(): Promise<void>
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  updateThumbOffset(): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handlePushStack(): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleUndoStackEvent(evnt: KeyboardEvent | null): Promise<{ status: boolean }>
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleRedoStackEvent(evnt: KeyboardEvent | null): Promise<{ status: boolean }>
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleClearStack(): Promise<void>
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerScrollXEvent(evnt: Event): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerScrollYEvent(evnt: Event): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerHeaderScrollEvent(evnt: Event, fixedType: 'right' | 'left' | ''): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerBodyScrollEvent(evnt: Event, fixedType: 'right' | 'left' | ''): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerFooterScrollEvent(evnt: Event, fixedType: 'right' | 'left' | ''): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerBodyWheelEvent(evnt: WheelEvent): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerVirtualScrollXEvent(evnt: Event): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerVirtualScrollYEvent(evnt: Event): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  scrollToTreeRow(row: any): Promise<any>
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  updateScrollYStatus(fullData?: any[]): boolean
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  updateScrollXSpace(): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  updateScrollYSpace(): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  updateScrollXData(): Promise<any>
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  updateScrollYData(): Promise<any>
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleSyncScrollTop(params: { scrollTop: number }): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  checkScrolling(): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  updateZindex(): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleUpdateAggData(): Promise<any>
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleCheckedCheckboxRow(rows: any, value: boolean, isForce?: boolean): Promise<any>
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerHoverEvent(evnt: any, params: any): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  setHoverRow(row: any): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  clearHoverRow(): void
  /**
   * 已废弃，被 getCellElement 替换
   * @deprecated
   */
  getCell(row: any, column: VxeTableDefines.ColumnInfo): HTMLTableCellElement | HTMLElement | null
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  findRowIndexOf(list: any[], row: any): number
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  eqRow(row1: any, row2: any): boolean
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleConnectGanttView($ganttView: VxeGanttViewConstructor | VxeGanttViewInstance): Promise<void>
}
export interface VxeTablePrivateMethods<D = any> extends TablePrivateMethods<D> {}

export type VxeTableEmits = [
  'ready',
  'init-rendered',
  'data-rendered',

  'update:data',
  'keydown-start',
  'keydown',
  'keydown-end',
  'paste',
  'copy',
  'cut',
  'undo',
  'redo',
  'context-menu',

  'columns-change',
  'data-change',
  'footer-data-change',

  'current-change', // 已废弃

  'current-row-change',
  'current-row-disabled',
  'current-column-change',
  'current-column-disabled',
  'radio-change',
  'checkbox-change',
  'checkbox-all',
  'checkbox-range-start',
  'checkbox-range-change',
  'checkbox-range-end',
  'checkbox-range-select',
  'cell-click',
  'cell-dblclick',
  'cell-menu',
  'cell-mouseenter',
  'cell-mouseleave',
  'cell-selected',
  'cell-delete-value',
  'cell-backspace-value',
  'header-cell-click',
  'header-cell-dblclick',
  'header-cell-menu',
  'footer-cell-click',
  'footer-cell-dblclick',
  'footer-cell-menu',
  'clear-merge',
  'sort-change',
  'clear-sort',
  'clear-all-sort',
  'filter-change',
  'filter-visible',
  'clear-filter',
  'clear-all-filter',

  'resizable-change', // 已废弃

  'column-resizable-change',
  'row-resizable-change',
  'toggle-row-group-expand',
  'toggle-row-expand',
  'toggle-tree-expand',
  'menu-click',
  'edit-closed',
  'row-dragstart',
  'row-dragover',
  'row-dragend',
  'row-remove-dragend',
  'row-insert-dragend',
  'column-dragstart',
  'column-dragover',
  'column-dragend',
  'enter-append-row',
  'tab-append-row',

  'edit-actived', // 已废弃

  'edit-activated',
  'edit-disabled',
  'valid-error',
  'scroll',
  'scroll-boundary',
  'custom',
  'custom-open',
  'custom-close',
  'custom-cancel',
  'custom-reset',
  'custom-confirm',
  'custom-visible-change',
  'custom-visible-all',
  'custom-fixed-change',
  'custom-sort-change',
  'custom-align-change',
  'custom-header-align-change',
  'custom-footer-align-change',

  ...VxeTableExtendCellAreaEmits
]

export namespace VxeTableDefines {
  export interface ScrollToRowConfig extends ScrollToColumnConfig {
    /**
     * 是否强制定位到行
     */
    rowAlign?: boolean
  }
  export interface ScrollToColumnConfig {
    /**
     * 是否强制定位到列
     */
    colAlign?: boolean
  }

  export interface ImportStoreObj {
    inited: boolean
    file: any
    type: any
    modeList: any[]
    typeList: any[]
    filename: string
    visible: boolean
  }

  export interface ImportParamsObj {
    mode: any
    types: any
    message: boolean
    slots?: any
    params?: any
  }

  // 导出相关信息
  export interface ExportStoreObj {
    inited: boolean
    name: any
    modeList: any[]
    typeList: any[]
    columns: ColumnInfo[]
    isPrint: boolean
    hasFooter: boolean
    hasMerge: boolean
    hasTree: boolean
    hasRowGroup: boolean
    hasColgroup: boolean
    visible: boolean
  }

  export interface ExportParamsObj {
    filename: string
    sheetName: string
    mode: any
    type: any
    isColgroup: boolean
    isMerge: boolean
    /**
     * 已废弃，被 isTreeAllExpanded 替换
     * @deprecated
     */
    isAllExpand?: boolean
    /**
     * 是否展开所有树层级
     */
    isTreeAllExpanded: boolean
    /**
     * 是否展开所有分组层级
     */
    isRowGroupAllExpanded: boolean
    widthMode?: 'default' | 'scale' | 'auto' | '' | null
    useStyle: boolean
    original: boolean
    message: boolean
    isHeader: boolean
    isTitle: boolean
    isFooter: boolean
    slots?: any
    params?: any
  }

  export interface UpdateCellObj<D = any> {
    row: D
    rowid: string
    column: VxeTableDefines.ColumnInfo | null
    field: string
    newValue: any
    oldValue: any
  }

  export interface FilterStoreObj {
    targetEl: HTMLDivElement | null
    isAllSelected: boolean
    isIndeterminate: boolean
    style: any
    column: VxeTableDefines.ColumnInfo | null | undefined
    visible: boolean
  }

  export interface HistoryStackObj<D = any> {
    selectActiveArea?: {
      areaIndex: number
      rowid: string
      colid: string
    } | null
    selectCellAreas?: {
      type: VxeTableExtendCellAreaDefines.CELL_AREA_TYPE
      rowIds: string[]
      colIds: string[]
    }[]
    selectActiveInfo?: {
      rowid: string
      colid: string
    }
    editActiveInfo?: {
      rowid: string
      colid: string
    }
    scrollInfo: {
      top: number
      left: number
    }
    insertData: D[]
    removeData: D[]
    visibleData: D[]
    visibleTreeData: D[]
    visibleColumn: VxeTableDefines.ColumnInfo[]
  }

  export type AggFuncType = 'sum' | 'count' | 'avg' | 'min' | 'max' | 'first' | 'last'

  export type InjectGanttType<D = any> = VxeGanttConstructor & VxeGanttPrivateMethods

  export interface SortConfs {
    field: string
    order?: VxeTablePropTypes.SortOrder
  }

  export interface MergeOptions<D = any> {
    row: any | number
    col: VxeTableDefines.ColumnInfo | number
    rowspan: number
    colspan: number
  }

  export interface MergeInfo {
    row: number
    col: number
    rowspan: number
    colspan: number
  }

  export interface MergeItem<D = any> extends MergeInfo {
    _row: any
    _col: VxeTableDefines.ColumnInfo
    _rowspan: number
    _colspan: number
  }

  export interface ColumnOptions<D = any> extends VxeColumnProps<D> {
    children?: ColumnOptions<D>[]
    slots?: VxeColumnPropTypes.Slots<D>
  }

  export interface RowCacheFormatObj {
    value: any
    label: any
  }

  export interface PaddingConfig {
    top?: boolean
    bottom?: boolean
    left?: boolean
    right?: boolean
  }

  export interface RowCacheTreeLineData {
    type: string; // 'v', 'h', 'v cut-full', 'v cut-top', 'v cut-bottom'
    style: Record<string, string>;
  }

  export interface RowCacheItem<D = any> {
    row: D
    rowid: string
    _seq: number
    seq: string | number
    index: number
    $index: number
    _index: number
    treeIndex: number
    _tIndex: number
    items: any[]
    parent: any
    level: number
    linesMask: number
    treeLines?: RowCacheTreeLineData[]
    height: number
    resizeHeight: number
    oTop: number
    expandHeight: number
    oHeight?: number
    lineHeight?: number
    treeLoaded?: boolean
    expandLoaded?: boolean
    formatData?: Record<string, RowCacheFormatObj>
  }

  export interface HeaderColCacheItem {
    formatObj?: RowCacheFormatObj
  }
  export interface FooterRowCacheItem {
    formatData?: Record<string, RowCacheFormatObj>
  }

  export interface ColumnCacheItem<D = any> {
    column: VxeTableDefines.ColumnInfo
    colid: string
    index: number
    $index: number
    _index: number
    items: VxeTableDefines.ColumnInfo[]
    parent: VxeTableDefines.ColumnInfo | null
    width: number
    oLeft: number
  }

  export interface RowGroupItem {
    field: string
  }

  export interface MergeCacheItem {
    rowspan: number
    colspan: number
  }

  export interface MergeCacheRow {
    startIndex: number
    endIndex: number
  }

  export interface MergeCacheCol {
    startIndex: number
    endIndex: number
  }

  export interface AggregateRowInfo {
    isAggregate: boolean
    aggData: Record<
      string,
      {
        type: string
        value: any
        label: any
      }
    >
    groupContent: string
    groupCombineds: string[]
    groupField: string
    childCount: number

    [key: string]: any
  }

  export interface AggregateAccuracyObj<D = any> {
    /**
     * 小数保留位数
     */
    digits?: number | null
    /**
     * 小数处理方式，支持：四舍五入，向下取整，向上取整
     */
    format?: 'round' | 'ceil' | 'floor' | '' | null | ((params: { $table: VxeTableConstructor<D>; groupField: VxeColumnPropTypes.Field; groupColumn: VxeTableDefines.ColumnInfo; column: VxeTableDefines.ColumnInfo; groupValue: any; childCount: number; children: D[]; aggValue: number }) => number)
  }

  export interface CellCacheHandleOptions {
    key: string
    isChanged?(params: CellCacheHandleParams): boolean
    setValue?(params: CellCacheHandleParams): any
    getResult?(params: CellCacheHandleParams): any
  }

  export interface CellCacheHandleParams {
    $table: VxeTableConstructor
    row: any
    rowid: string
    column: VxeTableDefines.ColumnInfo
    colid: string
    cellValue: any
    oldValue: any
  }

  export interface CellCacheResultObj extends CellCacheHandleParams {
    cellResult: any
  }

  /**
   * 列对象
   */
  export class ColumnInfo<D = any> {
    /**
     * 该属性已废弃，该属性被 field 替换
     * @deprecated
     */
    property: VxeColumnPropTypes.Field

    /**
     * 公开属性
     */
    type: VxeColumnPropTypes.Type
    field: VxeColumnPropTypes.Field
    title: VxeColumnPropTypes.Title
    width: VxeColumnPropTypes.Width
    minWidth: VxeColumnPropTypes.MinWidth
    maxWidth: VxeColumnPropTypes.MaxWidth
    resizable: VxeColumnPropTypes.Resizable
    fixed: VxeColumnPropTypes.Fixed
    align: VxeColumnPropTypes.Align
    headerAlign: VxeColumnPropTypes.HeaderAlign
    footerAlign: VxeColumnPropTypes.FooterAlign
    showOverflow: VxeColumnPropTypes.ShowOverflow
    showHeaderOverflow: VxeColumnPropTypes.ShowHeaderOverflow
    showFooterOverflow: VxeColumnPropTypes.ShowFooterOverflow
    className: VxeColumnPropTypes.ClassName
    headerClassName: VxeColumnPropTypes.HeaderClassName
    footerClassName: VxeColumnPropTypes.FooterClassName
    formatter: VxeColumnPropTypes.Formatter<D>
    headerFormatter: VxeColumnPropTypes.HeaderFormatter
    footerFormatter: VxeColumnPropTypes.FooterFormatter<D>
    padding: VxeColumnPropTypes.Padding
    verticalAlign: VxeColumnPropTypes.VerticalAlign
    sortable: VxeColumnPropTypes.Sortable
    sortBy: VxeColumnPropTypes.SortBy
    sortType: VxeColumnPropTypes.SortType
    filters: VxeColumnPropTypes.FilterItem[]
    filterMultiple: VxeColumnPropTypes.FilterMultiple
    filterMethod: VxeColumnPropTypes.FilterMethod<D>
    filterResetMethod: VxeColumnPropTypes.FilterResetMethod<D>
    filterRecoverMethod: VxeColumnPropTypes.FilterRecoverMethod<D>
    filterRender: VxeColumnPropTypes.FilterRender
    floatingFilters: VxeColumnPropTypes.FloatingFilters
    rules: VxeColumnPropTypes.Rules<D>
    rowGroupNode: VxeColumnPropTypes.RowGroupNode
    treeNode: VxeColumnPropTypes.TreeNode
    dragSort: VxeColumnPropTypes.DragSort
    rowResize: VxeColumnPropTypes.RowResize
    visible: VxeColumnPropTypes.Visible
    exportMethod: VxeColumnPropTypes.ExportMethod<D>
    headerExportMethod: VxeColumnPropTypes.HeaderExportMethod
    footerExportMethod: VxeColumnPropTypes.FooterExportMethod

    aggFunc: VxeColumnPropTypes.AggFunc
    copyMethod: VxeColumnPropTypes.CopyMethod
    cutMethod: VxeColumnPropTypes.CutMethod
    pasteMethod: VxeColumnPropTypes.PasteMethod

    permissionCode: VxeColumnPropTypes.PermissionCode

    /**
     * 已废弃，请使用 titlePrefix
     * @deprecated
     */
    titleHelp: VxeColumnPropTypes.TitleHelp
    titlePrefix: VxeColumnPropTypes.TitlePrefix
    titleSuffix: VxeColumnPropTypes.TitleSuffix
    cellType: VxeColumnPropTypes.CellType
    cellRender: VxeColumnPropTypes.CellRender<D>
    editRender: VxeColumnPropTypes.EditRender
    contentRender: VxeColumnPropTypes.ContentRender
    params: VxeColumnPropTypes.Params
    slots: VxeColumnPropTypes.Slots<D>

    /**
     * 以下内部属性
     * 内部属性随时都会调整，不应该被使用
     */
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    id: string
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    parentId: string | null
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    level: number
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    rowSpan: number
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    colSpan: number
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    defaultParentId: string | null
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    halfVisible: boolean
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    defaultVisible: boolean
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    defaultFixed: VxeColumnPropTypes.Fixed | undefined
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    defaultAlign: VxeColumnPropTypes.Align | undefined
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    defaultHeaderAlign: VxeColumnPropTypes.HeaderAlign | undefined
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    defaultFooterAlign: VxeColumnPropTypes.FooterAlign | undefined
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    defaultAggGroup: boolean
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    defaultAggFunc: VxeColumnPropTypes.AggFunc | undefined
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    checked: boolean
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    halfChecked: boolean
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    disabled: boolean

    // 数据排序
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    order: VxeTablePropTypes.SortOrder
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    sortTime: number

    // 列排序
    sortNumber: number
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    renderSortNumber: number

    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    renderFixed: VxeColumnPropTypes.Fixed
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    renderVisible: VxeColumnPropTypes.Visible
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    renderAlign: VxeColumnPropTypes.Align
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    renderHeaderAlign: VxeColumnPropTypes.HeaderAlign
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    renderFooterAlign: VxeColumnPropTypes.FooterAlign

    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    renderWidth: number
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    renderHeight: number
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    renderAutoWidth: number
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    renderResizeWidth: number
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    resizeWidth: number
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    renderAggFn: VxeColumnPropTypes.AggFunc

    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    renderAggDigits: number | null
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    renderAggFormat: 'round' | 'ceil' | 'floor' | '' | null | ((params: { $table: VxeTableConstructor<D>; groupField: VxeColumnPropTypes.Field; groupColumn: VxeTableDefines.ColumnInfo; column: VxeTableDefines.ColumnInfo; groupValue: any; childCount: number; children: D[]; aggValue: number }) => number)

    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    model: {
      update: boolean
      value: any
    }

    children: ColumnInfo[]

    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    renderHeader(params: CellRenderHeaderParams<D>): VNode[]
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    renderCell(params: CellRenderCellParams<D>): VNode[]
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    renderData(params: CellRenderDataParams<D>): VNode[]
    /**
     * 内部属性，不能被使用
     * @deprecated
     * @private
     */
    renderFooter(params: CellRenderFooterParams<D>): VNode[]

    /**
     * 获取列标题
     */
    getTitle(): string
    /**
     * 获取列主键
     */
    getKey(): string
  }

  export interface CellFloatingFilterParams<D = any> {
    $table: VxeTableConstructor<D>
    $grid: VxeGridConstructor | null | undefined
    $gantt: VxeGanttConstructor | null | undefined
    column: ColumnInfo
    columnIndex: number
    $columnIndex: number
    _columnIndex: number
    fixed: VxeColumnPropTypes.Fixed
    source: string
    type: string
    isHidden: boolean
    hasFilter: boolean
    option: VxeColumnPropTypes.FilterItem
  }

  export interface CellRenderHeaderParams<D = any> {
    $table: VxeTableConstructor<D>
    $grid: VxeGridConstructor | null | undefined
    $gantt: VxeGanttConstructor | null | undefined
    rowIndex: number
    _rowIndex: number
    $rowIndex: number
    column: ColumnInfo
    columnIndex: number
    $columnIndex: number
    _columnIndex: number
    fixed: VxeColumnPropTypes.Fixed
    source: string
    type: string
    isHidden: boolean
    hasFilter: boolean
    firstFilterOption: VxeColumnPropTypes.FilterItem

    checked?: boolean
    indeterminate?: boolean
    disabled?: boolean
  }

  export interface CellRenderBodyParams<D = any> {
    $table: VxeTableConstructor<D>
    $grid: VxeGridConstructor | null | undefined
    $gantt: VxeGanttConstructor | null | undefined
    seq: string | number
    rowid: string
    row: D
    rowIndex: number
    $rowIndex: number
    _rowIndex: number
    column: ColumnInfo
    columnIndex: number
    $columnIndex: number
    _columnIndex: number
    fixed: VxeColumnPropTypes.Fixed
    source: string
    type: string
    isHidden: boolean
    isEdit: boolean
    level: number

    // 单选框/复选框
    checked: boolean
    disabled: boolean
    visible: boolean
    // 复选框
    indeterminate: boolean

    /**
     * 已废弃
     * @deprecated
     * @private
     */
    visibleData: D[]
    /**
     * 已废弃
     * @deprecated
     * @private
     */
    data: D[]
    /**
     * 已废弃
     * @deprecated
     */
    items: any[]
  }

  export interface CellRenderDataParams<D = any> extends CellRenderBodyParams<D> {}
  export interface CellRenderCellParams<D = any> extends CellRenderBodyParams<D> {}

  export interface CellRenderFooterParams<D = any> {
    $table: VxeTableConstructor<D>
    $grid: VxeGridConstructor | null | undefined
    $gantt: VxeGanttConstructor | null | undefined
    row: D
    rowIndex: number
    _rowIndex: number
    $rowIndex: number
    column: ColumnInfo
    columnIndex: number
    $columnIndex: number
    _columnIndex: number
    fixed: VxeColumnPropTypes.Fixed
    source: string
    type: string

    /**
     * 已废弃
     * @deprecated
     * @private
     */
    data: any[][]

    // 兼容旧
    itemIndex: number
    items: any[]
  }

  interface TableEventParams<D = any> extends VxeComponentEventParams {
    $table: VxeTableConstructor<D>
  }

  interface TableBaseHeaderCellParams<D = any> {
    source: string
    type: string
    $rowIndex: number
    column: ColumnInfo
    columnIndex: number
    $columnIndex: number
  }

  interface TableBaseCellParams<D = any> {
    source: string
    type: string
    cell: any
    row: D
    rowIndex: number
    $rowIndex: number
    column: ColumnInfo
    columnIndex: number
    $columnIndex: number
  }

  interface TableBaseFooterCellParams<D = any> {
    source: string
    type: string
    $rowIndex: number
    column: ColumnInfo
    columnIndex: number
    $columnIndex: number
  }

  export interface ReadyEventParams<D = any> extends TableEventParams<D> {}
  export interface InitRenderedEventParams<D = any> extends TableEventParams<D> {
    visibleColumn: ColumnInfo[]
    visibleData: D
  }
  export interface DataRenderedEventParams<D = any> extends TableEventParams<D> {
    isReload: boolean
    visibleColumn: ColumnInfo[]
    visibleData: D
  }

  export interface KeydownStartParams {}
  export interface KeydownStartEventParams<D = any> extends TableEventParams<D>, KeydownStartParams {}

  export interface KeydownParams {}
  export interface KeydownEventParams<D = any> extends TableEventParams<D>, KeydownParams {}

  export interface KeydownEndParams {}
  export interface KeydownEndEventParams<D = any> extends TableEventParams<D>, KeydownEndParams {}

  export interface PasteParams {}
  export interface PasteEventParams<D = any> extends TableEventParams<D>, PasteParams {}

  export interface CopyParams {}
  export interface CopyEventParams<D = any> extends TableEventParams<D>, CopyParams {}

  export interface CutParams {}
  export interface CutEventParams<D = any> extends TableEventParams<D>, CutParams {}

  export interface UndoEventParams<D = any> {}
  export interface RedoEventParams<D = any> {}

  export interface ContextMenuEventParams<D = any> extends TableEventParams<D> {}

  export interface ColumnsChangeEventParams<D = any> extends TableEventParams<D> {
    visibleColgroups: ColumnInfo[][]
    visibleColumn: ColumnInfo[]
  }

  export interface DataChangeEventParams<D = any> extends TableEventParams<D> {
    visibleColumn: ColumnInfo[]
    visibleData: D[]
  }

  export interface FooterDataChangeEventParams<D = any> extends TableEventParams<D> {
    visibleColumn: ColumnInfo[]
    footerData: D[]
  }

  export interface CurrentRowChangeParams<D = any> extends TableBaseCellParams<D> {
    newValue: any
    oldValue: any
    selected: boolean
  }
  export interface CurrentRowChangeEventParams<D = any> extends TableEventParams<D>, CurrentRowChangeParams<D> {}

  export interface CurrentRowDisabledEventParams<D = any> extends TableEventParams<D> {
    row: any
  }

  export interface CurrentColumnChangeParams<D = any> extends TableBaseCellParams<D> {
    newValue: ColumnInfo | null
    oldValue: ColumnInfo | null
    selected: boolean
  }
  export interface CurrentColumnChangeEventParams<D = any> extends TableEventParams<D>, CurrentColumnChangeParams<D> {}

  export interface CurrentColumnDisabledEventParams<D = any> extends TableEventParams<D> {
    column: ColumnInfo
  }

  export interface RadioChangeParams<D = any> extends TableBaseCellParams<D> {
    newValue: any
    oldValue: any
    selected: boolean
  }
  export interface RadioChangeEventParams<D = any> extends TableEventParams<D>, RadioChangeParams<D> {}

  export interface CheckboxChangeParams<D = any> extends TableBaseCellParams<D> {
    checked: boolean
    /**
     * 已选数据
     */
    records: D[]
    /**
     * 已保留数据
     */
    reserves: D[]
    indeterminates: D[]
  }
  export interface CheckboxChangeEventParams<D = any> extends TableEventParams<D>, CheckboxChangeParams<D> {}

  export interface CheckboxAllParams<D = any> extends CheckboxChangeParams<D> {}
  export interface CheckboxAllEventParams<D = any> extends TableEventParams<D>, CheckboxAllParams<D> {}

  export interface CheckboxRangeStartParams<D = any> {
    /**
     * 已选数据
     */
    records: D[]
    /**
     * 已保留数据
     */
    reserves: D[]
  }
  export interface CheckboxRangeStartEventParams<D = any> extends TableEventParams<D>, CheckboxRangeStartParams<D> {}

  export interface CheckboxRangeChangeParams<D = any> extends CheckboxRangeStartParams<D> {}
  export interface CheckboxRangeChangeEventParams<D = any> extends TableEventParams<D>, CheckboxRangeChangeParams<D> {}

  export interface CheckboxRangeEndParams<D = any> extends CheckboxRangeStartParams<D> {}

  export interface CheckboxRangeEndEventParams<D = any> extends TableEventParams<D>, CheckboxRangeEndParams<D> {}

  export interface CheckboxRangeSelectParams<D = any> {
    rangeRecords: D[]
  }
  export interface CheckboxRangeSelectEventParams<D = any> extends TableEventParams<D>, CheckboxRangeSelectParams<D> {}

  export interface CellClickParams<D = any> extends TableBaseCellParams<D> {
    triggerRadio: boolean
    triggerCheckbox: boolean
    triggerTreeNode: boolean
    triggerExpandNode: boolean
  }
  export interface CellClickEventParams<D = any> extends TableEventParams<D>, CellClickParams<D> {}

  export interface CellDblclickParams<D = any> extends TableEventParams<D>, CellClickParams<D> {}
  export interface CellDblclickEventParams<D = any> extends TableEventParams<D>, CellDblclickParams<D> {}

  export interface CellMenuParams<D = any> extends TableBaseCellParams<D> {}
  export interface CellMenuEventParams<D = any> extends TableEventParams<D>, CellMenuParams<D> {}

  export interface CellMouseenterParams<D = any> extends TableBaseCellParams<D> {}
  export interface CellMouseenterEventParams<D = any> extends TableEventParams<D>, CellMouseenterParams<D> {}

  export interface CellMouseleaveParams<D = any> extends TableBaseCellParams<D> {}
  export interface CellMouseleaveEventParams<D = any> extends TableEventParams<D>, CellMouseleaveParams<D> {}

  export interface CellDeleteValueParams<D = any> {
    row: D
    rowIndex: number
    column: VxeTableDefines.ColumnInfo
    columnIndex: number
    activeArea: VxeTableExtendCellAreaDefines.MouseActiveCellArea<D>
    cellAreas: VxeTableExtendCellAreaDefines.MouseCellArea<D>[]
  }
  export interface CellDeleteValueEventParams<D = any> extends TableEventParams<D>, CellDeleteValueParams<D> {}

  export interface HeaderCellClickParams<D = any> extends TableBaseHeaderCellParams<D> {
    triggerResizable: boolean
    triggerSort: boolean
    triggerFilter: boolean
  }
  export interface HeaderCellClickEventParams<D = any> extends TableEventParams<D>, HeaderCellClickParams<D> {}

  export interface HeaderCellDblclickParams<D = any> extends TableBaseHeaderCellParams<D> {}
  export interface HeaderCellDblclickEventParams<D = any> extends TableEventParams<D>, HeaderCellDblclickParams<D> {}

  export interface HeaderCellMenuParams<D = any> extends TableBaseHeaderCellParams<D> {}
  export interface HeaderCellMenuEventParams<D = any> extends TableEventParams<D>, HeaderCellMenuParams<D> {}

  export interface FooterCellClickParams<D = any> extends TableBaseFooterCellParams<D> {}
  export interface FooterCellClickEventParams<D = any> extends TableEventParams<D>, FooterCellClickParams<D> {}

  export interface FooterCellDblclickParams<D = any> extends TableBaseFooterCellParams<D> {}
  export interface FooterCellDblclickEventParams<D = any> extends TableEventParams<D>, FooterCellDblclickParams<D> {}

  export interface FooterCellMenuParams<D = any> extends TableBaseFooterCellParams<D> {}
  export interface FooterCellMenuEventParams<D = any> extends TableEventParams<D>, FooterCellMenuParams<D> {}

  export interface SortCheckedParams<D = any> {
    column: VxeTableDefines.ColumnInfo
    field: VxeColumnPropTypes.Field
    order: VxeTablePropTypes.SortOrder
    sortTime: number
    /**
     *已废弃， 请使用 field
     * @deprecated
     */
    property: VxeColumnPropTypes.Field
  }
  export interface SortChangeParams<D = any> extends SortCheckedParams<D> {
    sortList: SortCheckedParams[]
  }
  export interface SortChangeEventParams<D = any> extends TableEventParams<D>, SortChangeParams<D> {}
  export interface ClearSortEventParams<D = any> extends TableEventParams<D>, SortChangeParams<D> {}
  export interface ClearAllSortEventParams<D = any> extends TableEventParams<D>, SortChangeParams<D> {}

  export interface FilterCheckedParams<D = any> {
    column: VxeTableDefines.ColumnInfo
    field: VxeColumnPropTypes.Field
    values: any[]
    datas: any[]
    /**
     *已废弃， 请使用 field
     * @deprecated
     */
    property: VxeColumnPropTypes.Field
  }
  export interface FilterChangeParams<D = any> extends FilterCheckedParams<D> {
    filterList: FilterCheckedParams<D>[]
  }
  export interface FilterChangeEventParams<D = any> extends TableEventParams<D>, FilterChangeParams<D> {}
  export interface ClearFilterEventParams<D = any> extends TableEventParams<D>, FilterChangeParams<D> {}
  export interface ClearAllFilterEventParams<D = any> extends TableEventParams<D>, FilterChangeParams<D> {}

  export interface FilterVisibleParams<D = any> {
    column: VxeTableDefines.ColumnInfo
    field: VxeColumnPropTypes.Field
    filterList: FilterCheckedParams<D>[]
    visible: boolean
    /**
     *已废弃， 请使用 field
     * @deprecated
     */
    property: VxeColumnPropTypes.Field
  }
  export interface FilterVisibleEventParams<D = any> extends TableEventParams<D>, FilterVisibleParams<D> {}

  export interface ResizableChangeParams<D = any> extends TableBaseHeaderCellParams<D> {}
  export interface ResizableChangeEventParams<D = any> extends TableEventParams<D>, ResizableChangeParams<D> {
    resizeWidth: number
  }

  export interface ToggleRowGroupExpandEventParams<D = any> extends TableBaseCellParams<D> {
    expanded: boolean
  }

  export interface ToggleRowExpandParams<D = any> extends TableBaseCellParams<D> {
    expanded: boolean
  }
  export interface ToggleRowExpandEventParams<D = any> extends TableEventParams<D>, ToggleRowExpandParams {}

  export interface ToggleTreeExpandParams<D = any> extends TableBaseCellParams<D> {
    expanded: boolean
  }
  export interface ToggleTreeExpandEventParams<D = any> extends TableEventParams<D>, ToggleTreeExpandParams<D> {}

  export interface MenuClickParams<D = any> extends TableBaseCellParams<D> {
    menu: VxeTableDefines.MenuFirstOption | VxeTableDefines.MenuChildOption
    type: string
  }
  export interface MenuClickEventParams<D = any> extends TableEventParams<D>, MenuClickParams<D> {}

  export interface EditClosedParams<D = any> extends TableBaseCellParams<D> {}
  export interface EditClosedEventParams<D = any> extends TableEventParams<D>, EditClosedParams<D> {}

  export interface EditActivatedParams<D = any> extends TableBaseCellParams<D> {}
  export interface EditActivatedEventParams<D = any> extends TableEventParams<D>, EditActivatedParams<D> {}

  export interface EditDisabledParams<D = any> extends TableBaseCellParams<D> {}
  export interface EditDisabledEventParams<D = any> extends TableEventParams<D>, EditDisabledParams<D> {}

  export interface ValidErrorParams<D = any> extends TableBaseCellParams<D> {
    rule: any
  }
  export interface ValidErrorEventParams<D = any> extends TableEventParams<D>, ValidErrorParams<D> {}

  export interface ScrollParams {
    type: string
    scrollTop: number
    scrollLeft: number
    scrollHeight: number
    scrollWidth: number
    bodyWidth: number
    bodyHeight: number
    isX: boolean
    isY: boolean
    isTop: boolean
    isBottom: boolean
    isLeft: boolean
    isRight: boolean
    direction: 'top' | 'bottom' | 'left' | 'right'
  }
  export interface ScrollEventParams<D = any> extends TableEventParams<D>, ScrollParams {
    target: HTMLDivElement
  }
  export interface ScrollBoundaryEventParams<D = any> extends ScrollEventParams<D> {}

  export type CustomType = '' | 'confirm' | 'reset' | 'cancel' | 'close' | 'open'

  export interface CustomParams {
    type: CustomType
  }
  export interface CustomEventParams<D = any> extends TableEventParams<D>, CustomParams {}

  export interface CustomOpenEventParams<D = any> extends TableEventParams<D> {}
  export interface CustomCloseEventParams<D = any> extends TableEventParams<D> {}
  export interface CustomCancelEventParams<D = any> extends TableEventParams<D> {}
  export interface CustomResetEventParams<D = any> extends TableEventParams<D> {}
  export interface CustomConfirmEventParams<D = any> extends TableEventParams<D> {}

  export interface RowDragstartEventParams<D = any> {
    row: D
    column: VxeTableDefines.ColumnInfo
  }

  export interface RowDragoverEventParams<D = any> {
    oldRow: D
    targetRow: D
    dragRow: D
    dragPos: 'top' | 'bottom'
    offsetIndex: 0 | 1
  }

  export interface RowDragendEventParams<D = any> {
    newRow: D
    oldRow: D
    dragRow: D
    dragPos: 'top' | 'bottom'
    dragToChild: boolean
    offsetIndex: 0 | 1
    _index: {
      newIndex: number
      oldIndex: number
    }
  }

  export interface RowRemoveDragendEventParams<D = any> {
    row: D
  }

  export interface RowInsertDragendEventParams<D = any> {
    newRow: D
    oldRow: D
    dragRow: D
    dragPos: 'top' | 'bottom'
    dragToChild: boolean
    offsetIndex: 0 | 1
  }

  export interface RowDragToChildMethod<D = any> extends RowDragendEventParams<D> {}

  export interface ColumnDragstartEventParams<D = any> {
    column: VxeTableDefines.ColumnInfo
  }

  export interface ColumnDragoverEventParams<D = any> {
    oldColumn: VxeTableDefines.ColumnInfo
    targetColumn: VxeTableDefines.ColumnInfo
    dragColumn: VxeTableDefines.ColumnInfo
    dragPos: 'left' | 'right'
    offsetIndex: 0 | 1
  }

  export interface ColumnDragendEventParams<D = any> {
    newColumn: VxeTableDefines.ColumnInfo
    oldColumn: VxeTableDefines.ColumnInfo
    dragColumn: VxeTableDefines.ColumnInfo
    dragPos: 'left' | 'right'
    dragToChild: boolean
    offsetIndex: 0 | 1
    _index: {
      newIndex: number
      oldIndex: number
    }
  }

  export interface ColumnDragToChildMethod<D = any> extends ColumnDragendEventParams<D> {}

  export interface EnterAppendRowEventParams<D = any> {
    row: D
    rowIndex: number
    $rowIndex: number
    _rowIndex: number
    column: VxeTableDefines.ColumnInfo
    columnIndex: number
    $columnIndex: number
    _columnIndex: number
  }

  export interface TabAppendRowEventParams<D = any> {
    row: D
    rowIndex: number
    $rowIndex: number
    _rowIndex: number
    column: VxeTableDefines.ColumnInfo
    columnIndex: number
    $columnIndex: number
    _columnIndex: number
  }

  export interface VxeTableCustomStoreObj {
    btnEl: HTMLDivElement | null
    isAll: boolean
    isIndeterminate: boolean
    activeBtn: boolean
    activeWrapper: boolean
    visible: boolean
    maxHeight: number | string | null
    defPopupStyle: VxeComponentStyleType
    panePopupStyle: VxeComponentStyleType
    oldSortMaps: Record<string, number>
    oldFixedMaps: Record<string, VxeColumnPropTypes.Fixed>
    oldVisibleMaps: Record<string, boolean>
  }

  export type CustomSortStoreObj = {
    k: string
    c?: CustomSortStoreObj[]
  }

  export type CustomEventType = 'reset' | 'confirm' | 'update:width' | 'update:fixed' | 'update:sort' | 'update:visible' | 'update:align' | 'update:headerAlign' | 'update:footerAlign' | 'update:aggGroup' | 'update:aggFunc'

  export interface CustomStoreData {
    pagerData?: {
      pSize?: number
    }
    alignData?: Record<string, VxeColumnPropTypes.Align>
    headerAlignData?: Record<string, VxeColumnPropTypes.HeaderAlign>
    footerAlignData?: Record<string, VxeColumnPropTypes.FooterAlign>
    resizableData?: Record<string, number>
    sortData?: CustomSortStoreObj[]
    visibleData?: Record<string, boolean>
    fixedData?: Record<string, VxeColumnPropTypes.Fixed>
    aggGroupData?: Record<string, boolean>
    aggFuncData?: Record<string, VxeColumnPropTypes.AggFunc>
  }

  export interface VxeTableCustomStorageObj {
    /**
     * 保存分页设置
     */
    pager?: boolean | null
    /**
     * 保存列对齐方式
     */
    align?: boolean | null
    /**
     * 保存表头对齐方式
     */
    headerAlign?: boolean | null
    /**
     * 保存表尾对齐方式
     */
    footerAlign?: boolean | null
    /**
     * 保存列可视状态
     */
    visible?: boolean | null
    /**
     * 保存列宽调整状态
     */
    resizable?: boolean | null
    /**
     * 保存列冻结状态
     */
    fixed?: boolean | null
    /**
     * 保存列顺序状态
     */
    sort?: boolean | null
    /**
     * 保存列的聚合分组状态
     */
    aggGroup?: boolean | null
    /**
     * 保存列聚合函数状态
     */
    aggFunc?: boolean | null
  }

  export interface ExtortSheetMethodParams {
    $table: VxeTableConstructor
    $grid: VxeGridConstructor | null | undefined
    options: VxeTablePropTypes.ExportHandleOptions
    datas: any[]
    columns: VxeTableDefines.ColumnInfo[]
    colgroups: VxeTableDefines.ColumnInfo[][]

    [key: string]: any
  }

  export interface ImportSlotParams {
    $table: VxeTableConstructor
    $grid: VxeGridConstructor | null | undefined
    options: VxeTablePropTypes.ImportConfig
    params: Record<string, any>
  }

  export interface ExtortSlotParams {
    $table: VxeTableConstructor
    $grid: VxeGridConstructor | null | undefined
    options: VxeTablePropTypes.ExportConfig
    columns: VxeTableDefines.ColumnInfo[]
    params: Record<string, any>
  }

  export interface PrintSlotParams {
    $table: VxeTableConstructor
    $grid: VxeGridConstructor | null | undefined
    options: VxeTablePropTypes.PrintConfig
    columns: VxeTableDefines.ColumnInfo[]
    params: Record<string, any>
  }

  export interface CustomSlotParams {
    $table: VxeTableConstructor
    $grid: VxeGridConstructor | null | undefined
    columns: VxeTableDefines.ColumnInfo[]
    isAllChecked: boolean
    isAllIndeterminate: boolean
    isCustomStatus: boolean
  }

  export interface RowDragSlotParams<D = any> {
    row: D
  }

  export interface ColumnDragSlotParams<D = any> {
    column: VxeTableDefines.ColumnInfo
  }

  export interface MenuSlotParams {}

  export interface ValidatorRule<D = any> {
    /**
     * 是否必填
     */
    required?: boolean
    /**
     * 最小长度/值
     */
    min?: number | string
    /**
     * 最大长度/值
     */
    max?: number | string
    /**
     * 指定字段
     */
    field?: string
    /**
     * 数据类型
     */
    type?: 'number' | 'string' | 'array' | '' | null
    /**
     * 使用正则表达式校验
     */
    pattern?: string | RegExp
    /**
     * 使用自定义校验函数，接收一个 Promise
     * @param params 参数
     */
    validator?: string | ((params: RuleValidatorParams<D>) => void | Error | Promise<void>)
    /**
     * 提示消息
     */
    content?: string
    trigger?: 'blur' | 'change' | 'manual' | '' | null
    maxWidth?: number
    /**
     * @deprecated 已废弃，请使用 content
     */
    message?: string
  }
  export interface RuleValidatorParams<D = any> {
    $table: VxeTableConstructor<D>
    $grid: VxeGridConstructor<D> | null | undefined
    cellValue: any
    rule: ValidatorRule<D>
    rules: ValidatorRule<D>[]
    column: VxeTableDefines.ColumnInfo
    columnIndex: number
    row: D
    rowIndex: number
    field: string
  }
  export interface ValidatorErrorParams<D = any> {
    $table: VxeTableConstructor<D>
    cellValue: any
    rule: ValidatorRule<D>
    rules: ValidatorRule<D>[]
    column: VxeTableDefines.ColumnInfo
    columnIndex: number
    row: D
    rowIndex: number
    field: string
  }
  export interface ValidatorErrorMapParams<D = any> {
    [key: string]: VxeTableDefines.ValidatorErrorParams<D>[]
  }

  export interface MenuOptions {
    disabled?: boolean
    options?: MenuFirstOption[][]
  }
  export interface MenuFirstOption {
    code?: string
    name?: string
    permissionCode?: VxeComponentPermissionCodeType
    prefixConfig?: {
      icon?: string | ((params: {}) => VxeComponentSlotType[] | VxeComponentSlotType)
      content?: string
      className?: string
    }
    prefixIcon?: string | ((params: {}) => VxeComponentSlotType[] | VxeComponentSlotType)
    suffixConfig?: {
      icon?: string | (() => VxeComponentSlotType[] | VxeComponentSlotType)
      content?: string
      className?: string
    }
    suffixIcon?: string | ((params: {}) => VxeComponentSlotType[] | VxeComponentSlotType)
    className?: string
    loading?: boolean
    visible?: boolean
    disabled?: boolean
    children?: MenuChildOption[]
    params?: any
    slots?: {
      content?: string | ((params: VxeTableDefines.MenuSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
    }
    [key: string]: any
  }
  export interface MenuChildOption {
    code?: string
    name?: string
    permissionCode?: VxeComponentPermissionCodeType
    prefixConfig?: {
      icon?: string | ((params: {}) => VxeComponentSlotType[] | VxeComponentSlotType)
      content?: string
      className?: string
    }
    prefixIcon?: string | ((params: {}) => VxeComponentSlotType[] | VxeComponentSlotType)
    suffixConfig?: {
      icon?: string | (() => VxeComponentSlotType[] | VxeComponentSlotType)
      content?: string
      className?: string
    }
    suffixIcon?: string | ((params: {}) => VxeComponentSlotType[] | VxeComponentSlotType)
    className?: string
    loading?: boolean
    visible?: boolean
    disabled?: boolean
    params?: any
    slots?: {
      content?: string | ((params: VxeTableDefines.MenuSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
    }
    [key: string]: any
  }

  export interface FilterOption {
    label: string | number
    value: any
    data: any
    resetValue: any
    checked: boolean
    _checked: boolean
  }
}

export interface VxeTableEventProps<D = any> {
  /**
   * 表格准备就绪事件
   */
  onReady?: VxeTableEvents.Ready<D>
  /**
   * 当表格渲染数据完成时会触发该事件（首次有效）
   */
  onInitRendered?: VxeTableEvents.InitRendered<D>
  /**
   * 当表格渲染数据完成时会触发该事件（非首次有效）
   */
  onDataRendered?: VxeTableEvents.DataRendered<D>
  /**
   * 不建议使用，当表格被激活且键盘被按下开始时会触发的事件
   */
  onKeydownStart?: VxeTableEvents.KeydownStart<D>
  /**
   * 当表格被激活且键盘被按下时会触发的事件
   */
  onKeydown?: VxeTableEvents.Keydown<D>
  /**
   * 不建议使用，当表格被激活且键盘被按下结束时会触发的事件
   */
  onKeydownEnd?: VxeTableEvents.KeydownEnd<D>
  /**
   * 表格粘贴时会触发该事件
   */
  onPaste?: VxeTableEvents.Paste<D>
  /**
   * 表格复制时会触发该事件
   */
  onCopy?: VxeTableEvents.Copy<D>
  /**
   * 表格剪切时会触发该事件
   */
  onCut?: VxeTableEvents.Cut<D>
  /**
   * 表格撤销时会触发该事件
   */
  onUndo?: VxeTableEvents.Undo<D>
  /**
   * 表格重做时会触发该事件
   */
  onRedo?: VxeTableEvents.Redo<D>
  /**
   * 当右键单击上下文菜单时 contextmenu 会触发该事件
   */
  onContextMenu?: VxeTableEvents.ContextMenu<D>
  /**
   * 当列被加载时会触发该事件（当需要重新计算合并规则、处理列权限等场景可能会用到）
   */
  onColumnsChange?: VxeTableEvents.ColumnsChange<D>
  /**
   * 当数据被加载时会触发该事件（当需要重新计算表尾数据等场景可能会用到）
   */
  onDataChange?: VxeTableEvents.DataChange<D>
  /**
   * 当表尾数据被加载时会触发该事件
   */
  onFooterDataChange?: VxeTableEvents.FooterDataChange<D>
  /**
   * 只对 row-config.isCurrent 有效，当前行选中状态发生变化时触发的事件
   */
  onCurrentRowChange?: VxeTableEvents.CurrentRowChange<D>
  /**
   * 只对 current-row-config.beforeSelectMethod 有效，当前列选中状态发生变化时触发的事件
   */
  onCurrentRowDisabled?: VxeTableEvents.CurrentRowDisabled<D>
  /**
   * 只对 column-config.isCurrent 有效，当手动选中列并且值发生改变时触发的事件
   */
  onCurrentColumnChange?: VxeTableEvents.CurrentColumnChange<D>
  /**
   * 只对 current-column-config.beforeSelectMethod 有效，当手动选中列并且被禁止选中时触发的事件
   */
  onCurrentColumnDisabled?: VxeTableEvents.CurrentColumnDisabled<D>
  /**
   * 只对 type=radio 有效，当手动勾选并且值发生改变时触发的事件
   */
  onRadioChange?: VxeTableEvents.RadioChange<D>
  /**
   * 只对 type=checkbox 有效，当手动勾选并且值发生改变时触发的事件
   */
  onCheckboxChange?: VxeTableEvents.CheckboxChange<D>
  /**
   * 只对 type=checkbox 有效，当手动勾选全选时触发的事件
   */
  onCheckboxAll?: VxeTableEvents.CheckboxAll<D>
  /**
   * 只对 checkbox-config.range 有效，当鼠标范围选择开始时会触发的事件
   */
  onCheckboxRangeStart?: VxeTableEvents.CheckboxRangeStart<D>
  /**
   * 只对 checkbox-config.range 有效，当鼠标范围选择内的行数发生变化时会触发的事件
   */
  onCheckboxRangeChange?: VxeTableEvents.CheckboxRangeChange<D>
  /**
   * 只对 checkbox-config.range 有效，当鼠标范围选择结束时会触发的事件
   */
  onCheckboxRangeEnd?: VxeTableEvents.CheckboxRangeEnd<D>
  /**
   * 当同时按住 Shift 键勾选复选框转为范围选择时会触发的事件
   */
  onCheckboxRangeSelect?: VxeTableEvents.CheckboxRangeSelect<D>
  /**
   * 单元格被点击时会触发该事件
   */
  onCellClick?: VxeTableEvents.CellClick<D>
  /**
   * 单元格被双击时会触发该事件
   */
  onCellDblclick?: VxeTableEvents.CellDblclick<D>
  /**
   * 只对 menu-config 配置时有效，单元格被鼠标右键时触发该事件
   */
  onCellMenu?: VxeTableEvents.CellMenu<D>
  /**
   * 只对 tooltip-config 配置时有效，当鼠标移动到单元格时会触发该事件
   */
  onCellMouseenter?: VxeTableEvents.CellMouseenter<D>
  /**
   * 只对 tooltip-config 配置时有效，当鼠标移开单元格时会触发该事件
   */
  onCellMouseleave?: VxeTableEvents.CellMouseleave<D>
  /**
   * 只对 keyboard-config.isDel 有效，当按下删除键指定清空单元格值时会触发该事件
   */
  onCellDeleteValue?: VxeTableEvents.CellDeleteValue<D>
  /**
   * 表头单元格被点击时会触发该事件
   */
  onHeaderCellClick?: VxeTableEvents.HeaderCellClick<D>
  /**
   * 表头单元格被双击时会触发该事件
   */
  onHeaderCellDblclick?: VxeTableEvents.HeaderCellDblclick<D>
  /**
   * 只对 menu-config 配置时有效，表头单元格被鼠标右键时触发该事件
   */
  onHeaderCellMenu?: VxeTableEvents.HeaderCellMenu<D>
  /**
   * 表尾单元格被点击时会触发该事件
   */
  onFooterCellClick?: VxeTableEvents.FooterCellClick<D>
  /**
   * 表尾单元格被双击时会触发该事件
   */
  onFooterCellDblclick?: VxeTableEvents.FooterCellDblclick<D>
  /**
   * 只对 menu-config 配置时有效，表尾单元格被鼠标右键时触发该事件
   */
  onFooterCellMenu?: VxeTableEvents.FooterCellMenu<D>
  /**
   * 当排序条件发生变化时会触发该事件
   */
  onSortChange?: VxeTableEvents.SortChange<D>
  /**
   * 当用户点击清除所有排序时会触发该事件
   */
  onClearSort?: VxeTableEvents.ClearSort<D>
  /**
   * 当所有列排序条件都被清除空时会触发该事件
   */
  onClearAllSort?: VxeTableEvents.ClearAllSort<D>
  /**
   * 当筛选条件发生变化时会触发该事件
   */
  onFilterChange?: VxeTableEvents.FilterChange<D>
  /**
   * 当用户点击清除所有筛选条件时会触发该事件
   */
  onClearFilter?: VxeTableEvents.ClearFilter<D>
  /**
   * 当所有列筛选条件都被清除空时会触发该事件
   */
  onClearAllFilter?: VxeTableEvents.ClearAllFilter<D>
  /**
   * 当筛选面板被触发时会触发该事件
   */
  onFilterVisible?: VxeTableEvents.FilterVisible<D>
  /**
   * 已废弃，使用 column-resizable-change
   */
  onResizableChange?: VxeTableEvents.ResizableChange<D>
  /**
   * 当行分组展开或收起时会触发该事件
   */
  onToggleRowGroupExpand?: VxeTableEvents.ToggleRowGroupExpand<D>
  /**
   * 当行展开或收起时会触发该事件
   */
  onToggleRowExpand?: VxeTableEvents.ToggleRowExpand<D>
  /**
   * 当树节点展开或收起时会触发该事件
   */
  onToggleTreeExpand?: VxeTableEvents.ToggleTreeExpand<D>
  /**
   * 只对 menu-config 配置时有效，当点击右键菜单时会触发该事件
   */
  onMenuClick?: VxeTableEvents.MenuClick<D>
  /**
   * 只对 edit-config 配置时有效，单元格编辑状态下被关闭时会触发该事件
   */
  onEditClosed?: VxeTableEvents.EditClosed<D>
  /**
   * 只对 edit-config 配置时有效，单元格被激活编辑时会触发该事件
   */
  onEditActivated?: VxeTableEvents.EditActivated<D>
  /**
   * 只对 edit-config 配置时有效，当单元格激活时如果是禁用状态时会触发该事件
   */
  onEditDisabled?: VxeTableEvents.EditDisabled<D>
  /**
   * 只对 edit-rules 配置时有效，当数据校验不通过时会触发该事件
   */
  onValidError?: VxeTableEvents.ValidError<D>
  /**
   * 表格滚动时会触发该事件
   */
  onScroll?: VxeTableEvents.Scroll<D>
  /**
   * 当滚动条滚动到边界时会触发该事件
   */
  onScrollBoundary?: VxeTableEvents.ScrollBoundary<D>
  /**
   * 在个性化列按钮被点击后会触发该事件
   */
  onCustom?: VxeTableEvents.Custom<D>
  /**
   * 用于 custom-config，在个性化列面板被打开时会触发该事件
   */
  onCustomOpen?: VxeTableEvents.CustomOpen<D>
  /**
   * 用于 custom-config，在个性化列面板被关闭时会触发该事件
   */
  onCustomClose?: VxeTableEvents.CustomClose<D>
  /**
   * 用于 custom-config，在个性化列面板点击取消按钮时会触发该事件
   */
  onCustomCancel?: VxeTableEvents.CustomCancel<D>
  /**
   * 用于 custom-config，在个性化列面板点击重置按钮时会触发该事件
   */
  onCustomReset?: VxeTableEvents.CustomReset<D>
  /**
   * 用于 custom-config，在个性化列面板点击确认按钮时会触发该事件
   */
  onCustomConfirm?: VxeTableEvents.CustomConfirm<D>
  /**
   * 用于 row-config.drag，当行开始拖拽时会触发该事件
   */
  onRowDragstart?: VxeTableEvents.RowDragstart<D>
  /**
   * 用于 row-config.drag，当行拖拽过程中会触发该事件
   */
  onRowDragover?: VxeTableEvents.RowDragover<D>
  /**
   * 用于 row-config.drag，当行拖拽结束时会触发该事件
   */
  onRowDragend?: VxeTableEvents.RowDragend<D>
  /**
   * 用于 row-drag-config.isCrossTableDrag，当行被跨表拖拽到新表格被移除时会触发该事件
   */
  onRowRemoveDragend?: VxeTableEvents.RowRemoveDragend<D>
  /**
   * 用于 row-drag-config.isCrossTableDrag，当行被跨表拖拽到新表格插入时会触发该事件
   */
  onRowInsertDragend?: VxeTableEvents.RowInsertDragend<D>
  /**
   * 用于 column-config.drag，当列开始拖拽时会触发该事件
   */
  onColumnDragstart?: VxeTableEvents.ColumnDragstart<D>
  /**
   * 用于 column-config.drag，当列拖拽过程中会触发该事件
   */
  onColumnDragover?: VxeTableEvents.ColumnDragover<D>
  /**
   * 用于 column-config.drag，当列拖拽结束时会触发该事件
   */
  onColumnDragend?: VxeTableEvents.ColumnDragend<D>
  /**
   * 只对 isEnter=true 有效，当通过回车自动新增行之后触会发该事件
   */
  onEnterAppendRow?: VxeTableEvents.EnterAppendRow<D>
  /**
   * 只对 isTab=true 有效，当通过Tab键自动新增行之后触会发该事件
   */
  onTabAppendRow?: VxeTableEvents.TabAppendRow<D>

  /**
   * 已废弃，使用 edit-activated
   * @deprecated
   */
  onEditActived?: VxeTableEvents.EditActivated<D>
}

export interface VxeTableListeners<D = any> {
  /**
   * 表格准备就绪事件
   */
  ready?: VxeTableEvents.Ready<D>
  /**
   * 当表格渲染数据完成时会触发该事件（首次有效）
   */
  initRendered?: VxeTableEvents.InitRendered<D>
  /**
   * 当表格渲染数据完成时会触发该事件（非首次有效）
   */
  dataRendered?: VxeTableEvents.DataRendered<D>
  /**
   * 不建议使用，当表格被激活且键盘被按下开始时会触发的事件
   */
  keydownStart?: VxeTableEvents.KeydownStart<D>
  /**
   * 当表格被激活且键盘被按下时会触发的事件
   */
  keydown?: VxeTableEvents.Keydown<D>
  /**
   * 不建议使用，当表格被激活且键盘被按下结束时会触发的事件
   */
  keydownEnd?: VxeTableEvents.KeydownEnd<D>
  /**
   * 表格粘贴时会触发该事件
   */
  paste?: VxeTableEvents.Paste<D>
  /**
   * 表格复制时会触发该事件
   */
  copy?: VxeTableEvents.Copy<D>
  /**
   * 表格剪切时会触发该事件
   */
  cut?: VxeTableEvents.Cut<D>
  /**
   * 表格撤销时会触发该事件
   */
  undo?: VxeTableEvents.Undo<D>
  /**
   * 表格重做时会触发该事件
   */
  redo?: VxeTableEvents.Redo<D>
  /**
   * 当右键单击上下文菜单时 contextmenu 会触发该事件
   */
  contextMenu?: VxeTableEvents.ContextMenu<D>
  /**
   * 当列被加载时会触发该事件（当需要重新计算合并规则、处理列权限等场景可能会用到）
   */
  columnsChange?: VxeTableEvents.ColumnsChange<D>
  /**
   * 当数据被加载时会触发该事件（当需要重新计算表尾数据等场景可能会用到）
   */
  dataChange?: VxeTableEvents.DataChange<D>
  /**
   * 当表尾数据被加载时会触发该事件
   */
  footerDataChange?: VxeTableEvents.FooterDataChange<D>
  /**
   * 只对 row-config.isCurrent 有效，当前行选中状态发生变化时触发的事件
   */
  currentRowChange?: VxeTableEvents.CurrentRowChange<D>
  /**
   * 只对 current-row-config.beforeSelectMethod 有效，当前列选中状态发生变化时触发的事件
   */
  currentRowDisabled?: VxeTableEvents.CurrentRowDisabled<D>
  /**
   * 只对 column-config.isCurrent 有效，当手动选中列并且值发生改变时触发的事件
   */
  currentColumnChange?: VxeTableEvents.CurrentColumnChange<D>
  /**
   * 只对 current-column-config.beforeSelectMethod 有效，当手动选中列并且被禁止选中时触发的事件
   */
  currentColumnDisabled?: VxeTableEvents.CurrentColumnDisabled<D>
  /**
   * 只对 type=radio 有效，当手动勾选并且值发生改变时触发的事件
   */
  radioChange?: VxeTableEvents.RadioChange<D>
  /**
   * 只对 type=checkbox 有效，当手动勾选并且值发生改变时触发的事件
   */
  checkboxChange?: VxeTableEvents.CheckboxChange<D>
  /**
   * 只对 type=checkbox 有效，当手动勾选全选时触发的事件
   */
  checkboxAll?: VxeTableEvents.CheckboxAll<D>
  /**
   * 只对 checkbox-config.range 有效，当鼠标范围选择开始时会触发的事件
   */
  checkboxRangeStart?: VxeTableEvents.CheckboxRangeStart<D>
  /**
   * 只对 checkbox-config.range 有效，当鼠标范围选择内的行数发生变化时会触发的事件
   */
  checkboxRangeChange?: VxeTableEvents.CheckboxRangeChange<D>
  /**
   * 只对 checkbox-config.range 有效，当鼠标范围选择结束时会触发的事件
   */
  checkboxRangeEnd?: VxeTableEvents.CheckboxRangeEnd<D>
  /**
   * 当同时按住 Shift 键勾选复选框转为范围选择时会触发的事件
   */
  checkboxRangeSelect?: VxeTableEvents.CheckboxRangeSelect<D>
  /**
   * 单元格被点击时会触发该事件
   */
  cellClick?: VxeTableEvents.CellClick<D>
  /**
   * 单元格被双击时会触发该事件
   */
  cellDblclick?: VxeTableEvents.CellDblclick<D>
  /**
   * 只对 menu-config 配置时有效，单元格被鼠标右键时触发该事件
   */
  cellMenu?: VxeTableEvents.CellMenu<D>
  /**
   * 只对 tooltip-config 配置时有效，当鼠标移动到单元格时会触发该事件
   */
  cellMouseenter?: VxeTableEvents.CellMouseenter<D>
  /**
   * 只对 tooltip-config 配置时有效，当鼠标移开单元格时会触发该事件
   */
  cellMouseleave?: VxeTableEvents.CellMouseleave<D>
  /**
   * 只对 keyboard-config.isDel 有效，当按下删除键指定清空单元格值时会触发该事件
   */
  cellDeleteValue?: VxeTableEvents.CellDeleteValue<D>
  /**
   * 表头单元格被点击时会触发该事件
   */
  headerCellClick?: VxeTableEvents.HeaderCellClick<D>
  /**
   * 表头单元格被双击时会触发该事件
   */
  headerCellDblclick?: VxeTableEvents.HeaderCellDblclick<D>
  /**
   * 只对 menu-config 配置时有效，表头单元格被鼠标右键时触发该事件
   */
  headerCellMenu?: VxeTableEvents.HeaderCellMenu<D>
  /**
   * 表尾单元格被点击时会触发该事件
   */
  footerCellClick?: VxeTableEvents.FooterCellClick<D>
  /**
   * 表尾单元格被双击时会触发该事件
   */
  footerCellDblclick?: VxeTableEvents.FooterCellDblclick<D>
  /**
   * 只对 menu-config 配置时有效，表尾单元格被鼠标右键时触发该事件
   */
  footerCellMenu?: VxeTableEvents.FooterCellMenu<D>
  /**
   * 当排序条件发生变化时会触发该事件
   */
  sortChange?: VxeTableEvents.SortChange<D>
  /**
   * 当用户点击清除所有排序时会触发该事件
   */
  clearSort?: VxeTableEvents.ClearSort<D>
  /**
   * 当所有列排序条件都被清除空时会触发该事件
   */
  clearAllSort?: VxeTableEvents.ClearAllSort<D>
  /**
   * 当筛选条件发生变化时会触发该事件
   */
  filterChange?: VxeTableEvents.FilterChange<D>
  /**
   * 当用户点击清除所有筛选条件时会触发该事件
   */
  clearFilter?: VxeTableEvents.ClearFilter<D>
  /**
   * 当所有列筛选条件都被清除空时会触发该事件
   */
  clearAllFilter?: VxeTableEvents.ClearAllFilter<D>
  /**
   * 已废弃，使用 column-resizable-change
   */
  resizableChange?: VxeTableEvents.ResizableChange<D>
  /**
   * 当行分组展开或收起时会触发该事件
   */
  toggleRowGroupExpand?: VxeTableEvents.ToggleRowGroupExpand<D>
  /**
   * 当行展开或收起时会触发该事件
   */
  toggleRowExpand?: VxeTableEvents.ToggleRowExpand<D>
  /**
   * 当树节点展开或收起时会触发该事件
   */
  toggleTreeExpand?: VxeTableEvents.ToggleTreeExpand<D>
  /**
   * 只对 menu-config 配置时有效，当点击右键菜单时会触发该事件
   */
  menuClick?: VxeTableEvents.MenuClick<D>
  /**
   * 只对 edit-config 配置时有效，单元格编辑状态下被关闭时会触发该事件
   */
  editClosed?: VxeTableEvents.EditClosed<D>
  /**
   * 只对 edit-config 配置时有效，单元格被激活编辑时会触发该事件
   */
  editActivated?: VxeTableEvents.EditActivated<D>
  /**
   * 只对 edit-config 配置时有效，当单元格激活时如果是禁用状态时会触发该事件
   */
  editDisabled?: VxeTableEvents.EditDisabled<D>
  /**
   * 只对 edit-rules 配置时有效，当数据校验不通过时会触发该事件
   */
  validError?: VxeTableEvents.ValidError<D>
  /**
   * 表格滚动时会触发该事件
   */
  scroll?: VxeTableEvents.Scroll<D>
  /**
   * 当滚动条滚动到边界时会触发该事件
   */
  scrollBoundary?: VxeTableEvents.ScrollBoundary<D>
  /**
   * 在个性化列按钮被点击后会触发该事件
   */
  custom?: VxeTableEvents.Custom<D>
  /**
   * 用于 custom-config，在个性化列面板被打开时会触发该事件
   */
  customOpen?: VxeTableEvents.CustomOpen<D>
  /**
   * 用于 custom-config，在个性化列面板被关闭时会触发该事件
   */
  customClose?: VxeTableEvents.CustomClose<D>
  /**
   * 用于 custom-config，在个性化列面板点击取消按钮时会触发该事件
   */
  customCancel?: VxeTableEvents.CustomCancel<D>
  /**
   * 用于 custom-config，在个性化列面板点击重置按钮时会触发该事件
   */
  customReset?: VxeTableEvents.CustomReset<D>
  /**
   * 用于 custom-config，在个性化列面板点击确认按钮时会触发该事件
   */
  customConfirm?: VxeTableEvents.CustomConfirm<D>
  /**
   * 用于 row-config.drag，当行开始拖拽时会触发该事件
   */
  rowDragstart?: VxeTableEvents.RowDragstart<D>
  /**
   * 用于 row-config.drag，当行拖拽过程中会触发该事件
   */
  rowDragover?: VxeTableEvents.RowDragover<D>
  /**
   * 用于 row-config.drag，当行拖拽结束时会触发该事件
   */
  rowDragend?: VxeTableEvents.RowDragend<D>
  /**
   * 用于 row-drag-config.isCrossTableDrag，当行被跨表拖拽到新表格被移除时会触发该事件
   */
  rowRemoveDragend?: VxeTableEvents.RowRemoveDragend<D>
  /**
   * 用于 row-drag-config.isCrossTableDrag，当行被跨表拖拽到新表格插入时会触发该事件
   */
  rowInsertDragend?: VxeTableEvents.RowInsertDragend<D>
  /**
   * 用于 column-config.drag，当列开始拖拽时会触发该事件
   */
  columnDragstart?: VxeTableEvents.ColumnDragstart<D>
  /**
   * 用于 column-config.drag，当列拖拽过程中会触发该事件
   */
  columnDragover?: VxeTableEvents.ColumnDragover<D>
  /**
   * 用于 column-config.drag，当列拖拽结束时会触发该事件
   */
  columnDragend?: VxeTableEvents.ColumnDragend<D>
  /**
   * 只对 isEnter=true 有效，当通过回车自动新增行之后触会发该事件
   */
  enterAppendRow?: VxeTableEvents.EnterAppendRow<D>
  /**
   * 只对 isTab=true 有效，当通过Tab键自动新增行之后触会发该事件
   */
  tabAppendRow?: VxeTableEvents.TabAppendRow<D>

  /**
   * 已废弃，使用 edit-activated
   */
  editActived?: VxeTableEvents.EditActivated<D>
}

export namespace VxeTableEvents {
  export type Ready<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.ReadyEventParams<D>) => void
  export type InitRendered<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.InitRenderedEventParams<D>) => void
  export type DataRendered<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.DataRenderedEventParams<D>) => void
  export type KeydownStart<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.KeydownStartEventParams<D>) => void
  export type Keydown<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.KeydownEventParams<D>) => void
  export type KeydownEnd<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.KeydownEndEventParams<D>) => void
  export type Paste<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.PasteEventParams<D>) => void
  export type Copy<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CopyEventParams<D>) => void
  export type Cut<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CutEventParams<D>) => void
  export type Undo<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.UndoEventParams<D>) => void
  export type Redo<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.RedoEventParams<D>) => void
  export type ContextMenu<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.ContextMenuEventParams<D>) => void
  export type ColumnsChange<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.ColumnsChangeEventParams<D>) => void
  export type DataChange<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.DataChangeEventParams<D>) => void
  export type FooterDataChange<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.FooterDataChangeEventParams<D>) => void
  export type CurrentRowChange<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CurrentRowChangeEventParams<D>) => void
  export type CurrentRowDisabled<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CurrentRowDisabledEventParams<D>) => void
  export type CurrentColumnChange<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CurrentColumnChangeEventParams<D>) => void
  export type CurrentColumnDisabled<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CurrentColumnDisabledEventParams<D>) => void
  export type RadioChange<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.RadioChangeEventParams<D>) => void
  export type CheckboxChange<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CheckboxChangeEventParams<D>) => void
  export type CheckboxAll<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CheckboxAllEventParams<D>) => void
  export type CheckboxRangeStart<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CheckboxRangeStartEventParams<D>) => void
  export type CheckboxRangeChange<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CheckboxRangeChangeEventParams<D>) => void
  export type CheckboxRangeEnd<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CheckboxRangeEndEventParams<D>) => void
  export type CheckboxRangeSelect<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CheckboxRangeSelectEventParams<D>) => void
  export type CellClick<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CellClickEventParams<D>) => void
  export type CellDblclick<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CellDblclickEventParams<D>) => void
  export type CellMenu<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CellMenuEventParams<D>) => void
  export type CellMouseenter<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CellMouseenterEventParams<D>) => void
  export type CellMouseleave<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CellMouseleaveEventParams<D>) => void
  export type CellDeleteValue<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CellDeleteValueEventParams<D>) => void
  export type HeaderCellClick<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.HeaderCellClickEventParams<D>) => void
  export type HeaderCellDblclick<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.HeaderCellDblclickEventParams<D>) => void
  export type HeaderCellMenu<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.HeaderCellMenuEventParams<D>) => void
  export type FooterCellClick<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.FooterCellClickEventParams<D>) => void
  export type FooterCellDblclick<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.FooterCellDblclickEventParams<D>) => void
  export type FooterCellMenu<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.FooterCellMenuEventParams<D>) => void
  export type SortChange<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.SortChangeEventParams<D>) => void
  export type ClearSort<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.ClearSortEventParams<D>) => void
  export type ClearAllSort<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.ClearAllSortEventParams<D>) => void
  export type FilterChange<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.FilterChangeEventParams<D>) => void
  export type ClearFilter<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.ClearFilterEventParams<D>) => void
  export type ClearAllFilter<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.ClearAllFilterEventParams<D>) => void
  export type FilterVisible<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.FilterVisibleEventParams<D>) => void
  export type ResizableChange<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.ResizableChangeEventParams<D>) => void
  export type ToggleRowGroupExpand<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.ToggleRowGroupExpandEventParams<D>) => void
  export type ToggleRowExpand<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.ToggleRowExpandEventParams<D>) => void
  export type ToggleTreeExpand<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.ToggleTreeExpandEventParams<D>) => void
  export type MenuClick<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.MenuClickEventParams<D>) => void
  export type EditClosed<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.EditClosedEventParams<D>) => void
  export type EditActivated<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.EditActivatedEventParams<D>) => void
  export type EditDisabled<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.EditDisabledEventParams<D>) => void
  export type ValidError<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.ValidErrorEventParams<D>) => void
  export type Scroll<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.ScrollEventParams<D>) => void
  export type ScrollBoundary<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.ScrollBoundaryEventParams<D>) => void
  export type Custom<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CustomEventParams<D>) => void
  export type CustomOpen<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CustomOpenEventParams<D>) => void
  export type CustomClose<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CustomCloseEventParams<D>) => void
  export type CustomCancel<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CustomCancelEventParams<D>) => void
  export type CustomReset<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CustomResetEventParams<D>) => void
  export type CustomConfirm<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.CustomConfirmEventParams<D>) => void
  export type RowDragstart<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.RowDragstartEventParams<D>) => void
  export type RowDragover<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.RowDragoverEventParams<D>) => void
  export type RowDragend<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.RowDragendEventParams<D>) => void
  export type RowRemoveDragend<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.RowRemoveDragendEventParams<D>) => void
  export type RowInsertDragend<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.RowInsertDragendEventParams<D>) => void
  export type ColumnDragstart<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.ColumnDragstartEventParams<D>) => void
  export type ColumnDragover<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.ColumnDragoverEventParams<D>) => void
  export type ColumnDragend<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.ColumnDragendEventParams<D>) => void
  export type EnterAppendRow<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.EnterAppendRowEventParams<D>) => void
  export type TabAppendRow<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.TabAppendRowEventParams<D>) => void

  /**
   * 已废弃，请使用 EditActivated
   * @deprecated
   */
  export type EditActived<D = VxeTablePropTypes.Row> = (params: VxeTableDefines.EditActivatedEventParams<D>) => void
}

export namespace VxeTableSlotTypes {
  export interface DefaultSlotParams {}

  export interface BaseSlotParams<D = any> {
    $table: VxeTableConstructor<D>
    $grid: VxeGridConstructor<D> | null | undefined
  }
  export interface EmptySlotParams<D = any> extends BaseSlotParams<D> {}
  export interface LoadingSlotParams<D = any> extends BaseSlotParams<D> {}

  export interface RowDragTipSlotParams<D = any> extends BaseSlotParams<D> {
    row: D
    tipContent: string
  }
  export interface RowDragIconSlotParams<D = any> extends BaseSlotParams<D> {
    row: D
    column: VxeTableDefines.ColumnInfo
  }
  export interface ColumnDragTipSlotParams<D = any> extends BaseSlotParams<D> {
    column: VxeTableDefines.ColumnInfo
    tipContent: string
  }
  export interface ColumnDragIconSlotParams<D = any> extends BaseSlotParams<D> {
    column: VxeTableDefines.ColumnInfo
  }

  export interface ColumnGroupContentSlotParams<D = any> extends BaseSlotParams<D> {
    row: D
    column: VxeTableDefines.ColumnInfo
    groupContent: string
    groupField: string
    childCount: number
  }
  export interface ColumnGroupValuesSlotParams<D = any> extends BaseSlotParams<D> {
    row: D
    column: VxeTableDefines.ColumnInfo
    groupContent: string
    groupField: string
    childCount: number
    aggValue: number
  }

  export interface HeaderTooltipSlotParams<D = any> {
    column: VxeTableDefines.ColumnInfo
    tooltipContent: string
  }
  export interface TooltipSlotParams<D = any> {
    row: D
    column: VxeTableDefines.ColumnInfo
    tooltipContent: string
  }
  export interface FooterTooltipSlotParams<D = any> {
    row: any
    column: VxeTableDefines.ColumnInfo
    tooltipContent: string
  }
}

export interface VxeTableSlots<D = any> {
  /**
   * 自定义插槽模板
   */
  // [key: string]: ((params: {
  //   $table: VxeTableConstructor<D>
  //   $grid: VxeGridConstructor<D> | null | undefined
  //   row: D
  //   rowIndex: number
  //   $rowIndex: number
  //   _rowIndex: number
  //   column: VxeTableDefines.ColumnInfo
  //   columnIndex: number
  //   $columnIndex: number
  //   _columnIndex: number
  //   [key: string]: any
  // }) => any) | undefined

  /**
   * 自定义空数据时显示模板
   */
  empty?(params: VxeTableSlotTypes.EmptySlotParams<D>): any
  /**
   * 自定义加载中模板
   */
  loading?(params: VxeTableSlotTypes.LoadingSlotParams<D>): any

  /**
   * 自定义行拖拽按钮插槽模板
   */
  rowDragIcon?: (params: VxeTableSlotTypes.RowDragIconSlotParams<D>) => any
  /**
   * 自定义行拖拽按钮插槽模板
   */
  'row-drag-icon'?: (params: VxeTableSlotTypes.RowDragIconSlotParams<D>) => any
  /**
   * 自定义行拖拽提示插槽模板
   */
  rowDragTip?: (params: VxeTableSlotTypes.RowDragTipSlotParams<D>) => any
  /**
   * 自定义行拖拽提示插槽模板
   */
  'row-drag-tip'?: (params: VxeTableSlotTypes.RowDragTipSlotParams<D>) => any

  /**
   * 自定义列拖拽按钮插槽模板
   */
  columnDragIcon?: (params: VxeTableSlotTypes.ColumnDragIconSlotParams<D>) => any
  /**
   * 自定义列拖拽按钮插槽模板
   */
  'column-drag-icon'?: (params: VxeTableSlotTypes.ColumnDragIconSlotParams<D>) => any
  /**
   * 自定义列拖拽提示插槽模板
   */
  columnDragTip?: (params: VxeTableSlotTypes.ColumnDragTipSlotParams<D>) => any
  /**
   * 自定义列拖拽提示插槽模板
   */
  'column-drag-tip'?: (params: VxeTableSlotTypes.ColumnDragTipSlotParams<D>) => any

  /**
   * 用于 show-header-overflow=tooltip，自定义表头单元格提示内容模板
   */
  headerTooltip?: (params: VxeTableSlotTypes.HeaderTooltipSlotParams<D>) => any
  /**
   * 用于 show-header-overflow=tooltip，自定义表头单元格提示内容模板
   */
  'header-tooltip'?: (params: VxeTableSlotTypes.HeaderTooltipSlotParams<D>) => any
  /**
   * 用于 show-overflow=tooltip，自定义单元格提示内容模板
   */
  tooltip?: (params: VxeTableSlotTypes.TooltipSlotParams<D>) => any
  /**
   * 用于 show-footer-overflow=tooltip，自定义表尾单元格提示内容模板
   */
  footerTooltip?: (params: VxeTableSlotTypes.FooterTooltipSlotParams<D>) => any
  /**
   * 用于 show-footer-overflow=tooltip，自定义表尾单元格提示内容模板
   */
  'footer-tooltip'?: (params: VxeTableSlotTypes.FooterTooltipSlotParams<D>) => any
}

export * from './table-module'
export * from './table-plugins'

export const Table: typeof VxeTable
export default VxeTable
