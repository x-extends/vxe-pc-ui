import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, VxeComponentSizeType, ValueOf, VxeComponentStatusType, VxeComponentPermissionCodeType } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeTextEllipsis: DefineVxeComponentApp<VxeTextEllipsisProps, VxeTextEllipsisEventProps, VxeTextEllipsisSlots, VxeTextEllipsisMethods>
export type VxeTextEllipsisComponent = DefineVxeComponentOptions<VxeTextEllipsisProps, VxeTextEllipsisEventProps>

export type VxeTextEllipsisInstance = DefineVxeComponentInstance<VxeTextEllipsisProps, VxeTextEllipsisConstructor>

export interface VxeTextEllipsisConstructor extends VxeComponentBaseOptions, VxeTextEllipsisMethods {
  props: VxeTextEllipsisProps
  context: SetupContext<VxeTextEllipsisEmits>
  reactData: TextEllipsisReactData
  getRefMaps(): TextEllipsisPrivateRef
  getComputeMaps(): TextEllipsisPrivateComputed
  renderVN: RenderFunction
}

export interface TextEllipsisPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeTextEllipsisPrivateRef extends TextEllipsisPrivateRef {}

export namespace VxeTextEllipsisPropTypes {
  /**
   * 链接
   */
  export type Href = null | string
  /**
   * 打开方式
   */
  export type Target = null | '' | '_blank' | '_self' | '_parent' | '_top'
  /**
   * 状态颜色
   */
  export type Status = VxeComponentStatusType
  /**
   * 标题
   */
  export type Title = string | number
  /**
   * 指定显示行数，当文字超出指定行数时自动截断省略
   */
  export type LineClamp = string | number
  /**
   * 是否加载中
   */
  export type Loading = boolean
  /**
   * 省略字数偏移量，可用于给末端预留指定字数宽度
   */
  export type OffsetLength = string | number
  /**
   * 对应 vue-router 路由配置
   */
  export type RouterLink = {
    path?: string
    name?: string | number | null
    query?: any
    params?: any
    /**
     * 打开方式
     */
    target?: null | '' | '_blank' | '_self' | '_parent' | '_top'
  }
  /**
   * 下划线
   */
  export type Underline = boolean
  /**
   * 权限码
   */
  export type PermissionCode = VxeComponentPermissionCodeType
  /**
   * 自定义权限判断方法
   */
  export type PermissionMethod = VxeComponentPermissionMethod
  /**
   * 内容
   */
  export type Content = string | number
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
}

export type VxeTextEllipsisProps = {
  /**
   * 链接
   */
  href?: VxeTextEllipsisPropTypes.Href
  /**
   * 打开方式
   */
  target?: VxeTextEllipsisPropTypes.Target
  /**
   * 状态颜色
   */
  status?: VxeTextEllipsisPropTypes.Status
  /**
   * 标题
   */
  title?: VxeTextEllipsisPropTypes.Title
  /**
   * 指定显示行数，当文字超出指定行数时自动截断省略
   */
  lineClamp?: VxeTextEllipsisPropTypes.LineClamp
  /**
   * 是否加载中
   */
  loading?: VxeTextEllipsisPropTypes.Loading
  /**
   * 省略字数偏移量，可用于给末端预留指定字数宽度
   */
  offsetLength?: VxeTextEllipsisPropTypes.OffsetLength
  /**
   * 下划线
   */
  underline?: VxeTextEllipsisPropTypes.Underline
  /**
   * 对应 vue-router 路由配置
   */
  routerLink?: VxeTextEllipsisPropTypes.RouterLink
  /**
   * 权限码
   */
  permissionCode?: VxeTextEllipsisPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeTextEllipsisPropTypes.PermissionMethod
  /**
   * 内容
   */
  content?: VxeTextEllipsisPropTypes.Content
  /**
   * 尺寸
   */
  size?: VxeTextEllipsisPropTypes.Size
}

export interface TextEllipsisPrivateComputed {}
export interface VxeTextEllipsisPrivateComputed extends TextEllipsisPrivateComputed {}

export interface TextEllipsisReactData {
  resizeObserver: ResizeObserver | null
  visibleLen: number
}

export interface TextEllipsisMethods {
  dispatchEvent(type: ValueOf<VxeTextEllipsisEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeTextEllipsisMethods extends TextEllipsisMethods {}

export interface TextEllipsisPrivateMethods {}
export interface VxeTextEllipsisPrivateMethods extends TextEllipsisPrivateMethods {}

export type VxeTextEllipsisEmits = ['click']

export namespace VxeTextEllipsisDefines {
  export interface TextEllipsisEventParams extends VxeComponentEventParams {
    $textEllipsis: VxeTextEllipsisConstructor
  }

  export interface ClickParams {}
  export interface ClickEventParams extends TextEllipsisEventParams, ClickParams {}
}

export type VxeTextEllipsisEventProps = {
  onClick?: VxeTextEllipsisEvents.Click
}

export interface VxeTextEllipsisListeners {
  click?: VxeTextEllipsisEvents.Click
}

export namespace VxeTextEllipsisEvents {
  export type Click = (params: VxeTextEllipsisDefines.ClickEventParams) => void
}

export namespace VxeTextEllipsisSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeTextEllipsisSlots {}

export const TextEllipsis: typeof VxeTextEllipsis
export default VxeTextEllipsis
