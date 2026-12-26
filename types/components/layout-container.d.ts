import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentEventParams, ValueOf, VxeComponentSizeType, VxeComponentIsVScrollbar } from '@vxe-ui/core'

/* eslint-disable @typescript-eslint/no-empty-interface,no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeLayoutContainer: DefineVxeComponentApp<VxeLayoutContainerProps, VxeLayoutContainerEventProps, VxeLayoutContainerSlots, VxeLayoutContainerMethods>
export type VxeLayoutContainerComponent = DefineVxeComponentOptions<VxeLayoutContainerProps>

export type VxeLayoutContainerInstance = DefineVxeComponentInstance<
  {
    reactData: LayoutContainerReactData
  },
  VxeLayoutContainerProps,
  VxeLayoutContainerPrivateComputed,
  VxeLayoutContainerMethods
>

export type VxeLayoutContainerConstructor = VxeLayoutContainerInstance

export interface LayoutContainerPrivateRef {}
export interface VxeLayoutContainerPrivateRef extends LayoutContainerPrivateRef {}

export namespace VxeLayoutContainerPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * 是否使用虚拟滚动条
   */
  export type UseScrollbar = VxeComponentIsVScrollbar
  /**
   * 使用垂直布局
   */
  export type Vertical = boolean
}

export interface VxeLayoutContainerProps {
  /**
   * 尺寸
   */
  size?: VxeLayoutContainerPropTypes.Size
  /**
   * 是否使用虚拟滚动条
   */
  useScrollbar?: VxeLayoutContainerPropTypes.UseScrollbar
  /**
   * 使用垂直布局
   */
  vertical?: VxeLayoutContainerPropTypes.Vertical
}

export interface LayoutContainerPrivateComputed {}
export interface VxeLayoutContainerPrivateComputed extends LayoutContainerPrivateComputed {}

export interface LayoutContainerReactData {}

export interface LayoutContainerMethods {
  dispatchEvent(type: ValueOf<VxeLayoutContainerEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeLayoutContainerMethods extends LayoutContainerMethods {}

export interface LayoutContainerPrivateMethods {}
export interface VxeLayoutContainerPrivateMethods extends LayoutContainerPrivateMethods {}

export type VxeLayoutContainerEmits = []

export namespace VxeLayoutContainerDefines {
  export interface LayoutContainerEventParams extends VxeComponentEventParams {
    $layoutContainer: VxeLayoutContainerConstructor
  }
}

export type VxeLayoutContainerEventProps = {}

export interface VxeLayoutContainerListeners {}

export namespace VxeLayoutContainerEvents {}

export namespace VxeLayoutContainerSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeLayoutContainerSlots {
  default: (params: VxeLayoutContainerSlotTypes.DefaultSlotParams) => any
}

export const LayoutContainer: typeof VxeLayoutContainer
export default VxeLayoutContainer
