import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentEventParams, VxeComponentAlignType, ValueOf } from '@vxe-ui/core'

/* eslint-disable @typescript-eslint/no-empty-interface,no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeLayoutFooter: DefineVxeComponentApp<VxeLayoutFooterProps, VxeLayoutFooterEventProps, VxeLayoutFooterSlots, VxeLayoutFooterMethods>
export type VxeLayoutFooterComponent = DefineVxeComponentOptions<VxeLayoutFooterProps>

export type VxeLayoutFooterInstance = DefineVxeComponentInstance<
  {
    reactData: LayoutFooterReactData
  },
  VxeLayoutFooterProps,
  VxeLayoutFooterPrivateComputed,
  VxeLayoutFooterMethods
>

export type VxeLayoutFooterConstructor = VxeLayoutFooterInstance

export interface LayoutFooterPrivateRef {}
export interface VxeLayoutFooterPrivateRef extends LayoutFooterPrivateRef {}

export namespace VxeLayoutFooterPropTypes {
  /**
   * 固定在底部
   */
  export type Fixed = boolean
  /**
   * 对齐方式
   */
  export type Align = VxeComponentAlignType
}

export interface VxeLayoutFooterProps {
  /**
   * 固定在底部
   */
  fixed?: VxeLayoutFooterPropTypes.Fixed
  /**
   * 对齐方式
   */
  align?: VxeLayoutFooterPropTypes.Align
}

export interface LayoutFooterPrivateComputed {}
export interface VxeLayoutFooterPrivateComputed extends LayoutFooterPrivateComputed {}

export interface LayoutFooterReactData {}

export interface LayoutFooterMethods {
  dispatchEvent(type: ValueOf<VxeLayoutFooterEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeLayoutFooterMethods extends LayoutFooterMethods {}

export interface LayoutFooterPrivateMethods {}
export interface VxeLayoutFooterPrivateMethods extends LayoutFooterPrivateMethods {}

export type VxeLayoutFooterEmits = []

export namespace VxeLayoutFooterDefines {
  export interface LayoutFooterEventParams extends VxeComponentEventParams {
    $layoutFooter: VxeLayoutFooterConstructor
  }
}

export type VxeLayoutFooterEventProps = {}

export interface VxeLayoutFooterListeners {}

export namespace VxeLayoutFooterEvents {}

export namespace VxeLayoutFooterSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeLayoutFooterSlots {
  default: (params: VxeLayoutFooterSlotTypes.DefaultSlotParams) => any
}

export const LayoutFooter: typeof VxeLayoutFooter
export default VxeLayoutFooter
