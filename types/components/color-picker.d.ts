import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams, VxeComponentSizeType, VxeComponentStyleType } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeColorPicker: DefineVxeComponentApp<VxeColorPickerProps, VxeColorPickerEventProps, VxeColorPickerSlots, VxeColorPickerMethods>
export type VxeColorPickerComponent = DefineVxeComponentOptions<VxeColorPickerProps, VxeColorPickerEventProps>

export type VxeColorPickerInstance = DefineVxeComponentInstance<VxeColorPickerProps, VxeColorPickerConstructor>

export interface VxeColorPickerConstructor extends VxeComponentBaseOptions, VxeColorPickerMethods {
  props: VxeColorPickerProps
  context: SetupContext<VxeColorPickerEmits>
  reactData: ColorPickerReactData
  getRefMaps(): ColorPickerPrivateRef
  getComputeMaps(): ColorPickerPrivateComputed
  renderVN: RenderFunction
}

export interface ColorPickerPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeColorPickerPrivateRef extends ColorPickerPrivateRef {}

export namespace VxeColorPickerPropTypes {
  /**
   * v-model 绑定值
   */
  export type ModelValue = string | null
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
  /**
   * 颜色类型，支持 hex 和 rgb
   */
  export type Type = 'rgb' | 'hex'
  /**
   * 给展示选择器附加 className
   */
  export type ClassName = string | ((params: { $colorPicker: VxeColorPickerConstructor }) => string)
  /**
   * 请使用 popup-config.className
   */
  export type PopupClassName = string | ((params: { $colorPicker: VxeColorPickerConstructor }) => string)
  /**
   * 宽度
   */
  export type Width = string | number
  /**
   * 颜色列表
   */
  export type Colors =
    | string[]
    | {
        label?: string
        /**
         * v-model 绑定值
         */
        value: string
      }[]
  /**
   * 是否显示透明度设置面板
   */
  export type ShowAlpha = boolean
  /**
   * 显示取色器
   */
  export type ShowEyeDropper = boolean
  /**
   * 是否显示取色器面板
   */
  export type ShowColorExtractor = boolean
  /**
   * 是否显示快捷选择颜色面板
   */
  export type ShowQuick = boolean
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
   * 当值为空时，显示的占位符
   */
  export type Placeholder = string
  /**
   * 是否允许点击当前颜色按钮，自动将色值复制到剪贴板
   */
  export type ClickToCopy = boolean
  /**
   * 当有值时，是否在右侧显示清除按钮
   */
  export type Clearable = boolean
  /**
   * 默认值
   */
  export type DefaultColor = string
  /**
   * 请使用 popup-config.placement
   */
  export type Placement = 'top' | 'bottom' | '' | null
  /**
   * 请使用 popup-config.transfer
   */
  export type Transfer = boolean

  /**
   * 下拉面板配置项
   */
  export interface PopupConfig {
    /**
     * 请使用 popup-config.placement
     */
    placement?: 'top' | 'bottom' | '' | null
    /**
     * 默认显示下拉面板的方向
     */
    defaultPlacement?: 'top' | 'bottom' | '' | null
    /**
     * 触发方式
     */
    trigger?: 'default' | 'icon' | 'manual' | '' | null
    /**
     * 请使用 popup-config.transfer
     */
    transfer?: boolean
    /**
     * 挂载到指定元素下
     */
    appendTo?: string | HTMLElement | ((params: {}) => string | HTMLElement)
    /**
     * 宽度
     */
    width?: number | string
    /**
     * 高度
     */
    height?: number | string
    /**
     * 请使用 popup-config.placement
     */
    zIndex?: number | string
    /**
     * 弹框容器附加 className
     */
    className?: string | ((params: { $colorPicker: VxeColorPickerConstructor }) => string)
  }
}

export interface VxeColorPickerProps {
  /**
   * v-model 绑定值
   */
  modelValue?: VxeColorPickerPropTypes.ModelValue
  /**
   * 权限码
   */
  permissionCode?: VxeColorPickerPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeColorPickerPropTypes.PermissionMethod
  /**
   * 尺寸大小
   */
  size?: VxeColorPickerPropTypes.Size
  /**
   * 颜色类型，支持 hex 和 rgb
   */
  type?: VxeColorPickerPropTypes.Type
  /**
   * 给展示选择器附加 className
   */
  className?: VxeColorPickerPropTypes.ClassName
  /**
   * 请使用 popup-config.className
   */
  popupClassName?: VxeColorPickerPropTypes.PopupClassName
  /**
   * 宽度
   */
  width?: VxeColorPickerPropTypes.Width
  /**
   * 颜色列表
   */
  colors?: VxeColorPickerPropTypes.Colors
  /**
   * 是否显示透明度设置面板
   */
  showAlpha?: VxeColorPickerPropTypes.ShowAlpha
  /**
   * 显示取色器
   */
  showEyeDropper?: VxeColorPickerPropTypes.ShowEyeDropper
  /**
   * 是否显示取色器面板
   */
  showColorExtractor?: VxeColorPickerPropTypes.ShowColorExtractor
  /**
   * 是否显示快捷选择颜色面板
   */
  showQuick?: VxeColorPickerPropTypes.ShowQuick
  /**
   * 是否只读
   */
  readonly?: VxeColorPickerPropTypes.Readonly
  /**
   * 是否禁用
   */
  disabled?: VxeColorPickerPropTypes.Disabled
  /**
   * 当值为空时，显示的占位符
   */
  placeholder?: VxeColorPickerPropTypes.Placeholder
  /**
   * 是否允许点击当前颜色按钮，自动将色值复制到剪贴板
   */
  clickToCopy?: VxeColorPickerPropTypes.ClickToCopy
  /**
   * 当有值时，是否在右侧显示清除按钮
   */
  clearable?: VxeColorPickerPropTypes.Clearable
  /**
   * 默认值
   */
  defaultColor?: VxeColorPickerPropTypes.DefaultColor
  /**
   * 请使用 popup-config.placement
   */
  placement?: VxeColorPickerPropTypes.Placement
  /**
   * 请使用 popup-config.transfer
   */
  transfer?: VxeColorPickerPropTypes.Transfer
  /**
   * 下拉面板配置项
   */
  popupConfig?: VxeColorPickerPropTypes.PopupConfig
}

export interface ColorPickerPrivateComputed {}
export interface VxeColorPickerPrivateComputed extends ColorPickerPrivateComputed {}

export interface ColorPickerReactData {
  initialized: boolean
  selectTyle: VxeColorPickerPropTypes.Type
  selectColor: string
  showTypePopup: boolean
  panelColor: string
  hexValue: string
  rValue: number
  gValue: number
  bValue: number
  aValue: number
  panelIndex: number
  panelStyle: VxeComponentStyleType
  panelPlacement: any
  visiblePanel: boolean
  isAniVisible: boolean
  isActivated: boolean
}

export interface ColorPickerInternalData {
  hpTimeout?: undefined | number
}

export interface ColorPickerMethods {}
export interface VxeColorPickerMethods extends ColorPickerMethods {}

export interface ColorPickerPrivateMethods {}
export interface VxeColorPickerPrivateMethods extends ColorPickerPrivateMethods {}

export interface ColorController {
  /**
   * 解析颜色
   */
  parseColor<T extends keyof VxeColorPickerDefines.ParseResultMap>(color: string, format?: T): VxeColorPickerDefines.ParseResultMap[T] | null
  /**
   * 判断颜色是否 RGB 格式
   */
  hasRgb(color: string): boolean
  /**
   * 判断颜色是否 HEX 格式
   */
  hasHex(color: string): boolean
  /**
   * 转成 RGB 格式
   */
  toRgb(color: string): VxeColorPickerDefines.RgbObj | null
  /**
   * 转成 RGB 字符串格式
   */
  toRgbString(color: string): string
  /**
   * 转成 HEX 格式
   */
  toHex(color: string): VxeColorPickerDefines.HexObj | null
  /**
   * 转成 HEX 字符串格式
   */
  toHexString(color: string): string
  /**
   * 转成 HSL 格式
   */
  toHsl(color: string): VxeColorPickerDefines.HslObj | null
  /**
   * 转成 HSV 格式
   */
  toHsv(color: string): VxeColorPickerDefines.HsvObj | null
  /**
   * 对颜色进行高亮
   */
  lighten(color: string, ratio: number): string
  /**
   * 对颜色进行加深
   */
  darken(color: string, ratio: number): string
}

export type VxeColorPickerEmits = ['update:modelValue', 'change', 'clear', 'click']

export namespace VxeColorPickerDefines {
  export interface ColorPickerEventParams extends VxeComponentEventParams {
    $colorPicker: VxeColorPickerConstructor
  }

  export type ParseResultMap = {
    '': VxeColorPickerDefines.RgbObj
    rgb: VxeColorPickerDefines.RgbObj
    rgba: VxeColorPickerDefines.RgbObj
    hex: VxeColorPickerDefines.HexObj
    hsl: VxeColorPickerDefines.HslObj
    hsv: VxeColorPickerDefines.HsvObj
  }

  export interface RgbObj {
    type: 'rgba' | 'rgb'
    value: string
    label: string
    r: number
    g: number
    b: number
    a: number
  }

  export interface HexObj {
    type: 'hex'
    value: string
    label: string
    hex: string
    hexV: string
    hexA: string
    a: number
  }

  export interface HslObj {
    type: 'hsl'
    value: string
    h: number
    s: number
    l: number
    a: number
  }

  export interface HsvObj {
    type: 'hsv'
    value: string
    h: number
    s: number
    v: number
  }
}

export type VxeColorPickerEventProps = {
  'onUpdate:modelValue'?: VxeColorPickerEvents.UpdateModelValue
}

export interface VxeColorPickerListeners {
  'update:modelValue'?: VxeColorPickerEvents.UpdateModelValue
}

export namespace VxeColorPickerEvents {
  export type UpdateModelValue = (modelValue: VxeColorPickerPropTypes.ModelValue) => void
}

export namespace VxeColorPickerSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeColorPickerSlots {
  default?: (params: VxeColorPickerSlotTypes.DefaultSlotParams) => any
}

export const ColorPicker: typeof VxeColorPicker
export default VxeColorPicker
