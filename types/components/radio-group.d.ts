import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentEventParams, VxeComponentSizeType, ValueOf, VxeComponentStatusType } from '@vxe-ui/core'
import { VxeRadioPropTypes } from './radio'

/* eslint-disable @typescript-eslint/no-empty-interface,no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeRadioGroup: DefineVxeComponentApp<VxeRadioGroupProps, VxeRadioGroupEventProps, VxeRadioGroupSlots, VxeRadioGroupMethods>
export type VxeRadioGroupComponent = DefineVxeComponentOptions<VxeRadioGroupProps>

export type VxeRadioGroupInstance = DefineVxeComponentInstance<
  {
    name: string
    reactData: RadioGroupReactData
  },
  VxeRadioGroupProps,
  VxeRadioGroupPrivateComputed,
  VxeRadioGroupMethods
>

export type VxeRadioGroupConstructor = VxeRadioGroupInstance

export interface RadioGroupPrivateRef {}
export interface VxeRadioGroupPrivateRef extends RadioGroupPrivateRef {}

export namespace VxeRadioGroupPropTypes {
  export type Size = VxeComponentSizeType
  export type Type = 'button' | 'default' | '' | null
  export interface Option {
    value?: VxeRadioPropTypes.CheckedValue
    label?: VxeRadioPropTypes.Content
    icon?: string
    title?: string

    [key: string]: any
  }
  export type Options = Option[]
  export type OptionProps = {
    value?: string
    label?: string
    icon?: string
    title?: string
    disabled?: string
  }
  export type ModelValue = any
  export type Status = VxeComponentStatusType
  export type Strict = boolean
  export type Disabled = boolean
  export type Readonly = boolean
  export type Vertical = boolean
  export interface DefaultConfig {
    /**
     * 默认选择模式，默认选中行为只会在初始化时触发一次
     */
    selectMode?: 'first' | 'last'
  }
}

export interface VxeRadioGroupProps {
  size?: VxeRadioGroupPropTypes.Size
  type?: VxeRadioGroupPropTypes.Type
  options?: VxeRadioGroupPropTypes.Options
  optionProps?: VxeRadioGroupPropTypes.OptionProps
  status?: VxeRadioGroupPropTypes.Status
  /**
   * 严格模式，不允许取消
   */
  strict?: VxeRadioGroupPropTypes.Strict
  value?: VxeRadioGroupPropTypes.ModelValue
  disabled?: VxeRadioGroupPropTypes.Disabled
  readonly?: VxeRadioGroupPropTypes.Readonly
  vertical?: VxeRadioGroupPropTypes.Vertical
  defaultConfig?: VxeRadioGroupPropTypes.DefaultConfig
}

export interface RadioGroupPrivateComputed {
  computeIsDisabled: boolean | undefined
  computeIsReadonly: boolean | undefined
}
export interface VxeRadioGroupPrivateComputed extends RadioGroupPrivateComputed {}

export interface RadioGroupReactData {}
export interface RadioGroupInternalData {
  isLoaded?: boolean
}

export interface RadioGroupMethods {
  dispatchEvent(type: ValueOf<VxeRadioGroupEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeRadioGroupMethods extends RadioGroupMethods {}

export interface RadioGroupPrivateMethods {
  handleChecked(
    params: {
      checkedValue: VxeRadioPropTypes.CheckedValue
      checkedLabel: VxeRadioPropTypes.Content | undefined

      /**
       * @deprecated
       */
      label: any
    },
    evnt: Event
  ): void
}
export interface VxeRadioGroupPrivateMethods extends RadioGroupPrivateMethods {}

export type VxeRadioGroupEmits = ['input', 'model-value', 'modelValue', 'change', 'default-change']

export namespace VxeRadioGroupDefines {
  interface RadioGroupEventParams extends VxeComponentEventParams {
    $radioGroup: VxeRadioGroupConstructor
  }

  export interface ChangeParams {
    value: any
    label: any
  }
  export interface ChangeEventParams extends RadioGroupEventParams, ChangeParams {}

  export interface DefaultChangeEventParams {
    value: any
  }
}

export type VxeRadioGroupEventProps = {
  onChange?: VxeRadioGroupEvents.Change
  onDefaultChange?: VxeRadioGroupEvents.DefaultChange
}

export interface VxeRadioGroupListeners {
  change?: VxeRadioGroupEvents.Change
  defaultChange?: VxeRadioGroupEvents.DefaultChange
}

export namespace VxeRadioGroupEvents {
  export type Change = (params: VxeRadioGroupDefines.ChangeEventParams) => void
  export type DefaultChange = (params: VxeRadioGroupDefines.DefaultChangeEventParams) => void
}

export namespace VxeRadioGroupSlotTypes {
  export interface DefaultSlotParams {}
  export interface OptionSlotParams {
    option: VxeRadioGroupPropTypes.Option
    options: VxeRadioGroupPropTypes.Options
  }
}

export interface VxeRadioGroupSlots {
  default?: (params: VxeRadioGroupSlotTypes.DefaultSlotParams) => any
  option?: (params: VxeRadioGroupSlotTypes.OptionSlotParams) => any
}

export const RadioGroup: typeof VxeRadioGroup
export default VxeRadioGroup
