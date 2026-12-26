import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, VxeComponentSizeType, ValueOf, VxeComponentIsVScrollbar } from '@vxe-ui/core'
import { VxeContextMenuPropTypes, VxeContextMenuDefines } from './context-menu'
import { VxeScrollbarProps } from './scrollbar'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeList: DefineVxeComponentApp<VxeListProps, VxeListEventProps, VxeListSlots, VxeListMethods>
export type VxeListComponent = DefineVxeComponentOptions<VxeListProps, VxeListEventProps>

export type VxeListInstance<D = any> = DefineVxeComponentInstance<VxeListProps<D>, VxeListConstructor<D>>

export interface VxeListConstructor<D = any> extends VxeComponentBaseOptions, VxeListMethods<D> {
  props: VxeListProps
  context: SetupContext<VxeListEmits>
  reactData: ListReactData
  internalData: ListInternalData
  getRefMaps(): ListPrivateRef
  getComputeMaps(): ListPrivateComputed
  renderVN: RenderFunction
}

export interface ListPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeListPrivateRef extends ListPrivateRef {}

export namespace VxeListPropTypes {
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
  /**
   * 列表数据
   */
  export type Data = any[]
  /**
   * 列表高度
   */
  export type Height = number | string
  /**
   * 最大高度
   */
  export type MaxHeight = number | string
  /**
   * 是否加载中
   */
  export type Loading = boolean
  /**
   * 自动监听父元素的变化去重新计算列表（对于父元素可能存在动态变化的场景可能会用到）
   */
  export type AutoResize = boolean
  /**
   * 附加 className
   */
  export type ClassName = string | ((params: { $list: VxeListConstructor }) => string)
  /**
   * 自动跟随某个属性的变化去重新计算列表，和手动调用 recalculate 方法是一样的效果（对于通过某个属性来控制显示/隐藏切换的场景可能会用到）
   */
  export type SyncResize = boolean | string | number

  /**
   * 是否显示序号
   */
  export type ShowSeq = boolean
  /**
   * 是否显示单选框
   */
  export type ShowRadio = boolean
  /**
   * 绑定单选框值，支持双向同步
   */
  export type CheckRowKey = string | number | null
  /**
   * 单选框配置项
   */
  export interface RadioConfig<D = any> {
    /**
     * 严格模式，选中后不能取消
     */
    strict?: boolean
    /**
     * 是否允许勾选的方法，该方法的返回值用来决定这一行的 radio 是否显示
     */
    visibleMethod?: (params: { $list: VxeListConstructor; row: D }) => boolean
    /**
     * 是否允许选中的方法，该方法的返回值用来决定这一行的 radio 是否可以选中
     */
    checkMethod?: (params: { $list: VxeListConstructor; row: D }) => boolean
    /**
     * 高亮选中行
     */
    highlight?: boolean
    /**
     * 显示图标
     */
    showIcon?: boolean
    /**
     * 触发方式
     */
    trigger?: '' | 'default' | 'row'
  }
  /**
   * 绑定复选框值，支持双向同步
   */
  export type CheckRowKeys = (string | number | null)[]
  /**
   * 是否显示复选框
   */
  export type ShowCheckbox = boolean
  /**
   * 复选框配置项
   */
  export interface CheckboxConfig<D = any> {
    showHeader?: boolean
    headerTitle?: string | number
    /**
     * 高亮勾选行
     */
    highlight?: boolean
    /**
     * 是否允许勾选的方法，该方法的返回值用来决定这一行的 checkbox 是否显示
     */
    visibleMethod?: (params: { $list: VxeListConstructor; row: D }) => boolean
    /**
     * 是否允许勾选的方法，该方法的返回值用来决定这一行的 checkbox 是否可以勾选
     */
    checkMethod?: (params: { $list: VxeListConstructor; row: D }) => boolean
    /**
     * 显示图标
     */
    showIcon?: boolean
    /**
     * 触发方式
     */
    trigger?: '' | 'default' | 'row'
  }

  /**
   * 行配置项
   */
  export interface RowConfig<D = any> {
    /**
     * 是否需要为每一行的 VNode 设置 key 属性
     */
    useKey?: boolean
    /**
     * 自定义行数据唯一主键的字段名
     */
    keyField?: string
    /**
     * 显示内容字段名
     */
    contentField?: string
    /**
     * 列表高度
     */
    height?: number | string
    /**
     * 给每一行附加 className
     */
    className?: string | ((params: { row: D; $list: VxeListConstructor }) => string)
    /**
     * 当鼠标移到行时，是否要高亮当前行
     */
    isHover?: boolean
    isCurrent?: boolean
    /**
     * 是否显示内边距
     */
    padding?: boolean
    currentMethod?: (params: { row: D }) => boolean
  }

  /**
   * 行拖拽配置项
   */
  export interface DragConfig<D = any> {
    /**
     * 是否启用
     */
    enabled?: boolean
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
     * 触发方式，支持默认default、行row
     */
    trigger?: 'default' | 'row' | '' | null
    /**
     * 是否显示拖拽辅助状态显示
     */
    showGuidesStatus?: boolean
    /**
     * 是否允许在不同列表之间进行拖拽
     */
    isCrossListDrag?: boolean
    /**
     * 是否显示拖拽动画
     */
    animation?: boolean
    /**
     * 是否禁用拖拽按钮，该返回值决定是否为拖拽按钮禁用状态
     */
    disabledMethod?(params: { $list: VxeListConstructor; row: D }): boolean
    /**
     * 是否显示拖拽按钮，该返回值决定该行是否显示拖拽按钮
     */
    visibleMethod?(params: { $list: VxeListConstructor; row: D }): boolean
    /**
     * 自定义提示内容
     */
    tooltipMethod?(params: { $list: VxeListConstructor; row: D }): string | number | null
    /**
     * 拖拽开始时，可以通过返回值是否允许拖拽
     */
    dragStartMethod?(params: VxeListDefines.RowDragstartEventParams<D>): boolean
    /**
     * 拖拽结束时，可以通过返回值是否插入目标位置
     */
    dragEndMethod?(params: Omit<VxeListDefines.RowDragendEventParams<D>, '_index'>): Promise<boolean> | boolean
  }

  /**
   * 右键菜单配置项
   */
  export interface MenuConfig<D = any> {
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 菜单配置
     */
    options: VxeContextMenuPropTypes.Options
    /**
     * 该函数的返回值用来决定是否允许显示右键菜单（对于需要对菜单进行权限控制时可能会用到）
     */
    visibleMethod?(params: { $list: VxeListConstructor; options: VxeContextMenuPropTypes.Options; row: D }): boolean
  }

  /**
   * 纵向滚动配置
   */
  export interface VirtualYConfig {
    /**
     * 指定大于指定节点时自动启动纵向虚拟滚动，如果为 0 则总是启用；如果需要关闭，可以设置 enabled 为 false
     */
    gt?: number
    /**
     * 指定每次渲染的数据额外数据，额外数据越大渲染次数就越少，但每次渲染耗时就越久
     */
    oSize?: number
    /**
     * 指定行元素的选择器
     */
    sItem?: string
    /**
     * 是否启用
     */
    enabled?: boolean
  }

  /**
   * 已废弃，请使用 virtual-y-config
   */
  export interface ScrollY {
    /**
     * 已废弃，请使用 virtual-y-config.gt
     */
    gt?: number
    /**
     * 已废弃，请使用 virtual-y-config.oSize
     */
    oSize?: number
    /**
     * 已废弃，请使用 virtual-y-config.sItem
     */
    sItem?: string
    /**
     * 已废弃，请使用 virtual-y-config.enabled
     */
    enabled?: boolean
  }
  /**
   * 是否使用虚拟滚动条
   */
  export type UseScrollbar = VxeComponentIsVScrollbar
  /**
   * 滚动条配置项
   */
  export interface ScrollbarConfig extends Pick<VxeScrollbarProps, 'xConfig' | 'yConfig' | 'padding' | 'autoHide' | 'fluentOverlay' | 'visible'> {
    /**
     * 滚动条宽度
     */
    width?: number | string
    /**
     * 列表高度
     */
    height?: number | string
  }
}

export interface VxeListProps<D = any> {
  /**
   * 尺寸大小
   */
  size?: VxeListPropTypes.Size
  /**
   * 列表数据
   */
  data?: D[]
  /**
   * 列表高度
   */
  height?: VxeListPropTypes.Height
  /**
   * 最大高度
   */
  maxHeight?: VxeListPropTypes.MaxHeight
  /**
   * 是否加载中
   */
  loading?: VxeListPropTypes.Loading
  /**
   * 自动监听父元素的变化去重新计算列表（对于父元素可能存在动态变化的场景可能会用到）
   */
  autoResize?: VxeListPropTypes.AutoResize
  /**
   * 自动跟随某个属性的变化去重新计算列表，和手动调用 recalculate 方法是一样的效果（对于通过某个属性来控制显示/隐藏切换的场景可能会用到）
   */
  syncResize?: VxeListPropTypes.SyncResize
  /**
   * 附加 className
   */
  className?: VxeListPropTypes.ClassName
  /**
   * 是否显示序号
   */
  showSeq?: VxeListPropTypes.ShowSeq
  /**
   * 是否显示单选框
   */
  showRadio?: VxeListPropTypes.ShowRadio
  /**
   * 绑定单选框值，支持双向同步
   */
  checkRowKey?: VxeListPropTypes.CheckRowKey
  /**
   * 单选框配置项
   */
  radioConfig?: VxeListPropTypes.RadioConfig
  /**
   * 是否显示复选框
   */
  showCheckbox?: VxeListPropTypes.ShowCheckbox
  /**
   * 绑定复选框值，支持双向同步
   */
  checkRowKeys?: VxeListPropTypes.CheckRowKeys
  /**
   * 复选框配置项
   */
  checkboxConfig?: VxeListPropTypes.CheckboxConfig
  /**
   * 行配置项
   */
  rowConfig?: VxeListPropTypes.RowConfig
  /**
   * 行拖拽配置项
   */
  dragConfig?: VxeListPropTypes.DragConfig
  /**
   * 右键菜单配置项
   */
  menuConfig?: VxeListPropTypes.MenuConfig
  /**
   * 纵向滚动配置
   */
  virtualYConfig?: VxeListPropTypes.VirtualYConfig
  /**
   * 是否使用虚拟滚动条
   */
  useScrollbar?: VxeListPropTypes.UseScrollbar
  /**
   * 滚动条配置项
   */
  scrollbarConfig?: VxeListPropTypes.ScrollbarConfig

  /**
   * 已废弃，请使用 virtual-y-config
   */
  scrollY?: VxeListPropTypes.ScrollY
}

export interface ListPrivateComputed {}
export interface VxeListPrivateComputed extends ListPrivateComputed {}

export interface ListReactData {
  scrollYLoad: boolean
  bodyHeight: number
  headHeight: number
  footHeight: number
  customHeight: number
  customMaxHeight: number
  parentHeight: number
  topSpaceHeight: number
  rowList: any[]
  selectRadioRow: any
  currRowFlag: number
  updateCheckboxFlag: number
  isAllChecked: boolean
  isAllIndeterminate: boolean

  // 滚动条
  yThumbHeight: number
  xThumbWidth: number

  insertRowFlag: number
  removeRowFlag: number

  dragRow: any
  dragTipText: string
  isCrossDragRow: boolean
}

export interface ListInternalData {
  fullData: any[]
  afterList: any[]
  fullKeyMaps: Map<string | number, any>
  rowMaps: Map<string | number, VxeListDefines.RowCacheItem>

  resizeObserver?: ResizeObserver

  // 滚动条
  scrollObserver?: ResizeObserver
  isThumbDrag?: boolean
  thumbDragOffset: number
  yThumbTop: number
  xThumbLeft: number
  lastScrollTop: number
  lastScrollLeft: number

  scrollYStore: {
    startIndex: number
    endIndex: number
    visibleSize: number
    offsetSize: number
    rowHeight: number
  }
  currentRow: any
  selectCheckboxMaps: Map<string | number, any>

  insertRowMaps: Map<string | number, any>
  removeRowMaps: Map<string | number, any>

  prevDragRow?: any
  prevDragPos?: 'top' | 'bottom' | ''
}

export interface ListMethods<D = any> {
  dispatchEvent(type: ValueOf<VxeListEmits>, params: Record<string, any>, evnt: Event | null): void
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
   * 获取列表的全量数据
   */
  getFullData(): D[]
  /**
   * 重新计算列表
   */
  recalculate(): Promise<void>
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
   * 刷新滚动操作，手动同步滚动相关位置
   */
  refreshScroll(): Promise<void>
  /**
   * 手动清除滚动相关信息，还原到初始状态
   */
  clearScroll(): Promise<void>
  /**
   * 获取主键
   */
  getRowKey(row: D): string
  /**
   * 判断主键是否相同
   */
  eqRowKey(rowKey1: string | number | null | undefined, rowKey2: string | number | null | undefined): boolean
  /**
   * 判断行是否相同
   */
  eqRow(row1: D, row2: D): boolean
  /**
   * 根据行判断主键是否相同
   */
  eqRowByKey(row1: D, rowKey2: string | number | null | undefined): boolean
  /**
   * 根据行查找
   */
  findRow(list: D[], row: D): D
  /**
   * 根据主键查找
   */
  findRowByKey(list: D[], rowKey: string | number | null | undefined): D
  /**
   * 根据行查找索引
   */
  findRowIndexOf(list: D[], row: D): number
  /**
   * 根据主键查找索引
   */
  findRowIndexOfByKey(list: D[], rowKey: string | number | null | undefined): number
  /**
   * 根据主键判断单选框行是否选中
   */
  isCheckedByRadioRowKey(rowKey: string | number | null | undefined): boolean
  /**
   * 判断单选框行是否选中
   */
  isCheckedByRadioRow(row: D): boolean
  /**
   * 根据主键判断复选框行是否选中
   */
  isCheckedByCheckboxRowKey(rowKey: string | number | null | undefined): boolean
  /**
   * 判断复选框行是否选中
   */
  isCheckedByCheckboxRow(row: D): boolean
  /**
   * 只对 row-config.isCurrent 有效，设置已选的当前行
   */
  setCurrentRow(row: D): Promise<void>
  /**
   * 只对 show-radio 有效，根据主键设置当前行
   */
  setCurrentRowByKey(rowKey: string | number | null | undefined): Promise<void>
  /**
   * 只对 show-radio 有效，获取当前行已选的行
   */
  getCurrentRow(): D | null
  /**
   * 只对 show-radio 有效，获取当前行已选的主键
   */
  getCurrentRowKey(): string | number | null
  /**
   * 只对 show-radio 有效，手动清空当前行
   */
  clearCurrentRow(): Promise<void>
  /**
   * 只对 show-radio 有效，设置单选框已选的行
   */
  setRadioRow(row: D): Promise<void>
  /**
   * 只对 show-radio 有效，根据主键设置单选
   */
  setRadioRowByKey(rowKey: string | number | null | undefined): Promise<void>
  /**
   * 只对 show-radio 有效，获取单选框已选的行
   */
  getRadioRow(): D | null
  /**
   * 只对 show-radio 有效，获取单选框已选的主键
   */
  getRadioRowKey(): string | number | null
  /**
   * 只对 show-radio 有效，手动清空单选框
   */
  clearRadioRow(): Promise<void>
  /**
   * 只对 show-checkbox 有效，设置复选框选中的行
   */
  setCheckboxRow(rows: D | D[], checked: boolean): Promise<void>
  /**
   * 只对 show-checkbox 有效，根据主键设置复选框
   */
  setCheckboxRowByKey(rowKeys: string | number | null | undefined | (string | number | null | undefined)[], checked: boolean): Promise<void>
  /**
   * 只对 show-checkbox 有效，获取复选框已选的行
   */
  getCheckboxRecords(): D[]
  /**
   * 只对 show-checkbox 有效，获取复选框已选的行
   */
  getCheckboxRows(): D[]
  /**
   * 只对 show-checkbox 有效，获取复选框已选的主键
   */
  getCheckboxRowKeys(): (string | number)[]
  /**
   * 只对 show-checkbox 有效，手动清空复选框
   */
  clearCheckboxRow(): Promise<void>
  /**
   * 只对 show-checkbox 有效，设置所有行的选中状态
   */
  setAllCheckboxRow(checked: boolean): Promise<void>

  /**
   * 往列表插入临时数据，从第一个行新增一个行或多个行新数据
   */
  insert(records: any): Promise<{ row: D; rows: D[] }>
  /**
   * 往列表指定行中插入临时数据
   * 如果 row 为空则从插入到顶部，如果为树结构，则插入到目标行顶部
   * 如果 row 为 -1 则从插入到底部，如果为树结构，则插入到目标行底部
   * 如果 row 为有效行则插入到该行的位置
   */
  insertAt(records: any, targetRowOrRowKey?: any | -1 | null): Promise<{ row: D; rows: D[] }>
  /**
   * 用于 transform 模式，与 insertAt 行为一致，区别就是会插入指定目标的到下一行
   */
  insertNextAt(records: any, targetRowOrRowKey?: any | -1 | null): Promise<{ row: D; rows: D[] }>
  /**
   * 判断行是否为新增的临时数据
   */
  isInsertByRow(row: any | null): boolean
  /**
   * 用于 transform 模式，删除指定行数据，指定 row 或 [row, ...] 删除多条数据，如果为空则删除所有数据
   */
  remove(rows?: any | any[]): Promise<{ row: D; rows: D[] }>
  /**
   * 用于 transform 模式，获取新增的临时数据
   */
  getInsertRecords(): D[]
  /**
   * 用于 transform 模式，获取已删除的数据
   */
  getRemoveRecords(): D[]
  /**
   * 判断数据是否被删除
   */
  isRemoveByRow(row: any | null): boolean
  /**
   * 获取列表数据集
   * 获取新增、删除的数据
   */
  getRecordset(): {
    insertRecords: D[]
    removeRecords: D[]
  }
}
export interface VxeListMethods<D = any> extends ListMethods<D> {}

export interface ListPrivateMethods<D = any> {
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleCrossListRowDragInsertEvent(evnt: DragEvent): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleCrossListRowDragCancelEvent(evnt: DragEvent): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleCrossListRowDragFinishEvent(evnt: DragEvent): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleCrossListRowDragoverEmptyEvent(evnt: DragEvent): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  hideCrossListRowDropClearStatus(): void
}
export interface VxeListPrivateMethods<D = any> extends ListPrivateMethods<D> {}

export type VxeListEmits = ['update:checkRowKey', 'update:checkRowKeys', 'row-click', 'row-dblclick', 'current-change', 'radio-change', 'checkbox-change', 'checkbox-all', 'scroll', 'row-dragstart', 'row-dragover', 'row-dragend', 'row-remove-dragend', 'row-insert-dragend', 'row-menu', 'menu-click']

export namespace VxeListDefines {
  export interface RowCacheItem {
    item: any
    index: number
    $index: number
    _index: number
  }

  export interface ListEventParams<D = any> extends VxeComponentEventParams {
    $list: VxeListConstructor<D>
  }

  export interface RowClickParams<D = any> {
    row: D
  }
  export interface RowClickEventParams<D = any> extends ListEventParams, RowClickParams<D> {}

  export interface RowDblclickEventParams<D = any> extends RowClickEventParams<D> {}

  export interface RowDragstartEventParams<D = any> {
    row: D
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
    offsetIndex: 0 | 1
    _index: {
      newIndex: number
      oldIndex: number
    }
  }

  export interface ScrollParams {}
  export interface ScrollEventParams extends ListEventParams, ScrollParams {}

  export interface MenuClickEventParams<D = any> extends ListEventParams<D> {
    row: D
    menu: VxeContextMenuDefines.MenuFirstOption | VxeContextMenuDefines.MenuChildOption
  }
}

export type VxeListEventProps<D = any> = {
  onRowClick?: VxeListEvents.RowClick<D>
  onRowDblclick?: VxeListEvents.RowDblclick<D>
  onScroll?: VxeListEvents.Scroll
  onRowDragstart?: VxeListEvents.RowDragstart<D>
  onRowDragover?: VxeListEvents.RowDragover<D>
  onRowDragend?: VxeListEvents.RowDragend<D>
  onMenuClick?: VxeListEvents.MenuClick<D>
}

export interface VxeListListeners<D = any> {
  /**
   * 当点击行时会触发该事件
   */
  rowClick?: VxeListEvents.RowClick<D>
  /**
   * 当双击行时会触发该事件
   */
  rowDblclick?: VxeListEvents.RowDblclick<D>
  /**
   * 列表滚动时会触发该事件
   */
  scroll?: VxeListEvents.Scroll
  /**
   * 用于 drag-config，当行开始拖拽时会触发该事件
   */
  rowDragstart?: VxeListEvents.RowDragstart<D>
  /**
   * 用于 drag-config，当行拖拽过程中会触发该事件
   */
  rowDragover?: VxeListEvents.RowDragover<D>
  /**
   * 用于 drag-config，当行拖拽结束时会触发该事件
   */
  rowDragend?: VxeListEvents.RowDragend<D>
  /**
   * 只对 menu-config 配置时有效，当点击右键菜单时会触发该事件
   */
  menuClick?: VxeListEvents.MenuClick<D>
}

export namespace VxeListEvents {
  export type RowClick<D = any> = (params: VxeListDefines.RowClickEventParams<D>) => void
  export type RowDblclick<D = any> = (params: VxeListDefines.RowDblclickEventParams<D>) => void
  export type Scroll = (params: VxeListDefines.ScrollEventParams) => void
  export type RowDragstart<D = any> = (params: VxeListDefines.RowDragstartEventParams<D>) => void
  export type RowDragover<D = any> = (params: VxeListDefines.RowDragoverEventParams<D>) => void
  export type RowDragend<D = any> = (params: VxeListDefines.RowDragendEventParams<D>) => void
  export type MenuClick<D = any> = (params: VxeListDefines.MenuClickEventParams<D>) => void
}

export namespace VxeListSlotTypes {
  export interface DefaultSlotParams {
    $list: VxeListConstructor
    items: any[]
  }
  export interface HeaderSlotParams extends DefaultSlotParams {}
  export interface FooterSlotParams extends DefaultSlotParams {}

  export interface ContentSlotParams<D = any> {
    row: D
  }
  export interface ExtraSlotParams<D = any> extends ContentSlotParams<D> {}
  export interface DragTipSlotParams<D = any> {
    row: D
    tipContent: string
  }
}

export interface VxeListSlots {
  /**
   * 自定义列表内容插槽模板
   */
  default?: (params: VxeListSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义顶部插槽模板
   */
  header?: (params: VxeListSlotTypes.HeaderSlotParams) => any
  /**
   * 自定义底部插槽模板
   */
  footer?: (params: VxeListSlotTypes.FooterSlotParams) => any
  /**
   * 自定义行内容插槽模板
   */
  content?: (params: VxeListSlotTypes.ContentSlotParams) => any
  /**
   * 自定义内容右侧模板
   */
  extra?: (params: VxeListSlotTypes.ExtraSlotParams) => any
  /**
   * 自定义拖拽提示模板
   */
  dragTip?: (params: VxeListSlotTypes.DragTipSlotParams) => any
  'drag-tip'?: (params: VxeListSlotTypes.DragTipSlotParams) => any
}

export const List: typeof VxeList
export default VxeList
