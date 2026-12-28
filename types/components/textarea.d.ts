import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams, VxeComponentSizeType, ValueOf } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeTextarea: DefineVxeComponentApp<VxeTextareaProps, VxeTextareaEventProps, VxeTextareaSlots, VxeTextareaMethods>
export type VxeTextareaComponent = DefineVxeComponentOptions<VxeTextareaProps, VxeTextareaEventProps>

export type VxeTextareaInstance = DefineVxeComponentInstance<VxeTextareaProps, VxeTextareaConstructor>

export interface VxeTextareaConstructor extends VxeComponentBaseOptions, VxeTextareaMethods {
  props: VxeTextareaProps
  context: SetupContext<VxeTextareaEmits>
  reactData: TextareaReactData
  getRefMaps(): TextareaPrivateRef
  getComputeMaps(): TextareaPrivateComputed
  renderVN: RenderFunction
}

export interface TextareaPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
  refTextarea: Ref<HTMLTextAreaElement>
}
export interface VxeTextareaPrivateRef extends TextareaPrivateRef {}

export namespace VxeTextareaPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * v-model 绑定值
   */
  export type ModelValue = string | number | null
  /**
   * 附加 className
   */
  export type ClassName = string
  /**
   * 输入框附加 className
   */
  export type InputClassName = string
  /**
   * 是否立即更新绑定值
   */
  export type Immediate = boolean
  /**
   * 原生 name 属性
   */
  export type Name = string
  /**
   * 只读查看模式，该模式下会渲染成文本
   */
  export type Readonly = boolean
  /**
   * 是否允许编辑，该模式下会保持输入框样式
   */
  export type Editable = boolean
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
   * 当有值时，是否在右侧显示清除按钮
   */
  export type Clearable = boolean
  /**
   * 是否自动聚焦
   */
  export type AutoFocus = boolean
  /**
   * 当值为空时，显示的占位符
   */
  export type Placeholder = string
  /**
   * 最大长度
   */
  export type MaxLength = string | number | null
  /**
   * 自动去掉左右空格
   */
  export type Trim = boolean
  /**
   * 原生 rows 属性
   */
  export type Rows = string | number | null
  /**
   * 原生 cols 属性
   */
  export type Cols = string | number | null
  /**
   * 是否显示字数统计
   */
  export type ShowWordCount = boolean
  /**
   * 只对 showWordCount 有效，字数统计的显示位置
   */
  export type CountPosition = 'inside-top' | 'inside-bottom' | 'outside-top' | 'outside-bottom' | '' | null
  /**
   * 只对 showWordCount 有效，自定义字数计算方法
   */
  export type CountMethod = (params: { value: string }) => number
  /**
   * 自适应文本高度
   */
  export type Autosize = {
    /**
     * 最小行
     */
    minRows?: number | null
    /**
     * 最大行
     */
    maxRows?: number | null
  }
  /**
   * 自适应文本高度
   */
  export type AutoSize = {
    minRows?: number | null
    maxRows?: number | null
  }
  /**
   * 原生 form 属性
   */
  export type Form = string
  /**
   * 调整文本域大小的方式
   */
  export type Resize = string

  /**
   * 不建议使用，最大长度
   */
  export type Maxlength = string | number
}

export type VxeTextareaProps = {
  /**
   * 尺寸
   */
  size?: VxeTextareaPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxeTextareaPropTypes.ModelValue
  /**
   * 附加 className
   */
  className?: VxeTextareaPropTypes.ClassName
  /**
   * 输入框附加 className
   */
  inputClassName?: VxeTextareaPropTypes.InputClassName
  /**
   * 是否立即更新绑定值
   */
  immediate?: VxeTextareaPropTypes.Immediate
  /**
   * 原生 name 属性
   */
  name?: VxeTextareaPropTypes.Name
  /**
   * 只读查看模式，该模式下会渲染成文本
   */
  readonly?: VxeTextareaPropTypes.Readonly
  /**
   * 是否允许编辑，该模式下会保持输入框样式
   */
  editable?: VxeTextareaPropTypes.Editable
  /**
   * 是否禁用
   */
  disabled?: VxeTextareaPropTypes.Disabled
  /**
   * 权限码
   */
  permissionCode?: VxeTextareaPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeTextareaPropTypes.PermissionMethod
  /**
   * 当有值时，是否在右侧显示清除按钮
   */
  clearable?: VxeTextareaPropTypes.Clearable
  /**
   * 是否自动聚焦
   */
  autoFocus?: VxeTextareaPropTypes.AutoFocus
  /**
   * 当值为空时，显示的占位符
   */
  placeholder?: VxeTextareaPropTypes.Placeholder
  /**
   * 最大长度
   */
  maxLength?: VxeTextareaPropTypes.MaxLength
  /**
   * 自动去掉左右空格
   */
  trim?: VxeTextareaPropTypes.Trim
  /**
   * 原生 rows 属性
   */
  rows?: VxeTextareaPropTypes.Rows
  /**
   * 原生 cols 属性
   */
  cols?: VxeTextareaPropTypes.Cols
  /**
   * 是否显示字数统计
   */
  showWordCount?: VxeTextareaPropTypes.ShowWordCount
  /**
   * 只对 showWordCount 有效，字数统计的显示位置
   */
  countPosition?: VxeTextareaPropTypes.CountPosition
  /**
   * 只对 showWordCount 有效，自定义字数计算方法
   */
  countMethod?: VxeTextareaPropTypes.CountMethod
  /**
   * 自适应文本高度
   */
  autosize?: VxeTextareaPropTypes.Autosize
  /**
   * 自适应文本高度
   */
  autoSize?: VxeTextareaPropTypes.AutoSize
  /**
   * 原生 form 属性
   */
  form?: VxeTextareaPropTypes.Form
  /**
   * 调整文本域大小的方式
   */
  resize?: VxeTextareaPropTypes.Resize

  /**
   * 不建议使用，最大长度
   */
  maxlength?: VxeTextareaPropTypes.Maxlength
}

export interface TextareaPrivateComputed {}
export interface VxeTextareaPrivateComputed extends TextareaPrivateComputed {}

export interface TextareaReactData {
  inputValue: any
}

export interface TextareaMethods {
  dispatchEvent(type: ValueOf<VxeTextareaEmits>, params: Record<string, any>, evnt: Event | null): void
  /**
   * 获取焦点
   */
  focus(): Promise<any>
  /**
   * 失去焦点
   */
  blur(): Promise<any>
}
export interface VxeTextareaMethods extends TextareaMethods {}

export interface TextareaPrivateMethods {}
export interface VxeTextareaPrivateMethods extends TextareaPrivateMethods {}

export type VxeTextareaEmits = ['update:modelValue', 'input', 'keydown', 'keyup', 'click', 'change', 'focus', 'blur', 'clear', 'lazy-change']

export namespace VxeTextareaDefines {
  export interface TextareaEventParams extends VxeComponentEventParams {
    $textarea: VxeTextareaConstructor
  }

  export interface InputParams {
    value: string
  }
  export interface InputEventParams extends TextareaEventParams, InputParams {}

  export interface ChangeParams extends InputParams {}
  export interface ChangeEventParams extends TextareaEventParams, ChangeParams {}

  export interface KeyupParams extends InputParams {}
  export interface KeyupEventParams extends TextareaEventParams, KeyupParams {
    $event: KeyboardEvent
  }

  export interface KeydownParams extends InputParams {}
  export interface KeydownEventParams extends TextareaEventParams, KeydownParams {
    $event: KeyboardEvent
  }

  export interface ClickParams extends InputParams {}
  export interface ClickEventParams extends TextareaEventParams, ClickParams {
    $event: MouseEvent
  }

  export interface FocusParams extends InputParams {}
  export interface FocusEventParams extends TextareaEventParams, FocusParams {}

  export interface BlurParams extends InputParams {}
  export interface BlurEventParams extends TextareaEventParams, BlurParams {}

  export interface LazyChangeEventParams extends TextareaEventParams {}
}

export type VxeTextareaEventProps = {
  'onUpdate:modelValue'?: VxeTextareaEvents.UpdateModelValue
  onInput?: VxeTextareaEvents.Input
  onChange?: VxeTextareaEvents.Change
  onKeydown?: VxeTextareaEvents.Keydown
  onKeyup?: VxeTextareaEvents.Keyup
  onClick?: VxeTextareaEvents.Click
  onFocus?: VxeTextareaEvents.Focus
  onBlur?: VxeTextareaEvents.Blur
  onLazyChange?: VxeTextareaEvents.LazyChange
}

export interface VxeTextareaListeners {
  'update:modelValue'?: VxeTextareaEvents.UpdateModelValue
  /**
   * 在输入时触发该事件
   */
  input?: VxeTextareaEvents.Input
  /**
   * 在值发生改变时触发该事件
   */
  change?: VxeTextareaEvents.Change
  /**
   * 在键盘输入按下时触发该事件
   */
  keydown?: VxeTextareaEvents.Keydown
  /**
   * 在键盘输入按下弹起时触发该事件
   */
  keyup?: VxeTextareaEvents.Keyup
  click?: VxeTextareaEvents.Click
  /**
   * 在聚焦时触发该事件
   */
  focus?: VxeTextareaEvents.Focus
  /**
   * 在失焦时触发该事件
   */
  blur?: VxeTextareaEvents.Blur
  /**
   * 与 change 的区别是不会实时触发，与原生输入框事件行为一致
   */
  lazyChange?: VxeTextareaEvents.LazyChange
}

export namespace VxeTextareaEvents {
  export type UpdateModelValue = (modelValue: VxeTextareaPropTypes.ModelValue) => void
  export type Input = (params: VxeTextareaDefines.InputEventParams) => void
  export type Change = (params: VxeTextareaDefines.ChangeEventParams) => void
  export type Keydown = (params: VxeTextareaDefines.KeydownEventParams) => void
  export type Keyup = (params: VxeTextareaDefines.KeyupEventParams) => void
  export type Click = (params: VxeTextareaDefines.ClickEventParams) => void
  export type Focus = (params: VxeTextareaDefines.FocusEventParams) => void
  export type Blur = (params: VxeTextareaDefines.BlurEventParams) => void
  export type LazyChange = (params: VxeTextareaDefines.LazyChangeEventParams) => void
}

export namespace VxeTextareaSlotTypes {
  export interface DefaultSlotParams {
    [key: string]: any
  }
}

export interface VxeTextareaSlots {
  default?: (params: VxeTextareaSlotTypes.DefaultSlotParams) => any
}

export const Textarea: typeof VxeTextarea
export default VxeTextarea
