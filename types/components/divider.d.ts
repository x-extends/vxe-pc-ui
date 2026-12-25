import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentEventParams, VxeComponentSizeType, VxeComponentAlignType } from '@vxe-ui/core'

/* eslint-disable @typescript-eslint/no-empty-interface,no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeDivider: DefineVxeComponentApp<VxeDividerProps, VxeDividerEventProps, VxeDividerSlots, VxeDividerMethods>
export type VxeDividerComponent = DefineVxeComponentOptions<VxeDividerProps>

export type VxeDividerInstance = DefineVxeComponentInstance<
  {
    reactData: DividerReactData
  },
  VxeDividerProps,
  VxeDividerPrivateComputed,
  VxeDividerMethods
>

export type VxeDividerConstructor = VxeDividerInstance

export interface DividerPrivateRef {}
export interface VxeDividerPrivateRef extends DividerPrivateRef {}

export namespace VxeDividerPropTypes {
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
  /**
   * 垂直分割线
   */
  export type Vertical = boolean
  /**
   * 标题
   */
  export type TitleContent = string
  /**
   * 标题对齐方式
   */
  export type TitleAlign = VxeComponentAlignType
}

export interface VxeDividerProps {
  /**
   * 尺寸大小
   */
  size?: VxeDividerPropTypes.Size
  /**
   * 垂直分割线
   */
  vertical?: VxeDividerPropTypes.Vertical
  /**
   * 标题
   */
  titleContent?: VxeDividerPropTypes.TitleContent
  /**
   * 标题对齐方式
   */
  titleAlign?: VxeDividerPropTypes.TitleAlign
}

export interface DividerPrivateComputed {}
export interface VxeDividerPrivateComputed extends DividerPrivateComputed {}

export interface DividerReactData {}

export interface DividerMethods {}
export interface VxeDividerMethods extends DividerMethods {}

export interface DividerPrivateMethods {}
export interface VxeDividerPrivateMethods extends DividerPrivateMethods {}

export type VxeDividerEmits = []

export namespace VxeDividerDefines {
  export interface DividerEventParams extends VxeComponentEventParams {
    $divider: VxeDividerConstructor
  }
}

export type VxeDividerEventProps = {}

export interface VxeDividerListeners {}

export namespace VxeDividerEvents {}

export namespace VxeDividerSlotTypes {
  export interface TitleSlotParams {}
}

export interface VxeDividerSlots {
  /**
   * 自定义标题模板
   */
  title?: (params: VxeDividerSlotTypes.TitleSlotParams) => any
}

export const Divider: typeof VxeDivider
export default VxeDivider
