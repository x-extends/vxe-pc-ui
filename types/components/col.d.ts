import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentEventParams, VxeComponentSizeType, VxeComponentAlignType } from '@vxe-ui/core'

/* eslint-disable @typescript-eslint/no-empty-interface,no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeCol: DefineVxeComponentApp<VxeColProps, VxeColEventProps, VxeColSlots, VxeColMethods>
export type VxeColComponent = DefineVxeComponentOptions<VxeColProps>

export type VxeColInstance = DefineVxeComponentInstance<
  {
    reactData: ColReactData
  },
  VxeColProps,
  VxeColPrivateComputed,
  VxeColMethods
>

export type VxeColConstructor = VxeColInstance

export interface ColPrivateRef {}
export interface VxeColPrivateRef extends ColPrivateRef {}

export namespace VxeColPropTypes {
  /**
   * 对应 24 栅格的值
   */
  export type Span = string | number
  /**
   * 对齐方式
   */
  export type Align = VxeComponentAlignType
  /**
   * 指定宽度
   */
  export type Width = string | number
  /**
   * 自适应剩余宽度
   */
  export type Fill = boolean
  /**
   * 超出隐藏
   */
  export type Ellipsis = boolean
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
}

export interface VxeColProps {
  /**
   * 对应 24 栅格的值
   */
  span?: VxeColPropTypes.Span
  /**
   * 对齐方式
   */
  align?: VxeColPropTypes.Align
  /**
   * 指定宽度
   */
  width?: VxeColPropTypes.Width
  /**
   * 自适应剩余宽度
   */
  fill?: VxeColPropTypes.Fill
  /**
   * 超出隐藏
   */
  ellipsis?: VxeColPropTypes.Ellipsis
  /**
   * 尺寸
   */
  size?: VxeColPropTypes.Size
}

export interface ColPrivateComputed {}
export interface VxeColPrivateComputed extends ColPrivateComputed {}

export interface ColReactData {}

export interface ColMethods {}
export interface VxeColMethods extends ColMethods {}

export interface ColPrivateMethods {}
export interface VxeColPrivateMethods extends ColPrivateMethods {}

export type VxeColEmits = []

export namespace VxeColDefines {
  export interface ColEventParams extends VxeComponentEventParams {
    $col: VxeColConstructor
  }
}

export type VxeColEventProps = {}

export interface VxeColListeners {}

export namespace VxeColEvents {}

export namespace VxeColSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeColSlots {
  default?: (params: VxeColSlotTypes.DefaultSlotParams) => any
}

export const Col: typeof VxeCol
export default VxeCol
