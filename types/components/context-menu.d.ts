import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, ValueOf, VxeComponentSlotType, VxeComponentSizeType, VxeComponentPermissionCodeType } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeContextMenu: DefineVxeComponentApp<VxeContextMenuProps, VxeContextMenuEventProps, VxeContextMenuSlots, VxeContextMenuMethods>
export type VxeContextMenuComponent = DefineVxeComponentOptions<VxeContextMenuProps, VxeContextMenuEventProps>

export type VxeContextMenuInstance = DefineVxeComponentInstance<VxeContextMenuProps, VxeContextMenuConstructor>

export interface VxeContextMenuConstructor extends VxeComponentBaseOptions, VxeContextMenuMethods {
  props: VxeContextMenuProps
  context: SetupContext<VxeContextMenuEmits>
  internalData: ContextMenuInternalData
  reactData: ContextMenuReactData
  getRefMaps(): ContextMenuPrivateRef
  getComputeMaps(): ContextMenuPrivateComputed
  renderVN: RenderFunction
}

export interface ContextMenuPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeContextMenuPrivateRef extends ContextMenuPrivateRef {}

export namespace VxeContextMenuPropTypes {
  /**
   * v-model 绑定值
   */
  export type ModelValue = boolean
  /**
   * X 坐标
   */
  export type X = string | number
  /**
   * Y 坐标
   */
  export type Y = string | number
  /**
   * 附加 className
   */
  export type ClassName = string
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
  /**
   * 右键菜单选项配置
   */
  export type Options = VxeContextMenuDefines.MenuFirstOption[][]
  /**
   * 定位类型，支持设置 fixed 模式和 absolute 模式
   */
  export type Position = null | '' | 'absolute' | 'fixed'
  /**
   * 是否自动调整菜单位置
   */
  export type AutoLocate = boolean
  /**
   * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
   */
  export type ZIndex = string | number
  /**
   * 在右键菜单关闭时销毁内容
   */
  export type DestroyOnClose = boolean
  /**
   * 是否将弹框容器插入于 body 内（对于嵌入到表格或者弹窗中被遮挡时需要设置为 true）
   */
  export type Transfer = boolean
}

export type VxeContextMenuProps = {
  /**
   * v-model 绑定值
   */
  modelValue?: VxeContextMenuPropTypes.ModelValue
  /**
   * X 坐标
   */
  x?: VxeContextMenuPropTypes.X
  /**
   * Y 坐标
   */
  y?: VxeContextMenuPropTypes.Y
  /**
   * 附加 className
   */
  className?: VxeContextMenuPropTypes.ClassName
  /**
   * 尺寸大小
   */
  size?: VxeContextMenuPropTypes.Size
  /**
   * 右键菜单选项配置
   */
  options?: VxeContextMenuPropTypes.Options
  /**
   * 定位类型，支持设置 fixed 模式和 absolute 模式
   */
  position?: VxeContextMenuPropTypes.Position
  /**
   * 是否自动调整菜单位置
   */
  autoLocate?: VxeContextMenuPropTypes.AutoLocate
  /**
   * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
   */
  zIndex?: VxeContextMenuPropTypes.ZIndex
  /**
   * 在右键菜单关闭时销毁内容
   */
  destroyOnClose?: VxeContextMenuPropTypes.DestroyOnClose
  /**
   * 是否将弹框容器插入于 body 内（对于嵌入到表格或者弹窗中被遮挡时需要设置为 true）
   */
  transfer?: VxeContextMenuPropTypes.Transfer
}

export interface ContextMenuPrivateComputed {}
export interface VxeContextMenuPrivateComputed extends ContextMenuPrivateComputed {}

export interface ContextMenuInternalData {
  leaveTime?: any
}

export interface ContextMenuReactData {
  visible: boolean
  activeOption: any
  activeChildOption: any
  popupStyle: {
    top: string
    left: string
    zIndex: number
  }
  childOffsetX: number
}

export interface ContextMenuMethods {
  dispatchEvent(type: ValueOf<VxeContextMenuEmits>, params: Record<string, any>, evnt: Event | null): void
  open(): Promise<void>
  close(): Promise<void>
}
export interface VxeContextMenuMethods extends ContextMenuMethods {}

export interface ContextMenuPrivateMethods {}
export interface VxeContextMenuPrivateMethods extends ContextMenuPrivateMethods {}

export type VxeContextMenuEmits = ['update:modelValue', 'option-click', 'change', 'show', 'hide']

export namespace VxeContextMenuDefines {
  export type ContextMenuOpenOptions = Pick<VxeContextMenuProps, 'options' | 'x' | 'y' | 'className' | 'size' | 'zIndex'> & {
    events?: VxeContextMenuListeners
  }
  export type ContextMenuEventOpenOptions = Omit<ContextMenuOpenOptions, 'x' | 'y'>

  export interface MenuFirstOption {
    /**
     * 菜单唯一编码
     */
    code?: string
    /**
     * 菜单名称
     */
    name?: string
    /**
     * 权限码
     */
    permissionCode?: VxeComponentPermissionCodeType
    /**
     * 前缀配置项
     */
    prefixConfig?: {
      icon?: string | ((params: {}) => VxeComponentSlotType[] | VxeComponentSlotType)
      content?: string
      className?: string
    }
    /**
     * 前缀图标 prefixConfig.icon 的简写
     */
    prefixIcon?: string | ((params: {}) => VxeComponentSlotType[] | VxeComponentSlotType)
    /**
     * 后缀配置项
     */
    suffixConfig?: {
      icon?: string | ((params: {}) => VxeComponentSlotType[] | VxeComponentSlotType)
      content?: string
      className?: string
    }
    /**
     * 后缀图标 suffixConfig.icon 的简写
     */
    suffixIcon?: string | ((params: {}) => VxeComponentSlotType[] | VxeComponentSlotType)
    className?: string
    /**
     * 是否加载中
     */
    loading?: boolean
    /**
     * 是否显示
     */
    visible?: boolean
    /**
     * 是否禁用
     */
    disabled?: boolean
    /**
     * 二级菜单列表
     */
    children?: MenuChildOption[]
    params?: any
    /**
     * 自定义插槽模板
     */
    slots?: {
      content?: string | ((params: VxeContextMenuSlotTypes.ContentSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
    }
    [key: string]: any
  }
  export interface MenuChildOption {
    /**
     * 菜单唯一编码
     */
    code?: string
    /**
     * 菜单名称
     */
    name?: string
    /**
     * 权限码
     */
    permissionCode?: VxeComponentPermissionCodeType
    /**
     * 前缀配置项
     */
    prefixConfig?: {
      icon?: string | ((params: {}) => VxeComponentSlotType[] | VxeComponentSlotType)
      content?: string
      className?: string
    }
    /**
     * 前缀图标 prefixConfig.icon 的简写
     */
    prefixIcon?: string | ((params: {}) => VxeComponentSlotType[] | VxeComponentSlotType)
    /**
     * 后缀配置项
     */
    suffixConfig?: {
      icon?: string | ((params: {}) => VxeComponentSlotType[] | VxeComponentSlotType)
      content?: string
      className?: string
    }
    /**
     * 后缀图标 suffixConfig.icon 的简写
     */
    suffixIcon?: string | ((params: {}) => VxeComponentSlotType[] | VxeComponentSlotType)
    className?: string
    /**
     * 是否加载中
     */
    loading?: boolean
    /**
     * 是否显示
     */
    visible?: boolean
    /**
     * 是否禁用
     */
    disabled?: boolean
    params?: any
    /**
     * 自定义插槽模板
     */
    slots?: {
      content?: string | ((params: VxeContextMenuSlotTypes.ContentSlotParams) => VxeComponentSlotType | VxeComponentSlotType[])
    }
    [key: string]: any
  }

  export interface ContextMenuEventParams extends VxeComponentEventParams {
    $contextMenu: VxeContextMenuConstructor
  }

  export interface ChangeEventParams extends ContextMenuEventParams {
    value: boolean
  }

  export interface OptionClickEventParams extends ContextMenuEventParams {
    option: VxeContextMenuDefines.MenuFirstOption | VxeContextMenuDefines.MenuChildOption
  }

  export interface ShowEventParams extends ContextMenuEventParams {
    visible: boolean
  }
  export interface HideEventParams extends ShowEventParams {}
}

export type VxeContextMenuEventProps = {
  'onUpdate:modelValue'?: VxeContextMenuEvents.UpdateModelValue
  onChange?: VxeContextMenuEvents.Change
  onOptionClick?: VxeContextMenuEvents.OptionClick
  onShow?: VxeContextMenuEvents.Show
  onHide?: VxeContextMenuEvents.Hide
}

export interface VxeContextMenuListeners {
  'update:modelValue'?: VxeContextMenuEvents.UpdateModelValue
  /**
   * 在值发生改变时触发该事件
   */
  change?: VxeContextMenuEvents.Change
  /**
   * 在点击菜单选项时会触发该事件
   */
  optionClick?: VxeContextMenuEvents.OptionClick
  /**
   * 在右键菜单显示时会触发该事件
   */
  show?: VxeContextMenuEvents.Show
  /**
   * 在右键菜单隐藏时会触发该事件
   */
  hide?: VxeContextMenuEvents.Hide
}

export namespace VxeContextMenuEvents {
  export type UpdateModelValue = (modelValue: VxeContextMenuPropTypes.ModelValue) => void
  export type Change = (params: VxeContextMenuDefines.ChangeEventParams) => void
  export type OptionClick = (params: VxeContextMenuDefines.OptionClickEventParams) => void
  export type Show = (params: VxeContextMenuDefines.ShowEventParams) => void
  export type Hide = (params: VxeContextMenuDefines.HideEventParams) => void
}

export namespace VxeContextMenuSlotTypes {
  export interface DefaultSlotParams {}

  export interface ContentSlotParams {
    option: VxeContextMenuDefines.MenuFirstOption | VxeContextMenuDefines.MenuChildOption
  }
}

export interface VxeContextMenuSlots {
  [key: string]: ((params: VxeContextMenuSlotTypes.DefaultSlotParams) => any) | undefined
}

/**
 * 全局右键菜单
 */
export interface ContextMenuController {
  /**
   * 通过传 x,y 坐标打开
   * @param options 参数
   */
  open(options: VxeContextMenuDefines.ContextMenuOpenOptions): void
  /**
   * 通过事件打开
   * @param evnt 事件
   * @param options 参数
   */
  openByEvent(evnt: MouseEvent, options: VxeContextMenuDefines.ContextMenuEventOpenOptions): void
  /**
   * 关闭
   */
  close(): void
}

export const ContextMenu: typeof VxeContextMenu
export default VxeContextMenu
