import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams, ValueOf, VxeComponentStyleType, VxeComponentSizeType } from '@vxe-ui/core'
import { VxeDatePanelPropTypes, VxeDatePanelDefines } from './date-panel'
import { VxeButtonGroupPropTypes } from './button-group'
import { VxeButtonProps } from './button'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeDatePicker: DefineVxeComponentApp<VxeDatePickerProps, VxeDatePickerEventProps, VxeDatePickerSlots, VxeDatePickerMethods>
export type VxeDatePickerComponent = DefineVxeComponentOptions<VxeDatePickerProps, VxeDatePickerEventProps>

export type VxeDatePickerInstance = DefineVxeComponentInstance<VxeDatePickerProps, VxeDatePickerConstructor>

export interface VxeDatePickerConstructor extends VxeComponentBaseOptions, VxeDatePickerMethods {
  props: VxeDatePickerProps
  context: SetupContext<VxeDatePickerEmits>
  reactData: DatePickerReactData
  getRefMaps(): DatePickerPrivateRef
  getComputeMaps(): DatePickerPrivateComputed
  renderVN: RenderFunction
}

export interface DatePickerPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
  refInput: Ref<HTMLInputElement>
}
export interface VxeDatePickerPrivateRef extends DatePickerPrivateRef {}

export namespace VxeDatePickerPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * v-model 绑定值
   */
  export type ModelValue = string | number | Date | null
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
  export type Type = VxeDatePanelPropTypes.Type
  /**
   * 当有值时，是否在右侧显示清除按钮
   */
  export type Clearable = boolean
  /**
   * 请使用 popup-config.placement
   */
  export type ZIndex = number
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
   * 是否多选
   */
  export type Multiple = boolean
  /**
   * 限制选择数量
   */
  export type LimitCount = string | number
  /**
   * 自动填充
   */
  export type AutoComplete = string
  /**
   * 原生 form 属性
   */
  export type Form = string
  /**
   * 限制起始日期
   */
  export type StartDate = string | number | Date
  /**
   * 限制结束日期
   */
  export type EndDate = string | number | Date
  /**
   * 设置日期面板的默认日期
   */
  export type DefaultDate = string | number | Date
  /**
   * 设置日期面板的默认时间
   */
  export type DefaultTime = string | number | Date
  /**
   * 设置日期面板的最小可选日期
   */
  export type MinDate = string | number | Date
  /**
   * 设置日期面板的最大可选日期
   */
  export type MaxDate = string | number | Date
  /**
   * 每周从星期几开始
   */
  export type StartDay = 0 | 1 | 2 | 3 | 4 | 5 | 6
  /**
   * 只对 type=week 有效，选中日期后指定为一周的哪一天
   */
  export type SelectDay = 0 | 1 | 2 | 3 | 4 | 5 | 6
  /**
   * 自定义显示的日期格式
   */
  export type LabelFormat = string
  /**
   * 自定义绑定值的返回格式
   */
  export type ValueFormat = string
  /**
   * 只对 time,datetime 有效，自定义显示时间的格式
   */
  export type TimeFormat = string
  /**
   * 自定义解析
   */
  export type ParseInputMethod = (params: { $datePicker: VxeDatePickerConstructor; inputValue: string; type: VxeDatePanelPropTypes.Type; valueFormat: string }) => Date | null | undefined | void
  /**
   * 是否允许输入
   */
  export type Editable = boolean
  /**
   * 节假日渲染，该方法用于返回对应日期显示的节日
   */
  export type FestivalMethod = VxeDatePanelPropTypes.FestivalMethod
  /**
   * 禁用指定日期，该方法的返回值用来决定该日期是否允许选中
   */
  export type DisabledMethod = VxeDatePanelPropTypes.DisabledMethod
  /**
   * 只对 type=date,week,month,quarter,year 有效，选择完日期后自动关闭
   */
  export type AutoClose = boolean
  /**
   * 前缀图标
   */
  export type PrefixIcon = string
  /**
   * 后缀图标
   */
  export type SuffixIcon = string
  /**
   * 掩码输入配置项
   */
  export interface MaskedConfig {
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 是否启用方向键操作
     */
    isArrow?: boolean
    /**
     * 是否启用输入掩码
     */
    isMasked?: boolean
    /**
     * 掩码占位符
     */
    maskPlaceholder?: string
    /**
     * 对齐方式
     */
    align?: 'left' | 'right' | '' | null
  }
  /**
   * 已废弃，请使用 PopupConfig.placement
   * @deprecated
   */
  export type Placement = 'top' | 'bottom' | '' | null
  /**
   * 不建议使用，请使用 popup-config.transfer
   */
  export type Transfer = boolean
  /**
   * 是否显示重置按钮
   */
  export type ShowClearButton = boolean | null
  /**
   * 是否显示取消按钮
   */
  export type ShowConfirmButton = boolean | null

  /**
   * 时间配置项
   */
  export interface TimeConfig extends VxeDatePanelPropTypes.TimeConfig {}

  /**
   * 下拉面板配置项
   */
  export interface PopupConfig {
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 固定显示下拉面板的方向
     */
    placement?: 'top' | 'bottom' | '' | null
    /**
     * 默认显示下拉面板的方向
     */
    defaultPlacement?: 'top' | 'bottom' | '' | null
    /**
     * 触发方式
     */
    trigger?: 'default' | 'icon' | 'manual' | '' | null
    /**
     * 不建议使用，请使用 popup-config.transfer
     */
    transfer?: boolean
    /**
     * 挂载到指定元素下，默认 body
     */
    appendTo?: string | HTMLElement | ((params: {}) => string | HTMLElement)
    /**
     * 宽度
     */
    width?: number | string
    /**
     * 高度
     */
    height?: number | string
    /**
     * 请使用 popup-config.placement
     */
    zIndex?: number | string
    /**
     * 弹框容器附加 className
     */
    className?: string | ((params: { $datePicker: VxeDatePickerConstructor }) => string)
  }
  /**
   * 快捷按钮配置项
   */
  export interface ShortcutConfig {
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 显示位置
     */
    position?: 'top' | 'bottom' | 'left' | 'right' | 'header' | 'footer' | null
    /**
     * 按钮对齐方式
     */
    align?: VxeButtonGroupPropTypes.Align
    /**
     * 按钮模式
     */
    mode?: VxeButtonGroupPropTypes.Mode
    /**
     * 按钮列表
     */
    options?: VxeDatePickerDefines.ShortcutOption[]
    /**
     * 快捷按钮选择后是否关闭日期面板
     */
    autoClose?: boolean
    /**
     * 所有按钮点击的处理方法
     */
    clickMethod?: (params: VxeDatePickerDefines.ShortcutClickParams) => void
  }
}

export interface VxeDatePickerProps {
  /**
   * 尺寸
   */
  size?: VxeDatePickerPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxeDatePickerPropTypes.ModelValue
  /**
   * 权限码
   */
  permissionCode?: VxeDatePickerPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeDatePickerPropTypes.PermissionMethod
  /**
   * 附加 className
   */
  className?: VxeDatePickerPropTypes.ClassName
  /**
   * 输入框附加 className
   */
  inputClassName?: VxeDatePickerPropTypes.InputClassName
  /**
   * 宽度
   */
  width?: VxeDatePickerPropTypes.Width
  /**
   * 是否立即更新绑定值
   */
  immediate?: VxeDatePickerPropTypes.Immediate
  /**
   * 原生 name 属性
   */
  name?: VxeDatePickerPropTypes.Name
  /**
   * 类型
   */
  type?: VxeDatePickerPropTypes.Type
  /**
   * 当有值时，是否在右侧显示清除按钮
   */
  clearable?: VxeDatePickerPropTypes.Clearable
  /**
   * 请使用 popup-config.placement
   */
  zIndex?: VxeDatePickerPropTypes.ZIndex
  /**
   * 是否只读
   */
  readonly?: VxeDatePickerPropTypes.Readonly
  /**
   * 是否禁用
   */
  disabled?: VxeDatePickerPropTypes.Disabled
  /**
   * 当值为空时，显示的占位符
   */
  placeholder?: VxeDatePickerPropTypes.Placeholder
  /**
   * 是否多选
   */
  multiple?: VxeDatePickerPropTypes.Multiple
  /**
   * 限制选择数量
   */
  limitCount?: VxeDatePickerPropTypes.LimitCount
  /**
   * 自动填充
   */
  autoComplete?: VxeDatePickerPropTypes.AutoComplete
  /**
   * 原生 form 属性
   */
  form?: VxeDatePickerPropTypes.Form

  /**
   * 限制起始日期
   */
  startDate?: VxeDatePickerPropTypes.StartDate
  /**
   * 限制结束日期
   */
  endDate?: VxeDatePickerPropTypes.EndDate
  /**
   * 设置日期面板的默认日期
   */
  defaultDate?: VxeDatePickerPropTypes.DefaultDate
  /**
   * 设置日期面板的默认时间
   */
  defaultTime?: VxeDatePickerPropTypes.DefaultTime
  /**
   * 设置日期面板的最小可选日期
   */
  minDate?: VxeDatePickerPropTypes.MinDate
  /**
   * 设置日期面板的最大可选日期
   */
  maxDate?: VxeDatePickerPropTypes.MaxDate

  /**
   * 每周从星期几开始
   */
  startDay?: VxeDatePickerPropTypes.StartDay
  /**
   * 自定义显示的日期格式
   */
  labelFormat?: VxeDatePickerPropTypes.LabelFormat
  /**
   * 自定义绑定值的返回格式
   */
  valueFormat?: VxeDatePickerPropTypes.ValueFormat
  /**
   * 只对 time,datetime 有效，自定义显示时间的格式
   */
  timeFormat?: VxeDatePickerPropTypes.TimeFormat
  /**
   * 自定义解析
   */
  parseInputMethod?: VxeDatePickerPropTypes.ParseInputMethod
  /**
   * 是否允许输入
   */
  editable?: VxeDatePickerPropTypes.Editable
  /**
   * 节假日渲染，该方法用于返回对应日期显示的节日
   */
  festivalMethod?: VxeDatePickerPropTypes.FestivalMethod
  /**
   * 禁用指定日期，该方法的返回值用来决定该日期是否允许选中
   */
  disabledMethod?: VxeDatePickerPropTypes.DisabledMethod

  /**
   * 时间配置项
   */
  timeConfig?: VxeDatePickerPropTypes.TimeConfig

  /**
   * 下拉面板配置项
   */
  popupConfig?: VxeDatePickerPropTypes.PopupConfig
  /**
   * 快捷按钮配置项
   */
  shortcutConfig?: VxeDatePickerPropTypes.ShortcutConfig
  /**
   * 只对 type=date,week,month,quarter,year 有效，选择完日期后自动关闭
   */
  autoClose?: VxeDatePickerPropTypes.AutoClose
  /**
   * 掩码输入配置项
   */
  maskedConfig?: VxeDatePickerPropTypes.MaskedConfig

  /**
   * 只对 type=week 有效，选中日期后指定为一周的哪一天
   */
  selectDay?: VxeDatePickerPropTypes.SelectDay

  /**
   * 前缀图标
   */
  prefixIcon?: VxeDatePickerPropTypes.PrefixIcon
  /**
   * 后缀图标
   */
  suffixIcon?: VxeDatePickerPropTypes.SuffixIcon
  /**
   * 已废弃，请使用 popupConfig.placement
   * @deprecated
   */
  placement?: VxeDatePickerPropTypes.Placement
  /**
   * 不建议使用，请使用 popup-config.transfer
   */
  transfer?: VxeDatePickerPropTypes.Transfer

  /**
   * 是否显示重置按钮
   */
  showClearButton?: VxeDatePickerPropTypes.ShowClearButton
  /**
   * 是否显示取消按钮
   */
  showConfirmButton?: VxeDatePickerPropTypes.ShowConfirmButton
}

export interface DatePickerPrivateComputed {}
export interface VxeDatePickerPrivateComputed extends DatePickerPrivateComputed {}

export interface DatePickerReactData {
  initialized: boolean
  panelIndex: number
  visiblePanel: boolean
  isAniVisible: boolean
  panelStyle: VxeComponentStyleType
  panelPlacement: VxeDatePickerPropTypes.Placement
  isActivated: boolean
  inputValue: any
  labelFlag: number
}

export interface DatePickerInternalData {
  hpTimeout?: undefined | number
  fsTimeout?: undefined | number
  inputLabel: string
  isTriggerMasked?: boolean
  laseFocusMasked: number
}

export interface DatePickerMethods {
  dispatchEvent(type: ValueOf<VxeDatePickerEmits>, params: Record<string, any>, evnt: Event | null): void
  /**
   * 修改绑定值
   */
  setModelValue(value: string): void
  /**
   * 修改绑定值并触发相关事件
   */
  setModelValueByEvent(evnt: Event, value: string): void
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
export interface VxeDatePickerMethods extends DatePickerMethods {}

export interface DatePickerPrivateMethods {}
export interface VxeDatePickerPrivateMethods extends DatePickerPrivateMethods {}

export type VxeDatePickerEmits = ['update:modelValue', 'input', 'change', 'keydown', 'keyup', 'click', 'focus', 'blur', 'clear', 'confirm', 'prefix-click', 'suffix-click', 'date-prev', 'date-today', 'date-next', 'shortcut-click']

export namespace VxeDatePickerDefines {
  export interface DatePickerEventParams extends VxeComponentEventParams {
    $datePicker: VxeDatePickerConstructor
  }

  export type DateFestivalInfo = VxeDatePanelDefines.DateFestivalInfo
  export type DateFestivalParams = VxeDatePanelDefines.DateFestivalParams
  export type DateDisabledParams = VxeDatePanelDefines.DateDisabledParams

  export interface ShortcutOption extends VxeButtonProps {
    code?: string
    clickMethod?: (params: VxeDatePickerDefines.ShortcutClickParams) => void
  }

  export interface DatePickerParams {
    value: string
  }
  export interface InputEventParams extends DatePickerEventParams, DatePickerParams {}

  export interface ChangeParams extends DatePickerParams {}
  export interface ChangeEventParams extends DatePickerEventParams, ChangeParams {}

  export interface ClearEventParams extends DatePickerEventParams {}
  export interface ConfirmEventParams extends DatePickerEventParams {}

  export interface ShortcutClickParams {
    $datePicker: VxeDatePickerConstructor
    option: VxeDatePickerDefines.ShortcutOption
  }
  export interface ShortcutClickEventParams extends DatePickerEventParams, ShortcutClickParams {}
}

export type VxeDatePickerEventProps = {
  'onUpdate:modelValue'?: VxeDatePickerEvents.UpdateModelValue
  onInput?: VxeDatePickerEvents.Input
  onChange?: VxeDatePickerEvents.Change
  onClear?: VxeDatePickerEvents.Clear
  onConfirm?: VxeDatePickerEvents.Confirm
  onShortcutClick?: VxeDatePickerEvents.ShortcutClick
}

export interface VxeDatePickerListeners {
  'update:modelValue'?: VxeDatePickerEvents.UpdateModelValue
  input?: VxeDatePickerEvents.Input
  /**
   * 在值发生改变时触发该事件
   */
  change?: VxeDatePickerEvents.Change
  /**
   * 在点击清除按钮时触发该事件
   */
  clear?: VxeDatePickerEvents.Clear
  /**
   * 点击确定按钮时会触发该事件
   */
  confirm?: VxeDatePickerEvents.Confirm
  shortcutClick?: VxeDatePickerEvents.ShortcutClick
}

export namespace VxeDatePickerEvents {
  export type UpdateModelValue = (modelValue: VxeDatePickerPropTypes.ModelValue) => void
  export type Input = (params: VxeDatePickerDefines.InputEventParams) => void
  export type Change = (params: VxeDatePickerDefines.ChangeEventParams) => void
  export type Clear = (params: VxeDatePickerDefines.ClearEventParams) => void
  export type Confirm = (params: VxeDatePickerDefines.ConfirmEventParams) => void
  export type ShortcutClick = (params: VxeDatePickerDefines.ShortcutClickEventParams) => void
}

export namespace VxeDatePickerSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeDatePickerSlots {
  default?: (params: VxeDatePickerSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义前缀图标插槽模板
   */
  prefix?: (params: VxeDatePickerSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义后缀图标插槽模板
   */
  suffix?: (params: VxeDatePickerSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义头部插槽模板
   */
  header?: (params: VxeDatePickerSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义尾部插槽模板
   */
  footer?: (params: VxeDatePickerSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义顶部插槽模板
   */
  top?: (params: VxeDatePickerSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义底部插槽模板
   */
  bottom?: (params: VxeDatePickerSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义左侧插槽模板
   */
  left?: (params: VxeDatePickerSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义右侧插槽模板
   */
  right?: (params: VxeDatePickerSlotTypes.DefaultSlotParams) => any
}

export const DatePicker: typeof VxeDatePicker
export default VxeDatePicker
