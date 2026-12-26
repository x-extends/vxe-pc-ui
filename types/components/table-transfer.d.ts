import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, VxeComponentSizeType } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeTableTransfer: DefineVxeComponentApp<VxeTableTransferProps, VxeTableTransferEventProps, VxeTableTransferSlots, VxeTableTransferMethods>
export type VxeTableTransferComponent = DefineVxeComponentOptions<VxeTableTransferProps, VxeTableTransferEventProps>

export type VxeTableTransferInstance = DefineVxeComponentInstance<VxeTableTransferProps, VxeTableTransferConstructor>

export interface VxeTableTransferConstructor extends VxeComponentBaseOptions, VxeTableTransferMethods {
  props: VxeTableTransferProps
  context: SetupContext<VxeTableTransferEmits>
  reactData: TableTransferReactData
  internalData: TableTransferInternalData
  getRefMaps(): TableTransferPrivateRef
  getComputeMaps(): TableTransferPrivateComputed
  renderVN: RenderFunction
}

export interface TableTransferPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeTableTransferPrivateRef extends TableTransferPrivateRef {}

export namespace VxeTableTransferPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * v-model 绑定值
   */
  export type ModelValue = any[]
  /**
   * 选项列表配置项
   */
  export interface Option {
    /**
     * v-model 绑定值
     */
    value?: string | number
    /**
     * 显示内容
     */
    label?: string | number
    /**
     * 子选项
     */
    children?: Option[]

    [key: string]: any
  }
  /**
   * 下拉选项列表
   */
  export type Options<D = Option> = D[]
}

export interface VxeTableTransferProps {
  /**
   * 尺寸
   */
  size?: VxeTableTransferPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxeTableTransferPropTypes.ModelValue
  /**
   * 下拉选项列表
   */
  options?: VxeTableTransferPropTypes.Options
}

export interface TableTransferPrivateComputed {}
export interface VxeTableTransferPrivateComputed extends TableTransferPrivateComputed {}

export interface TableTransferReactData {}
export interface TableTransferInternalData {}

export interface TableTransferMethods {}
export interface VxeTableTransferMethods extends TableTransferMethods {}

export interface TableTransferPrivateMethods {}
export interface VxeTableTransferPrivateMethods extends TableTransferPrivateMethods {}

export type VxeTableTransferEmits = []

export namespace VxeTableTransferDefines {
  export interface TableTransferEventParams extends VxeComponentEventParams {
    $tableTransfer: VxeTableTransferConstructor
  }
}

export type VxeTableTransferEventProps = {}

export interface VxeTableTransferListeners {}

export namespace VxeTableTransferEvents {}

export namespace VxeTableTransferSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeTableTransferSlots {
  default?: (params: VxeTableTransferSlotTypes.DefaultSlotParams) => any
}

export const TableTransfer: typeof VxeTableTransfer
export default VxeTableTransfer
