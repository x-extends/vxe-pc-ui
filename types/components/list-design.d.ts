import { RenderFunction, SetupContext, Ref, ComputedRef } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, VxeComponentSizeType, ValueOf, VxeComponentPermissionCodeType, VxeComponentStatusType } from '@vxe-ui/core'
import { VxeFormDesignDefines } from './form-design'
import { VxeColumnPropTypes } from './column'
import { VxeFormItemPropTypes } from './form-item'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeListDesign: DefineVxeComponentApp<VxeListDesignProps, VxeListDesignEventProps, VxeListDesignSlots, VxeListDesignMethods>
export type VxeListDesignComponent = DefineVxeComponentOptions<VxeListDesignProps, VxeListDesignEventProps>

export type VxeListDesignInstance = DefineVxeComponentInstance<VxeListDesignProps, VxeListDesignConstructor>

export interface VxeListDesignConstructor extends VxeComponentBaseOptions, VxeListDesignMethods {
  props: VxeListDesignProps
  context: SetupContext<VxeListDesignEmits>
  reactData: ListDesignReactData
  getRefMaps(): ListDesignPrivateRef
  getComputeMaps(): ListDesignPrivateComputed
  renderVN: RenderFunction
}

export interface ListDesignPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeListDesignPrivateRef extends ListDesignPrivateRef {}

export namespace VxeListDesignPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * 高度
   */
  export type Height = string | number
  /**
   * 设计器配置
   */
  export type Config = null | VxeListDesignDefines.ListDesignConfig
  /**
   * 显示电脑端设计
   */
  export type ShowPc = boolean
  /**
   * 显示移动端设计
   */
  export type ShowMobile = boolean
  /**
   * 操作按钮配置项
   */
  export interface ActionCodeItem {
    default?: boolean
    code: string
  }
  /**
   * 操作按钮列表
   */
  export type ActionCodes = (ActionCodeItem | string)[]
  /**
   * 表单渲染
   */
  export interface FormRender {
    name?: string
  }
}

export interface VxeListDesignProps {
  /**
   * 尺寸
   */
  size?: VxeListDesignPropTypes.Size
  /**
   * 高度
   */
  height?: VxeListDesignPropTypes.Height
  /**
   * 设计器配置
   */
  config?: VxeListDesignPropTypes.Config
  /**
   * 显示电脑端设计
   */
  showPc?: VxeListDesignPropTypes.ShowPc
  /**
   * 显示移动端设计
   */
  showMobile?: VxeListDesignPropTypes.ShowMobile
  /**
   * 操作按钮列表
   */
  actionCodes?: VxeListDesignPropTypes.ActionCodes
  /**
   * 表单渲染
   */
  formRender?: VxeListDesignPropTypes.FormRender
}

export interface ListDesignPrivateComputed {
  computeSize: ComputedRef<VxeListDesignPropTypes.Size>
}
export interface VxeListDesignPrivateComputed extends ListDesignPrivateComputed {}

export interface ListDesignReactData<D = VxeListDesignDefines.DefaultSettingFormDataObjVO> {
  formData: D
  searchFormData: any
  searchFormItems: VxeListDesignDefines.SearchItemObjItem[]
  listTableColumns: VxeListDesignDefines.ListColumnObjItem[]
}

export interface ListDesignMethods {
  dispatchEvent(type: ValueOf<VxeListDesignEmits>, params: Record<string, any>, evnt: Event | null): void
  /**
   * 加载表单设计器配置，会保留原先配置项与新的配置组合
   */
  loadFormDesignConfig(config: Partial<VxeFormDesignDefines.FormDesignConfig>): Promise<any>
  /**
   * 会清空并重新加载表单设计器配置
   */
  reloadFormDesignConfig(config: Partial<VxeFormDesignDefines.FormDesignConfig>): Promise<any>
  /**
   * 获取列表的搜索区配置
   */
  getSearchItems(): VxeListDesignDefines.SearchItemObjItem[]
  /**
   * 加载列表的搜索区配置
   */
  setSearchItems(searchItems: VxeListDesignDefines.SearchItemObjItem[]): Promise<any>
  /**
   * 获取列表的列配置
   */
  getListColumns(): VxeListDesignDefines.ListColumnObjItem[]
  /**
   * 加载列表的列配置
   */
  setListColumns(listColumns: VxeListDesignDefines.ListColumnObjItem[]): Promise<any>
  /**
   * 获取所有配置
   */
  getConfig(): VxeListDesignDefines.ListDesignConfig
  /**
   * 清除所有配置
   */
  clearConfig(): Promise<any>
  /**
   * 加载配置
   */
  loadConfig(config: Partial<VxeListDesignDefines.ListDesignConfig>): Promise<any>
  /**
   * 会清空并重新加载配置
   */
  reloadConfig(config: Partial<VxeListDesignDefines.ListDesignConfig>): Promise<any>
}
export interface VxeListDesignMethods extends ListDesignMethods {}

export interface ListDesignPrivateMethods {}
export interface VxeListDesignPrivateMethods extends ListDesignPrivateMethods {}

export type VxeListDesignEmits = []

export namespace VxeListDesignDefines {
  export interface ListDesignEventParams extends VxeComponentEventParams {
    $listDesign: VxeListDesignConstructor
  }

  export interface ListDesignConfig<FC = DefaultSettingFormDataObjVO> {
    formConfig: FC
    searchItems: SearchItemObjItem[]
    listColumns: ListColumnObjItem[]
  }

  export interface SearchItemObjItem {
    field: string
    title: string | number
    folding?: boolean
    collapseNode?: boolean
    itemRender: VxeFormItemPropTypes.ItemRender
  }

  export interface ListColumnObjItem {
    field: VxeColumnPropTypes.Field
    title: VxeColumnPropTypes.Title
    visible: VxeColumnPropTypes.Visible
    cellRender: VxeColumnPropTypes.CellRender
    width: VxeColumnPropTypes.Width
  }

  export interface DefaultSettingFormActionButton {
    name: string
    icon: string
    type: 'custom' | ''
    classify: '' | 'cellButton' | 'toolbarButton' | 'toolbarTool'
    status: VxeComponentStatusType
    code: string
    permissionCode: VxeComponentPermissionCodeType
  }

  export interface DefaultSettingFormDataObjVO {
    listView: {
      enabled: boolean
    }
    ganttView: {
      enabled: boolean
    }
    chartView: {
      enabled: boolean
    }
    autoFoldFilter: boolean
    showCheckbox: boolean | 'auto'
    showSeq: boolean
    showStatistics: boolean
    mobileDefaultView: 'list' | 'gantt' | 'chart'
    pcDefaultView: 'list' | 'gantt' | 'chart'
    actionButtonList: DefaultSettingFormActionButton[]
  }
}

export type VxeListDesignEventProps = {}

export interface VxeListDesignListeners {}

export namespace VxeListDesignEvents {}

export namespace VxeListDesignSlotTypes {
  export interface DefaultSlotParams {}
  export interface HeaderSlotParams {}
}
export interface VxeListDesignSlots {
  default: (params: VxeListDesignSlotTypes.DefaultSlotParams) => any
  header: (params: VxeListDesignSlotTypes.HeaderSlotParams) => any
}

export const ListDesign: typeof VxeListDesign
export default VxeListDesign
