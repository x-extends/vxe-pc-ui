import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, VxeComponentPermissionCodeType, VxeComponentAlignType, VxeComponentSlotType } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeTabPane: DefineVxeComponentApp<VxeTabPaneProps, VxeTabPaneEventProps, VxeTabPaneSlots, VxeTabPaneMethods>
export type VxeTabPaneComponent = DefineVxeComponentOptions<VxeTabPaneProps, VxeTabPaneEventProps>

export type VxeTabPaneInstance = DefineVxeComponentInstance<VxeTabPaneProps, VxeTabPaneConstructor>

export interface VxeTabPaneConstructor extends VxeComponentBaseOptions, VxeTabPaneMethods {
  props: VxeTabPaneProps
  context: SetupContext<VxeTabPaneEmits>
  reactData: TabPaneReactData
  getRefMaps(): TabPanePrivateRef
  getComputeMaps(): TabPanePrivateComputed
  renderVN: RenderFunction
}

export interface TabPanePrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeTabPanePrivateRef extends TabPanePrivateRef {}

export namespace VxeTabPanePropTypes {
  /**
   * 页签标题
   */
  export type Title = string | number
  /**
   * 页签唯一 Name
   */
  export type Name = string | number | boolean
  /**
   * 图标
   */
  export type Icon = string
  /**
   * 标题宽度
   */
  export type TitleWidth = string | number
  /**
   * 标题对齐方式
   */
  export type TitleAlign = VxeComponentAlignType
  /**
   * 是否预加载
   */
  export type Preload = boolean
  /**
   * 权限码
   */
  export type PermissionCode = VxeComponentPermissionCodeType
  /**
   * 是否禁用
   */
  export type Disabled = boolean
}

export type VxeTabPaneProps = {
  /**
   * 页签标题
   */
  title?: VxeTabPanePropTypes.Title
  /**
   * 页签唯一 Name
   */
  name?: VxeTabPanePropTypes.Name
  /**
   * 图标
   */
  icon?: VxeTabPanePropTypes.Icon
  /**
   * 标题宽度
   */
  titleWidth?: VxeTabPanePropTypes.TitleWidth
  /**
   * 标题对齐方式
   */
  titleAlign?: VxeTabPanePropTypes.TitleAlign
  /**
   * 是否预加载
   */
  preload?: VxeTabPanePropTypes.Preload
  /**
   * 权限码
   */
  permissionCode?: VxeTabPanePropTypes.PermissionCode
  /**
   * 是否禁用
   */
  disabled?: VxeTabPanePropTypes.Disabled

  slots?: {
    /**
     * 页签标题
     */
    title?: string | ((params: VxeTabPaneSlotTypes.DefaultSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
    titlePrefix?: string | ((params: VxeTabPaneSlotTypes.DefaultSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
    titleSuffix?: string | ((params: VxeTabPaneSlotTypes.DefaultSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
    default?: string | ((params: VxeTabPaneSlotTypes.DefaultSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])

    /**
     * 已废弃，被 title 替换
     * @deprecated
     */
    tab?: string | ((params: VxeTabPaneSlotTypes.DefaultSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
  }
}

export interface TabPanePrivateComputed {}
export interface VxeTabPanePrivateComputed extends TabPanePrivateComputed {}

export interface TabPaneReactData {}

export interface TabPaneMethods {}
export interface VxeTabPaneMethods extends TabPaneMethods {}

export interface TabPanePrivateMethods {}
export interface VxeTabPanePrivateMethods extends TabPanePrivateMethods {}

export type VxeTabPaneEmits = []

export namespace VxeTabPaneDefines {
  export interface TabPaneEventParams extends VxeComponentEventParams {
    $tabPane: VxeTabPaneConstructor
  }

  export interface TabConfig extends VxeTabPaneProps {
    id: string
  }
}

export type VxeTabPaneEventProps = {}

export interface VxeTabPaneListeners {}

export namespace VxeTabPaneEvents {}

export namespace VxeTabPaneSlotTypes {
  export interface DefaultSlotParams {
    name: string
    title: string
  }
}

export interface VxeTabPaneSlots {
  /**
   * 自定义标题模板
   */
  title?: (params: VxeTabPaneSlotTypes.DefaultSlotParams) => any
  'title-prefix'?: (params: VxeTabPaneSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义标题前缀模板
   */
  titlePrefix?: (params: VxeTabPaneSlotTypes.DefaultSlotParams) => any
  'title-suffix'?: (params: VxeTabPaneSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义标题后缀模板
   */
  titleSuffix?: (params: VxeTabPaneSlotTypes.DefaultSlotParams) => any

  /**
   * 显示的内容
   */
  default?: (params: VxeTabPaneSlotTypes.DefaultSlotParams) => any

  /**
   * 已废弃，被 title 替换
   * @deprecated
   */
  tab?: (params: VxeTabPaneSlotTypes.DefaultSlotParams) => any
}

export const TabPane: typeof VxeTabPane
export default VxeTabPane
