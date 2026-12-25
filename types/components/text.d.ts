import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, VxeComponentSizeType, ValueOf, VxeComponentStatusType } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeText: DefineVxeComponentApp<VxeTextProps, VxeTextEventProps, VxeTextSlots, VxeTextMethods>
export type VxeTextComponent = DefineVxeComponentOptions<VxeTextProps, VxeTextEventProps>

export type VxeTextInstance = DefineVxeComponentInstance<VxeTextProps, VxeTextConstructor>

export interface VxeTextConstructor extends VxeComponentBaseOptions, VxeTextMethods {
  props: VxeTextProps
  context: SetupContext<VxeTextEmits>
  reactData: TextReactData
  getRefMaps(): TextPrivateRef
  getComputeMaps(): TextPrivateComputed
  renderVN: RenderFunction
}

export interface TextPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeTextPrivateRef extends TextPrivateRef {}

export namespace VxeTextPropTypes {
  /**
   * 状态颜色
   */
  export type Status = VxeComponentStatusType
  /**
   * 标题
   */
  export type Title = string | number
  /**
   * 前缀图标 prefix-icon 的缩写
   */
  export type Icon = string
  /**
   * 前缀图标
   */
  export type PrefixIcon = string
  /**
   * 后缀图标
   */
  export type SuffixIcon = string
  /**
   * 加载中
   */
  export type Loading = boolean
  /**
   * 内容
   */
  export type Content = string | number
  /**
   * 点击自动将内容复制到剪贴板
   */
  export type ClickToCopy = boolean
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * 复制按钮配置项
   */
  export interface CopyConfig {
    /**
     * 按钮显示位置
     */
    layout?: 'left' | 'right' | '' | null
    /**
     * 是否显示复制提示
     */
    showMessage?: boolean
    /**
     * 按钮的触发方式
     */
    trigger?: 'click' | 'dblclick'
    /**
     * 前缀图标 prefix-icon 的缩写
     */
    icon?: string
    /**
     * 状态颜色
     */
    status?: VxeComponentStatusType
  }
}

export type VxeTextProps = {
  /**
   * 状态颜色
   */
  status?: VxeTextPropTypes.Status
  /**
   * 标题
   */
  title?: VxeTextPropTypes.Title
  /**
   * 前缀图标 prefix-icon 的缩写
   */
  icon?: VxeTextPropTypes.Icon
  /**
   * 前缀图标
   */
  prefixIcon?: VxeTextPropTypes.PrefixIcon
  /**
   * 后缀图标
   */
  suffixIcon?: VxeTextPropTypes.SuffixIcon
  /**
   * 加载中
   */
  loading?: VxeTextPropTypes.Loading
  /**
   * 内容
   */
  content?: VxeTextPropTypes.Content
  /**
   * 点击自动将内容复制到剪贴板
   */
  clickToCopy?: VxeTextPropTypes.ClickToCopy
  /**
   * 复制按钮配置项
   */
  copyConfig?: VxeTextPropTypes.CopyConfig
  /**
   * 尺寸
   */
  size?: VxeTextPropTypes.Size
}

export interface TextPrivateComputed {}
export interface VxeTextPrivateComputed extends TextPrivateComputed {}

export interface TextReactData {}

export interface TextMethods {
  dispatchEvent(type: ValueOf<VxeTextEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeTextMethods extends TextMethods {}

export interface TextPrivateMethods {}
export interface VxeTextPrivateMethods extends TextPrivateMethods {}

export type VxeTextEmits = ['click', 'dblclick', 'prefix-click', 'suffix-click', 'copy-success', 'copy-error']

export namespace VxeTextDefines {
  export interface TextEventParams extends VxeComponentEventParams {
    $text: VxeTextConstructor
  }

  export interface ClickParams {}
  export interface ClickEventParams extends TextEventParams, ClickParams {}
}

export type VxeTextEventProps = {
  onClick?: VxeTextEvents.Click
}

export interface VxeTextListeners {
  /**
   * 在单击内容时触发该事件
   */
  click?: VxeTextEvents.Click
}

export namespace VxeTextEvents {
  export type Click = (params: VxeTextDefines.ClickEventParams) => void
}

export namespace VxeTextSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeTextSlots {
  /**
   * 自定义内容模板
   */
  default?: (params: VxeTextSlotTypes.DefaultSlotParams) => any
  icon?: (params: VxeTextSlotTypes.DefaultSlotParams) => any
}

export const Text: typeof VxeText
export default VxeText
