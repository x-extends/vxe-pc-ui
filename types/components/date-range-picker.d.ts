import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams, ValueOf, VxeComponentStyleType, VxeComponentSizeType } from '@vxe-ui/core'
import { VxeDatePanelPropTypes, VxeDatePanelDefines } from './date-panel'
import { VxeButtonGroupPropTypes } from './button-group'
import { VxeButtonProps } from './button'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeDateRangePicker: DefineVxeComponentApp<VxeDateRangePickerProps, VxeDateRangePickerEventProps, VxeDateRangePickerSlots, VxeDateRangePickerMethods>
export type VxeDateRangePickerComponent = DefineVxeComponentOptions<VxeDateRangePickerProps, VxeDateRangePickerEventProps>

export type VxeDateRangePickerInstance = DefineVxeComponentInstance<VxeDateRangePickerProps, VxeDateRangePickerConstructor>

export interface VxeDateRangePickerConstructor extends VxeComponentBaseOptions, VxeDateRangePickerMethods {
  props: VxeDateRangePickerProps
  context: SetupContext<VxeDateRangePickerEmits>
  reactData: DateRangePickerReactData
  getRefMaps(): DateRangePickerPrivateRef
  getComputeMaps(): DateRangePickerPrivateComputed
  renderVN: RenderFunction
}

export interface DateRangePickerPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
  refInput: Ref<HTMLInputElement>
}
export interface VxeDateRangePickerPrivateRef extends DateRangePickerPrivateRef {}

export namespace VxeDateRangePickerPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * v-model 绑定值
   */
  export type ModelValue = (string | number | Date)[] | string | number | Date | null
  /**
   * 双向绑定起始值
   */
  export type StartValue = string | number | Date | null
  /**
   * 双向绑定结束值
   */
  export type EndValue = string | number | Date | null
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
   * 两个日期面板之间是否联动
   */
  export type LinkedPanels = boolean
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
   * 自动填充
   */
  export type AutoComplete = string
  /**
   * 原生 form 属性
   */
  export type Form = string

  // export type StartDate = string | number | Date
  // export type EndDate = string | number | Date
  /**
   * 设置日期面板的默认日期
   */
  export type DefaultDate = string | number | Date | (string | number | Date)[]
  /**
   * 设置日期面板的默认时间
   */
  export type DefaultTime = string | number | Date | (string | number | Date)[]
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
   * 绑定值类型，支持字符串和数组，默认自动识别
   */
  export type ValueType = 'auto' | 'string' | 'array' | '' | null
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
   * 分隔符
   */
  export type Separator = string | number
  /**
   * 是否在选择完成后自动关闭日期面板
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
    className?: string | ((params: { $dateRangePicker: VxeDateRangePickerConstructor }) => string)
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
    options?: VxeDateRangePickerDefines.ShortcutOption[]
    /**
     * 是否在选择完成后自动关闭日期面板
     */
    autoClose?: boolean
    /**
     * 所有按钮点击的处理方法
     */
    clickMethod?: (params: VxeDateRangePickerDefines.ShortcutClickParams) => void
  }
}

export interface VxeDateRangePickerProps {
  /**
   * 尺寸
   */
  size?: VxeDateRangePickerPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxeDateRangePickerPropTypes.ModelValue
  /**
   * 权限码
   */
  permissionCode?: VxeDateRangePickerPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeDateRangePickerPropTypes.PermissionMethod
  /**
   * 双向绑定起始值
   */
  startValue?: VxeDateRangePickerPropTypes.StartValue
  /**
   * 双向绑定结束值
   */
  endValue?: VxeDateRangePickerPropTypes.EndValue
  /**
   * 附加 className
   */
  className?: VxeDateRangePickerPropTypes.ClassName
  /**
   * 输入框附加 className
   */
  inputClassName?: VxeDateRangePickerPropTypes.InputClassName
  /**
   * 宽度
   */
  width?: VxeDateRangePickerPropTypes.Width
  /**
   * 是否立即更新绑定值
   */
  immediate?: VxeDateRangePickerPropTypes.Immediate
  /**
   * 原生 name 属性
   */
  name?: VxeDateRangePickerPropTypes.Name
  /**
   * 类型
   */
  type?: VxeDateRangePickerPropTypes.Type
  /**
   * 当有值时，是否在右侧显示清除按钮
   */
  clearable?: VxeDateRangePickerPropTypes.Clearable
  /**
   * 两个日期面板之间是否联动
   */
  linkedPanels?: VxeDateRangePickerPropTypes.LinkedPanels
  /**
   * 请使用 popup-config.placement
   */
  zIndex?: VxeDateRangePickerPropTypes.ZIndex
  /**
   * 是否只读
   */
  readonly?: VxeDateRangePickerPropTypes.Readonly
  /**
   * 是否禁用
   */
  disabled?: VxeDateRangePickerPropTypes.Disabled
  /**
   * 当值为空时，显示的占位符
   */
  placeholder?: VxeDateRangePickerPropTypes.Placeholder
  /**
   * 自动填充
   */
  autoComplete?: VxeDateRangePickerPropTypes.AutoComplete
  /**
   * 原生 form 属性
   */
  form?: VxeDateRangePickerPropTypes.Form

  // startDate?: VxeDateRangePickerPropTypes.StartDate
  // endDate?: VxeDateRangePickerPropTypes.EndDate
  /**
   * 设置日期面板的默认日期
   */
  defaultDate?: VxeDateRangePickerPropTypes.DefaultDate
  /**
   * 设置日期面板的默认时间
   */
  defaultTime?: VxeDateRangePickerPropTypes.DefaultTime
  /**
   * 设置日期面板的最小可选日期
   */
  minDate?: VxeDateRangePickerPropTypes.MinDate
  /**
   * 设置日期面板的最大可选日期
   */
  maxDate?: VxeDateRangePickerPropTypes.MaxDate

  /**
   * 每周从星期几开始
   */
  startDay?: VxeDateRangePickerPropTypes.StartDay
  /**
   * 自定义显示的日期格式
   */
  labelFormat?: VxeDateRangePickerPropTypes.LabelFormat
  /**
   * 自定义绑定值的返回格式
   */
  valueFormat?: VxeDateRangePickerPropTypes.ValueFormat
  /**
   * 绑定值类型，支持字符串和数组，默认自动识别
   */
  valueType?: VxeDateRangePickerPropTypes.ValueType
  /**
   * 只对 time,datetime 有效，自定义显示时间的格式
   */
  timeFormat?: VxeDateRangePickerPropTypes.TimeFormat
  /**
   * 是否允许输入
   */
  editable?: VxeDateRangePickerPropTypes.Editable
  /**
   * 节假日渲染，该方法用于返回对应日期显示的节日
   */
  festivalMethod?: VxeDateRangePickerPropTypes.FestivalMethod
  /**
   * 禁用指定日期，该方法的返回值用来决定该日期是否允许选中
   */
  disabledMethod?: VxeDateRangePickerPropTypes.DisabledMethod

  /**
   * 分隔符
   */
  separator?: VxeDateRangePickerPropTypes.Separator

  /**
   * 时间配置项
   */
  timeConfig?: VxeDateRangePickerPropTypes.TimeConfig

  /**
   * 是否在选择完成后自动关闭日期面板
   */
  autoClose?: VxeDateRangePickerPropTypes.AutoClose
  /**
   * 下拉面板配置项
   */
  popupConfig?: VxeDateRangePickerPropTypes.PopupConfig
  /**
   * 快捷按钮配置项
   */
  shortcutConfig?: VxeDateRangePickerPropTypes.ShortcutConfig

  /**
   * 只对 type=week 有效，选中日期后指定为一周的哪一天
   */
  selectDay?: VxeDateRangePickerPropTypes.SelectDay

  /**
   * 前缀图标
   */
  prefixIcon?: VxeDateRangePickerPropTypes.PrefixIcon
  /**
   * 后缀图标
   */
  suffixIcon?: VxeDateRangePickerPropTypes.SuffixIcon
  /**
   * 已废弃，请使用 popupConfig.placement
   * @deprecated
   */
  placement?: VxeDateRangePickerPropTypes.Placement
  /**
   * 不建议使用，请使用 popup-config.transfer
   */
  transfer?: VxeDateRangePickerPropTypes.Transfer

  /**
   * 是否显示重置按钮
   */
  showClearButton?: VxeDateRangePickerPropTypes.ShowClearButton
  /**
   * 是否显示取消按钮
   */
  showConfirmButton?: VxeDateRangePickerPropTypes.ShowConfirmButton
}

export interface DateRangePickerPrivateComputed {}
export interface VxeDateRangePickerPrivateComputed extends DateRangePickerPrivateComputed {}

export interface DateRangePickerReactData {
  initialized: boolean
  panelIndex: number
  visiblePanel: boolean
  isAniVisible: boolean
  panelStyle: VxeComponentStyleType
  panelPlacement: VxeDateRangePickerPropTypes.Placement
  isActivated: boolean
  selectStValue: any
  selectEdValue: any
  paneStartVal: (string | number | Date | null)[]
  paneEndVal: (string | number | Date | null)[]
}

export interface DateRangePickerInternalData {
  selectStatus?: boolean
  hpTimeout?: number
}

export interface DateRangePickerMethods {
  dispatchEvent(type: ValueOf<VxeDateRangePickerEmits>, params: Record<string, any>, evnt: Event | null): void
  /**
   * 修改绑定值
   */
  setModelValue(startValue: string, endValue: string): void
  /**
   * 修改绑定值并触发相关事件
   */
  setModelValueByEvent(evnt: Event, startValue: string, endValue: string): void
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
export interface VxeDateRangePickerMethods extends DateRangePickerMethods {}

export interface DateRangePickerPrivateMethods {}
export interface VxeDateRangePickerPrivateMethods extends DateRangePickerPrivateMethods {}

export type VxeDateRangePickerEmits = [
  'update:modelValue',
  'update:startValue',
  'update:endValue',
  'input',
  'change',
  'partial-change',
  'keydown',
  'keyup',
  'click',
  'focus',
  'blur',
  'clear',
  'confirm',
  'prefix-click',
  'suffix-click',
  'date-prev',
  'date-today',
  'date-next',
  'shortcut-click'
]

export namespace VxeDateRangePickerDefines {
  export interface DateRangePickerEventParams extends VxeComponentEventParams {
    $dateRangePicker: VxeDateRangePickerConstructor
  }

  export type DateFestivalInfo = VxeDatePanelDefines.DateFestivalInfo
  export type DateFestivalParams = VxeDatePanelDefines.DateFestivalParams
  export type DateDisabledParams = VxeDatePanelDefines.DateDisabledParams

  export interface ShortcutOption extends VxeButtonProps {
    code?: string
    clickMethod?: (params: VxeDateRangePickerDefines.ShortcutClickParams) => void
  }

  export interface DateRangePickerParams {
    value: string
    startValue: string
    endValue: string
  }
  export interface InputEventParams extends DateRangePickerEventParams, DateRangePickerParams {}

  export interface ChangeParams extends DateRangePickerParams {
    isFinish: boolean
  }
  export interface ChangeEventParams extends DateRangePickerEventParams, ChangeParams {}

  export interface PartialChangeEventParams extends ChangeEventParams {}

  export interface ClearEventParams extends DateRangePickerEventParams {}
  export interface ConfirmEventParams extends DateRangePickerEventParams {}

  export interface ShortcutClickParams {
    $dateRangePicker: VxeDateRangePickerConstructor
    option: VxeDateRangePickerDefines.ShortcutOption
  }
  export interface ShortcutClickEventParams extends DateRangePickerEventParams, ShortcutClickParams {}
}

export type VxeDateRangePickerEventProps = {
  'onUpdate:modelValue'?: VxeDateRangePickerEvents.UpdateModelValueValue
  'onUpdate:startValue'?: VxeDateRangePickerEvents.UpdateStartValueValue
  'onUpdate:endValue'?: VxeDateRangePickerEvents.UpdateEndValueValue
  onInput?: VxeDateRangePickerEvents.Input
  onChange?: VxeDateRangePickerEvents.Change
  onPartialChange?: VxeDateRangePickerEvents.PartialChange
  onClear?: VxeDateRangePickerEvents.Clear
  onConfirm?: VxeDateRangePickerEvents.Confirm
  onShortcutClick?: VxeDateRangePickerEvents.ShortcutClick
}

export interface VxeDateRangePickerListeners {
  'update:modelValue'?: VxeDateRangePickerEvents.UpdateModelValueValue
  'update:startValue'?: VxeDateRangePickerEvents.UpdateStartValueValue
  'update:endValue'?: VxeDateRangePickerEvents.UpdateEndValueValue
  input?: VxeDateRangePickerEvents.Input
  /**
   * 在值发生改变时触发该事件
   */
  change?: VxeDateRangePickerEvents.Change
  /**
   * 在日期范围中任意一端发生改变时触发该事件
   */
  partialChange?: VxeDateRangePickerEvents.PartialChange
  /**
   * 在点击清除按钮时触发该事件
   */
  clear?: VxeDateRangePickerEvents.Clear
  /**
   * 点击确定按钮时会触发该事件
   */
  confirm?: VxeDateRangePickerEvents.Confirm
  shortcutClick?: VxeDateRangePickerEvents.ShortcutClick
}

export namespace VxeDateRangePickerEvents {
  export type UpdateModelValueValue = (modelValue: VxeDateRangePickerPropTypes.ModelValue) => void
  export type UpdateStartValueValue = (modelValue: VxeDateRangePickerPropTypes.StartValue) => void
  export type UpdateEndValueValue = (modelValue: VxeDateRangePickerPropTypes.EndValue) => void
  export type Input = (params: VxeDateRangePickerDefines.InputEventParams) => void
  export type Change = (params: VxeDateRangePickerDefines.ChangeEventParams) => void
  export type PartialChange = (params: VxeDateRangePickerDefines.PartialChangeEventParams) => void
  export type Clear = (params: VxeDateRangePickerDefines.ClearEventParams) => void
  export type Confirm = (params: VxeDateRangePickerDefines.ConfirmEventParams) => void
  export type ShortcutClick = (params: VxeDateRangePickerDefines.ShortcutClickEventParams) => void
}

export namespace VxeDateRangePickerSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeDateRangePickerSlots {
  default?: (params: VxeDateRangePickerSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义前缀图标模板
   */
  prefix?: (params: VxeDateRangePickerSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义后缀图标模板
   */
  suffix?: (params: VxeDateRangePickerSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义头部模板
   */
  header?: (params: VxeDateRangePickerSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义尾部模板
   */
  footer?: (params: VxeDateRangePickerSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义顶部插槽模板
   */
  top?: (params: VxeDateRangePickerSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义底部插槽模板
   */
  bottom?: (params: VxeDateRangePickerSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义左侧插槽模板
   */
  left?: (params: VxeDateRangePickerSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义右侧插槽模板
   */
  right?: (params: VxeDateRangePickerSlotTypes.DefaultSlotParams) => any
}

export const DateRangePicker: typeof VxeDateRangePicker
export default VxeDateRangePicker
