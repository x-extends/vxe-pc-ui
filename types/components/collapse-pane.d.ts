import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentPermissionCodeType, VxeComponentBaseOptions, VxeComponentEventParams, VxeComponentSlotType } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeCollapsePane: DefineVxeComponentApp<VxeCollapsePaneProps, VxeCollapsePaneEventProps, VxeCollapsePaneSlots, VxeCollapsePaneMethods>
export type VxeCollapsePaneComponent = DefineVxeComponentOptions<VxeCollapsePaneProps, VxeCollapsePaneEventProps>

export type VxeCollapsePaneInstance = DefineVxeComponentInstance<VxeCollapsePaneProps, VxeCollapsePaneConstructor>

export interface VxeCollapsePaneConstructor extends VxeComponentBaseOptions, VxeCollapsePaneMethods {
  props: VxeCollapsePaneProps
  context: SetupContext<VxeCollapsePaneEmits>
  reactData: CollapsePaneReactData
  getRefMaps(): CollapsePanePrivateRef
  getComputeMaps(): CollapsePanePrivateComputed
  renderVN: RenderFunction
}

export interface CollapsePanePrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeCollapsePanePrivateRef extends CollapsePanePrivateRef {}

export namespace VxeCollapsePanePropTypes {
  /**
   * 标题
   */
  export type Title = string | number
  /**
   * 唯一 Name
   */
  export type Name = string | number | boolean
  /**
   * 图标
   */
  export type Icon = string
  /**
   * 是否未展开时预加载内容
   */
  export type Preload = boolean
  /**
   * 权限码
   */
  export type PermissionCode = VxeComponentPermissionCodeType
}

export interface VxeCollapsePaneProps {
  /**
   * 标题
   */
  title?: VxeCollapsePanePropTypes.Title
  /**
   * 唯一 Name
   */
  name?: VxeCollapsePanePropTypes.Name
  /**
   * 图标
   */
  icon?: VxeCollapsePanePropTypes.Icon
  /**
   * 是否未展开时预加载内容
   */
  preload?: VxeCollapsePanePropTypes.Preload
  /**
   * 权限码
   */
  permissionCode?: VxeCollapsePanePropTypes.PermissionCode

  slots?: {
    /**
     * 标题
     */
    title?: string | ((params: VxeCollapsePaneSlotTypes.TitleSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
    default?: string | ((params: VxeCollapsePaneSlotTypes.DefaultSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
  }
}

export interface CollapsePanePrivateComputed {}
export interface VxeCollapsePanePrivateComputed extends CollapsePanePrivateComputed {}

export interface CollapsePaneReactData {}

export interface CollapsePaneMethods {}
export interface VxeCollapsePaneMethods extends CollapsePaneMethods {}

export interface CollapsePanePrivateMethods {}
export interface VxeCollapsePanePrivateMethods extends CollapsePanePrivateMethods {}

export type VxeCollapsePaneEmits = []

export namespace VxeCollapsePaneDefines {
  export interface CollapsePaneEventParams extends VxeComponentEventParams {
    $collapsePane: VxeCollapsePaneConstructor
  }

  export interface CollapseConfig extends VxeCollapsePaneProps {
    id: string
  }
}

export type VxeCollapsePaneEventProps = {}

export interface VxeCollapsePaneListeners {}

export namespace VxeCollapsePaneEvents {}

export namespace VxeCollapsePaneSlotTypes {
  export interface DefaultSlotParams {}
  export interface TitleSlotParams {}
}

export interface VxeCollapsePaneSlots {
  title?: (params: VxeCollapsePaneSlotTypes.TitleSlotParams) => any
  default?: (params: VxeCollapsePaneSlotTypes.DefaultSlotParams) => any
}

export const CollapsePane: typeof VxeCollapsePane
export default VxeCollapsePane
