import { RenderFunction, SetupContext, Ref, ComputedRef } from 'vue'
import { VxeComponentBaseOptions, DefineVxeComponentInstance, VxeUseInitVScrollbarReactData, VxeUseInitVScrollbarInternalData } from '@vxe-ui/core'
import { VxeTableConstructor, VxeTableMethods, VxeTablePrivateMethods } from '../table'
import { VxeGanttDefines } from '../gantt'
import { VxeScrollbarPropTypes } from '../scrollbar'

/* eslint-disable no-use-before-define */

export interface VxeGanttViewConstructor extends VxeComponentBaseOptions, VxeGanttViewMethods {
  props: VxeGanttViewProps
  context: SetupContext<VxeGanttViewEmits>
  reactData: GanttViewReactData
  internalData: GanttViewInternalData
  getRefMaps(): GanttViewPrivateRef
  getComputeMaps(): GanttViewPrivateComputed
  renderVN: RenderFunction
}
export type VxeGanttViewInstance = DefineVxeComponentInstance<VxeGanttViewProps, VxeGanttViewConstructor>

interface VxeGanttViewProps {}

export interface GanttViewReactData extends VxeUseInitVScrollbarReactData {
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

  // 最后滚动时间戳
  lastScrollTime: number
  lazScrollLoading: boolean

  scrollVMLoading: boolean
  scrollYHeight: number
  scrollYTop: number
  isScrollYBig: boolean
  scrollXLeft: number
  scrollXWidth: number
  isScrollXBig: boolean

  minViewDate: Date | null
  maxViewDate: Date | null
  tableData: any[]
  tableColumn: VxeGanttDefines.ViewColumn[]
  headerGroups: VxeGanttDefines.GroupColumn[]

  viewCellWidth: number
}

export interface GanttViewInternalData extends VxeUseInitVScrollbarInternalData {
  xeTable: (VxeTableConstructor & VxeTableMethods & VxeTablePrivateMethods) | null
  // 渲染所有列
  visibleColumn: VxeGanttDefines.ViewColumn[]
  startMaps: Record<string, any>
  endMaps: Record<string, any>
  chartMaps: Record<string, VxeGanttDefines.RowCacheItem>
  todayDateMaps: Record<string, string>
  elemStore: {
    [key: string]: Ref<HTMLElement> | null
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

  // 刷新布局
  rceTimeout?: undefined | number
  rceRunTime?: undefined | number

  // 滚动属性
  intoRunScroll?: boolean
  inVirtualScroll?: boolean
  inWheelScroll?: boolean

  inHeaderScroll?: boolean
  inBodyScroll?: boolean
  inFooterScroll?: boolean
  scrollRenderType?: '' | 'left' | 'right'

  isSyncTableScrollTop?: boolean

  // 同步滚动
  lcsTimeout?: undefined | number
  lcsRunTime?: undefined | number

  // 横向虚拟
  lxRunTime?: undefined | number
  lxTimeout?: undefined | number
  // 纵向虚拟
  lyRunTime?: undefined | number
  lyTimeout?: undefined | number
}

export interface GanttViewPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
  refScrollXHandleElem: Ref<HTMLDivElement | undefined>
  refScrollYHandleElem: Ref<HTMLDivElement | undefined>
}

export interface GanttViewPrivateComputed {
  computeScrollXHeight: ComputedRef<number | undefined>
  computeScrollYWidth: ComputedRef<number | undefined>
  computeScrollXVisible: ComputedRef<'auto' | 'visible' | 'hidden' | boolean | undefined>
  computeScrollYVisible: ComputedRef<'auto' | 'visible' | 'hidden' | boolean | undefined>
  computeScrollXAutoHide: ComputedRef<VxeScrollbarPropTypes.AutoHide | undefined>
  computeScrollYAutoHide: ComputedRef<VxeScrollbarPropTypes.AutoHide | undefined>
  computeScrollbarXToTop: ComputedRef<boolean>
  computeScrollbarYToLeft: ComputedRef<boolean>
  computeScaleDateList: ComputedRef<Date[]>
  computeNowLineLeft: ComputedRef<number>
}

export interface VxeGanttViewPrivateMethods {
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleUpdateStyle(): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleUpdateCurrentRow(row?: any): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleUpdateHoverRow(row?: any): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleLazyRecalculate(): Promise<void>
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
  triggerHeaderScrollEvent(evnt: Event): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerBodyScrollEvent(evnt: Event): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  // triggerFooterScrollEvent(evnt: Event): void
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
  handleUpdateSXSpace(): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleUpdateSYSpace(): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleUpdateSYStatus(scrollYLoad: boolean): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  updateScrollbar(): void
}

export interface VxeGanttViewMethods {
  /**
   * 获取滚动视图元素
   */
  getScrollViewElem(): HTMLElement | null | undefined
  refreshData(): Promise<void>
  updateViewData(force?: boolean): Promise<void>
  connectUpdate(params: { $table: VxeTableConstructor & VxeTableMethods & VxeTablePrivateMethods }): Promise<void>
}

type VxeGanttViewEmits = []
