import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentStatusType, VxeComponentSizeType, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams } from '@vxe-ui/core'
import { VxeTooltipProps } from './tooltip'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeSlider: DefineVxeComponentApp<VxeSliderProps, VxeSliderEventProps, VxeSliderSlots, VxeSliderMethods>
export type VxeSliderComponent = DefineVxeComponentOptions<VxeSliderProps, VxeSliderEventProps>

export type VxeSliderInstance = DefineVxeComponentInstance<VxeSliderProps, VxeSliderConstructor>

export interface VxeSliderConstructor extends VxeComponentBaseOptions, VxeSliderMethods {
  props: VxeSliderProps
  context: SetupContext<VxeSliderEmits>
  reactData: SliderReactData
  internalData: SliderInternalData
  getRefMaps(): SliderPrivateRef
  getComputeMaps(): SliderPrivateComputed
  renderVN: RenderFunction
}

export interface SliderPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeSliderPrivateRef extends SliderPrivateRef {}

export namespace VxeSliderPropTypes {
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
  /**
   * v-model 绑定值
   */
  export type ModelValue = number | string | null | (number | string | null)[]
  /**
   * 双向绑定起始值
   */
  export type StartValue = number | string | null
  /**
   * 双向绑定结束值
   */
  export type EndValue = number | string | null
  /**
   * 最大值
   */
  export type Max = number | string
  /**
   * 最小值
   */
  export type Min = number | string
  /**
   * 使用垂直布局
   */
  export type Vertical = boolean
  /**
   * 范围拖动
   */
  export type Range = boolean
  /**
   * 状态颜色
   */
  export type Status = VxeComponentStatusType
  /**
   * 步长
   */
  export type Step = number | string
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
   * 是否实时更新
   */
  export type Immediate = boolean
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
    contentMethod?: (params: { $slider: VxeSliderConstructor; value: number }) => string | number | null | undefined
  }
  /**
   * 是否在滑块右侧显示输入框
   */
  export type ShowInput = boolean
  /**
   * 输入框配置项
   */
  export interface InputConfig {
    /**
     * 输入框宽度
     */
    width?: number | string
    /**
     * 输入框尺寸
     */
    size?: VxeComponentSizeType
    /**
     * 占位符
     */
    placeholder?: string
    /**
     * 最小值
     */
    min?: number | string
    /**
     * 最大值
     */
    max?: number | string
    /**
     * 步长
     */
    step?: number | string
  }
  /**
   * 自定义提示内容
   */
  export type FormatTooltip = (params: { $slider: VxeSliderConstructor; value: number }) => string | number
  /**
   * 刻度标记配置项
   */
  export interface MarkItem {
    /**
     * 标记文字
     */
    label?: string | number
    /**
     * 标记样式
     */
    style?: Record<string, any>
  }
  /**
   * 刻度标记
   */
  export type Marks = Record<string | number, string | number | MarkItem>
}

export interface VxeSliderProps {
  /**
   * 尺寸大小
   */
  size?: VxeSliderPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxeSliderPropTypes.ModelValue
  /**
   * 权限码
   */
  permissionCode?: VxeSliderPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeSliderPropTypes.PermissionMethod
  /**
   * 双向绑定起始值
   */
  startValue?: VxeSliderPropTypes.StartValue
  /**
   * 双向绑定结束值
   */
  endValue?: VxeSliderPropTypes.EndValue
  /**
   * 最大值
   */
  max?: VxeSliderPropTypes.Max
  /**
   * 最小值
   */
  min?: VxeSliderPropTypes.Min
  /**
   * 使用垂直布局
   */
  vertical?: VxeSliderPropTypes.Vertical
  /**
   * 范围拖动
   */
  range?: VxeSliderPropTypes.Range
  /**
   * 状态颜色
   */
  status?: VxeSliderPropTypes.Status
  /**
   * 步长
   */
  step?: VxeSliderPropTypes.Step
  /**
   * 是否只读
   */
  readonly?: VxeSliderPropTypes.Readonly
  /**
   * 是否禁用
   */
  disabled?: VxeSliderPropTypes.Disabled
  /**
   * 是否实时更新
   */
  immediate?: VxeSliderPropTypes.Immediate
  /**
   * 是否在输入时显示工具提示
   */
  showTooltip?: VxeSliderPropTypes.ShowTooltip
  /**
   * tooltip 配置项
   */
  tooltipConfig?: VxeSliderPropTypes.TooltipConfig
  /**
   * 是否在滑块右侧显示输入框
   */
  showInput?: VxeSliderPropTypes.ShowInput
  /**
   * 输入框配置项
   */
  inputConfig?: VxeSliderPropTypes.InputConfig
  /**
   * 自定义提示内容
   */
  formatTooltip?: VxeSliderPropTypes.FormatTooltip
  /**
   * 刻度标记
   */
  marks?: VxeSliderPropTypes.Marks
}

export interface SliderPrivateComputed {}
export interface VxeSliderPrivateComputed extends SliderPrivateComputed {}

export interface SliderReactData {
  inputValues: number[]
}
export interface SliderInternalData {
  _isUp?: boolean
  isDragStatus: boolean
  isBtnActive: boolean
  currValue: number
  startValue: number
  endValue: number
}

export interface SliderMethods {}
export interface VxeSliderMethods extends SliderMethods {}

export interface SliderPrivateMethods {}
export interface VxeSliderPrivateMethods extends SliderPrivateMethods {}

export type VxeSliderEmits = ['update:modelValue', 'update:startValue', 'update:endValue', 'change', 'track-dragstart', 'track-dragover', 'track-dragend']

export namespace VxeSliderDefines {
  export interface SliderEventParams extends VxeComponentEventParams {
    $slider: VxeSliderConstructor
  }

  export interface ChangeEventParams extends SliderEventParams {
    startValue: number
    endValue: number
  }

  export interface TrackDragstartEventParams extends SliderEventParams {
    startValue: number
    endValue: number
  }
  export interface TrackDragoverEventParams extends TrackDragstartEventParams {}
  export interface TrackDragendEventParams extends TrackDragstartEventParams {}
}

export type VxeSliderEventProps = {
  'onUpdate:modelValue'?: VxeSliderEvents.UpdateModelValue
  onChange?: VxeSliderEvents.Change
  onTrackDragstart?: VxeSliderEvents.TrackDragstart
  onTrackDragover?: VxeSliderEvents.TrackDragover
  onTrackDragend?: VxeSliderEvents.TrackDragend
}

export interface VxeSliderListeners {
  'update:modelValue'?: VxeSliderEvents.UpdateModelValue
  /**
   * 值改变时触发该事件
   */
  change?: VxeSliderEvents.Change
  /**
   * 在拖拽开始时会触发该事件
   */
  trackDragstart?: VxeSliderEvents.TrackDragstart
  /**
   * 在拖拽过程中会触发该事件
   */
  trackDragover?: VxeSliderEvents.TrackDragover
  /**
   * 在拖拽结束时会触发该事件
   */
  trackDragend?: VxeSliderEvents.TrackDragend
}

export namespace VxeSliderEvents {
  export type UpdateModelValue = (modelValue: VxeSliderPropTypes.ModelValue) => void
  export type Change = (params: VxeSliderDefines.ChangeEventParams) => void
  export type TrackDragstart = (params: VxeSliderDefines.TrackDragstartEventParams) => void
  export type TrackDragover = (params: VxeSliderDefines.TrackDragoverEventParams) => void
  export type TrackDragend = (params: VxeSliderDefines.TrackDragendEventParams) => void
}

export namespace VxeSliderSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeSliderSlots {
  default?: (params: VxeSliderSlotTypes.DefaultSlotParams) => any
}

export const Slider: typeof VxeSlider
export default VxeSlider
