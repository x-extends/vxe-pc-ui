import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentEventParams, ValueOf, VxeComponentSlotType } from '@vxe-ui/core'

/* eslint-disable @typescript-eslint/no-empty-interface,no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeSplitPane: DefineVxeComponentApp<VxeSplitPaneProps, VxeSplitPaneEventProps, VxeSplitPaneSlots, VxeSplitPaneMethods>
export type VxeSplitPaneComponent = DefineVxeComponentOptions<VxeSplitPaneProps>

/**
 * @deprecated
 */
export type VxeSplitPaneInstance = DefineVxeComponentInstance<
  {
    reactData: SplitItemReactData
  },
  VxeSplitPaneProps,
  VxeSplitPanePrivateComputed,
  VxeSplitPaneMethods
>
/**
 * @deprecated
 */
export type VxeSplitPaneConstructor = VxeSplitPaneInstance

export interface SplitItemPrivateRef {}
export interface VxeSplitPanePrivateRef extends SplitItemPrivateRef {}

/**
 * @deprecated
 */
export namespace VxeSplitPanePropTypes {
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
   * 已废弃
   * @deprecated
   */
  export type ShowAction = boolean
}

/**
 * @deprecated
 */
export interface VxeSplitPaneProps {
  /**
   * 面板唯一 Name
   */
  name?: VxeSplitPanePropTypes.Name
  /**
   * 面板的宽度
   */
  width?: VxeSplitPanePropTypes.Width
  /**
   * 面板的高度
   */
  height?: VxeSplitPanePropTypes.Height
  /**
   * 面板的最小宽度
   */
  minWidth?: VxeSplitPanePropTypes.MinWidth
  /**
   * 面板的最小高度
   */
  minHeight?: VxeSplitPanePropTypes.MinHeight
  slots?: {
    default?: string | ((params: VxeSplitPaneSlotTypes.DefaultSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
  }

  /**
   * 已废弃
   * @deprecated
   */
  showAction?: VxeSplitPanePropTypes.ShowAction
}
/**
 * @deprecated
 */
export interface SplitItemPrivateComputed {}
export interface VxeSplitPanePrivateComputed extends SplitItemPrivateComputed {}
/**
 * @deprecated
 */
export interface SplitItemReactData {}
/**
 * @deprecated
 */
export interface SplitItemInternalData {}
/**
 * @deprecated
 */
export interface SplitItemMethods {
  dispatchEvent(type: ValueOf<VxeSplitPaneEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeSplitPaneMethods extends SplitItemMethods {}
/**
 * @deprecated
 */
export interface SplitItemPrivateMethods {}
export interface VxeSplitPanePrivateMethods extends SplitItemPrivateMethods {}
/**
 * @deprecated
 */
export type VxeSplitPaneEmits = []
/**
 * @deprecated
 */
export namespace VxeSplitPaneDefines {
  export interface SplitItemEventParams extends VxeComponentEventParams {
    $splitPane: VxeSplitPaneConstructor
  }
}
/**
 * @deprecated
 */
export type VxeSplitPaneEventProps = {}
/**
 * @deprecated
 */
export interface VxeSplitPaneListeners {}
/**
 * @deprecated
 */
export namespace VxeSplitPaneEvents {}
/**
 * @deprecated
 */
export namespace VxeSplitPaneSlotTypes {
  export interface DefaultSlotParams {
    name: VxeSplitPanePropTypes.Name
    isVisible: boolean
    isExpand: boolean
  }
}
/**
 * @deprecated
 */
export interface VxeSplitPaneSlots {
  default?: (params: VxeSplitPaneSlotTypes.DefaultSlotParams) => any
}
/**
 * @deprecated
 */
export const SplitItem: typeof VxeSplitPane
export default VxeSplitPane
