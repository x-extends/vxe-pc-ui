import { RenderFunction, SetupContext, Ref, ComputedRef } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, ValueOf, VxeComponentSizeType } from '@vxe-ui/core'
import { VxeListDesignDefines } from './list-design'
import { VxeGridInstance, VxeGridPropTypes, VxeGridProps, VxeGridListeners } from './grid'
import { VxeTablePropTypes } from './table'
import { VxeColumnSlotTypes } from './column'
import { VxeButtonProps } from './button'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeListView: DefineVxeComponentApp<VxeListViewProps, VxeListViewEventProps, VxeListViewSlots, VxeListViewMethods>
export type VxeListViewComponent = DefineVxeComponentOptions<VxeListViewProps, VxeListViewEventProps>

export type VxeListViewInstance = DefineVxeComponentInstance<VxeListViewProps, VxeListViewConstructor>

export interface VxeListViewConstructor<D = any> extends VxeComponentBaseOptions, VxeListViewMethods<D> {
  props: VxeListViewProps
  context: SetupContext<VxeListViewEmits>
  reactData: ListViewReactData
  getRefMaps(): ListViewPrivateRef<D>
  getComputeMaps(): ListViewPrivateComputed
  renderVN: RenderFunction
}

export interface ListViewPrivateRef<D = any> {
  refElem: Ref<HTMLDivElement | undefined>
  refGrid: Ref<VxeGridInstance<D> | undefined>
}
export interface VxeListViewPrivateRef<D = any> extends ListViewPrivateRef<D> {}

export namespace VxeListViewPropTypes {
  /**
   * 列表设计器配置
   */
  export type Config = null | VxeListDesignDefines.ListDesignConfig
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
  /**
   * 加载中
   */
  export type Loading = boolean
  /**
   * 高度
   */
  export type Height = string | number
  /**
   * 搜索表单数据
   */
  export type FormData = Record<string, any>
  /**
   * 操作按钮列表
   */
  export type ActionButtons = VxeListDesignDefines.DefaultSettingFormActionButton[]
  /**
   * 表格配置项
   */
  export type GridOptions<D = any> = Omit<VxeGridProps<D>, 'columns'>
  /**
   * 事件配置
   */
  export type GridEvents<D = any> = VxeGridListeners<D>
  /**
   * 视图渲染
   */
  export type ViewRender = {
    /**
     * 名称
     */
    name?: string
  }
}

export interface VxeListViewProps<D = any> {
  /**
   * 列表设计器配置
   */
  config?: VxeListViewPropTypes.Config
  /**
   * 尺寸大小
   */
  size?: VxeListViewPropTypes.Size
  /**
   * 加载中
   */
  loading?: VxeListViewPropTypes.Loading
  /**
   * 高度
   */
  height?: VxeListViewPropTypes.Height
  /**
   * 搜索表单数据
   */
  formData?: VxeListViewPropTypes.FormData
  /**
   * 表格配置项
   */
  gridOptions?: VxeListViewPropTypes.GridOptions<D>
  /**
   * 事件配置
   */
  gridEvents?: VxeListViewPropTypes.GridEvents<D>
  /**
   * 视图渲染
   */
  viewRender?: VxeListViewPropTypes.ViewRender
}

export interface ListViewPrivateComputed {
  computeSize: ComputedRef<VxeListViewPropTypes.Size>
}
export interface VxeListViewPrivateComputed extends ListViewPrivateComputed {}

export interface ListViewReactData<D = VxeListDesignDefines.DefaultSettingFormDataObjVO> {
  formConfig: D
  searchFormData: any
  searchFormItems: VxeListDesignDefines.SearchItemObjItem[]
  listTableColumns: VxeListDesignDefines.ListColumnObjItem[]
  tableColumns: VxeGridPropTypes.Columns
  footerData: VxeTablePropTypes.FooterData
}

export interface ListViewMethods<D = any> {
  dispatchEvent(type: ValueOf<VxeListViewEmits>, params: Record<string, any>, evnt: Event | null): void
  /**
   * 清除所有配置
   */
  clearConfig(): Promise<any>
  /**
   * 加载配置
   */
  loadConfig(config: VxeListDesignDefines.ListDesignConfig): Promise<any>
  /**
   * 解析配置
   */
  parseConfig(config: VxeListDesignDefines.ListDesignConfig): {
    formData: Record<string, any>
    formItems: VxeListDesignDefines.SearchItemObjItem[]
    tableColumns: VxeGridPropTypes.Columns
    tableRecord: Record<string, any>
    actionButtons: VxeListViewPropTypes.ActionButtons
  }
  /**
   * 获取表格行记录对象
   * 根据 config 配置获取行记录对象
   * 根据 listColumns 配置获取行记录对象
   */
  getTableRecord(configOrListColumns: Partial<VxeListDesignDefines.ListDesignConfig> | VxeListDesignDefines.ListColumnObjItem[] | null | undefined): Record<string, any>
  /**
   * 获取表单查询条件
   */
  getQueryFilter(): VxeListViewDefines.QueryFilterResult
  /**
   * 给 Grid 数据代理提交指令
   * @param code 指令编码
   */
  commitProxy(code: string, ...args: any[]): Promise<any>
}
export interface VxeListViewMethods<D = any> extends ListViewMethods<D> {}

export interface ListViewPrivateMethods {}
export interface VxeListViewPrivateMethods extends ListViewPrivateMethods {}

export type VxeListViewEmits = ['cell-action', 'update:formData', 'update:actionButtons']

export namespace VxeListViewDefines {
  export interface ListViewEventParams extends VxeComponentEventParams {
    $listView: VxeListViewConstructor
  }

  export interface CellActionEventParams<D = any> extends VxeColumnSlotTypes.DefaultSlotParams<D>, ListViewEventParams {
    button: VxeButtonProps
  }

  export interface QueryFilterCondition {
    /**
     * 字段名
     */
    field: string
    /**
     * 值
     */
    value: any
    /**
     * 匹配方式
     */
    match: '' | 'fuzzy' | 'exact'
    /**
     * 值类型
     */
    type: 'array' | ''
  }

  export interface QueryFilterItem {
    /**
     * 字段多个查询条件
     */
    condition: QueryFilterCondition[]
    /**
     * 查询类型
     */
    type: 'and' | 'or' | ''
  }

  export interface QueryFilterResult {
    /**
     * 筛选字段列表
     */
    items: QueryFilterItem[]
    /**
     * 查询类型
     */
    type: 'and' | 'or' | ''
  }
}

export interface VxeListViewEventProps<D = any> {
  onCellAction?: VxeListViewEvents.CellAction<D>
}

export interface VxeListViewListeners<D = any> {
  cellAction?: VxeListViewEvents.CellAction<D>
}

export namespace VxeListViewEvents {
  export type CellAction<D = any> = (params: VxeListViewDefines.CellActionEventParams<D>) => void
}

export namespace VxeListViewSlotTypes {
  export interface DefaultSlotParams {}
  export interface GridSlotParams {}
  export interface CellActionSlotParams {
    // buttons: VxeButtonProps[]
  }
}

export interface VxeListViewSlots<D = any> {
  [key: string]: ((params: { [key: string]: any }) => any) | undefined

  default?: (params: VxeListViewSlotTypes.DefaultSlotParams) => any
  grid?: (params: VxeListViewSlotTypes.GridSlotParams) => any
  /**
   * 自定义单元格操作按钮插槽项目
   */
  cellAction?: (params: VxeListViewSlotTypes.CellActionSlotParams) => any
}

export const ListView: typeof VxeListView
export default VxeListView
