import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, VxeComponentPermissionCodeType, VxeComponentSizeType, ValueOf, VxeComponentStatusType } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeTag: DefineVxeComponentApp<VxeTagProps, VxeTagEventProps, VxeTagSlots, VxeTagMethods>
export type VxeTagComponent = DefineVxeComponentOptions<VxeTagProps, VxeTagEventProps>

export type VxeTagInstance = DefineVxeComponentInstance<VxeTagProps, VxeTagConstructor>

export interface VxeTagConstructor extends VxeComponentBaseOptions, VxeTagMethods {
  props: VxeTagProps
  context: SetupContext<VxeTagEmits>
  reactData: TagReactData
  getRefMaps(): TagPrivateRef
  getComputeMaps(): TagPrivateComputed
  renderVN: RenderFunction
}

export interface TagPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeTagPrivateRef extends TagPrivateRef {}

export namespace VxeTagPropTypes {
  /**
   * 显示边框
   */
  export type Border = boolean
  /**
   * 状态颜色
   */
  export type Status = VxeComponentStatusType
  /**
   * 是否可视，支持双向绑定
   */
  export type Visible = boolean
  /**
   * 权限码
   */
  export type PermissionCode = VxeComponentPermissionCodeType
  /**
   * 自定义权限判断方法
   */
  export type PermissionMethod = VxeComponentPermissionMethod
  /**
   * 标题
   */
  export type Title = string | number
  /**
   * 图标
   */
  export type Icon = string
  /**
   * 自定义关闭图标
   */
  export type CloseIcon = string
  /**
   * 内容
   */
  export type Content = string | number
  /**
   * 圆角边框
   */
  export type Round = boolean
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * 可关闭
   */
  export type Closable = boolean
  /**
   * 自定义颜色
   */
  export type Color = 'gray' | 'orangered' | 'orange' | 'green' | 'blue' | 'purple' | 'pinkpurple' | 'magenta' | 'chocolate' | 'cyan'
  /**
   * 是否加载中
   */
  export type Loading = boolean
}

export type VxeTagProps = {
  /**
   * 显示边框
   */
  border?: VxeTagPropTypes.Border
  /**
   * 状态颜色
   */
  status?: VxeTagPropTypes.Status
  /**
   * 是否可视，支持双向绑定
   */
  visible?: VxeTagPropTypes.Visible
  /**
   * 权限码
   */
  permissionCode?: VxeTagPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeTagPropTypes.PermissionMethod
  /**
   * 标题
   */
  title?: VxeTagPropTypes.Title
  /**
   * 图标
   */
  icon?: VxeTagPropTypes.Icon
  /**
   * 自定义关闭图标
   */
  closeIcon?: VxeTagPropTypes.CloseIcon
  /**
   * 内容
   */
  content?: VxeTagPropTypes.Content
  /**
   * 圆角边框
   */
  round?: VxeTagPropTypes.Round
  /**
   * 尺寸
   */
  size?: VxeTagPropTypes.Size
  /**
   * 可关闭
   */
  closable?: VxeTagPropTypes.Closable
  /**
   * 自定义颜色
   */
  color?: VxeTagPropTypes.Color
  /**
   * 是否加载中
   */
  loading?: VxeTagPropTypes.Loading
}

export interface TagPrivateComputed {}
export interface VxeTagPrivateComputed extends TagPrivateComputed {}

export interface TagReactData {
  showTag: boolean
}

export interface TagMethods {
  dispatchEvent(type: ValueOf<VxeTagEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeTagMethods extends TagMethods {}

export interface TagPrivateMethods {}
export interface VxeTagPrivateMethods extends TagPrivateMethods {}

export type VxeTagEmits = [
  'click',
  'dblclick',
  'close',
  'update:visible'
]

export namespace VxeTagDefines {
  export interface TagEventParams extends VxeComponentEventParams {
    $tag: VxeTagConstructor
  }

  export interface ClickEventParams extends TagEventParams {}
  export interface DblclickEventParams extends TagEventParams {}
  export interface CloseEventParams extends TagEventParams {}
}

export type VxeTagEventProps = {
  onClick?: VxeTagEvents.Click
  onDblclick?: VxeTagEvents.Dblclick
  onClose?: VxeTagEvents.Close
}

export interface VxeTagListeners {
  /**
   * 在单击内容时触发该事件
   */
  click?: VxeTagEvents.Click
  /**
   * 在双击内容时触发该事件
   */
  dblclick?: VxeTagEvents.Dblclick
  /**
   * 在点击关闭按钮时触发该事件
   */
  close?: VxeTagEvents.Close
}

export namespace VxeTagEvents {
  export type Click = (params: VxeTagDefines.ClickEventParams) => void
  export type Dblclick = (params: VxeTagDefines.DblclickEventParams) => void
  export type Close = (params: VxeTagDefines.CloseEventParams) => void
}

export namespace VxeTagSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeTagSlots {
  /**
   * 自定义内容模板
   */
  default?: (params: VxeTagSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义图标模板
   */
  icon?: (params: VxeTagSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义关闭图标模板
   */
  closeIcon?: (params: VxeTagSlotTypes.DefaultSlotParams) => any
  'close-icon'?: (params: VxeTagSlotTypes.DefaultSlotParams) => any
}

export const Tag: typeof VxeTag
export default VxeTag
