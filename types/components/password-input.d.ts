import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams, ValueOf, VxeComponentSizeType, VxeComponentAlignType } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxePasswordInput: DefineVxeComponentApp<VxePasswordInputProps, VxePasswordInputEventProps, VxePasswordInputSlots, VxePasswordInputMethods>
export type VxePasswordInputComponent = DefineVxeComponentOptions<VxePasswordInputProps, VxePasswordInputEventProps>

export type VxePasswordInputInstance = DefineVxeComponentInstance<VxePasswordInputProps, VxePasswordInputConstructor>

export interface VxePasswordInputConstructor extends VxeComponentBaseOptions, VxePasswordInputMethods {
  props: VxePasswordInputProps
  context: SetupContext<VxePasswordInputEmits>
  reactData: PasswordInputReactData
  getRefMaps(): PasswordInputPrivateRef
  getComputeMaps(): PasswordInputPrivateComputed
  renderVN: RenderFunction
}

export interface PasswordInputPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxePasswordInputPrivateRef extends PasswordInputPrivateRef {}

export namespace VxePasswordInputPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * v-model 绑定值
   */
  export type ModelValue = string | null
  /**
   * 是否立即更新绑定值
   */
  export type Immediate = boolean
  /**
   * 附加 className
   */
  export type ClassName = string
  /**
   * 输入框附加 className
   */
  export type InputClassName = string
  /**
   * 宽度
   */
  export type Width = string | number
  /**
   * 原生 name 属性
   */
  export type Name = string
  /**
   * 当有值时，是否在右侧显示清除按钮
   */
  export type Clearable = boolean
  /**
   * 是否只读
   */
  export type Readonly = boolean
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
   * 最大长度
   */
  export type MaxLength = string | number
  /**
   * 当值为空时，显示的占位符
   */
  export type Placeholder = string
  /**
   * 在上方显示浮动标签
   */
  export type FloatContent = string
  /**
   * 对齐方式
   */
  export type FloatAlign = VxeComponentAlignType
  /**
   * 自动填充
   */
  export type AutoComplete = string
  /**
   * 前缀图标
   */
  export type PrefixIcon = string
  /**
   * 后缀图标
   */
  export type SuffixIcon = string
  /**
   * 是否显示控制按钮
   */
  export type Controls = boolean
  /**
   * 是否允许编辑，该模式下会保持输入框样式
   */
  export type Editable = boolean
  /**
   * 请使用 AutoComplete
   * @deprecated
   */
  export type Autocomplete = string
}

export interface VxePasswordInputProps {
  /**
   * 尺寸
   */
  size?: VxePasswordInputPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxePasswordInputPropTypes.ModelValue
  /**
   * 是否立即更新绑定值
   */
  immediate?: VxePasswordInputPropTypes.Immediate
  /**
   * 附加 className
   */
  className?: VxePasswordInputPropTypes.ClassName
  /**
   * 输入框附加 className
   */
  inputClassName?: VxePasswordInputPropTypes.InputClassName
  /**
   * 宽度
   */
  width?: VxePasswordInputPropTypes.Width
  /**
   * 原生 name 属性
   */
  name?: VxePasswordInputPropTypes.Name
  /**
   * 当有值时，是否在右侧显示清除按钮
   */
  clearable?: VxePasswordInputPropTypes.Clearable
  /**
   * 是否只读
   */
  readonly?: VxePasswordInputPropTypes.Readonly
  /**
   * 是否禁用
   */
  disabled?: VxePasswordInputPropTypes.Disabled
  /**
   * 权限码
   */
  permissionCode?: VxePasswordInputPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxePasswordInputPropTypes.PermissionMethod
  /**
   * 最大长度
   */
  maxLength?: VxePasswordInputPropTypes.MaxLength
  /**
   * 自动填充
   */
  autoComplete?: VxePasswordInputPropTypes.AutoComplete
  /**
   * 当值为空时，显示的占位符
   */
  placeholder?: VxePasswordInputPropTypes.Placeholder
  /**
   * 在上方显示浮动标签
   */
  floatContent?: VxePasswordInputPropTypes.FloatContent
  /**
   * 对齐方式
   */
  floatAlign?: VxePasswordInputPropTypes.FloatAlign
  /**
   * 前缀图标
   */
  prefixIcon?: VxePasswordInputPropTypes.PrefixIcon
  /**
   * 后缀图标
   */
  suffixIcon?: VxePasswordInputPropTypes.SuffixIcon
  /**
   * 是否显示控制按钮
   */
  controls?: VxePasswordInputPropTypes.Controls
  /**
   * 是否允许编辑，该模式下会保持输入框样式
   */
  editable?: VxePasswordInputPropTypes.Editable
  /**
   * 请使用 AutoComplete
   * @deprecated
   */
  autocomplete?: VxePasswordInputPropTypes.Autocomplete
}

export interface PasswordInputPrivateComputed {}
export interface VxePasswordInputPrivateComputed extends PasswordInputPrivateComputed {}

export interface PasswordInputReactData {
  showPwd: boolean
  isActivated: boolean
  inputValue: undefined | VxePasswordInputPropTypes.ModelValue
}

export interface PasswordInputMethods {
  dispatchEvent(type: ValueOf<VxePasswordInputEmits>, params: Record<string, any>, evnt: Event | null): void
  /**
   * 获取焦点
   */
  focus(): Promise<any>
  /**
   * 失去焦点
   */
  blur(): Promise<any>
  /**
   * 选中内容
   */
  select(): Promise<any>
}
export interface VxePasswordInputMethods extends PasswordInputMethods {}

export interface PasswordInputPrivateMethods {}
export interface VxePasswordInputPrivateMethods extends PasswordInputPrivateMethods {}

export type VxePasswordInputEmits = ['update:modelValue', 'input', 'change', 'click', 'focus', 'blur', 'clear', 'lazy-change', 'toggle-visible', 'prefix-click', 'suffix-click']

export namespace VxePasswordInputDefines {
  export interface PasswordInputEventParams extends VxeComponentEventParams {
    $passwordInput: VxePasswordInputConstructor
  }
}

export type VxePasswordInputEventProps = {
  'onUpdate:modelValue'?: VxePasswordInputEvents.UpdateModelValue
}

export interface VxePasswordInputListeners {
  'update:modelValue'?: VxePasswordInputEvents.UpdateModelValue
}

export namespace VxePasswordInputEvents {
  export type UpdateModelValue = (modelValue: VxePasswordInputPropTypes.ModelValue) => void
}

export namespace VxePasswordInputSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxePasswordInputSlots {
  default?: (params: VxePasswordInputSlotTypes.DefaultSlotParams) => any
  /**
   * 前缀图标模板
   */
  prefix: (params: VxePasswordInputSlotTypes.DefaultSlotParams) => any
  /**
   * 后缀图标模板
   */
  suffix: (params: VxePasswordInputSlotTypes.DefaultSlotParams) => any
  float: (params: VxePasswordInputSlotTypes.DefaultSlotParams) => any
}

export const PasswordInput: typeof VxePasswordInput
export default VxePasswordInput
