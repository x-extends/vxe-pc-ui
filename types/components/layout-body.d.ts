import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, ValueOf, VxeComponentSizeType, VxeComponentIsVScrollbar } from '@vxe-ui/core'
import { VxeBacktopProps, VxeBacktopSlotTypes } from './backtop'
import { VxeScrollbarProps } from './scrollbar'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeLayoutBody: DefineVxeComponentApp<VxeLayoutBodyProps, VxeLayoutBodyEventProps, VxeLayoutBodySlots, VxeLayoutBodyMethods>
export type VxeLayoutBodyComponent = DefineVxeComponentOptions<VxeLayoutBodyProps, VxeLayoutBodyEventProps>

export type VxeLayoutBodyInstance = DefineVxeComponentInstance<VxeLayoutBodyProps, VxeLayoutBodyConstructor>

export interface VxeLayoutBodyConstructor extends VxeComponentBaseOptions, VxeLayoutBodyMethods {
  props: VxeLayoutBodyProps
  context: SetupContext<VxeLayoutBodyEmits>
  internalData: LayoutBodyInternalData
  reactData: LayoutBodyReactData
  getRefMaps(): LayoutBodyPrivateRef
  getComputeMaps(): LayoutBodyPrivateComputed
  renderVN: RenderFunction
}

export interface LayoutBodyPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeLayoutBodyPrivateRef extends LayoutBodyPrivateRef {}

export namespace VxeLayoutBodyPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * 加载中
   */
  export type Loading = boolean
  /**
   * 显示边距
   */
  export type Padding = boolean
  /**
   * 是否显示回到顶部按钮
   */
  export type ShowBacktop = boolean
  /**
   * 回到顶部配置项
   */
  export interface BacktopConfig extends Omit<VxeBacktopProps, 'target'> {}
  /**
   * 是否使用虚拟滚动条
   */
  export type UseScrollbar = VxeComponentIsVScrollbar
  /**
   * 滚动条配置项
   */
  export interface ScrollbarConfig extends Pick<VxeScrollbarProps, 'xConfig' | 'yConfig' | 'padding' | 'autoHide' | 'fluentOverlay' | 'visible' | 'className' | 'viewAttrs' | 'viewClassName' | 'viewInnerClassName'> {
    /**
     * 滚动条宽度
     */
    width?: number | string
    /**
     * 滚动条高度
     */
    height?: number | string
  }
}
export interface VxeLayoutBodyProps {
  /**
   * 尺寸
   */
  size?: VxeLayoutBodyPropTypes.Size
  /**
   * 加载中
   */
  loading?: VxeLayoutBodyPropTypes.Loading
  /**
   * 显示边距
   */
  padding?: VxeLayoutBodyPropTypes.Padding
  /**
   * 是否显示回到顶部按钮
   */
  showBacktop?: VxeLayoutBodyPropTypes.ShowBacktop
  /**
   * 回到顶部配置项
   */
  backtopConfig?: VxeLayoutBodyPropTypes.BacktopConfig
  /**
   * 是否使用虚拟滚动条
   */
  useScrollbar?: VxeLayoutBodyPropTypes.UseScrollbar
  /**
   * 滚动条配置项
   */
  scrollbarConfig?: VxeLayoutBodyPropTypes.ScrollbarConfig
}

export interface LayoutBodyPrivateComputed {}
export interface VxeLayoutBodyPrivateComputed extends LayoutBodyPrivateComputed {}

export interface LayoutBodyInternalData {}
export interface LayoutBodyReactData {}

export interface LayoutBodyMethods {
  dispatchEvent(type: ValueOf<VxeLayoutBodyEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeLayoutBodyMethods extends LayoutBodyMethods {}

export interface LayoutBodyPrivateMethods {}
export interface VxeLayoutBodyPrivateMethods extends LayoutBodyPrivateMethods {}

export type VxeLayoutBodyEmits = []

export namespace VxeLayoutBodyDefines {
  export interface LayoutBodyEventParams extends VxeComponentEventParams {
    $layoutBody: VxeLayoutBodyConstructor
  }
}

export type VxeLayoutBodyEventProps = {}

export interface VxeLayoutBodyListeners {}

export namespace VxeLayoutBodyEvents {}

export namespace VxeLayoutBodySlotTypes {
  export interface DefaultSlotParams {}
  export interface BacktopSlotParams extends VxeBacktopSlotTypes.DefaultSlotParams {}
  export interface BacktopTopSlotParams extends VxeBacktopSlotTypes.TopSlotParams {}
  export interface BacktopBottomSlotParams extends VxeBacktopSlotTypes.BottomParams {}
}

export interface VxeLayoutBodySlots {
  default: (params: VxeLayoutBodySlotTypes.DefaultSlotParams) => any
  /**
   * 自定义回到顶部内容模板
   */
  backtop: (params: VxeLayoutBodySlotTypes.BacktopSlotParams) => any
  /**
   * 自定义回到顶部顶部模板
   */
  backtopTop: (params: VxeLayoutBodySlotTypes.BacktopTopSlotParams) => any
  'backtop-top': (params: VxeLayoutBodySlotTypes.BacktopTopSlotParams) => any
  /**
   * 自定义回到顶部底部模板
   */
  backtopBottom: (params: VxeLayoutBodySlotTypes.BacktopBottomSlotParams) => any
  'backtop-bottom': (params: VxeLayoutBodySlotTypes.BacktopBottomSlotParams) => any
}

export const LayoutBody: typeof VxeLayoutBody
export default VxeLayoutBody
