import { CreateElement, VNode } from 'vue'
import { DefineVxeComponentOptions } from '@vxe-ui/core'
import { VxeTableConstructor, VxeTablePrivateMethods, VxeTableDefines } from '../table'

/* eslint-disable @typescript-eslint/no-empty-interface,no-use-before-define,@typescript-eslint/no-unused-vars */

export interface VxeTableExtendPivotTableMethods<D = any> {}

export interface VxeTableExtendPivotTablePrivateMethods<D = any> {
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  getPivotTableAggregateRenderColTitles(h: CreateElement, column: VxeTableDefines.ColumnInfo, titleVN: VNode): VNode[]
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handlePivotTableAggData(aggList: VxeTableDefines.AggregateRowInfo[]): void
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  getPivotTableAggregateCellAggValue(params: { $table: VxeTableConstructor<D> & VxeTablePrivateMethods<D>; row: any; column: VxeTableDefines.ColumnInfo }): string
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  getPivotTableAggregateSimplePanel(): DefineVxeComponentOptions<{
    customStore: VxeTableDefines.VxeTableCustomStoreObj
  }>
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  getPivotTableAggregatePopupPanel(): DefineVxeComponentOptions<{
    customStore: VxeTableDefines.VxeTableCustomStoreObj
  }>
  /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handlePivotTableAggPanelDgedEvent(evnt: DragEvent): void
}

declare module '../table' {
  export interface VxeTableMethods<D = any> extends VxeTableExtendPivotTableMethods<D> {}
  export interface VxeTablePrivateMethods<D = any> extends VxeTableExtendPivotTablePrivateMethods<D> {}
  export interface TablePrivateComputed<D = any> {
    omputeAggFnObj: {
      afList: {
        label: string
        value: string
      }[]
      afMaps: Record<string, string>
    }
  }
}

declare module '../grid' {
  export interface VxeGridMethods<D = any> extends VxeTableExtendPivotTableMethods<D> {}
  export interface VxeGridPrivateMethods<D = any> extends VxeTableExtendPivotTablePrivateMethods<D> {}
}
