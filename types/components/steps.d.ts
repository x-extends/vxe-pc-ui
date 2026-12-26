import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, ValueOf, DefineVxeComponentInstance, VxeComponentSizeType, VxeComponentBaseOptions, VxeComponentEventParams } from '@vxe-ui/core'
import { VxeStepItemPropTypes } from './step-item'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeSteps: DefineVxeComponentApp<VxeStepsProps, VxeStepsEventProps, VxeStepsSlots, VxeStepsMethods>
export type VxeStepsComponent = DefineVxeComponentOptions<VxeStepsProps, VxeStepsEventProps>

export type VxeStepsInstance = DefineVxeComponentInstance<VxeStepsProps, VxeStepsConstructor>

export interface VxeStepsConstructor extends VxeComponentBaseOptions, VxeStepsMethods {
  props: VxeStepsProps
  context: SetupContext<VxeStepsEmits>
  reactData: StepsReactData
  internalData: StepsInternalData
  getRefMaps(): StepsPrivateRef
  getComputeMaps(): StepsPrivateComputed
  renderVN: RenderFunction
}

export interface StepsPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeStepsPrivateRef extends StepsPrivateRef {}

export namespace VxeStepsPropTypes {
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
  /**
   * v-model 绑定值
   */
  export type ModelValue = string | number | null
  /**
   * 渲染类型
   */
  export type Type = '' | 'simple' | string
  /**
   * 是否垂直布局
   */
  export type Vertical = boolean
  /**
   * 选项属性参数配置
   */
  export interface OptionProps {
    title?: string
    content?: string
    status?: string
  }
  type Option = Record<string, any>
  /**
   * 配置列表
   */
  export type Options = Option[]

  /**
   * 分隔符
   */
  export type Separator = string | number
  /**
   * 是否显示步骤序号
   */
  export type ShowNumber = boolean
  /**
   * 是否显示状态图标
   */
  export type ShowIcon = boolean
}

export interface VxeStepsProps {
  /**
   * 尺寸大小
   */
  size?: VxeStepsPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxeStepsPropTypes.ModelValue
  /**
   * 配置列表
   */
  options?: VxeStepsPropTypes.Options
  /**
   * 渲染类型
   */
  type?: VxeStepsPropTypes.Type
  /**
   * 是否垂直布局
   */
  vertical?: VxeStepsPropTypes.Vertical
  /**
   * 选项属性参数配置
   */
  optionProps?: VxeStepsPropTypes.OptionProps
  /**
   * 分隔符
   */
  separator?: VxeStepsPropTypes.Separator
  /**
   * 是否显示步骤序号
   */
  showNumber?: VxeStepsPropTypes.ShowNumber
  /**
   * 是否显示状态图标
   */
  showIcon?: VxeStepsPropTypes.ShowIcon
}

export interface StepsPrivateComputed {}
export interface VxeStepsPrivateComputed extends StepsPrivateComputed {}

export interface StepsReactData {
  itemList: any[]
  staticItems: VxeStepsDefines.ItemInfo[]
  isOptConf: boolean
}
export interface StepsInternalData {
  fullData: any[]
}

export interface StepsMethods {
  dispatchEvent(type: ValueOf<VxeStepsEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeStepsMethods extends StepsMethods {}

export interface StepsPrivateMethods {}
export interface VxeStepsPrivateMethods extends StepsPrivateMethods {}

export type VxeStepsEmits = [
  'update:modelValue'
]

export namespace VxeStepsDefines {
  export interface ItemInfo {
    id: string
    title?: string | number
    content?: string | number
    status?: VxeStepItemPropTypes.Status
    [key: string]: any
  }

  export interface StepsEventParams extends VxeComponentEventParams {
    $steps: VxeStepsConstructor
  }
}

export type VxeStepsEventProps = {}

export interface VxeStepsListeners {}

export namespace VxeStepsEvents {}

export namespace VxeStepsSlotTypes {
  export interface TitleSlotParams {
    item: any
  }
  export interface ContentSlotParams {
    item: any
  }
  export interface SeparatorSlotParams {}
}

export interface VxeStepsSlots {
  default?: (params: Record<string, any>) => any
  /**
   * 自定义标题插槽模板
   */
  title?: (params: VxeStepsSlotTypes.TitleSlotParams) => any
  /**
   * 自定义内容插槽模板
   */
  content?: (params: VxeStepsSlotTypes.ContentSlotParams) => any
  /**
   * 自定义分隔符插槽模板
   */
  separator?: (params: VxeStepsSlotTypes.SeparatorSlotParams) => any
}

export const Steps: typeof VxeSteps
export default VxeSteps
