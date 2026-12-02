import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentEventParams, VxeComponentSizeType, ValueOf, VxeComponentStatusType } from '@vxe-ui/core'
import { VxeCheckboxPropTypes } from './checkbox'

/* eslint-disable @typescript-eslint/no-empty-interface,no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeCheckboxGroup: DefineVxeComponentApp<VxeCheckboxGroupProps, VxeCheckboxGroupEventProps, VxeCheckboxGroupSlots, VxeCheckboxGroupMethods>
export type VxeCheckboxGroupComponent = DefineVxeComponentOptions<VxeCheckboxGroupProps>

export type VxeCheckboxGroupInstance = DefineVxeComponentInstance<
  {
    reactData: CheckboxGroupReactData
  },
  VxeCheckboxGroupProps,
  VxeCheckboxGroupPrivateComputed,
  VxeCheckboxGroupMethods
>

export type VxeCheckboxGroupConstructor = VxeCheckboxGroupInstance

export interface CheckboxGroupPrivateRef {}
export interface VxeCheckboxGroupPrivateRef extends CheckboxGroupPrivateRef {}

export namespace VxeCheckboxGroupPropTypes {
  export type Size = VxeComponentSizeType
  export type ModelValue = any[] | null
  export type Option = {
    value?: VxeCheckboxPropTypes.Label
    label?: VxeCheckboxPropTypes.Content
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
  export type Status = VxeComponentStatusType
  export type Max = string | number
  export type Disabled = boolean
  export type Readonly = boolean
  export type Vertical = boolean
  export type Type = 'button' | 'default' | '' | null
  export interface DefaultConfig {
    /**
     * 默认选择模式，默认选中行为只会在初始化时触发一次
     */
    selectMode?: 'all' | 'first' | 'last'
  }
}

export interface VxeCheckboxGroupProps {
  size?: VxeCheckboxGroupPropTypes.Size
  options?: VxeCheckboxGroupPropTypes.Options
  optionProps?: VxeCheckboxGroupPropTypes.OptionProps
  /**
   * 绑定值
   */
  value?: VxeCheckboxGroupPropTypes.ModelValue
  max?: VxeCheckboxGroupPropTypes.Max
  status?: VxeCheckboxGroupPropTypes.Status
  /**
   * 是否禁用
   */
  disabled?: VxeCheckboxGroupPropTypes.Disabled
  readonly?: VxeCheckboxGroupPropTypes.Readonly
  vertical?: VxeCheckboxGroupPropTypes.Vertical
  type?: VxeCheckboxGroupPropTypes.Type
  defaultConfig?: VxeCheckboxGroupPropTypes.DefaultConfig
}

export interface CheckboxGroupPrivateComputed {
  computeIsMaximize: boolean
  computeIsDisabled: boolean | undefined
  computeIsReadonly: boolean | undefined
}
export interface VxeCheckboxGroupPrivateComputed extends CheckboxGroupPrivateComputed {}

export interface CheckboxGroupReactData {}
export interface CheckboxGroupInternalData {
  isLoaded?: boolean
}

export interface CheckboxGroupMethods {
  dispatchEvent(type: ValueOf<VxeCheckboxGroupEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeCheckboxGroupMethods extends CheckboxGroupMethods {}

export interface CheckboxGroupPrivateMethods {
  handleChecked(
    params: {
      checked: boolean
      value: VxeCheckboxPropTypes.ModelValue
      label: VxeCheckboxPropTypes.ModelValue
    },
    evnt: Event
  ): void
}
export interface VxeCheckboxGroupPrivateMethods extends CheckboxGroupPrivateMethods {}

export type VxeCheckboxGroupEmits = ['input', 'model-value', 'modelValue', 'change', 'default-change']

export namespace VxeCheckboxGroupDefines {
  export interface CheckboxGroupEventParams extends VxeComponentEventParams {
    $checkboxGroup: VxeCheckboxGroupConstructor
  }

  export interface ChangeParams {
    value: any[]
    checklist: any[]
  }
  export interface ChangeEventParams extends CheckboxGroupEventParams, ChangeParams {}

  export interface DefaultChangeEventParams {
    value: any[]
  }
}

export type VxeCheckboxGroupEventProps = {
  onChange?: VxeCheckboxGroupEvents.Change
  onDefaultChange?: VxeCheckboxGroupEvents.DefaultChange
}

export interface VxeCheckboxGroupListeners {
  change?: VxeCheckboxGroupEvents.Change
  defaultChange?: VxeCheckboxGroupEvents.DefaultChange
}

export namespace VxeCheckboxGroupEvents {
  export type Change = (params: VxeCheckboxGroupDefines.ChangeEventParams) => void
  export type DefaultChange = (params: VxeCheckboxGroupDefines.DefaultChangeEventParams) => void
}

export namespace VxeCheckboxGroupSlotTypes {
  export interface DefaultSlotParams {}
  export interface OptionSlotParams {
    option: VxeCheckboxGroupPropTypes.Option
    options: VxeCheckboxGroupPropTypes.Options
  }
}

export interface VxeCheckboxGroupSlots {
  default?: (params: VxeCheckboxGroupSlotTypes.DefaultSlotParams) => any
  option?: (params: VxeCheckboxGroupSlotTypes.OptionSlotParams) => any
}

export const CheckboxGroup: typeof VxeCheckboxGroup
export default VxeCheckboxGroup
