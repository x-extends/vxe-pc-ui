import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentEventParams, ValueOf, VxeComponentStatusType, VxeComponentSizeType } from '@vxe-ui/core'
import { DateDiffResult } from 'xe-utils'

/* eslint-disable @typescript-eslint/no-empty-interface,no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeCountdown: DefineVxeComponentApp<VxeCountdownProps, VxeCountdownEventProps, VxeCountdownSlots, VxeCountdownMethods>
export type VxeCountdownComponent = DefineVxeComponentOptions<VxeCountdownProps>

export type VxeCountdownInstance = DefineVxeComponentInstance<
  {
    reactData: CountdownReactData
  },
  VxeCountdownProps,
  VxeCountdownPrivateComputed,
  VxeCountdownMethods
>

export type VxeCountdownConstructor = VxeCountdownInstance

export interface CountdownPrivateRef {}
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
  value?: VxeCountdownPropTypes.ModelValue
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
  computeSize: VxeCountdownPropTypes.Size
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

export type VxeCountdownEmits = ['input', 'start', 'end']

export namespace VxeCountdownDefines {
  export interface CountdownEventParams extends VxeComponentEventParams {
    $countdown: VxeCountdownConstructor
  }
}

export type VxeCountdownEventProps = {}

export interface VxeCountdownListeners {}

export namespace VxeCountdownEvents {}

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
