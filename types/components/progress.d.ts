import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentStatusType, VxeComponentEventParams, ValueOf, VxeComponentSizeType } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeProgress: DefineVxeComponentApp<VxeProgressProps, VxeProgressEventProps, VxeProgressSlots, VxeProgressMethods>
export type VxeProgressComponent = DefineVxeComponentOptions<VxeProgressProps, VxeProgressEventProps>

export type VxeProgressInstance = DefineVxeComponentInstance<VxeProgressProps, VxeProgressConstructor>

export interface VxeProgressConstructor extends VxeComponentBaseOptions, VxeProgressMethods {
  props: VxeProgressProps
  context: SetupContext<VxeProgressEmits>
  reactData: ProgressReactData
  getRefMaps(): ProgressPrivateRef
  getComputeMaps(): ProgressPrivateComputed
  renderVN: RenderFunction
}

export interface ProgressPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeProgressPrivateRef extends ProgressPrivateRef {}

export namespace VxeProgressPropTypes {
  /**
   * 进度值
   */
  export type ModelValue = number | string | null
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
  /**
   * 进度条类型
   */
  export type Type = 'line' | 'circle' | 'dashboard'
  /**
   * 状态颜色
   */
  export type Status = VxeComponentStatusType
  /**
   * 是否显示进度文本
   */
  export type ShowText = boolean
  /**
   * 进度文本是否显示在进度条内
   */
  export type TextInside = boolean
  /**
   * 自定义进度文本内容
   */
  export type FormatMethod = (params: { $progress: VxeProgressConstructor; percentage: number; status?: VxeComponentStatusType }) => string | number
  /**
   * 是否垂直布局
   */
  export type Vertical = boolean
  /**
   * 进度条线宽
   */
  export type StrokeWidth = number | string
  /**
   * 进度条宽度
   */
  export type Width = number | string
  /**
   * 进度条高度
   */
  export type Height = number | string
  /**
   * 进度条颜色
   */
  export type Color = string
  /**
   * 进度条轨道颜色
   */
  export type RailColor = string
  /**
   * 是否显示条纹
   */
  export type Striped = boolean
  /**
   * 是否显示动态条纹
   */
  export type Animated = boolean
  /**
   * 是否处于不确定进度状态
   */
  export type Indeterminate = boolean
}

export interface VxeProgressProps {
  /**
   * 进度值
   */
  modelValue?: VxeProgressPropTypes.ModelValue
  /**
   * 尺寸大小
   */
  size?: VxeProgressPropTypes.Size
  /**
   * 进度条类型
   */
  type?: VxeProgressPropTypes.Type
  /**
   * 状态颜色
   */
  status?: VxeProgressPropTypes.Status
  /**
   * 是否显示进度文本
   */
  showText?: VxeProgressPropTypes.ShowText
  /**
   * 进度文本是否显示在进度条内
   */
  textInside?: VxeProgressPropTypes.TextInside
  /**
   * 自定义进度文本内容
   */
  formatMethod?: VxeProgressPropTypes.FormatMethod
  /**
   * 是否垂直布局
   */
  vertical?: VxeProgressPropTypes.Vertical
  /**
   * 进度条线宽
   */
  strokeWidth?: VxeProgressPropTypes.StrokeWidth
  /**
   * 进度条宽度
   */
  width?: VxeProgressPropTypes.Width
  /**
   * 进度条高度
   */
  height?: VxeProgressPropTypes.Height
  /**
   * 进度条颜色
   */
  color?: VxeProgressPropTypes.Color
  /**
   * 进度条轨道颜色
   */
  railColor?: VxeProgressPropTypes.RailColor
  /**
   * 是否显示条纹
   */
  striped?: VxeProgressPropTypes.Striped
  /**
   * 是否显示动态条纹
   */
  animated?: VxeProgressPropTypes.Animated
  /**
   * 是否处于不确定进度状态
   */
  indeterminate?: VxeProgressPropTypes.Indeterminate
}

export interface ProgressPrivateComputed {}
export interface VxeProgressPrivateComputed extends ProgressPrivateComputed {}

export interface ProgressReactData {}

export interface ProgressMethods {
  dispatchEvent(type: ValueOf<VxeProgressEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeProgressMethods extends ProgressMethods {}

export interface ProgressPrivateMethods {}
export interface VxeProgressPrivateMethods extends ProgressPrivateMethods {}

export type VxeProgressEmits = ['click']

export namespace VxeProgressDefines {
  export interface ProgressEventParams extends VxeComponentEventParams {
    $progress: VxeProgressConstructor
  }

  export interface ClickEventParams extends ProgressEventParams {
    percentage: number
  }
}

export type VxeProgressEventProps = {
  onClick?: VxeProgressEvents.Click
}

export interface VxeProgressListeners {
  /**
   * 点击时触发该事件
   */
  click?: VxeProgressEvents.Click
}

export namespace VxeProgressEvents {
  export type Click = (params: VxeProgressDefines.ClickEventParams) => void
}

export namespace VxeProgressSlotTypes {
  export interface DefaultSlotParams {
    percentage: number
    status?: VxeComponentStatusType
  }
}

export interface VxeProgressSlots {
  /**
   * 自定义显示内容
   */
  default?: (params: VxeProgressSlotTypes.DefaultSlotParams) => any
}

export const Progress: typeof VxeProgress
export default VxeProgress
