import { RenderFunction, SetupContext, Ref, ComputedRef } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams, ValueOf, VxeComponentSizeType, VxeComponentAlignType } from '@vxe-ui/core'
import { VxeTooltipProps } from './tooltip'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeNumberInput: DefineVxeComponentApp<VxeNumberInputProps, VxeNumberInputEventProps, VxeNumberInputSlots, VxeNumberInputMethods>
export type VxeNumberInputComponent = DefineVxeComponentOptions<VxeNumberInputProps, VxeNumberInputEventProps>

export type VxeNumberInputInstance = DefineVxeComponentInstance<VxeNumberInputProps, VxeNumberInputConstructor>

export interface VxeNumberInputConstructor extends VxeComponentBaseOptions, VxeNumberInputMethods {
  props: VxeNumberInputProps
  context: SetupContext<VxeNumberInputEmits>
  reactData: NumberInputReactData
  getRefMaps(): NumberInputPrivateRef
  getComputeMaps(): NumberInputPrivateComputed
  renderVN: RenderFunction
}

export interface NumberInputPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeNumberInputPrivateRef extends NumberInputPrivateRef {}

export namespace VxeNumberInputPropTypes {
  /**
   * 尺寸大小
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
   * 宽度
   */
  export type Width = string | number
  /**
   * 是否立即更新绑定值
   */
  export type Immediate = boolean
  /**
   * 原生 name 属性
   */
  export type Name = string
  /**
   * 类型
   */
  export type Type = 'number' | 'integer' | 'float' | 'amount'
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
   * 最大长度
   */
  export type MaxLength = string | number | null
  /**
   * 自动填充
   */
  export type AutoComplete = string
  /**
   * 对齐方式
   */
  export type Align = VxeComponentAlignType
  /**
   * 原生 form 属性
   */
  export type Form = string
  /**
   * 最小值
   */
  export type Min = string | number | null
  /**
   * 最大值
   */
  export type Max = string | number | null
  /**
   * 数字间隔
   */
  export type Step = string | number | null
  /**
   * 是否允许输入负数
   */
  export type Negative = boolean
  /**
   * 是否允许输入科学计数
   */
  export type Exponential = boolean
  /**
   * 已废弃，请使用 control-config
   */
  export type Controls = boolean
  /**
   * 控制按钮配置项
   */
  export interface ControlConfig {
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 是否显示操作按钮
     */
    showButton?: boolean
    /**
     * 是否启用鼠标滚轮操作
     */
    isWheel?: boolean
    /**
     * 是否启用方向键操作
     */
    isArrow?: boolean
    /**
     * 操作按钮布局方式
     */
    layout?: 'left' | 'right' | 'default' | ''
  }
  /**
   * 小数位数处理时的舍入方式
   */
  export type RoundingMode = 'round' | 'ceil' | 'floor' | 'default' | '' | null
  /**
   * 小数位数
   */
  export type Digits = string | number | null
  /**
   * 只对 type=float,amount 有效，当输入的小数位数不足时，自动给小数后面补 0
   */
  export type AutoFill = boolean
  /**
   * 是否允许编辑，该模式下会保持输入框样式
   */
  export type Editable = boolean
  /**
   * 自定义增值法图标
   */
  export type PlusIcon = string
  /**
   * 自定义减值图标
   */
  export type MinusIcon = string
  /**
   * 前缀图标
   */
  export type PrefixIcon = string
  /**
   * 前缀配置项
   */
  export interface PrefixConfig {
    /**
     * 图标
     */
    icon?: string
    /**
     * 文本
     */
    content?: string
    /**
     * 状态颜色
     */
    status?: VxeComponentSizeType
  }
  /**
   * 后缀图标
   */
  export type SuffixIcon = string
  /**
   * 后缀配置项
   */
  export interface SuffixConfig {
    /**
     * 图标
     */
    icon?: string
    /**
     * 文本
     */
    content?: string
    /**
     * 状态颜色
     */
    status?: VxeComponentSizeType
  }

  /**
   * 是否在输入时显示工具提示
   */
  export type ShowTooltip = boolean
  /**
   * tooltip 配置项
   */
  export interface TooltipConfig extends Omit<VxeTooltipProps, 'content' | 'transfer' | 'appendTo'> {
    /**
     * 该方法可以通过返回值来重写默认的提示内容
     */
    contentMethod?: (params: { $numberInput: VxeNumberInputConstructor; type: VxeNumberInputPropTypes.Type; value: VxeNumberInputPropTypes.ModelValue; label: string; inputValue: string }) => string | number | null | undefined
  }

  /**
   * 只对 type=amount 有效，是否显示前缀货币符号
   */
  export type ShowCurrency = boolean
  /**
   * 只对 type=amount 有效，自定义货币符号
   */
  export type CurrencySymbol = string | null

  /**
   * 请使用 AutoComplete
   * @deprecated
   */
  export type Autocomplete = string
  /**
   * 请使用 MaxLength
   * @deprecated
   */
  export type Maxlength = string | number
}

export interface VxeNumberInputProps {
  /**
   * 尺寸大小
   */
  size?: VxeNumberInputPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxeNumberInputPropTypes.ModelValue
  /**
   * 附加 className
   */
  className?: VxeNumberInputPropTypes.ClassName
  /**
   * 输入框附加 className
   */
  inputClassName?: VxeNumberInputPropTypes.InputClassName
  /**
   * 宽度
   */
  width?: VxeNumberInputPropTypes.Width
  /**
   * 是否立即更新绑定值
   */
  immediate?: VxeNumberInputPropTypes.Immediate
  /**
   * 原生 name 属性
   */
  name?: VxeNumberInputPropTypes.Name
  /**
   * 类型
   */
  type?: VxeNumberInputPropTypes.Type
  /**
   * 当有值时，是否在右侧显示清除按钮
   */
  clearable?: VxeNumberInputPropTypes.Clearable
  /**
   * 是否只读
   */
  readonly?: VxeNumberInputPropTypes.Readonly
  /**
   * 是否禁用
   */
  disabled?: VxeNumberInputPropTypes.Disabled
  /**
   * 权限码
   */
  permissionCode?: VxeNumberInputPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeNumberInputPropTypes.PermissionMethod
  /**
   * 当值为空时，显示的占位符
   */
  placeholder?: VxeNumberInputPropTypes.Placeholder
  /**
   * 在上方显示浮动标签
   */
  floatContent?: VxeNumberInputPropTypes.FloatContent
  /**
   * 对齐方式
   */
  floatAlign?: VxeNumberInputPropTypes.FloatAlign
  /**
   * 最大长度
   */
  maxLength?: VxeNumberInputPropTypes.MaxLength
  /**
   * 自动填充
   */
  autoComplete?: VxeNumberInputPropTypes.AutoComplete
  /**
   * 对齐方式
   */
  align?: VxeNumberInputPropTypes.Align
  /**
   * 原生 form 属性
   */
  form?: VxeNumberInputPropTypes.Form

  /**
   * 最小值
   */
  min?: VxeNumberInputPropTypes.Min
  /**
   * 最大值
   */
  max?: VxeNumberInputPropTypes.Max
  /**
   * 数字间隔
   */
  step?: VxeNumberInputPropTypes.Step
  /**
   * 是否允许输入科学计数
   */
  exponential?: VxeNumberInputPropTypes.Exponential
  /**
   * 是否允许输入负数
   */
  negative?: VxeNumberInputPropTypes.Negative

  /**
   * 已废弃，请使用 control-config
   */
  controls?: VxeNumberInputPropTypes.Controls
  /**
   * 控制按钮配置项
   */
  controlConfig?: VxeNumberInputPropTypes.ControlConfig

  /**
   * 小数位数处理时的舍入方式
   */
  roundingMode?: VxeNumberInputPropTypes.RoundingMode
  /**
   * 小数位数
   */
  digits?: VxeNumberInputPropTypes.Digits
  /**
   * 只对 type=float,amount 有效，当输入的小数位数不足时，自动给小数后面补 0
   */
  autoFill?: VxeNumberInputPropTypes.AutoFill

  /**
   * 是否允许编辑，该模式下会保持输入框样式
   */
  editable?: VxeNumberInputPropTypes.Editable

  /**
   * 自定义增值法图标
   */
  plusIcon?: VxeNumberInputPropTypes.PlusIcon
  /**
   * 自定义减值图标
   */
  minusIcon?: VxeNumberInputPropTypes.MinusIcon

  /**
   * 前缀图标
   */
  prefixIcon?: VxeNumberInputPropTypes.PrefixIcon
  /**
   * 前缀配置项
   */
  prefixConfig?: VxeNumberInputPropTypes.PrefixConfig
  /**
   * 后缀图标
   */
  suffixIcon?: VxeNumberInputPropTypes.SuffixIcon
  /**
   * 后缀配置项
   */
  suffixConfig?: VxeNumberInputPropTypes.SuffixConfig

  /**
   * 是否在输入时显示工具提示
   */
  showTooltip?: VxeNumberInputPropTypes.ShowTooltip
  /**
   * tooltip 配置项
   */
  tooltipConfig?: VxeNumberInputPropTypes.TooltipConfig

  /**
   * 只对 type=amount 有效，是否显示前缀货币符号
   */
  showCurrency?: VxeNumberInputPropTypes.ShowCurrency
  /**
   * 只对 type=amount 有效，自定义货币符号
   */
  currencySymbol?: VxeNumberInputPropTypes.CurrencySymbol

  /**
   * 请使用 autoComplete
   * @deprecated
   */
  autocomplete?: VxeNumberInputPropTypes.AutoComplete
  /**
   * 请使用 autoComplete
   * @deprecated
   */
  maxlength?: VxeNumberInputPropTypes.MaxLength
}

export interface NumberInputPrivateComputed {
  computeControlOpts: ComputedRef<VxeNumberInputPropTypes.ControlConfig>
}
export interface VxeNumberInputPrivateComputed extends NumberInputPrivateComputed {}

export interface NumberInputReactData {
  isFocus: boolean
  isActivated: boolean
  inputValue: VxeNumberInputPropTypes.ModelValue | undefined
}

export interface NumberInputInternalData {
  dnTimeout?: undefined | number
  ainTimeout?: undefined | number
  isMouseDown?: boolean
  isUM?: boolean
}

export interface NumberInputMethods {
  dispatchEvent(type: ValueOf<VxeNumberInputEmits>, params: Record<string, any>, evnt: Event | null): void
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
export interface VxeNumberInputMethods extends NumberInputMethods {}

export interface NumberInputPrivateMethods {}
export interface VxeNumberInputPrivateMethods extends NumberInputPrivateMethods {}

export type VxeNumberInputEmits = [
  'update:modelValue',
  'input',
  'change',
  'keydown',
  'keyup',
  'wheel',
  'click',
  'focus',
  'blur',
  'clear',
  'lazy-change',
  'plus-number',
  'minus-number',
  'prefix-click',
  'suffix-click',

  // 已废弃
  'prev-number',
  'next-number'
]

export namespace VxeNumberInputDefines {
  export interface NumberInputEventParams extends VxeComponentEventParams {
    $numberInput: VxeNumberInputConstructor
  }

  export interface NumberInputParams {
    value: number
  }
  export interface InputEventParams extends NumberInputEventParams, NumberInputParams {}

  export interface ChangeParams extends NumberInputParams {}
  export interface ChangeEventParams extends NumberInputEventParams, ChangeParams {}

  export interface PlusNumberEventParams extends NumberInputEventParams, NumberInputParams {}
  export interface MinusNumberEventParams extends NumberInputEventParams, NumberInputParams {}
}

export type VxeNumberInputEventProps = {
  'onUpdate:modelValue'?: VxeNumberInputEvents.UpdateModelValue
  onInput?: VxeNumberInputEvents.Input
  onChange?: VxeNumberInputEvents.Change
  onPlusNumber?: VxeNumberInputEvents.PlusNumber
  onMinusNumber?: VxeNumberInputEvents.MinusNumber
}

export interface VxeNumberInputListeners {
  'update:modelValue'?: VxeNumberInputEvents.UpdateModelValue
  /**
   * 在输入时触发该事件
   */
  input?: VxeNumberInputEvents.Input
  /**
   * 在值发生改变时触发该事件
   */
  change?: VxeNumberInputEvents.Change
  /**
   * 在点击增值按钮时触发该事件
   */
  plusNumber?: VxeNumberInputEvents.PlusNumber
  /**
   * 在点击减值按钮时触发该事件
   */
  minusNumber?: VxeNumberInputEvents.MinusNumber
}

export namespace VxeNumberInputEvents {
  export type UpdateModelValue = (modelValue: VxeNumberInputPropTypes.ModelValue) => void
  export type Input = (params: VxeNumberInputDefines.InputEventParams) => void
  export type Change = (params: VxeNumberInputDefines.ChangeEventParams) => void
  export type PlusNumber = (params: VxeNumberInputDefines.PlusNumberEventParams) => void
  export type MinusNumber = (params: VxeNumberInputDefines.MinusNumberEventParams) => void
}

export namespace VxeNumberInputSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeNumberInputSlots {
  default?: (params: VxeNumberInputSlotTypes.DefaultSlotParams) => any
  /**
   * 前缀图标模板
   */
  prefix: (params: VxeNumberInputSlotTypes.DefaultSlotParams) => any
  /**
   * 后缀图标模板
   */
  suffix: (params: VxeNumberInputSlotTypes.DefaultSlotParams) => any
  float: (params: VxeNumberInputSlotTypes.DefaultSlotParams) => any
}

export const NumberInput: typeof VxeNumberInput
export default VxeNumberInput
