import { RenderFunction, SetupContext, Ref, ComputedRef } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams, VxeComponentSizeType, ValueOf, VxeComponentStatusType } from '@vxe-ui/core'
import { VxeCheckboxPropTypes } from './checkbox'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeCheckboxGroup: DefineVxeComponentApp<VxeCheckboxGroupProps, VxeCheckboxGroupEventProps, VxeCheckboxGroupSlots, VxeCheckboxGroupMethods>
export type VxeCheckboxGroupComponent = DefineVxeComponentOptions<VxeCheckboxGroupProps, VxeCheckboxGroupEventProps>

export type VxeCheckboxGroupInstance = DefineVxeComponentInstance<VxeCheckboxGroupProps, VxeCheckboxGroupConstructor>

export interface VxeCheckboxGroupConstructor extends VxeComponentBaseOptions, VxeCheckboxGroupMethods {
  props: VxeCheckboxGroupProps
  context: SetupContext<VxeCheckboxGroupEmits>
  reactData: CheckboxGroupReactData
  getRefMaps(): CheckboxGroupPrivateRef
  getComputeMaps(): CheckboxGroupPrivateComputed
  renderVN: RenderFunction
}

export interface CheckboxGroupPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeCheckboxGroupPrivateRef extends CheckboxGroupPrivateRef {}

export namespace VxeCheckboxGroupPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * v-model 绑定值
   */
  export type ModelValue = any[] | null
  /**
   * 选项配置项
   */
  export type Option = {
    /**
     * v-model 绑定值
     */
    value?: VxeCheckboxPropTypes.Label
    label?: VxeCheckboxPropTypes.Content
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
   * 状态颜色
   */
  export type Status = VxeComponentStatusType
  /**
   * 限制最大可选数量，默认无限制
   */
  export type Max = string | number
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
   * 渲染类型
   */
  export type Type = 'button' | 'default' | '' | null
  /**
   * 默认值配置项（当值为 null 或 undefined 时且首次初始化时自动触发默认值行为）
   */
  export interface DefaultConfig {
    /**
     * 默认选择模式，默认选中行为只会在初始化时触发一次
     */
    selectMode?: 'all' | 'first' | 'last'
  }
}

export type VxeCheckboxGroupProps = {
  /**
   * 尺寸
   */
  size?: VxeCheckboxGroupPropTypes.Size
  /**
   * 选项列表
   */
  options?: VxeCheckboxGroupPropTypes.Options
  /**
   * 选项属性参数配置
   */
  optionProps?: VxeCheckboxGroupPropTypes.OptionProps
  /**
   * v-model 绑定值
   */
  modelValue?: VxeCheckboxGroupPropTypes.ModelValue
  /**
   * 限制最大可选数量，默认无限制
   */
  max?: VxeCheckboxGroupPropTypes.Max
  /**
   * 状态颜色
   */
  status?: VxeCheckboxGroupPropTypes.Status
  /**
   * 是否禁用
   */
  disabled?: VxeCheckboxGroupPropTypes.Disabled
  /**
   * 权限码
   */
  permissionCode?: VxeCheckboxGroupPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeCheckboxGroupPropTypes.PermissionMethod
  /**
   * 是否只读
   */
  readonly?: VxeCheckboxGroupPropTypes.Readonly
  /**
   * 使用垂直布局
   */
  vertical?: VxeCheckboxGroupPropTypes.Vertical
  /**
   * 渲染类型
   */
  type?: VxeCheckboxGroupPropTypes.Type
  /**
   * 默认值配置项（当值为 null 或 undefined 时且首次初始化时自动触发默认值行为）
   */
  defaultConfig?: VxeCheckboxGroupPropTypes.DefaultConfig
}

export interface CheckboxGroupPrivateComputed {
  computeIsMaximize: ComputedRef<boolean>
  computeIsDisabled: ComputedRef<boolean | undefined>
  computeIsReadonly: ComputedRef<boolean | undefined>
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

export type VxeCheckboxGroupEmits = ['update:modelValue', 'change', 'default-change']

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
  'onUpdate:modelValue'?: VxeCheckboxGroupEvents.UpdateModelValue
  onChange?: VxeCheckboxGroupEvents.Change
  onDefaultChange?: VxeCheckboxGroupEvents.DefaultChange
}

export interface VxeCheckboxGroupListeners {
  'update:modelValue'?: VxeCheckboxGroupEvents.UpdateModelValue
  /**
   * 在值发生改变时触发该事件
   */
  change?: VxeCheckboxGroupEvents.Change
  /**
   * 用于 default-config，当触发默认值改变时会触发该事件
   */
  defaultChange?: VxeCheckboxGroupEvents.DefaultChange
}

export namespace VxeCheckboxGroupEvents {
  export type UpdateModelValue = (modelValue: VxeCheckboxGroupPropTypes.ModelValue) => void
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
  /**
   * 自定义每一项的内容模板
   */
  option?: (params: VxeCheckboxGroupSlotTypes.OptionSlotParams) => any
}

export const CheckboxGroup: typeof VxeCheckboxGroup
export default VxeCheckboxGroup
