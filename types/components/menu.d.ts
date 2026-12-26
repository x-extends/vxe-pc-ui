import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentSlotType, VxeComponentStyleType, VxeComponentBaseOptions, VxeComponentEventParams, ValueOf, VxeComponentSizeType, VxeComponentPermissionCodeType, VxeComponentIsVScrollbar } from '@vxe-ui/core'
import { VxeLinkPropTypes } from './link'
import { VxeContextMenuPropTypes, VxeContextMenuDefines } from './context-menu'
import { VxeScrollbarProps } from './scrollbar'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeMenu: DefineVxeComponentApp<VxeMenuProps, VxeMenuEventProps, VxeMenuSlots, VxeMenuMethods>
export type VxeMenuComponent = DefineVxeComponentOptions<VxeMenuProps, VxeMenuEventProps>

export type VxeMenuInstance = DefineVxeComponentInstance<VxeMenuProps, VxeMenuConstructor>

export interface VxeMenuConstructor extends VxeComponentBaseOptions, VxeMenuMethods {
  props: VxeMenuProps
  context: SetupContext<VxeMenuEmits>
  internalData: MenuInternalData
  reactData: MenuReactData
  getRefMaps(): MenuPrivateRef
  getComputeMaps(): MenuPrivateComputed
  renderVN: RenderFunction
}

export interface MenuPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeMenuPrivateRef extends MenuPrivateRef {}

export namespace VxeMenuPropTypes {
  /**
   * v-model 绑定值
   */
  export type ModelValue = string | number | null
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
  /**
   * 加载中
   */
  export type Loading = boolean
  /**
   * 显示边框
   */
  export type Border = boolean | 'first' | 'first-group' | 'group' | 'all'
  /**
   * 手风琴效果，单一展开模式
   */
  export type Accordion = boolean
  /**
   * 属性配置
   */
  export interface OptionProps {
    /**
     * 自定义唯一标识字段名
     */
    name?: string
    /**
     * 自定义标题字段名
     */
    title?: string
    /**
     * 自定义图标字段名
     */
    icon?: string
    /**
     * 自定义子菜单字段名
     */
    children?: string
    linkUrl?: string
    linkTarget?: string
    routerLink?: string
  }

  /**
   * 菜单选项配置项
   */
  export interface MenuOption {
    name?: VxeMenuPropTypes.ModelValue
    title?: string | number
    icon?: string
    linkUrl?: string
    linkTarget?: VxeLinkPropTypes.Target
    routerLink?: VxeLinkPropTypes.RouterLink
    expanded?: boolean
    permissionCode?: VxeComponentPermissionCodeType
    children?: MenuOption[]
    slots?: {
      icon?: string | ((params: VxeMenuSlotTypes.IconSlotParams) => VxeComponentSlotType | VxeComponentSlotType[]) | null
      title?: string | ((params: VxeMenuSlotTypes.TitleSlotParams) => VxeComponentSlotType | VxeComponentSlotType[]) | null
      default?: string | ((params: VxeMenuSlotTypes.TitleSlotParams) => VxeComponentSlotType | VxeComponentSlotType[]) | null
    }

    [key: string]: any
  }

  /**
   * 是否折叠
   */
  export type Collapsed = boolean
  /**
   * 折叠时是否固定菜单原位置
   */
  export type CollapseFixed = boolean
  /**
   * 默认展开全部
   */
  export type ExpandAll = boolean
  /**
   * 默认展开指定菜单项（只会在初始化时被触发一次）
   */
  export type ExpandKeys = (string | number)[]
  /**
   * 菜单配置
   */
  export type Options = MenuOption[]
  /**
   * 右键菜单配置项
   */
  export interface MenuConfig {
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 菜单配置
     */
    options: VxeContextMenuPropTypes.Options
    /**
     * 该函数的返回值用来决定是否允许显示右键菜单（对于需要对菜单进行权限控制时可能会用到）
     */
    visibleMethod?(params: { $menu: VxeMenuConstructor; options: VxeContextMenuPropTypes.Options; currentMenu: VxeMenuDefines.MenuItem; currentOption: VxeMenuPropTypes.MenuOption }): boolean
  }
  /**
   * 挂载到指定元素下，默认 body
   */
  export type AppendTo = string | HTMLElement | ((params: {}) => string | HTMLElement)
  /**
   * 是否使用虚拟滚动条
   */
  export type UseScrollbar = VxeComponentIsVScrollbar
  /**
   * 滚动条配置项
   */
  export interface ScrollbarConfig extends Pick<VxeScrollbarProps, 'yConfig' | 'padding' | 'autoHide' | 'fluentOverlay' | 'visible' | 'className' | 'viewAttrs' | 'viewClassName' | 'viewInnerClassName'> {
    /**
     * 滚动条宽度
     */
    width?: number | string
    /**
     * 滚动条高度
     */
    height?: number | string
  }
}

export interface VxeMenuProps {
  /**
   * v-model 绑定值
   */
  modelValue?: VxeMenuPropTypes.ModelValue
  /**
   * 尺寸大小
   */
  size?: VxeMenuPropTypes.Size
  /**
   * 加载中
   */
  loading?: VxeMenuPropTypes.Loading
  /**
   * 显示边框
   */
  border?: VxeMenuPropTypes.Border
  /**
   * 手风琴效果，单一展开模式
   */
  accordion?: VxeMenuPropTypes.Accordion
  /**
   * 属性配置
   */
  optionProps?: VxeMenuPropTypes.OptionProps
  /**
   * 是否折叠
   */
  collapsed?: VxeMenuPropTypes.Collapsed
  /**
   * 折叠时是否固定菜单原位置
   */
  collapseFixed?: VxeMenuPropTypes.CollapseFixed
  /**
   * 默认展开全部
   */
  expandAll?: VxeMenuPropTypes.ExpandAll
  /**
   * 默认展开指定菜单项（只会在初始化时被触发一次）
   */
  expandKeys?: VxeMenuPropTypes.ExpandKeys
  /**
   * 菜单配置
   */
  options?: VxeMenuPropTypes.Options
  /**
   * 右键菜单配置项
   */
  menuConfig?: VxeMenuPropTypes.MenuConfig
  /**
   * 是否使用虚拟滚动条
   */
  useScrollbar?: VxeMenuPropTypes.UseScrollbar
  /**
   * 滚动条配置项
   */
  scrollbarConfig?: VxeMenuPropTypes.ScrollbarConfig
  /**
   * 挂载到指定元素下，默认 body
   */
  appendTo?: VxeMenuPropTypes.AppendTo
}

export interface MenuPrivateComputed {}
export interface VxeMenuPrivateComputed extends MenuPrivateComputed {}

export interface MenuInternalData {
  lastActiveTime: number
  menuInitMaps: Record<number, boolean>
  menuCacheMaps: Record<string, VxeMenuDefines.MenuItem>
  menuKeyMaps: Record<string, VxeMenuDefines.MenuItem>
  menuEffectMaps: Record<number, number>
}

export interface MenuReactData {
  initialized: boolean
  collapseStyle: VxeComponentStyleType
  isEnterCollapse: boolean
  collapseZindex: number
  activeName: undefined | null | VxeMenuPropTypes.ModelValue
  menuList: VxeMenuDefines.MenuItem[]
  itemHeight: number
}

export interface MenuMethods {
  dispatchEvent(type: ValueOf<VxeMenuEmits>, params: Record<string, any>, evnt: Event | null): void
  /**
   * 设置指定菜单 key 为展开状态，第二个参数为选中与否
   */
  setExpandByMenuKey(menuKeys: string | number | (string | number)[], expanded: boolean): Promise<any>
  /**
   * 手动清除所有菜单的展开状态
   */
  clearAllExpandMenu(): Promise<any>
  /**
   * 自动滚动到指定菜单
   */
  scrollToMenuKey(menuKey: string | number): Promise<any>
  /**
   * 自动滚动到旋转的菜单
   */
  scrollToActiveMenu(): Promise<any>
}
export interface VxeMenuMethods extends MenuMethods {}

export interface MenuPrivateMethods {}
export interface VxeMenuPrivateMethods extends MenuPrivateMethods {}

export type VxeMenuEmits = ['update:modelValue', 'click', 'option-menu', 'menu-click']

export namespace VxeMenuDefines {
  export interface MenuEventParams extends VxeComponentEventParams {
    $menu: VxeMenuConstructor
  }

  export interface MenuItem extends VxeMenuPropTypes.MenuOption {
    itemConf: VxeMenuPropTypes.MenuOption
    itemId: number
    itemKey: string | number
    level: number
    parentKey: string | number
    isExactActive: boolean
    isActive: boolean
    isExpand: boolean
    hasChild: boolean
    childList: MenuItem[]
  }

  export interface ClickParams {
    currentMenu: VxeMenuDefines.MenuItem
    currentOption: VxeMenuPropTypes.MenuOption
    option: VxeMenuPropTypes.MenuOption

    /**
     * 已废弃
     * @deprecated
     */
    menu: VxeMenuDefines.MenuItem
  }
  export interface ClickEventParams extends MenuEventParams, ClickParams {}

  export interface OptionMenuEventParams extends MenuEventParams {
    currentMenu: VxeMenuDefines.MenuItem
    currentOption: VxeMenuPropTypes.MenuOption
    option: VxeMenuPropTypes.MenuOption
  }
  export interface MenuClickEventParams extends MenuEventParams {
    currentMenu: VxeMenuDefines.MenuItem
    currentOption: VxeMenuPropTypes.MenuOption
    menu: VxeContextMenuDefines.MenuFirstOption | VxeContextMenuDefines.MenuChildOption
  }
}

export type VxeMenuEventProps = {
  'onUpdate:modelValue'?: VxeMenuEvents.UpdateModelValue
  onClick?: VxeMenuEvents.Click
  onOptionMenu?: VxeMenuEvents.OptionMenu
  onMenuClick?: VxeMenuEvents.MenuClick
}

export interface VxeMenuListeners {
  'update:modelValue'?: VxeMenuEvents.UpdateModelValue
  /**
   * 在单击菜单时触发该事件
   */
  click?: VxeMenuEvents.Click
  optioMenu?: VxeMenuEvents.OptionMenu
  /**
   * 只对 menu-config 配置时有效，当点击右键菜单时会触发该事件
   */
  menuClick?: VxeMenuEvents.MenuClick
}

export namespace VxeMenuEvents {
  export type UpdateModelValue = (modelValue: VxeMenuPropTypes.ModelValue) => void
  export type Click = (params: VxeMenuDefines.ClickEventParams) => void
  export type OptionMenu = (params: VxeMenuDefines.OptionMenuEventParams) => void
  export type MenuClick = (params: VxeMenuDefines.MenuClickEventParams) => void
}

export namespace VxeMenuSlotTypes {
  export interface DefaultSlotParams {
    currentMenu: VxeMenuDefines.MenuItem
    currentOption: VxeMenuPropTypes.MenuOption
    option: VxeMenuPropTypes.MenuOption
    collapsed: boolean
  }
  export interface IconSlotParams extends DefaultSlotParams {}
  export interface TitleSlotParams extends DefaultSlotParams {}

  export interface HeaderSlotParams {
    collapsed: boolean
  }
  export interface FooterSlotParams extends HeaderSlotParams {}
}

export interface VxeMenuSlots {
  [key: string]: ((params: VxeMenuSlotTypes.DefaultSlotParams) => any) | undefined

  /**
   * 自定义菜单图标模板
   */
  optionIcon?: (params: VxeMenuSlotTypes.IconSlotParams) => any
  /**
   * 自定义菜单图标模板
   */
  'option-icon'?: (params: VxeMenuSlotTypes.IconSlotParams) => any
  /**
   * 自定义菜单标题模板
   */
  optionTitle?: (params: VxeMenuSlotTypes.TitleSlotParams) => any
  /**
   * 自定义菜单标题模板
   */
  'option-title'?: (params: VxeMenuSlotTypes.TitleSlotParams) => any

  /**
   * 自定义菜单项模板
   */
  option?: (params: VxeMenuSlotTypes.TitleSlotParams) => any

  /**
   * 自定义头部模板
   */
  header?: (params: VxeMenuSlotTypes.HeaderSlotParams) => any
  /**
   * 窗口底部的模板
   */
  footer?: (params: VxeMenuSlotTypes.FooterSlotParams) => any
}

export const Menu: typeof VxeMenu
export default VxeMenu
