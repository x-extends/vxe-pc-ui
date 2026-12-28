import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentAlignType, VxeComponentSizeType, VxeComponentEventParams, VxeComponentPermissionCodeType, ValueOf } from '@vxe-ui/core'
import { VxeButtonProps, VxeButtonPropTypes } from './button'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeButtonGroup: DefineVxeComponentApp<VxeButtonGroupProps, VxeButtonGroupEventProps, VxeButtonGroupSlots, VxeButtonGroupMethods>
export type VxeButtonGroupComponent = DefineVxeComponentOptions<VxeButtonGroupProps, VxeButtonGroupEventProps>

export type VxeButtonGroupInstance = DefineVxeComponentInstance<VxeButtonGroupProps, VxeButtonGroupConstructor>

export interface VxeButtonGroupConstructor extends VxeComponentBaseOptions, VxeButtonGroupMethods {
  props: VxeButtonGroupProps
  context: SetupContext<VxeButtonGroupEmits>
  reactData: ButtonGroupReactData
  getRefMaps(): ButtonGroupPrivateRef
  getComputeMaps(): ButtonGroupPrivateComputed
  renderVN: RenderFunction
}

export interface ButtonGroupPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeButtonGroupPrivateRef extends ButtonGroupPrivateRef {}

export namespace VxeButtonGroupPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * 权限码
   */
  export type PermissionCode = VxeComponentPermissionCodeType
  /**
   * 自定义权限判断方法
   */
  export type PermissionMethod = VxeComponentPermissionMethod
  /**
   * 按钮列表
   */
  export type Options = VxeButtonProps[]
  /**
   * 圆角边框
   */
  export type Round = boolean
  /**
   * 使用垂直布局
   */
  export type Vertical = boolean
  /**
   * 圆角按钮
   */
  export type Circle = boolean
  /**
   * 对齐方式
   */
  export type Align = VxeComponentAlignType
  /**
   * 是否禁用
   */
  export type Disabled = boolean
  /**
   * 按钮模式，支持文本和按钮
   */
  export type Mode = VxeButtonPropTypes.Mode
  /**
   * 按钮的状态
   */
  export type Status = VxeButtonPropTypes.Status
  /**
   * 给展示容器附加 className
   */
  export type ClassName = string | ((params: { $buttonGroup: VxeButtonGroupConstructor }) => string)
}

export type VxeButtonGroupProps = {
  /**
   * 尺寸
   */
  size?: VxeButtonGroupPropTypes.Size
  /**
   * 权限码
   */
  permissionCode?: VxeButtonGroupPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeButtonGroupPropTypes.PermissionMethod
  /**
   * 按钮列表
   */
  options?: VxeButtonGroupPropTypes.Options
  /**
   * 按钮模式，支持文本和按钮
   */
  mode?: VxeButtonGroupPropTypes.Mode
  /**
   * 按钮的状态
   */
  status?: VxeButtonGroupPropTypes.Status
  /**
   * 圆角边框
   */
  round?: VxeButtonGroupPropTypes.Round
  /**
   * 对齐方式
   */
  align?: VxeButtonGroupPropTypes.Align
  /**
   * 使用垂直布局
   */
  vertical?: VxeButtonGroupPropTypes.Vertical
  /**
   * 圆角按钮
   */
  circle?: VxeButtonGroupPropTypes.Circle
  /**
   * 是否禁用
   */
  disabled?: VxeButtonGroupPropTypes.Disabled
  /**
   * 给展示容器附加 className
   */
  className?: VxeButtonGroupPropTypes.ClassName
}

export interface ButtonGroupPrivateComputed {}
export interface VxeButtonGroupPrivateComputed extends ButtonGroupPrivateComputed {}

export interface ButtonGroupReactData {}

export interface ButtonGroupMethods {
  dispatchEvent(type: ValueOf<VxeButtonGroupEmits>, params: any, evnt: Event): void
}
export interface VxeButtonGroupMethods extends ButtonGroupMethods {}

export interface ButtonGroupPrivateMethods {
  handleClick(
    params: {
      name: VxeButtonPropTypes.Name | undefined
    },
    evnt: Event
  ): void
}
export interface VxeButtonGroupPrivateMethods extends ButtonGroupPrivateMethods {}

export type VxeButtonGroupEmits = ['click', 'contextmenu']

export namespace VxeButtonGroupDefines {
  export interface ButtonGroupEventParams extends VxeComponentEventParams {
    $buttonGroup: VxeButtonGroupConstructor
  }

  export interface ClickEventParams extends ButtonGroupEventParams {
    name: VxeButtonPropTypes.Name
    option: VxeButtonProps & Record<string, any>
  }

  export interface ContextmenuParams extends ButtonGroupEventParams {
    $event: MouseEvent
  }
}

export type VxeButtonGroupEventProps = {
  onClick?: VxeButtonGroupEvents.Click
  onContextmenu?: VxeButtonGroupEvents.Contextmenu
}

export interface VxeButtonGroupListeners {
  /**
   * 在单击按钮时触发该事件
   */
  click?: VxeButtonGroupEvents.Click
  contextmenu?: VxeButtonGroupEvents.Contextmenu
}

export namespace VxeButtonGroupEvents {
  export type Click = (params: VxeButtonGroupDefines.ClickEventParams) => void
  export type Contextmenu = (params: VxeButtonGroupDefines.ContextmenuParams) => void
}

export namespace VxeButtonGroupSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeButtonGroupSlots {
  default?: (params: VxeButtonGroupSlotTypes.DefaultSlotParams) => any
}

export const ButtonGroup: typeof VxeButtonGroup
export default VxeButtonGroup
