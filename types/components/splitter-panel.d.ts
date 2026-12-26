import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, ValueOf, VxeComponentSlotType } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeSplitterPanel: DefineVxeComponentApp<VxeSplitterPanelProps, VxeSplitterPanelEventProps, VxeSplitterPanelSlots, VxeSplitterPanelMethods>
export type VxeSplitterPanelComponent = DefineVxeComponentOptions<VxeSplitterPanelProps, VxeSplitterPanelEventProps>

export type VxeSplitterPanelInstance = DefineVxeComponentInstance<VxeSplitterPanelProps, VxeSplitterPanelConstructor>

export interface VxeSplitterPanelConstructor extends VxeComponentBaseOptions, VxeSplitterPanelMethods {
  props: VxeSplitterPanelProps
  context: SetupContext<VxeSplitterPanelEmits>
  reactData: SplitterItemReactData
  getRefMaps(): SplitterItemPrivateRef
  getComputeMaps(): SplitterItemPrivateComputed
  renderVN: RenderFunction
}

export interface SplitterItemPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeSplitterPanelPrivateRef extends SplitterItemPrivateRef {}

export namespace VxeSplitterPanelPropTypes {
  /**
   * 面板唯一 Name
   */
  export type Name = string | number
  /**
   * 面板的宽度
   */
  export type Width = string | number
  /**
   * 面板的高度
   */
  export type Height = string | number
  /**
   * 面板的最小宽度
   */
  export type MinWidth = string | number
  /**
   * 面板的最小高度
   */
  export type MinHeight = string | number
  /**
   * 面板的最大宽度
   */
  export type MaxWidth = string | number
  /**
   * 面板的最大高度
   */
  export type MaxHeight = string | number

  /**
   * 是否显示折叠按钮
   */
  export type ShowAction = boolean
}

export interface VxeSplitterPanelProps {
  /**
   * 面板唯一 Name
   */
  name?: VxeSplitterPanelPropTypes.Name
  /**
   * 面板的宽度
   */
  width?: VxeSplitterPanelPropTypes.Width
  /**
   * 面板的高度
   */
  height?: VxeSplitterPanelPropTypes.Height
  /**
   * 面板的最小宽度
   */
  minWidth?: VxeSplitterPanelPropTypes.MinWidth
  /**
   * 面板的最小高度
   */
  minHeight?: VxeSplitterPanelPropTypes.MinHeight
  /**
   * 面板的最大宽度
   */
  maxWidth?: VxeSplitterPanelPropTypes.MaxWidth
  /**
   * 面板的最大高度
   */
  maxHeight?: VxeSplitterPanelPropTypes.MaxHeight
  /**
   * 自定义插槽模板
   */
  slots?: {
    /**
     * 自定义面板内容插槽模板
     */
    default?: string | ((params: VxeSplitterPanelSlotTypes.DefaultSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
  }

  /**
   * 是否显示折叠按钮
   */
  showAction?: VxeSplitterPanelPropTypes.ShowAction
}

export interface SplitterItemPrivateComputed {}
export interface VxeSplitterPanelPrivateComputed extends SplitterItemPrivateComputed {}

export interface SplitterItemReactData {}

export interface SplitterItemInternalData {}

export interface SplitterItemMethods {
  dispatchEvent(type: ValueOf<VxeSplitterPanelEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeSplitterPanelMethods extends SplitterItemMethods {}

export interface SplitterItemPrivateMethods {}
export interface VxeSplitterPanelPrivateMethods extends SplitterItemPrivateMethods {}

export type VxeSplitterPanelEmits = []

export namespace VxeSplitterPanelDefines {
  export interface SplitterItemEventParams extends VxeComponentEventParams {
    $splitterPanel: VxeSplitterPanelConstructor
  }
}

export type VxeSplitterPanelEventProps = {}

export interface VxeSplitterPanelListeners {}

export namespace VxeSplitterPanelEvents {}

export namespace VxeSplitterPanelSlotTypes {
  export interface DefaultSlotParams {
    name: VxeSplitterPanelPropTypes.Name
    isVisible: boolean
    isExpand: boolean
  }
}

export interface VxeSplitterPanelSlots {
  /**
   * 显示的内容
   */
  default?: (params: VxeSplitterPanelSlotTypes.DefaultSlotParams) => any
}

export const SplitterItem: typeof VxeSplitterPanel
export default VxeSplitterPanel
