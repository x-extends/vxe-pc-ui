import { RenderFunction, SetupContext, Ref, ComputedRef } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams, VxeComponentSizeType, ValueOf, VxeComponentStatusType } from '@vxe-ui/core'
import { VxeRadioPropTypes } from './radio'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeRadioGroup: DefineVxeComponentApp<VxeRadioGroupProps, VxeRadioGroupEventProps, VxeRadioGroupSlots, VxeRadioGroupMethods>
export type VxeRadioGroupComponent = DefineVxeComponentOptions<VxeRadioGroupProps, VxeRadioGroupEventProps>

export type VxeRadioGroupInstance = DefineVxeComponentInstance<VxeRadioGroupProps, VxeRadioGroupConstructor>

export interface VxeRadioGroupConstructor extends VxeComponentBaseOptions, VxeRadioGroupMethods {
  name: string
  props: VxeRadioGroupProps
  context: SetupContext<VxeRadioGroupEmits>
  reactData: RadioGroupReactData
  getRefMaps(): RadioGroupPrivateRef
  getComputeMaps(): RadioGroupPrivateComputed
  renderVN: RenderFunction
}

export interface RadioGroupPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeRadioGroupPrivateRef extends RadioGroupPrivateRef {}

export namespace VxeRadioGroupPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * 按钮类型
   */
  export type Type = 'button' | 'default' | '' | null
  /**
   * 选项配置项
   */
  export interface Option {
    /**
     * v-model 绑定值
     */
    value?: VxeRadioPropTypes.CheckedValue
    label?: VxeRadioPropTypes.Content
    icon?: string
    title?: string

    [key: string]: any
  }
  /**
   * 选项列表
   */
  export type Options = Option[]
  /**
   * 选项属性参数配置
   */
  export type OptionProps = {
    /**
     * v-model 绑定值
     */
    value?: string
    label?: string
    icon?: string
    title?: string
    /**
     * 是否禁用
     */
    disabled?: string
  }
  /**
   * v-model 绑定值
   */
  export type ModelValue = any
  /**
   * 状态颜色
   */
  export type Status = VxeComponentStatusType
  /**
   * 严格模式，选中后不能取消
   */
  export type Strict = boolean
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
   * 是否只读
   */
  export type Readonly = boolean
  /**
   * 使用垂直布局
   */
  export type Vertical = boolean
  /**
   * 默认值配置项（当值为 null 或 undefined 时且首次初始化时自动触发默认值行为）
   */
  export interface DefaultConfig {
    /**
     * 默认选择模式，默认选中行为只会在初始化时触发一次
     */
    selectMode?: 'first' | 'last'
  }
}

export interface VxeRadioGroupProps {
  /**
   * 尺寸
   */
  size?: VxeRadioGroupPropTypes.Size
  /**
   * 按钮类型
   */
  type?: VxeRadioGroupPropTypes.Type
  /**
   * 选项列表
   */
  options?: VxeRadioGroupPropTypes.Options
  /**
   * 选项属性参数配置
   */
  optionProps?: VxeRadioGroupPropTypes.OptionProps
  /**
   * 状态颜色
   */
  status?: VxeRadioGroupPropTypes.Status
  /**
   * 严格模式，选中后不能取消
   */
  strict?: VxeRadioGroupPropTypes.Strict
  /**
   * v-model 绑定值
   */
  modelValue?: VxeRadioGroupPropTypes.ModelValue
  /**
   * 是否禁用
   */
  disabled?: VxeRadioGroupPropTypes.Disabled
  /**
   * 权限码
   */
  permissionCode?: VxeRadioGroupPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeRadioGroupPropTypes.PermissionMethod
  /**
   * 是否只读
   */
  readonly?: VxeRadioGroupPropTypes.Readonly
  /**
   * 使用垂直布局
   */
  vertical?: VxeRadioGroupPropTypes.Vertical
  /**
   * 默认值配置项（当值为 null 或 undefined 时且首次初始化时自动触发默认值行为）
   */
  defaultConfig?: VxeRadioGroupPropTypes.DefaultConfig
}

export interface RadioGroupPrivateComputed {
  computeIsDisabled: ComputedRef<boolean | undefined>
  computeIsReadonly: ComputedRef<boolean | undefined>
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

export type VxeRadioGroupEmits = ['update:modelValue', 'change', 'default-change']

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
  'onUpdate:modelValue'?: VxeRadioGroupEvents.UpdateModelValue
  onChange?: VxeRadioGroupEvents.Change
  onDefaultChange?: VxeRadioGroupEvents.DefaultChange
}

export interface VxeRadioGroupListeners {
  'update:modelValue'?: VxeRadioGroupEvents.UpdateModelValue
  /**
   * 在值发生改变时触发该事件
   */
  change?: VxeRadioGroupEvents.Change
  /**
   * 用于 default-config，当触发默认值改变时会触发该事件
   */
  defaultChange?: VxeRadioGroupEvents.DefaultChange
}

export namespace VxeRadioGroupEvents {
  export type UpdateModelValue = (modelValue: VxeRadioGroupPropTypes.ModelValue) => void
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
  /**
   * 自定义每一项的内容模板
   */
  option?: (params: VxeRadioGroupSlotTypes.OptionSlotParams) => any
}

export const RadioGroup: typeof VxeRadioGroup
export default VxeRadioGroup
