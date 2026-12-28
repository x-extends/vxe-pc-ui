import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams, ValueOf, VxeComponentStyleType, VxeComponentAlignType, VxeComponentSizeType } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeInput: DefineVxeComponentApp<VxeInputProps, VxeInputEventProps, VxeInputSlots, VxeInputMethods>
export type VxeInputComponent = DefineVxeComponentOptions<VxeInputProps, VxeInputEventProps>

export type VxeInputInstance = DefineVxeComponentInstance<VxeInputProps, VxeInputConstructor>

export interface VxeInputConstructor extends VxeComponentBaseOptions, VxeInputMethods {
  props: VxeInputProps
  context: SetupContext<VxeInputEmits>
  reactData: InputReactData
  getRefMaps(): InputPrivateRef
  getComputeMaps(): InputPrivateComputed
  renderVN: RenderFunction
}

export interface InputPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
  refInput: Ref<HTMLInputElement>
}
export interface VxeInputPrivateRef extends InputPrivateRef {}

export namespace VxeInputPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * v-model 绑定值
   */
  export type ModelValue = string | number | Date | undefined | null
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
   * 标题提示
   */
  export type Title = string
  /**
   * 渲染类型
   */
  export type Type = 'text' | 'search' | 'number' | 'integer' | 'float' | 'password' | 'date' | 'time' | 'datetime' | 'week' | 'month' | 'quarter' | 'year'
  /**
   * 当有值时，是否在右侧显示清除按钮
   */
  export type Clearable = boolean
  /**
   * 已废弃，是否允许按 Delete 键清空值，需配合 clearable 使用
   */
  export type DelClearable = boolean
  /**
   * 是否允许编辑，该模式下会保持输入框样式
   */
  export type Editable = boolean
  /**
   * 只读查看模式，该模式下会渲染成文本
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
   * 已废弃，请使用组件 vxe-date-picker 对应 multiple
   */
  export type Multiple = boolean
  /**
   * 只对 type=text,search 有效，是否显示字数统计
   */
  export type ShowWordCount = boolean
  /**
   * 只对 showWordCount 有效，自定义字数计算方法
   */
  export type CountMethod = (params: { value: string }) => number
  /**
   * 自动填充
   */
  export type AutoComplete = string
  /**
   * 是否自动聚焦
   */
  export type AutoFocus = boolean
  /**
   * 内容对齐方式
   */
  export type Align = VxeComponentAlignType
  /**
   * 原生 form 属性
   */
  export type Form = string
  /**
   * 已废弃，请使用组件 vxe-number-input 对应 min
   */
  export type Min = string | number | null
  /**
   * 已废弃，请使用组件 vxe-number-input 对应 max
   */
  export type Max = string | number | null
  /**
   * 已废弃，请使用组件 vxe-number-input 对应 step
   */
  export type Step = string | number | null
  /**
   * 自动去掉左右空格
   */
  export type Trim = boolean
  /**
   * 已废弃，请使用组件 vxe-number-input 对应 exponential
   */
  export type Exponential = boolean
  /**
   * 已废弃，请使用组件 vxe-number-input 对应 controls
   */
  export type Controls = boolean
  /**
   * 已废弃，请使用组件 vxe-number-input 对应 digits
   */
  export type Digits = string | number | null
  /**
   * 已废弃，请使用组件 vxe-date-picker 对应 start-date
   */
  export type StartDate = string | number | Date
  /**
   * 已废弃，请使用组件 vxe-date-picker 对应 end-date
   */
  export type EndDate = string | number | Date
  /**
   * 设置日期面板的最小可选日期
   */
  export type MinDate = string | number | Date
  /**
   * 设置日期面板的最大可选日期
   */
  export type MaxDate = string | number | Date
  /**
   * 已废弃，请使用组件 vxe-date-picker 对应 start-day
   */
  export type StartDay = 0 | 1 | 2 | 3 | 4 | 5 | 6
  /**
   * 已废弃，请使用组件 vxe-date-picker 对应 select-day
   */
  export type SelectDay = 0 | 1 | 2 | 3 | 4 | 5 | 6
  /**
   * 已废弃，请使用组件 vxe-date-picker 对应 label-format
   */
  export type LabelFormat = string
  /**
   * 已废弃，请使用组件 vxe-date-picker 对应 value-format
   */
  export type ValueFormat = string
  /**
   * 已废弃，请使用组件 vxe-date-picker 对应 festival-method
   */
  export type FestivalMethod = (params: VxeInputDefines.DateFestivalParams) => VxeInputDefines.DateFestivalInfo | null | void
  /**
   * 已废弃，请使用组件 vxe-date-picker 对应 disabled-method
   */
  export type DisabledMethod = (params: VxeInputDefines.DateDisabledParams) => boolean
  /**
   * 头部图标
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
   * 尾部图标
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
   * 日期面板显示方向
   */
  export type Placement = 'top' | 'bottom' | '' | null
  /**
   * 是否将弹框容器插入于 body 内（对于嵌入到表格或者弹窗中被遮挡时需要设置为 true）
   */
  export type Transfer = boolean

  /**
   * 已废弃，请使用 auto-complete
   */
  export type Autocomplete = string
  /**
   * 已废弃，请使用 max-length
   */
  export type Maxlength = string | number
}

export interface VxeInputProps {
  /**
   * 尺寸
   */
  size?: VxeInputPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxeInputPropTypes.ModelValue
  /**
   * 附加 className
   */
  className?: VxeInputPropTypes.ClassName
  /**
   * 输入框附加 className
   */
  inputClassName?: VxeInputPropTypes.InputClassName
  /**
   * 宽度
   */
  width?: VxeInputPropTypes.Width
  /**
   * 是否立即更新绑定值
   */
  immediate?: VxeInputPropTypes.Immediate
  /**
   * 原生 name 属性
   */
  name?: VxeInputPropTypes.Name
  /**
   * 标题提示
   */
  title?: VxeInputPropTypes.Title
  /**
   * 渲染类型
   */
  type?: VxeInputPropTypes.Type
  /**
   * 当有值时，是否在右侧显示清除按钮
   */
  clearable?: VxeInputPropTypes.Clearable
  /**
   * 不建议使用
   * @deprecated
   */
  delClearable?: VxeInputPropTypes.DelClearable
  /**
   * 只读查看模式，该模式下会渲染成文本
   */
  readonly?: VxeInputPropTypes.Readonly
  /**
   * 是否禁用
   */
  disabled?: VxeInputPropTypes.Disabled
  /**
   * 权限码
   */
  permissionCode?: VxeInputPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeInputPropTypes.PermissionMethod
  /**
   * 当值为空时，显示的占位符
   */
  placeholder?: VxeInputPropTypes.Placeholder
  /**
   * 在上方显示浮动标签
   */
  floatContent?: VxeInputPropTypes.FloatContent
  /**
   * 对齐方式
   */
  floatAlign?: VxeInputPropTypes.FloatAlign
  /**
   * 最大长度
   */
  maxLength?: VxeInputPropTypes.MaxLength
  /**
   * 已废弃，请使用组件 vxe-date-picker 对应 multiple
   */
  multiple?: VxeInputPropTypes.Multiple
  /**
   * 只对 type=text,search 有效，是否显示字数统计
   */
  showWordCount?: VxeInputPropTypes.ShowWordCount
  /**
   * 只对 showWordCount 有效，自定义字数计算方法
   */
  countMethod?: VxeInputPropTypes.CountMethod
  /**
   * 自动填充
   */
  autoComplete?: VxeInputPropTypes.AutoComplete
  /**
   * 是否自动聚焦
   */
  autoFocus?: VxeInputPropTypes.AutoFocus
  /**
   * 内容对齐方式
   */
  align?: VxeInputPropTypes.Align
  /**
   * 原生 form 属性
   */
  form?: VxeInputPropTypes.Form

  // number、integer、float
  /**
   * 已废弃，请使用组件 vxe-number-input 对应 min
   */
  min?: VxeInputPropTypes.Min
  /**
   * 已废弃，请使用组件 vxe-number-input 对应 max
   */
  max?: VxeInputPropTypes.Max
  /**
   * 已废弃，请使用组件 vxe-number-input 对应 step
   */
  step?: VxeInputPropTypes.Step
  /**
   * 自动去掉左右空格
   */
  trim?: VxeInputPropTypes.Trim
  /**
   * 已废弃，请使用组件 vxe-number-input 对应 exponential
   */
  exponential?: VxeInputPropTypes.Exponential

  // number、integer、float、password
  /**
   * 已废弃，请使用组件 vxe-number-input 对应 controls
   */
  controls?: VxeInputPropTypes.Controls

  // float
  /**
   * 已废弃，请使用组件 vxe-number-input 对应 digits
   */
  digits?: VxeInputPropTypes.Digits

  // date、week、month、quarter、year
  /**
   * 已废弃，请使用组件 vxe-date-picker 对应 start-date
   */
  startDate?: VxeInputPropTypes.StartDate
  /**
   * 已废弃，请使用组件 vxe-date-picker 对应 end-date
   */
  endDate?: VxeInputPropTypes.EndDate
  /**
   * 设置日期面板的最小可选日期
   */
  minDate?: VxeInputPropTypes.MinDate
  /**
   * 设置日期面板的最大可选日期
   */
  maxDate?: VxeInputPropTypes.MaxDate
  /**
   * 已废弃，请使用 start-day
   */
  startWeek?: VxeInputPropTypes.StartDay
  /**
   * 已废弃，请使用组件 vxe-date-picker 对应 start-day
   */
  startDay?: VxeInputPropTypes.StartDay
  /**
   * 已废弃，请使用组件 vxe-date-picker 对应 label-format
   */
  labelFormat?: VxeInputPropTypes.LabelFormat
  /**
   * 已废弃，请使用组件 vxe-date-picker 对应 value-format
   */
  valueFormat?: VxeInputPropTypes.ValueFormat
  /**
   * 是否允许编辑，该模式下会保持输入框样式
   */
  editable?: VxeInputPropTypes.Editable
  /**
   * 已废弃，请使用组件 vxe-date-picker 对应 festival-method
   */
  festivalMethod?: VxeInputPropTypes.FestivalMethod
  /**
   * 已废弃，请使用组件 vxe-date-picker 对应 disabled-method
   */
  disabledMethod?: VxeInputPropTypes.DisabledMethod

  // week
  /**
   * 已废弃，请使用组件 vxe-date-picker 对应 select-day
   */
  selectDay?: VxeInputPropTypes.SelectDay

  /**
   * 头部图标
   */
  prefixIcon?: VxeInputPropTypes.PrefixIcon
  /**
   * 前缀配置项
   */
  prefixConfig?: VxeInputPropTypes.PrefixConfig
  /**
   * 尾部图标
   */
  suffixIcon?: VxeInputPropTypes.SuffixIcon
  /**
   * 后缀配置项
   */
  suffixConfig?: VxeInputPropTypes.SuffixConfig
  /**
   * 日期面板显示方向
   */
  placement?: VxeInputPropTypes.Placement
  /**
   * 是否将弹框容器插入于 body 内（对于嵌入到表格或者弹窗中被遮挡时需要设置为 true）
   */
  transfer?: VxeInputPropTypes.Transfer

  /**
   * 已废弃，请使用 auto-complete
   */
  autocomplete?: VxeInputPropTypes.Autocomplete
  /**
   * 已废弃，请使用 max-length
   */
  maxlength?: VxeInputPropTypes.Maxlength
}

export interface InputPrivateComputed {}
export interface VxeInputPrivateComputed extends InputPrivateComputed {}

export interface InputReactData {
  initialized: boolean
  panelIndex: number
  showPwd: boolean
  visiblePanel: boolean
  isAniVisible: boolean
  panelStyle: VxeComponentStyleType
  panelPlacement: VxeInputPropTypes.Placement
  isActivated: boolean
  inputValue: any
  datetimePanelValue: any
  datePanelValue: Date | null
  datePanelLabel: string
  datePanelType: VxeInputDefines.DatePanelType
  selectMonth: any
  currentDate: any
}

export interface InputInternalData {
  yearSize: number
  monthSize: number
  quarterSize: number
  hpTimeout?: undefined | number
  dnTimeout?: undefined | number
}

export interface InputMethods {
  dispatchEvent(type: ValueOf<VxeInputEmits>, params: Record<string, any>, evnt: Event | null): void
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
  /**
   * 弹出面板，用于带下拉面板的功能，
   */
  showPanel(): Promise<any>
  /**
   * 关闭面板，用于带下拉面板的功能，
   */
  hidePanel(): Promise<any>
  updatePlacement(): Promise<any>
}
export interface VxeInputMethods extends InputMethods {}

export interface InputPrivateMethods {}
export interface VxeInputPrivateMethods extends InputPrivateMethods {}

export type VxeInputEmits = ['update:modelValue', 'input', 'change', 'keydown', 'keyup', 'wheel', 'click', 'focus', 'blur', 'clear', 'lazy-change', 'search-click', 'toggle-visible', 'prev-number', 'next-number', 'prefix-click', 'suffix-click', 'date-prev', 'date-today', 'date-next']

export namespace VxeInputDefines {
  interface DateFestivalItem {
    /**
     * 显示名称
     */
    label?: string
    /**
     * 标记为重要信息
     */
    important?: boolean
    className?: string
    style?: VxeComponentStyleType
  }

  /**
   * 日期节日对象
   */
  export interface DateFestivalInfo extends DateFestivalItem {
    /**
     * 显示左上角小圆点通知
     */
    notice?: boolean
    /**
     * 显示右上角信息
     */
    extra?: string | DateFestivalItem
  }

  export type DatePanelType = 'year' | 'quarter' | 'month' | 'week' | 'date' | 'day'

  export interface DateFestivalParams {
    $input: VxeInputConstructor
    type: string
    viewType: DatePanelType
    date: Date
  }

  export interface DateDisabledParams {
    $input: VxeInputConstructor
    type: string
    viewType: DatePanelType
    date: Date
  }

  interface InputKeyboardEventParams extends VxeComponentEventParams {
    $input: VxeInputConstructor
    $event: KeyboardEvent
  }

  export interface InputParams {
    value: string
  }
  export interface InputEventParams extends InputKeyboardEventParams, InputParams {}

  export interface ChangeParams extends InputParams {}
  export interface ChangeEventParams extends InputKeyboardEventParams, ChangeParams {}

  export interface KeyupParams extends InputParams {}
  export interface KeyupEventParams extends InputKeyboardEventParams, KeyupParams {}

  export interface KeydownParams extends InputParams {}
  export interface KeydownEventParams extends InputKeyboardEventParams, KeydownParams {}

  export interface ClickParams extends InputParams {}
  export interface ClickEventParams extends InputKeyboardEventParams, ClickParams {}

  export interface FocusParams extends InputParams {}
  export interface FocusEventParams extends InputKeyboardEventParams, FocusParams {}

  export interface BlurParams extends InputParams {}
  export interface BlurEventParams extends InputKeyboardEventParams, BlurParams {}

  export interface ClearParams extends InputParams {}
  export interface ClearEventParams extends InputKeyboardEventParams, ClearParams {}

  export interface LazyChangeEventParams extends InputKeyboardEventParams {}

  export interface SearchClickParams extends InputParams {}
  export interface SearchClickEventParams extends InputKeyboardEventParams, SearchClickParams {}

  export interface ToggleVisibleParams extends InputParams {}
  export interface ToggleVisibleEventParams extends InputKeyboardEventParams, ToggleVisibleParams {}

  export interface PrevNumberParams extends InputParams {}
  export interface PrevNumberEventParams extends InputKeyboardEventParams, PrevNumberParams {}

  export interface NextNumberParams extends InputParams {}
  export interface NextNumberEventParams extends InputKeyboardEventParams, NextNumberParams {}

  export interface PrefixClickParams extends InputParams {}
  export interface PrefixClickEventParams extends InputKeyboardEventParams, PrefixClickParams {}

  export interface SuffixClickParams extends InputParams {}
  export interface SuffixClickEventParams extends InputKeyboardEventParams, SuffixClickParams {}

  export interface DatePrevParams extends InputParams {}
  export interface DatePrevEventParams extends InputKeyboardEventParams, DatePrevParams {}

  export interface DateTodayParams extends InputParams {}
  export interface DateTodayEventParams extends InputKeyboardEventParams, DateTodayParams {}

  export interface DateNextParams extends InputParams {}
  export interface DateNextEventParams extends InputKeyboardEventParams, DateNextParams {}
}

export type VxeInputEventProps = {
  'onUpdate:modelValue'?: VxeInputEvents.UpdateModelValue
  onInput?: VxeInputEvents.Input
  onChange?: VxeInputEvents.Change
  onKeydown?: VxeInputEvents.Keydown
  onKeyup?: VxeInputEvents.Keyup
  onClick?: VxeInputEvents.Click
  onFocus?: VxeInputEvents.Focus
  onBlur?: VxeInputEvents.Blur
  onClear?: VxeInputEvents.Clear
  onLazyChange?: VxeInputEvents.LazyChange
  onSearchClick?: VxeInputEvents.SearchClick
  onToggleVisible?: VxeInputEvents.ToggleVisible
  onPrevNumber?: VxeInputEvents.PrevNumber
  onNextNumber?: VxeInputEvents.NextNumber
  onPrefixClick?: VxeInputEvents.PrefixClick
  onSuffixClick?: VxeInputEvents.SuffixClick
  onDatePrev?: VxeInputEvents.DatePrev
  onDateToday?: VxeInputEvents.DateToday
  onDateNext?: VxeInputEvents.DateNext
}

export interface VxeInputListeners {
  'update:modelValue'?: VxeInputEvents.UpdateModelValue
  /**
   * 在键盘输入时触发该事件
   */
  input?: VxeInputEvents.Input
  /**
   * 在键盘输入时值发生变化时触发该事件
   */
  change?: VxeInputEvents.Change
  /**
   * 在键盘输入按下时触发该事件
   */
  keydown?: VxeInputEvents.Keydown
  /**
   * 在键盘输入按下弹起时触发该事件
   */
  keyup?: VxeInputEvents.Keyup
  /**
   * 在点击输入框时触发该事件
   */
  click?: VxeInputEvents.Click
  /**
   * 在输入框聚焦时触发该事件
   */
  focus?: VxeInputEvents.Focus
  /**
   * 在输入框失焦时触发该事件
   */
  blur?: VxeInputEvents.Blur
  /**
   * 在点击右侧清除按钮时触发该事件
   */
  clear?: VxeInputEvents.Clear
  /**
   * 与 change 的区别是不会实时触发，与原生输入框事件行为一致
   */
  lazyChange?: VxeInputEvents.LazyChange
  /**
   * 只对 type=search 有效，在点击右侧搜索按钮时触发该事件
   */
  searchClick?: VxeInputEvents.SearchClick
  /**
   * 已废弃，请使用组件 vxe-password-input 对应 toggle-visible
   */
  toggleVisible?: VxeInputEvents.ToggleVisible
  /**
   * 已废弃，请使用组件 vxe-number-input 对应 prev-number
   */
  prevNumber?: VxeInputEvents.PrevNumber
  /**
   * 已废弃，请使用组件 vxe-number-input 对应 next-number
   */
  nextNumber?: VxeInputEvents.NextNumber
  /**
   * 在点击头部图标时触发该事件
   */
  prefixClick?: VxeInputEvents.PrefixClick
  /**
   * 在点击尾部图标时触发该事件
   */
  suffixClick?: VxeInputEvents.SuffixClick
  /**
   * 已废弃，请使用组件 vxe-date-picker 对应 date-prev
   */
  datePrev?: VxeInputEvents.DatePrev
  /**
   * 已废弃，请使用组件 vxe-date-picker 对应 date-today
   */
  dateToday?: VxeInputEvents.DateToday
  /**
   * 已废弃，请使用组件 vxe-date-picker 对应 date-next
   */
  dateNext?: VxeInputEvents.DateNext
}

export namespace VxeInputEvents {
  export type UpdateModelValue = (modelValue: VxeInputPropTypes.ModelValue) => void
  export type Input = (params: VxeInputDefines.InputEventParams) => void
  export type Change = (params: VxeInputDefines.ChangeEventParams) => void
  export type Keydown = (params: VxeInputDefines.KeydownEventParams) => void
  export type Keyup = (params: VxeInputDefines.KeyupEventParams) => void
  export type Click = (params: VxeInputDefines.ClickEventParams) => void
  export type Focus = (params: VxeInputDefines.FocusEventParams) => void
  export type Blur = (params: VxeInputDefines.BlurEventParams) => void
  export type Clear = (params: VxeInputDefines.ClearEventParams) => void
  export type LazyChange = (params: VxeInputDefines.LazyChangeEventParams) => void
  export type SearchClick = (params: VxeInputDefines.SearchClickEventParams) => void
  export type ToggleVisible = (params: VxeInputDefines.ToggleVisibleEventParams) => void
  export type PrevNumber = (params: VxeInputDefines.PrevNumberEventParams) => void
  export type NextNumber = (params: VxeInputDefines.NextNumberEventParams) => void
  export type PrefixClick = (params: VxeInputDefines.PrefixClickEventParams) => void
  export type SuffixClick = (params: VxeInputDefines.SuffixClickEventParams) => void
  export type DatePrev = (params: VxeInputDefines.DatePrevEventParams) => void
  export type DateToday = (params: VxeInputDefines.DateTodayEventParams) => void
  export type DateNext = (params: VxeInputDefines.DateNextEventParams) => void
}

export namespace VxeInputSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeInputSlots {
  default: (params: VxeInputSlotTypes.DefaultSlotParams) => any
  /**
   * 前缀图标模板
   */
  prefix: (params: VxeInputSlotTypes.DefaultSlotParams) => any
  /**
   * 后缀图标模板
   */
  suffix: (params: VxeInputSlotTypes.DefaultSlotParams) => any
  float: (params: VxeInputSlotTypes.DefaultSlotParams) => any
}

export const Input: typeof VxeInput
export default VxeInput
