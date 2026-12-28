import { VxeComponentPermissionMethod, VxeComponentPermissionCodeType, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentEventParams, ValueOf, VxeComponentStatusType, VxeComponentSizeType } from '@vxe-ui/core'

/* eslint-disable @typescript-eslint/no-empty-interface,no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeSegmented: DefineVxeComponentApp<VxeSegmentedProps, VxeSegmentedEventProps, VxeSegmentedSlots, VxeSegmentedMethods>
export type VxeSegmentedComponent = DefineVxeComponentOptions<VxeSegmentedProps>

export type VxeSegmentedInstance = DefineVxeComponentInstance<
  {
    reactData: SegmentedReactData
  },
  VxeSegmentedProps,
  VxeSegmentedPrivateComputed,
  VxeSegmentedMethods
>

export type VxeSegmentedConstructor = VxeSegmentedInstance

export interface SegmentedPrivateRef {}
export interface VxeSegmentedPrivateRef extends SegmentedPrivateRef {}

export namespace VxeSegmentedPropTypes {
  /**
   * v-model 绑定值
   */
  export type ModelValue = undefined | null | string | number
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * 渲染类型
   */
  export type Type = null | '' | 'default' | 'round' | 'inside'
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
   * 原生 name 属性
   */
  export type Name = string
  /**
   * 宽度
   */
  export type Width = string | number
  /**
   * 高度
   */
  export type Height = string | number
  /**
   * 状态颜色
   */
  export type Status = VxeComponentStatusType
  /**
   * 选项配置项
   */
  export interface Option {
    /**
     * v-model 绑定值
     */
    value: string | number
    label: string | number
    /**
     * 是否禁用
     */
    disabled?: boolean
    /**
     * 宽度
     */
    width?: string | number
    icon?: string
    [key: string]: any
  }
  /**
   * 配置列表
   */
  export type Options = Option[]
  /**
   * 选项配置
   */
  export interface OptionConfig {
    /**
     * 宽度
     */
    width?: string | number
  }
}

export interface VxeSegmentedProps {
  /**
   * 权限码
   */
  permissionCode?: VxeSegmentedPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeSegmentedPropTypes.PermissionMethod
  /**
   * v-model 绑定值
   */
  value?: VxeSegmentedPropTypes.ModelValue
  /**
   * 尺寸
   */
  size?: VxeSegmentedPropTypes.Size
  /**
   * 渲染类型
   */
  type?: VxeSegmentedPropTypes.Type
  /**
   * 是否禁用
   */
  disabled?: VxeSegmentedPropTypes.Disabled
  /**
   * 原生 name 属性
   */
  name?: VxeSegmentedPropTypes.Name
  /**
   * 宽度
   */
  width?: VxeSegmentedPropTypes.Width
  /**
   * 高度
   */
  height?: VxeSegmentedPropTypes.Height
  /**
   * 状态颜色
   */
  status?: VxeSegmentedPropTypes.Status
  /**
   * 配置列表
   */
  options?: VxeSegmentedPropTypes.Options
  /**
   * 选项配置
   */
  optionConfig?: VxeSegmentedPropTypes.OptionConfig
}

export interface SegmentedPrivateComputed {}
export interface VxeSegmentedPrivateComputed extends SegmentedPrivateComputed {}

export interface SegmentedReactData {
  groupName: string
  selectStyle: {
    display: string
    left: string
    width: string
  }
}

export interface SegmentedMethods {
  dispatchEvent(type: ValueOf<VxeSegmentedEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeSegmentedMethods extends SegmentedMethods {}

export interface SegmentedPrivateMethods {}
export interface VxeSegmentedPrivateMethods extends SegmentedPrivateMethods {}

export type VxeSegmentedEmits = ['change']

export namespace VxeSegmentedDefines {
  export interface SegmentedEventParams extends VxeComponentEventParams {
    $segmented: VxeSegmentedConstructor
  }

  export interface ChangeEventParams extends SegmentedEventParams {
    value: any
  }
}

export type VxeSegmentedEventProps = {
  onInput?: VxeSegmentedEvents.UpdateModelValue
  onModelValue?: VxeSegmentedEvents.UpdateModelValue
  onChange?: VxeSegmentedEvents.Change
}

export interface VxeSegmentedListeners {
  input?: VxeSegmentedEvents.UpdateModelValue
  modelValue?: VxeSegmentedEvents.UpdateModelValue
  /**
   * 值改变时触发该事件
   */
  change?: VxeSegmentedEvents.Change
}

export namespace VxeSegmentedEvents {
  export type UpdateModelValue = (modelValue: VxeSegmentedPropTypes.ModelValue) => void
  export type Change = (params: VxeSegmentedDefines.ChangeEventParams) => void
}

export namespace VxeSegmentedSlotTypes {
  export interface DefaultSlotParams {
    option: VxeSegmentedPropTypes.Option
  }
}

export interface VxeSegmentedSlots {
  /**
   * 显示的内容
   */
  default?: (params: VxeSegmentedSlotTypes.DefaultSlotParams) => any
}

export const Segmented: typeof VxeSegmented
export default VxeSegmented
