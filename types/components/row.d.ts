import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, VxeComponentSizeType, ValueOf } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeRow: DefineVxeComponentApp<VxeRowProps, VxeRowEventProps, VxeRowSlots, VxeRowMethods>
export type VxeRowComponent = DefineVxeComponentOptions<VxeRowProps, VxeRowEventProps>

export type VxeRowInstance = DefineVxeComponentInstance<VxeRowProps, VxeRowConstructor>

export interface VxeRowConstructor extends VxeComponentBaseOptions, VxeRowMethods {
  props: VxeRowProps
  context: SetupContext<VxeRowEmits>
  reactData: RowReactData
  getRefMaps(): RowPrivateRef
  getComputeMaps(): RowPrivateComputed
  renderVN: RenderFunction
}

export interface RowPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeRowPrivateRef extends RowPrivateRef {}

export namespace VxeRowPropTypes {
  /**
   * 使用 Grid 样式布局
   */
  export type GridLayout = boolean
  /**
   * 间距
   */
  export type Gutter = string | number | (string | number)[]
  /**
   * 是否自动换行
   */
  export type Wrap = boolean
  /**
   * 垂直布局
   */
  export type Vertical = boolean
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
}

export type VxeRowProps = {
  /**
   * 使用 Grid 样式布局
   */
  gridLayout?: VxeRowPropTypes.GridLayout
  /**
   * 间距
   */
  gutter?: VxeRowPropTypes.Gutter
  /**
   * 是否自动换行
   */
  wrap?: VxeRowPropTypes.Wrap
  /**
   * 垂直布局
   */
  vertical?: VxeRowPropTypes.Vertical
  /**
   * 尺寸
   */
  size?: VxeRowPropTypes.Size
}

export interface RowPrivateComputed {}
export interface VxeRowPrivateComputed extends RowPrivateComputed {}

export interface RowReactData {}

export interface RowMethods {
  dispatchEvent(type: ValueOf<VxeRowEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeRowMethods extends RowMethods {}

export interface RowPrivateMethods {}
export interface VxeRowPrivateMethods extends RowPrivateMethods {}

export type VxeRowEmits = ['click']

export namespace VxeRowDefines {
  export interface RowEventParams extends VxeComponentEventParams {
    $row: VxeRowConstructor
  }
}

export type VxeRowEventProps = {}

export interface VxeRowListeners {}

export namespace VxeRowEvents {}

export namespace VxeRowSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeRowSlots {
  default?: (params: VxeRowSlotTypes.DefaultSlotParams) => any
}

export const Row: typeof VxeRow
export default VxeRow
