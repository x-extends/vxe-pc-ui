import { RenderFunction, ComputedRef, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, ValueOf, VxeComponentSizeType, VxeComponentStyleType, VxeComponentIsVScrollbar } from '@vxe-ui/core'
import { VxeScrollbarProps } from './scrollbar'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeLayoutAside: DefineVxeComponentApp<VxeLayoutAsideProps, VxeLayoutAsideEventProps, VxeLayoutAsideSlots, VxeLayoutAsideMethods>
export type VxeLayoutAsideComponent = DefineVxeComponentOptions<VxeLayoutAsideProps, VxeLayoutAsideEventProps>

export type VxeLayoutAsideInstance = DefineVxeComponentInstance<VxeLayoutAsideProps, VxeLayoutAsideConstructor>

export interface VxeLayoutAsideConstructor extends VxeComponentBaseOptions, VxeLayoutAsideMethods {
  props: VxeLayoutAsideProps
  context: SetupContext<VxeLayoutAsideEmits>
  reactData: LayoutAsideReactData
  getRefMaps(): LayoutAsidePrivateRef
  getComputeMaps(): LayoutAsidePrivateComputed
  renderVN: RenderFunction
}

export interface LayoutAsidePrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeLayoutAsidePrivateRef extends LayoutAsidePrivateRef {}

export namespace VxeLayoutAsidePropTypes {
  /**
   * 宽度
   */
  export type Width = string | number
  /**
   * 是否折叠
   */
  export type Collapsed = boolean
  /**
   * 折叠的宽度
   */
  export type CollapseWidth = string | number
  /**
   * 加载中
   */
  export type Loading = boolean
  /**
   * 显示边距
   */
  export type Padding = boolean
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * 折叠配置项
   */
  export interface CollapseConfig {
    /**
     * 是否启用动画
     */
    animation?: boolean
  }
  /**
   * 是否使用虚拟滚动条
   */
  export type UseScrollbar = VxeComponentIsVScrollbar
  /**
   * 滚动条配置项
   */
  export interface ScrollbarConfig extends Pick<VxeScrollbarProps, 'xConfig' | 'yConfig' | 'padding' | 'autoHide' | 'fluentOverlay' | 'visible' | 'className' | 'viewAttrs' | 'viewClassName' | 'viewInnerClassName'> {
    /**
     * 宽度
     */
    width?: number | string
    /**
     * 滚动条高度
     */
    height?: number | string
  }
}

export interface VxeLayoutAsideProps {
  /**
   * 宽度
   */
  width?: VxeLayoutAsidePropTypes.Width
  /**
   * 是否折叠
   */
  collapsed?: VxeLayoutAsidePropTypes.Collapsed
  /**
   * 折叠的宽度
   */
  collapseWidth?: VxeLayoutAsidePropTypes.CollapseWidth
  /**
   * 加载中
   */
  loading?: VxeLayoutAsidePropTypes.Loading
  /**
   * 显示边距
   */
  padding?: VxeLayoutAsidePropTypes.Padding
  /**
   * 尺寸
   */
  size?: VxeLayoutAsidePropTypes.Size
  /**
   * 折叠配置项
   */
  collapseConfig?: VxeLayoutAsidePropTypes.CollapseConfig
  /**
   * 是否使用虚拟滚动条
   */
  useScrollbar?: VxeLayoutAsidePropTypes.UseScrollbar
  /**
   * 滚动条配置项
   */
  scrollbarConfig?: VxeLayoutAsidePropTypes.ScrollbarConfig
}
export interface LayoutAsidePrivateComputed {
  computeSize: ComputedRef<VxeLayoutAsidePropTypes.Size>
  computeVarStyle: ComputedRef<VxeComponentStyleType>
}
export interface VxeLayoutAsidePrivateComputed extends LayoutAsidePrivateComputed {}

export interface LayoutAsideReactData {}

export interface LayoutAsideMethods {
  dispatchEvent(type: ValueOf<VxeLayoutAsideEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeLayoutAsideMethods extends LayoutAsideMethods {}

export interface LayoutAsidePrivateMethods {}
export interface VxeLayoutAsidePrivateMethods extends LayoutAsidePrivateMethods {}

export type VxeLayoutAsideEmits = []

export namespace VxeLayoutAsideDefines {
  export interface LayoutAsideEventParams extends VxeComponentEventParams {
    $layoutAside: VxeLayoutAsideConstructor
  }
}

export type VxeLayoutAsideEventProps = {}

export interface VxeLayoutAsideListeners {}

export namespace VxeLayoutAsideEvents {}

export namespace VxeLayoutAsideSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeLayoutAsideSlots {
  default: (params: VxeLayoutAsideSlotTypes.DefaultSlotParams) => any
}

export const LayoutAside: typeof VxeLayoutAside
export default VxeLayoutAside
