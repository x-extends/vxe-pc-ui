import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, ValueOf, VxeComponentStyleType, VxeComponentSizeType } from '@vxe-ui/core'
import { VxeContextMenuPropTypes, VxeContextMenuDefines } from './context-menu'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeCalendar: DefineVxeComponentApp<VxeCalendarProps, VxeCalendarEventProps, VxeCalendarSlots, VxeCalendarMethods>
export type VxeCalendarComponent = DefineVxeComponentOptions<VxeCalendarProps, VxeCalendarEventProps>

export type VxeCalendarInstance = DefineVxeComponentInstance<VxeCalendarProps, VxeCalendarConstructor>

export interface VxeCalendarConstructor extends VxeComponentBaseOptions, VxeCalendarMethods {
  props: VxeCalendarProps
  context: SetupContext<VxeCalendarEmits>
  reactData: CalendarReactData
  getRefMaps(): CalendarPrivateRef
  getComputeMaps(): CalendarPrivateComputed
  renderVN: RenderFunction
}

export interface CalendarPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeCalendarPrivateRef extends CalendarPrivateRef {}

export namespace VxeCalendarPropTypes {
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
   * 类型
   */
  export type Type = 'date' | 'week' | 'month' | 'quarter' | 'year'
  /**
   * 宽度
   */
  export type Width = string | number
  /**
   * 高度
   */
  export type Height = string | number
  /**
   * 是否多选
   */
  export type Multiple = boolean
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
   * 节假日渲染，该方法用于返回对应日期显示的节日
   */
  export type FestivalMethod = (params: VxeCalendarDefines.DateFestivalParams) => VxeCalendarDefines.DateFestivalInfo | null | void
  /**
   * 禁用指定日期，该方法的返回值用来决定该日期是否允许选中
   */
  export type DisabledMethod = (params: VxeCalendarDefines.DateDisabledParams) => boolean
  /**
   * 给日历单元格附加样式
   */
  export type CellStyle = (params: VxeCalendarDefines.CellStyleParams) => void | null | Partial<CSSStyleDeclaration>

  /**
   * 右键菜单配置项
   */
  export interface MenuConfig {
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 菜单配置
     */
    options: VxeContextMenuPropTypes.Options
    /**
     * 该函数的返回值用来决定是否允许显示右键菜单（对于需要对菜单进行权限控制时可能会用到）
     */
    visibleMethod?(params: { $calendar: VxeCalendarConstructor; options: VxeContextMenuPropTypes.Options; date: Date; type: string; viewType: VxeCalendarDefines.DatePanelType }): boolean
  }
}

export type VxeCalendarProps = {
  /**
   * 尺寸
   */
  size?: VxeCalendarPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxeCalendarPropTypes.ModelValue
  /**
   * 附加 className
   */
  className?: VxeCalendarPropTypes.ClassName
  /**
   * 类型
   */
  type?: VxeCalendarPropTypes.Type
  /**
   * 宽度
   */
  width?: VxeCalendarPropTypes.Width
  /**
   * 高度
   */
  height?: VxeCalendarPropTypes.Height
  /**
   * 是否多选
   */
  multiple?: VxeCalendarPropTypes.Multiple
  /**
   * 设置日期面板的最小可选日期
   */
  minDate?: VxeCalendarPropTypes.MinDate
  /**
   * 设置日期面板的最大可选日期
   */
  maxDate?: VxeCalendarPropTypes.MaxDate
  /**
   * 每周从星期几开始
   */
  startDay?: VxeCalendarPropTypes.StartDay
  /**
   * 只对 type=week 有效，选中日期后指定为一周的哪一天
   */
  selectDay?: VxeCalendarPropTypes.SelectDay
  /**
   * 自定义显示的日期格式
   */
  labelFormat?: VxeCalendarPropTypes.LabelFormat
  /**
   * 自定义绑定值的返回格式
   */
  valueFormat?: VxeCalendarPropTypes.ValueFormat
  /**
   * 节假日渲染，该方法用于返回对应日期显示的节日
   */
  festivalMethod?: VxeCalendarPropTypes.FestivalMethod
  /**
   * 禁用指定日期，该方法的返回值用来决定该日期是否允许选中
   */
  disabledMethod?: VxeCalendarPropTypes.DisabledMethod
  /**
   * 给日历单元格附加样式
   */
  cellStyle?: VxeCalendarPropTypes.CellStyle
  /**
   * 右键菜单配置项
   */
  menuConfig?: VxeCalendarPropTypes.MenuConfig
}

export interface CalendarPrivateComputed {}
export interface VxeCalendarPrivateComputed extends CalendarPrivateComputed {}

export interface CalendarReactData {
  selectValue: VxeCalendarPropTypes.ModelValue | undefined
  inputValue: any
  datePanelValue: Date | null
  datePanelLabel: string
  datePanelType: VxeCalendarDefines.DatePanelType
  selectMonth: any
  currentDate: any
}

export interface CalendarInternalData {
  yearSize: number
  monthSize: number
  quarterSize: number
}

export interface CalendarMethods {
  dispatchEvent(type: ValueOf<VxeCalendarEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeCalendarMethods extends CalendarMethods {}

export interface CalendarPrivateMethods {}
export interface VxeCalendarPrivateMethods extends CalendarPrivateMethods {}

export type VxeCalendarEmits = ['update:modelValue', 'change', 'cell-click', 'date-prev', 'date-today', 'date-next', 'view-change', 'cell-menu', 'menu-click']

export namespace VxeCalendarDefines {
  export interface CalendarEventParams extends VxeComponentEventParams {
    $calendar: VxeCalendarConstructor
  }

  export type DatePanelType = 'year' | 'quarter' | 'month' | 'week' | 'day' | 'date'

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
    $calendar: VxeCalendarConstructor
    type: string
    viewType: DatePanelType
    date: Date
  }

  export interface DateDisabledParams {
    $calendar: VxeCalendarConstructor
    type: string
    viewType: DatePanelType
    date: Date
  }

  export interface CellStyleParams {
    $calendar: VxeCalendarConstructor
    type: string
    viewType: DatePanelType
    date: Date
  }

  export interface InputEventParams extends CalendarEventParams {
    value: string
  }
  export interface ChangeEventParams extends CalendarEventParams {
    value: string
  }
  export interface ClickEventParams extends CalendarEventParams {
    type: string
    viewType: DatePanelType
    date: Date
  }
  export interface DatePrevEventParams extends CalendarEventParams {
    type: DatePanelType
  }
  export interface DateTodayEventParams extends CalendarEventParams {
    type: DatePanelType
  }
  export interface DateNextEventParams extends CalendarEventParams {
    type: DatePanelType
  }
  export interface ViewChangeEventParams extends CalendarEventParams {
    viewType: DatePanelType
    viewDates: Date[]
  }
  export interface CellMemuEventParams extends CalendarEventParams {
    type: string
    viewType: DatePanelType
    date: Date
  }
  export interface MenuClickEventParams extends CellMemuEventParams {
    date: Date
    menu: VxeContextMenuDefines.MenuFirstOption | VxeContextMenuDefines.MenuChildOption
  }
}

export type VxeCalendarEventProps = {
  'onUpdate:modelValue'?: VxeCalendarEvents.UpdateModelValue
  onInput?: VxeCalendarEvents.Input
  onChange?: VxeCalendarEvents.Change
  onClick?: VxeCalendarEvents.Click
  onDatePrev?: VxeCalendarEvents.DatePrev
  onDateToday?: VxeCalendarEvents.DateToday
  onDateNext?: VxeCalendarEvents.DateNext
  onViewChange?: VxeCalendarEvents.ViewChange
  onCellMemu?: VxeCalendarEvents.CellMemu
  onMenuClick?: VxeCalendarEvents.MenuClick
}

export interface VxeCalendarListeners {
  'update:modelValue'?: VxeCalendarEvents.UpdateModelValue
  input?: VxeCalendarEvents.Input
  /**
   * 在值发生改变时触发该事件
   */
  change?: VxeCalendarEvents.Change
  click?: VxeCalendarEvents.Click
  datePrev?: VxeCalendarEvents.DatePrev
  dateToday?: VxeCalendarEvents.DateToday
  dateNext?: VxeCalendarEvents.DateNext
  /**
   * 在日历视图发生改变时触发该事件
   */
  viewChange?: VxeCalendarEvents.ViewChange
  /**
   * 只对 menu-config 配置时有效，日历单元格被鼠标右键时触发该事件
   */
  cellMenu?: VxeCalendarEvents.CellMemu
  memuClick?: VxeCalendarEvents.MenuClick
}

export namespace VxeCalendarEvents {
  export type UpdateModelValue = (modelValue: VxeCalendarPropTypes.ModelValue) => void
  export type Input = (params: VxeCalendarDefines.InputEventParams) => void
  export type Change = (params: VxeCalendarDefines.ChangeEventParams) => void
  export type Click = (params: VxeCalendarDefines.ClickEventParams) => void
  export type DatePrev = (params: VxeCalendarDefines.DatePrevEventParams) => void
  export type DateToday = (params: VxeCalendarDefines.DateTodayEventParams) => void
  export type DateNext = (params: VxeCalendarDefines.DateNextEventParams) => void
  export type ViewChange = (params: VxeCalendarDefines.ViewChangeEventParams) => void
  export type CellMemu = (params: VxeCalendarDefines.CellMemuEventParams) => void
  export type MenuClick = (params: VxeCalendarDefines.MenuClickEventParams) => void
}

export namespace VxeCalendarSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeCalendarSlots {
  default?: (params: VxeCalendarSlotTypes.DefaultSlotParams) => any
}

export const Calendar: typeof VxeCalendar
export default VxeCalendar
