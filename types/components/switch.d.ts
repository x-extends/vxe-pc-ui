import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams, VxeComponentSizeType, VxeComponentStatusType, ValueOf } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeSwitch: DefineVxeComponentApp<VxeSwitchProps, VxeSwitchEventProps, VxeSwitchSlots, VxeSwitchMethods>
export type VxeSwitchComponent = DefineVxeComponentOptions<VxeSwitchProps, VxeSwitchEventProps>

export type VxeSwitchInstance = DefineVxeComponentInstance<VxeSwitchProps, VxeSwitchConstructor>

export interface VxeSwitchConstructor extends VxeComponentBaseOptions, VxeSwitchMethods {
  props: VxeSwitchProps
  context: SetupContext<VxeSwitchEmits>
  reactData: SwitchReactData
  internalData: SwitchInternalData
  getRefMaps(): SwitchPrivateRef
  getComputeMaps(): SwitchPrivateComputed
  renderVN: RenderFunction
}

export interface SwitchPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeSwitchPrivateRef extends SwitchPrivateRef {}

export namespace VxeSwitchPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * v-model 绑定值
   */
  export type ModelValue = string | number | boolean | null
  /**
   * 是否禁用
   */
  export type Disabled = boolean
  /**
   * 权限码
   */
  export type PermissionCode = VxeComponentPermissionCodeType
  /**
   * 自定义权限判断方法
   */
  export type PermissionMethod = VxeComponentPermissionMethod
  /**
   * 是否只读
   */
  export type Readonly = boolean
  /**
   * 打开时显示的文字
   */
  export type OpenLabel = string
  /**
   * 关闭时显示的文字
   */
  export type CloseLabel = string
  /**
   * 打开时的值
   */
  export type OpenValue = string | number | boolean
  /**
   * 关闭时的值
   */
  export type CloseValue = string | number | boolean
  /**
   * 打开时的图标
   */
  export type OpenIcon = string
  /**
   * 关闭时的图标
   */
  export type CloseIcon = string
  /**
   * 自定义打开时动作图标
   */
  export type OpenActiveIcon = string
  /**
   * 自定义关闭时动作图标
   */
  export type CloseActiveIcon = string
  /**
   * 是否加载中
   */
  export type Loading = boolean
  /**
   * 状态颜色
   */
  export type Status = VxeComponentStatusType
  /**
   * 切换前回调方法，返回 false 或 Promise.resolve(false) 时阻止切换
   */
  export type BeforeChangeMethod = (params: {
    $switch: VxeSwitchConstructor
    value: VxeSwitchPropTypes.ModelValue
    oldValue: VxeSwitchPropTypes.ModelValue | undefined
  }) => boolean | Promise<boolean>
}

export interface VxeSwitchProps {
  /**
   * 尺寸
   */
  size?: VxeSwitchPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxeSwitchPropTypes.ModelValue
  /**
   * 是否禁用
   */
  disabled?: VxeSwitchPropTypes.Disabled
  /**
   * 权限码
   */
  permissionCode?: VxeSwitchPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeSwitchPropTypes.PermissionMethod
  /**
   * 是否只读
   */
  readonly?: VxeSwitchPropTypes.Readonly
  /**
   * 打开时显示的文字
   */
  openLabel?: VxeSwitchPropTypes.OpenLabel
  /**
   * 关闭时显示的文字
   */
  closeLabel?: VxeSwitchPropTypes.CloseLabel
  /**
   * 打开时的值
   */
  openValue?: VxeSwitchPropTypes.OpenValue
  /**
   * 关闭时的值
   */
  closeValue?: VxeSwitchPropTypes.CloseValue
  /**
   * 打开时的图标
   */
  openIcon?: VxeSwitchPropTypes.OpenIcon
  /**
   * 关闭时的图标
   */
  closeIcon?: VxeSwitchPropTypes.CloseIcon
  /**
   * 自定义打开时动作图标
   */
  openActiveIcon?: VxeSwitchPropTypes.OpenActiveIcon
  /**
   * 自定义关闭时动作图标
   */
  closeActiveIcon?: VxeSwitchPropTypes.CloseActiveIcon
  /**
   * 是否加载中
   */
  loading?: VxeSwitchPropTypes.Loading
  /**
   * 状态颜色
   */
  status?: VxeSwitchPropTypes.Status
  /**
   * 切换前回调方法，返回 false 或 Promise.resolve(false) 时阻止切换
   */
  beforeChangeMethod?: VxeSwitchPropTypes.BeforeChangeMethod
}

export interface SwitchPrivateComputed {}
export interface VxeSwitchPrivateComputed extends SwitchPrivateComputed {}

export interface SwitchReactData {
  isActivated: boolean
  hasAnimat: boolean
  offsetLeft: number
}

export interface SwitchInternalData {
  atTimeout?: ReturnType<typeof setTimeout>
}

export interface SwitchMethods {
  dispatchEvent(type: ValueOf<VxeSwitchEmits>, params: Record<string, any>, evnt: Event | null): void
  /**
   * 获取焦点
   */
  focus(): Promise<any>
  /**
   * 失去焦点
   */
  blur(): Promise<any>
}
export interface VxeSwitchMethods extends SwitchMethods {}

export interface SwitchPrivateMethods {}
export interface VxeSwitchPrivateMethods extends SwitchPrivateMethods {}

export type VxeSwitchEmits = ['update:modelValue', 'change', 'focus', 'blur']

export namespace VxeSwitchDefines {
  interface SwitchEventParams extends VxeComponentEventParams {
    $switch: VxeSwitchConstructor
  }

  export interface ChangeEventParams extends SwitchEventParams {
    value: VxeSwitchPropTypes.ModelValue
  }
  export interface FocusEventParams extends SwitchEventParams {}
  export interface BlurEventParams extends SwitchEventParams {}
}

export type VxeSwitchEventProps = {
  'onUpdate:modelValue'?: VxeSwitchEvents.UpdateModelValue
  onChange?: VxeSwitchEvents.Change
  onFocus?: VxeSwitchEvents.Focus
  onBlur?: VxeSwitchEvents.Blur
}

export interface VxeSwitchListeners {
  'update:modelValue'?: VxeSwitchEvents.UpdateModelValue
  /**
   * 值改变时触发该事件
   */
  change?: VxeSwitchEvents.Change
  focus?: VxeSwitchEvents.Focus
  blur?: VxeSwitchEvents.Blur
}

export namespace VxeSwitchEvents {
  export type UpdateModelValue = (modelValue: VxeSwitchPropTypes.ModelValue) => void
  export type Change = (params: VxeSwitchDefines.ChangeEventParams) => void
  export type Focus = (params: VxeSwitchDefines.FocusEventParams) => void
  export type Blur = (params: VxeSwitchDefines.BlurEventParams) => void
}

export namespace VxeSwitchSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeSwitchSlots {
  default?: (params: VxeSwitchSlotTypes.DefaultSlotParams) => any
}

export const Switch: typeof VxeSwitch
export default VxeSwitch
