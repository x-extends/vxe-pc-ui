import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, VxeComponentSizeType, VxeComponentPermissionCodeType, ValueOf, VxeComponentStatusType } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeLink: DefineVxeComponentApp<VxeLinkProps, VxeLinkEventProps, VxeLinkSlots, VxeLinkMethods>
export type VxeLinkComponent = DefineVxeComponentOptions<VxeLinkProps, VxeLinkEventProps>

export type VxeLinkInstance = DefineVxeComponentInstance<VxeLinkProps, VxeLinkConstructor>

export interface VxeLinkConstructor extends VxeComponentBaseOptions, VxeLinkMethods {
  props: VxeLinkProps
  context: SetupContext<VxeLinkEmits>
  reactData: LinkReactData
  getRefMaps(): LinkPrivateRef
  getComputeMaps(): LinkPrivateComputed
  renderVN: RenderFunction
}

export interface LinkPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeLinkPrivateRef extends LinkPrivateRef {}

export namespace VxeLinkPropTypes {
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
   * 图标
   */
  export type Icon = string
  /**
   * 是否禁用
   */
  export type Disabled = boolean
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

export interface VxeLinkProps {
  /**
   * 链接
   */
  href?: VxeLinkPropTypes.Href
  /**
   * 打开方式
   */
  target?: VxeLinkPropTypes.Target
  /**
   * 状态颜色
   */
  status?: VxeLinkPropTypes.Status
  /**
   * 是否禁用
   */
  disabled?: VxeLinkPropTypes.Disabled
  /**
   * 标题
   */
  title?: VxeLinkPropTypes.Title
  /**
   * 图标
   */
  icon?: VxeLinkPropTypes.Icon
  /**
   * 对应 vue-router 路由配置
   */
  routerLink?: VxeLinkPropTypes.RouterLink
  /**
   * 下划线
   */
  underline?: VxeLinkPropTypes.Underline
  /**
   * 权限码
   */
  permissionCode?: VxeLinkPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeLinkPropTypes.PermissionMethod
  /**
   * 内容
   */
  content?: VxeLinkPropTypes.Content
  /**
   * 尺寸
   */
  size?: VxeLinkPropTypes.Size
}

export interface LinkPrivateComputed {}
export interface VxeLinkPrivateComputed extends LinkPrivateComputed {}

export interface LinkReactData {}

export interface LinkMethods {
  dispatchEvent(type: ValueOf<VxeLinkEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeLinkMethods extends LinkMethods {}

export interface LinkPrivateMethods {}
export interface VxeLinkPrivateMethods extends LinkPrivateMethods {}

export type VxeLinkEmits = ['click']

export namespace VxeLinkDefines {
  export interface LinkEventParams extends VxeComponentEventParams {
    $link: VxeLinkConstructor
  }

  export interface ClickEventParams extends LinkEventParams {}
}

export type VxeLinkEventProps = {
  onClick?: VxeLinkEvents.Click
}

export interface VxeLinkListeners {
  click?: VxeLinkEvents.Click
}

export namespace VxeLinkEvents {
  export type Click = (params: VxeLinkDefines.ClickEventParams) => void
}

export namespace VxeLinkSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeLinkSlots {
  /**
   * 自定义内容模板
   */
  default?: (params: VxeLinkSlotTypes.DefaultSlotParams) => any
  icon?: (params: VxeLinkSlotTypes.DefaultSlotParams) => any
}

export const Link: typeof VxeLink
export default VxeLink
