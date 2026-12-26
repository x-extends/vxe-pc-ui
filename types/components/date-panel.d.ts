import { RenderFunction, SetupContext, Ref, ComputedRef } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, ValueOf, VxeComponentStyleType, VxeComponentSizeType } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeDatePanel: DefineVxeComponentApp<VxeDatePanelProps, VxeDatePanelEventProps, VxeDatePanelSlots, VxeDatePanelMethods>
export type VxeDatePanelComponent = DefineVxeComponentOptions<VxeDatePanelProps, VxeDatePanelEventProps>

export type VxeDatePanelInstance = DefineVxeComponentInstance<VxeDatePanelProps, VxeDatePanelConstructor>

export interface VxeDatePanelConstructor extends VxeComponentBaseOptions, VxeDatePanelMethods {
  props: VxeDatePanelProps
  context: SetupContext<VxeDatePanelEmits>
  reactData: DatePanelReactData
  getRefMaps(): DatePanelPrivateRef
  getComputeMaps(): DatePanelPrivateComputed
  renderVN: RenderFunction
}

export interface DatePanelPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
  refInput: Ref<HTMLInputElement>
}
export interface VxeDatePanelPrivateRef extends DatePanelPrivateRef {}

export namespace VxeDatePanelPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * v-model 绑定值
   */
  export type ModelValue = string | number | Date | null | (string | number | Date | null)[]
  /**
   * 附加 className
   */
  export type ClassName = string
  /**
   * 给日期面板的单元格附加 className
   */
  export type CellClassName = string | ((params: { $datePanel: VxeDatePanelConstructor; type: string; viewType: VxeDatePanelDefines.DatePanelType; date: Date }) => string)
  /**
   * 类型
   */
  export type Type = 'date' | 'time' | 'datetime' | 'week' | 'month' | 'quarter' | 'year'
  /**
   * 是否多选
   */
  export type Multiple = boolean
  /**
   * 限制选择数量
   */
  export type LimitCount = string | number
  /**
   * 限制起始日期
   */
  export type StartDate = string | number | Date | null
  /**
   * 限制结束日期
   */
  export type EndDate = string | number | Date | null
  /**
   * 用于 multiple 模式，当选中值时，视图的显示默认，默认以第一个值来展示视图，可以指定 first 或 last
   */
  export type DefaultMode = 'first' | 'last' | ''
  /**
   * 设置日期面板的默认日期
   */
  export type DefaultDate = string | number | Date | null
  /**
   * 设置日期面板的默认时间
   */
  export type DefaultTime = string | number | Date | null
  /**
   * 设置日期面板的最小可选日期
   */
  export type MinDate = string | number | Date | null
  /**
   * 设置日期面板的最大可选日期
   */
  export type MaxDate = string | number | Date | null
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
   * 用于 multiple 模式，自动将按小到大进行排序
   */
  export type ValueSort = boolean
  /**
   * 节假日渲染，该方法用于返回对应日期显示的节日
   */
  export type FestivalMethod = (params: VxeDatePanelDefines.DateFestivalParams) => VxeDatePanelDefines.DateFestivalInfo | null | void
  /**
   * 禁用指定日期，该方法的返回值用来决定该日期是否允许选中
   */
  export type DisabledMethod = (params: VxeDatePanelDefines.DateDisabledParams) => boolean

  /**
   * 时间配置项
   */
  export interface TimeConfig {
    /**
     * 自定义小时选项列表
     */
    hours?:
      | number[]
      | string[]
      | {
          label?: string | number
          /**
           * v-model 绑定值
           */
          value: string | number
          /**
           * 是否禁用
           */
          disabled?: boolean
        }[]
    /**
     * 禁用小时选项，该方法的返回值用于决定该选项是否允许被选择
     */
    hourDisabledMethod?(params: { hour: number }): boolean
    /**
     * 自定义分钟选项列表
     */
    minutes?:
      | number[]
      | string[]
      | {
          label?: string | number
          /**
           * v-model 绑定值
           */
          value: string | number
          /**
           * 是否禁用
           */
          disabled?: boolean
        }[]
    /**
     * 禁用分钟选项，该方法的返回值用于决定该选项是否允许被选择
     */
    minuteDisabledMethod?(params: { minute: number }): boolean
    /**
     * 自定义秒选项列表
     */
    seconds?:
      | number[]
      | string[]
      | {
          label?: string | number
          /**
           * v-model 绑定值
           */
          value: string | number
          /**
           * 是否禁用
           */
          disabled?: boolean
        }[]
    /**
     * 禁用秒选项，该方法的返回值用于决定该选项是否允许被选择
     */
    secondDisabledMethod?(params: { second: number }): boolean
  }
}

export interface VxeDatePanelProps {
  /**
   * 尺寸
   */
  size?: VxeDatePanelPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxeDatePanelPropTypes.ModelValue
  /**
   * 附加 className
   */
  className?: VxeDatePanelPropTypes.ClassName
  /**
   * 给日期面板的单元格附加 className
   */
  cellClassName?: VxeDatePanelPropTypes.CellClassName
  /**
   * 类型
   */
  type?: VxeDatePanelPropTypes.Type
  /**
   * 是否多选
   */
  multiple?: VxeDatePanelPropTypes.Multiple
  /**
   * 限制选择数量
   */
  limitCount?: VxeDatePanelPropTypes.LimitCount

  /**
   * 限制起始日期
   */
  startDate?: VxeDatePanelPropTypes.StartDate
  /**
   * 限制结束日期
   */
  endDate?: VxeDatePanelPropTypes.EndDate
  /**
   * 用于 multiple 模式，当选中值时，视图的显示默认，默认以第一个值来展示视图，可以指定 first 或 last
   */
  defaultMode?: VxeDatePanelPropTypes.DefaultMode
  /**
   * 设置日期面板的默认日期
   */
  defaultDate?: VxeDatePanelPropTypes.DefaultDate
  /**
   * 设置日期面板的默认时间
   */
  defaultTime?: VxeDatePanelPropTypes.DefaultTime
  /**
   * 设置日期面板的最小可选日期
   */
  minDate?: VxeDatePanelPropTypes.MinDate
  /**
   * 设置日期面板的最大可选日期
   */
  maxDate?: VxeDatePanelPropTypes.MaxDate

  /**
   * 每周从星期几开始
   */
  startDay?: VxeDatePanelPropTypes.StartDay
  /**
   * 自定义显示的日期格式
   */
  labelFormat?: VxeDatePanelPropTypes.LabelFormat
  /**
   * 自定义绑定值的返回格式
   */
  valueFormat?: VxeDatePanelPropTypes.ValueFormat
  /**
   * 只对 time,datetime 有效，自定义显示时间的格式
   */
  timeFormat?: VxeDatePanelPropTypes.TimeFormat
  /**
   * 用于 multiple 模式，自动将按小到大进行排序
   */
  ValueSort?: VxeDatePanelPropTypes.ValueSort
  /**
   * 节假日渲染，该方法用于返回对应日期显示的节日
   */
  festivalMethod?: VxeDatePanelPropTypes.FestivalMethod
  /**
   * 禁用指定日期，该方法的返回值用来决定该日期是否允许选中
   */
  disabledMethod?: VxeDatePanelPropTypes.DisabledMethod

  /**
   * 时间配置项
   */
  timeConfig?: VxeDatePanelPropTypes.TimeConfig

  /**
   * 只对 type=week 有效，选中日期后指定为一周的哪一天
   */
  selectDay?: VxeDatePanelPropTypes.SelectDay
}

export interface DatePanelPrivateComputed {
  computeSize: ComputedRef<VxeDatePanelPropTypes.Size>
  computeYearList: ComputedRef<VxeDatePanelDefines.DateYearItem[]>
}
export interface VxeDatePanelPrivateComputed extends DatePanelPrivateComputed {}

export interface DatePanelReactData {
  visiblePanel: boolean
  isAniVisible: boolean
  isActivated: boolean
  inputValue: any
  inputLabel: any
  datetimePanelValue: Date | null
  datePanelValue: Date | null
  datePanelLabel: string
  datePanelType: VxeDatePanelDefines.DatePanelType
  selectMonth: Date | null
  currentDate: Date | null
}

export interface DatePanelInternalData {
  yearSize: number
  monthSize: number
  quarterSize: number
  hpTimeout?: undefined | number
}

export interface DatePanelMethods {
  dispatchEvent(type: ValueOf<VxeDatePanelEmits>, params: Record<string, any>, evnt: Event | null): void

  getModelValue(): string
  getViewType(): VxeDatePanelDefines.DatePanelType
  setPanelDate(date: Date): void
  getPanelDate(): Date
  checkValue(inputLabel: string): void
  confirmByEvent(event: Event): void
}
export interface VxeDatePanelMethods extends DatePanelMethods {}

export interface DatePanelPrivateMethods {}
export interface VxeDatePanelPrivateMethods extends DatePanelPrivateMethods {}

export type VxeDatePanelEmits = ['update:modelValue', 'change', 'click', 'clear', 'date-prev', 'date-today', 'date-next', 'confirm', 'revert']

export namespace VxeDatePanelDefines {
  export interface DatePanelEventParams extends VxeComponentEventParams {
    $datePanel: VxeDatePanelConstructor
  }

  export interface DateYearItem {
    date: Date
    isPrev: boolean
    isCurrent: boolean
    isNow: boolean
    isNext: boolean
    year: number
  }

  export interface DateMonthItem {
    date: Date
    isPrev: boolean
    isCurrent: boolean
    isNow: boolean
    isNext: boolean
    month: number
  }

  export interface DateQuarterItem {
    date: Date
    isPrev: boolean
    isCurrent: boolean
    isNow: boolean
    isNext: boolean
    quarter: number
  }

  export interface DateDayItem {
    date: Date
    isWeekNumber?: boolean
    isPrev: boolean
    isCurrent: boolean
    isNow: boolean
    isNext: boolean
    label: number
  }

  export interface DateHourMinuteSecondItem {
    value: number
    label: string
    disabled: boolean
  }

  export type DatePanelType = 'year' | 'quarter' | 'month' | 'week' | 'date' | 'day'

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

  export interface DateFestivalParams {
    $datePanel: VxeDatePanelConstructor
    type: string
    viewType: DatePanelType
    date: Date
  }

  export interface DateDisabledParams {
    $datePanel: VxeDatePanelConstructor
    type: string
    viewType: DatePanelType
    date: Date
  }

  export interface DatePanelParams {
    value: string
  }

  export interface ChangeEventParams extends DatePanelEventParams, DatePanelParams {
    currValue: string
  }

  export interface ConfirmEventParams extends DatePanelEventParams {}
  export interface RevertEventParams extends DatePanelEventParams {
    label: string
  }

  export interface DateTodayEventParams {
    type: string
    viewType: DatePanelType
    viewDate: string
  }
  export interface DatePrevEventParams extends DateTodayEventParams {}
  export interface DateNextEventParams extends DateTodayEventParams {}
}

export type VxeDatePanelEventProps = {
  'onUpdate:modelValue'?: VxeDatePanelEvents.UpdateModelValue
  onChange?: VxeDatePanelEvents.Change
  onConfirm?: VxeDatePanelEvents.Confirm
  onRevert?: VxeDatePanelEvents.Revert
  onDatePrev?: VxeDatePanelEvents.DatePrev
  onDateToday?: VxeDatePanelEvents.DateToday
  onDateNext?: VxeDatePanelEvents.DateNext
}

export interface VxeDatePanelListeners {
  'update:modelValue'?: VxeDatePanelEvents.UpdateModelValue
  change?: VxeDatePanelEvents.Change
  confirm?: VxeDatePanelEvents.Confirm
  revert?: VxeDatePanelEvents.Revert
  datePrev?: VxeDatePanelEvents.DatePrev
  dateToday?: VxeDatePanelEvents.DateToday
  dateNext?: VxeDatePanelEvents.DateNext
}

export namespace VxeDatePanelEvents {
  export type UpdateModelValue = (modelValue: VxeDatePanelPropTypes.ModelValue) => void
  export type Change = (params: VxeDatePanelDefines.ChangeEventParams) => void
  export type Confirm = (params: VxeDatePanelDefines.ConfirmEventParams) => void
  export type Revert = (params: VxeDatePanelDefines.RevertEventParams) => void
  export type DatePrev = (params: VxeDatePanelDefines.DatePrevEventParams) => void
  export type DateToday = (params: VxeDatePanelDefines.DateTodayEventParams) => void
  export type DateNext = (params: VxeDatePanelDefines.DateNextEventParams) => void
}

export namespace VxeDatePanelSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeDatePanelSlots {
  default?: (params: VxeDatePanelSlotTypes.DefaultSlotParams) => any
}

export const DatePanel: typeof VxeDatePanel
export default VxeDatePanel
