import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentEventParams, ValueOf } from '@vxe-ui/core'
import { VxeAnchorLinkProps, VxeAnchorLinkPropTypes, VxeAnchorLinkDefines } from './anchor-link'

/* eslint-disable @typescript-eslint/no-empty-interface,no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeAnchor: DefineVxeComponentApp<VxeAnchorProps, VxeAnchorEventProps, VxeAnchorSlots, VxeAnchorMethods>
export type VxeAnchorComponent = DefineVxeComponentOptions<VxeAnchorProps>

export type VxeAnchorInstance = DefineVxeComponentInstance<
  {
    reactData: AnchorReactData
  },
  VxeAnchorProps,
  VxeAnchorPrivateComputed,
  VxeAnchorMethods
>

export type VxeAnchorConstructor = VxeAnchorInstance

export interface AnchorPrivateRef {}
export interface VxeAnchorPrivateRef extends AnchorPrivateRef {}

export namespace VxeAnchorPropTypes {
  /**
   * v-model 绑定值
   */
  export type ModelValue = string | null
  /**
   * 配置列表
   */
  export type Options = VxeAnchorLinkProps[]
  /**
   * 指定容器
   */
  export type Container = string | HTMLElement | ((params: { $anchor: VxeAnchorConstructor }) => HTMLElement)
  /**
   * 是否显示锚点标记
   */
  export type ShowMarker = boolean
}

export interface VxeAnchorProps {
  /**
   * v-model 绑定值
   */
  value?: VxeAnchorPropTypes.ModelValue
  /**
   * 配置列表
   */
  options?: VxeAnchorPropTypes.Options
  /**
   * 指定容器
   */
  container?: VxeAnchorPropTypes.Container
  /**
   * 是否显示锚点标记
   */
  showMarker?: VxeAnchorPropTypes.ShowMarker
}

export interface AnchorPrivateComputed {}
export interface VxeAnchorPrivateComputed extends AnchorPrivateComputed {}

export interface AnchorReactData {
  activeHref: VxeAnchorPropTypes.ModelValue | undefined
  staticLinks: VxeAnchorLinkDefines.LinkConfig[]
  containerElem: HTMLElement | null
}

export interface AnchorMethods {
  dispatchEvent(type: ValueOf<VxeAnchorEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeAnchorMethods extends AnchorMethods {}

export interface AnchorPrivateMethods {
  handleClickLink(evnt: KeyboardEvent, href?: VxeAnchorLinkPropTypes.Href): void
}
export interface VxeAnchorPrivateMethods extends AnchorPrivateMethods {}

export type VxeAnchorEmits = ['model-value', 'modelValue', 'input', 'change', 'click']

export namespace VxeAnchorDefines {
  export interface AnchorEventParams extends VxeComponentEventParams {
    $anchor: VxeAnchorConstructor
  }
}

export type VxeAnchorEventProps = {}

export interface VxeAnchorListeners {}

export namespace VxeAnchorEvents {}

export namespace VxeAnchorSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeAnchorSlots {
  default?: (params: VxeAnchorSlotTypes.DefaultSlotParams) => any
}

export const Anchor: typeof VxeAnchor
export default VxeAnchor
