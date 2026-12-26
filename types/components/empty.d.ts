import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentStatusType, VxeComponentBaseOptions, VxeComponentEventParams, VxeComponentStyleType } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeEmpty: DefineVxeComponentApp<VxeEmptyProps, VxeEmptyEventProps, VxeEmptySlots, VxeEmptyMethods>
export type VxeEmptyComponent = DefineVxeComponentOptions<VxeEmptyProps, VxeEmptyEventProps>

export type VxeEmptyInstance = DefineVxeComponentInstance<VxeEmptyProps, VxeEmptyConstructor>

export interface VxeEmptyConstructor extends VxeComponentBaseOptions, VxeEmptyMethods {
  props: VxeEmptyProps
  context: SetupContext<VxeEmptyEmits>
  reactData: EmptyReactData
  getRefMaps(): EmptyPrivateRef
  getComputeMaps(): EmptyPrivateComputed
  renderVN: RenderFunction
}

export interface EmptyPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeEmptyPrivateRef extends EmptyPrivateRef {}

export namespace VxeEmptyPropTypes {
  /**
   * 图片链接
   */
  export type ImageUrl = string
  /**
   * 图片样式
   */
  export type ImageStyle = VxeComponentStyleType
  /**
   * 图标
   */
  export type Icon = string
  /**
   * 状态颜色
   */
  export type Status = VxeComponentStatusType
  /**
   * 内容
   */
  export type Content = number | string
}

export interface VxeEmptyProps {
  /**
   * 图片链接
   */
  imageUrl?: VxeEmptyPropTypes.ImageUrl
  /**
   * 图片样式
   */
  imageStyle?: VxeEmptyPropTypes.ImageStyle
  /**
   * 图标
   */
  icon?: VxeEmptyPropTypes.Icon
  /**
   * 状态颜色
   */
  status?: VxeEmptyPropTypes.Status
  /**
   * 内容
   */
  content?: VxeEmptyPropTypes.Content
}

export interface EmptyPrivateComputed {}
export interface VxeEmptyPrivateComputed extends EmptyPrivateComputed {}

export interface EmptyReactData {}

export interface EmptyMethods {}
export interface VxeEmptyMethods extends EmptyMethods {}

export interface EmptyPrivateMethods {}
export interface VxeEmptyPrivateMethods extends EmptyPrivateMethods {}

export type VxeEmptyEmits = []

export namespace VxeEmptyDefines {
  export interface EmptyEventParams extends VxeComponentEventParams {
    $empty: VxeEmptyConstructor
  }
}

export type VxeEmptyEventProps = {}

export interface VxeEmptyListeners {}

export namespace VxeEmptyEvents {}

export namespace VxeEmptySlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeEmptySlots {
  default?: (params: VxeEmptySlotTypes.DefaultSlotParams) => any
}

export const Empty: typeof VxeEmpty
export default VxeEmpty
