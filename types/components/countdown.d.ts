import { RenderFunction, SetupContext, Ref, ComputedRef } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, ValueOf, VxeComponentStatusType, VxeComponentSizeType } from '@vxe-ui/core'
import { DateDiffResult } from 'xe-utils'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeCountdown: DefineVxeComponentApp<VxeCountdownProps, VxeCountdownEventProps, VxeCountdownSlots, VxeCountdownMethods>
export type VxeCountdownComponent = DefineVxeComponentOptions<VxeCountdownProps, VxeCountdownEventProps>

export type VxeCountdownInstance = DefineVxeComponentInstance<VxeCountdownProps, VxeCountdownConstructor>

export interface VxeCountdownConstructor extends VxeComponentBaseOptions, VxeCountdownMethods {
  props: VxeCountdownProps
  context: SetupContext<VxeCountdownEmits>
  reactData: CountdownReactData
  getRefMaps(): CountdownPrivateRef
  getComputeMaps(): CountdownPrivateComputed
  renderVN: RenderFunction
}

export interface CountdownPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeCountdownPrivateRef extends CountdownPrivateRef {}

export namespace VxeCountdownPropTypes {
  /**
   * v-model 绑定值
   */
  export type ModelValue = number | string
  /**
   * 显示格式
   */
  export type Format = string
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
  /**
   * 前缀配置项
   */
  export interface PrefixConfig {
    content?: string | number
    icon?: string
    status?: VxeComponentStatusType
  }
  /**
   * 后缀配置项
   */
  export interface SuffixConfig extends PrefixConfig {}
}

export interface VxeCountdownProps {
  /**
   * v-model 绑定值
   */
  modelValue?: VxeCountdownPropTypes.ModelValue
  /**
   * 显示格式
   */
  format?: VxeCountdownPropTypes.Format
  /**
   * 尺寸大小
   */
  size?: VxeCountdownPropTypes.Size
  /**
   * 前缀配置项
   */
  prefixConfig?: VxeCountdownPropTypes.PrefixConfig
  /**
   * 后缀配置项
   */
  suffixConfig?: VxeCountdownPropTypes.SuffixConfig
}

export interface CountdownPrivateComputed {
  computeSize: ComputedRef<VxeCountdownPropTypes.Size>
}
export interface VxeCountdownPrivateComputed extends CountdownPrivateComputed {}

export interface CountdownReactData {
  currNum: number
  secondNum: number
}

export interface CountdownInternalData {
  dnTimeout: number | undefined
}

export interface CountdownMethods {
  dispatchEvent(type: ValueOf<VxeCountdownEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeCountdownMethods extends CountdownMethods {}

export interface CountdownPrivateMethods {}
export interface VxeCountdownPrivateMethods extends CountdownPrivateMethods {}

export type VxeCountdownEmits = ['update:modelValue', 'start', 'end']

export namespace VxeCountdownDefines {
  export interface CountdownEventParams extends VxeComponentEventParams {
    $countdown: VxeCountdownConstructor
  }
  export interface StartEventParams extends CountdownEventParams {}
  export interface EndEventParams extends CountdownEventParams {}
}

export type VxeCountdownEventProps = {
  'onUpdate:modelValue'?: VxeCountdownEvents.UpdateModelValue
  onStart?: VxeCountdownEvents.Start
  onEnd?: VxeCountdownEvents.End
}

export interface VxeCountdownListeners {
  'update:modelValue'?: VxeCountdownEvents.UpdateModelValue
  /**
   * 在倒计时开始时触发该事件
   */
  start?: VxeCountdownEvents.Start
  /**
   * 在倒计时结束时触发该事件
   */
  end?: VxeCountdownEvents.End
}

export namespace VxeCountdownEvents {
  export type UpdateModelValue = (modelValue: VxeCountdownPropTypes.ModelValue) => void
  export type Start = (params: VxeCountdownDefines.StartEventParams) => void
  export type End = (params: VxeCountdownDefines.EndEventParams) => void
}

export namespace VxeCountdownSlotTypes {
  export interface DefaultSlotParams {
    diffConf: DateDiffResult
    currentValue: number
  }

  export interface PrefixSlotParams {
    diffConf: DateDiffResult
    currentValue: number
  }
  export interface SuffixSlotParams extends PrefixSlotParams {}
}

export interface VxeCountdownSlots {
  /**
   * 自定义内容插槽
   */
  default?: (params: VxeCountdownSlotTypes.DefaultSlotParams) => any
  prefix?: (params: VxeCountdownSlotTypes.PrefixSlotParams) => any
  suffix?: (params: VxeCountdownSlotTypes.SuffixSlotParams) => any
}

export const Countdown: typeof VxeCountdown
export default VxeCountdown
