import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, ValueOf, VxeComponentSizeType, VxeComponentIsVScrollbar } from '@vxe-ui/core'
import { VxeTabPaneProps, VxeTabPaneDefines, VxeTabPanePropTypes } from './tab-pane'
import { VxeScrollbarProps } from './scrollbar'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeTabs: DefineVxeComponentApp<VxeTabsProps, VxeTabsEventProps, VxeTabsSlots, VxeTabsMethods>
export type VxeTabsComponent = DefineVxeComponentOptions<VxeTabsProps, VxeTabsEventProps>

export type VxeTabsInstance = DefineVxeComponentInstance<VxeTabsProps, VxeTabsConstructor>

export interface VxeTabsConstructor extends VxeComponentBaseOptions, VxeTabsMethods {
  props: VxeTabsProps
  context: SetupContext<VxeTabsEmits>
  reactData: TabsReactData
  getRefMaps(): TabsPrivateRef
  getComputeMaps(): TabsPrivateComputed
  renderVN: RenderFunction
}

export interface TabsPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeTabsPrivateRef extends TabsPrivateRef {}

export namespace VxeTabsPropTypes {
  /**
   * v-model 绑定值
   */
  export type ModelValue = undefined | null | VxeTabPanePropTypes.Name
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
  /**
   * 配置页签列表
   */
  export type Options = VxeTabPaneProps[]
  /**
   * 页签关闭时销毁内容
   */
  export type DestroyOnClose = boolean
  /**
   * 宽度
   */
  export type Width = string | number
  /**
   * 高度
   */
  export type Height = string | number
  /**
   * 标题宽度
   */
  export type TitleWidth = VxeTabPanePropTypes.TitleWidth
  /**
   * 标题对齐方式
   */
  export type TitleAlign = VxeTabPanePropTypes.TitleAlign
  /**
   * 类型
   */
  export type Type = null | '' | 'default' | 'card' | 'border-card' | 'round-card'
  /**
   * 页签显示位置
   */
  export type Position = null | '' | 'top' | 'bottom' | 'left' | 'right'
  /**
   * 已废弃，请使用 close-config
   */
  export type ShowClose = boolean
  /**
   * 是否显示面板内容
   */
  export type ShowBody = boolean
  /**
   * 显示边距
   */
  export type Padding = boolean
  /**
   * 触发方式
   */
  export type Trigger = '' | 'default' | 'click' | 'manual'
  /**
   * 页签切换方法，该方法的返回值用来决定当前页签是否允许切换
   */
  export type BeforeChangeMethod = (params: { $tabs: VxeTabsConstructor; name: VxeTabsPropTypes.ModelValue; oldName: VxeTabsPropTypes.ModelValue; newName: VxeTabsPropTypes.ModelValue; option: Omit<VxeTabPaneProps, 'slots'> }) => boolean | Promise<boolean>
  /**
   * 已废弃，请使用 close-config.beforeMethod
   */
  export type BeforeCloseMethod = (params: { $tabs: VxeTabsConstructor; value: VxeTabsPropTypes.ModelValue; name: VxeTabsPropTypes.ModelValue; nextName: VxeTabsPropTypes.ModelValue | null; option: Omit<VxeTabPaneProps, 'slots'> }) => boolean
  /**
   * 关闭配置项
   */
  export interface CloseConfig {
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 页签关闭之前方法，该方法的返回值用来决定当前页签是否允许关闭
     */
    beforeMethod?: (params: { $tabs: VxeTabsConstructor; value: VxeTabsPropTypes.ModelValue; name: VxeTabsPropTypes.ModelValue; nextName: VxeTabsPropTypes.ModelValue | null; option: Omit<VxeTabPaneProps, 'slots'> }) => boolean | Promise<boolean>
    /**
     * 显示关闭按钮方法，该方法的返回值用来决定当前页签的关闭按钮是否显示
     */
    visibleMethod?: (params: { $tabs: VxeTabsConstructor; value: VxeTabsPropTypes.ModelValue; name: VxeTabsPropTypes.ModelValue; option: Omit<VxeTabPaneProps, 'slots'> }) => boolean
  }
  /**
   * 刷新配置项
   */
  export interface RefreshConfig {
    /**
     * 点击页签刷新后是否显示加载中
     */
    showLoading?: boolean
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 查询方法
     */
    queryMethod?: (params: { $tabs: VxeTabsConstructor; value: VxeTabsPropTypes.ModelValue; name: VxeTabsPropTypes.ModelValue; option: Omit<VxeTabPaneProps, 'slots'> }) => Promise<any> | void
    /**
     * 显示刷新按钮方法，该方法的返回值用来决定当前页签的刷新按钮是否显示
     */
    visibleMethod?: (params: { $tabs: VxeTabsConstructor; value: VxeTabsPropTypes.ModelValue; name: VxeTabsPropTypes.ModelValue; option: Omit<VxeTabPaneProps, 'slots'> }) => boolean
  }
  /**
   * 是否使用虚拟滚动条
   */
  export type UseScrollbar = VxeComponentIsVScrollbar
  /**
   * 滚动条配置项
   */
  export interface ScrollbarConfig extends Pick<VxeScrollbarProps, 'xConfig' | 'yConfig' | 'padding' | 'autoHide' | 'visible' | 'className' | 'viewAttrs' | 'viewClassName' | 'viewInnerClassName'> {
    /**
     * 宽度
     */
    width?: number | string
    /**
     * 高度
     */
    height?: number | string
  }
}

export type VxeTabsProps = {
  /**
   * v-model 绑定值
   */
  modelValue?: VxeTabsPropTypes.ModelValue
  /**
   * 尺寸大小
   */
  size?: VxeTabsPropTypes.Size
  /**
   * 配置页签列表
   */
  options?: VxeTabsPropTypes.Options
  /**
   * 页签关闭时销毁内容
   */
  destroyOnClose?: VxeTabsPropTypes.DestroyOnClose
  /**
   * 宽度
   */
  width?: VxeTabsPropTypes.Width
  /**
   * 高度
   */
  height?: VxeTabsPropTypes.Height
  /**
   * 标题宽度
   */
  titleWidth?: VxeTabsPropTypes.TitleWidth
  /**
   * 标题对齐方式
   */
  titleAlign?: VxeTabsPropTypes.TitleAlign
  /**
   * 类型
   */
  type?: VxeTabsPropTypes.Type
  /**
   * 页签显示位置
   */
  position?: VxeTabsPropTypes.Position
  /**
   * 已废弃，请使用 close-config
   */
  showClose?: VxeTabsPropTypes.ShowClose
  /**
   * 是否显示面板内容
   */
  showBody?: VxeTabsPropTypes.ShowBody
  /**
   * 显示边距
   */
  padding?: VxeTabsPropTypes.Padding
  /**
   * 触发方式
   */
  trigger?: VxeTabsPropTypes.Trigger
  /**
   * 页签切换方法，该方法的返回值用来决定当前页签是否允许切换
   */
  beforeChangeMethod?: VxeTabsPropTypes.BeforeChangeMethod
  /**
   * 关闭配置项
   */
  closeConfig?: VxeTabsPropTypes.CloseConfig
  /**
   * 刷新配置项
   */
  refreshConfig?: VxeTabsPropTypes.RefreshConfig
  /**
   * 是否使用虚拟滚动条
   */
  useScrollbar?: VxeTabsPropTypes.UseScrollbar
  /**
   * 滚动条配置项
   */
  scrollbarConfig?: VxeTabsPropTypes.ScrollbarConfig

  /**
   * 已废弃，请使用 close-config.beforeMethod
   */
  beforeCloseMethod?: VxeTabsPropTypes.BeforeCloseMethod
}

export interface TabsPrivateComputed {}
export interface VxeTabsPrivateComputed extends TabsPrivateComputed {}

export interface TabsReactData {
  staticTabs: VxeTabPaneDefines.TabConfig[]
  activeName: VxeTabsPropTypes.ModelValue
  initNames: VxeTabsPropTypes.ModelValue[]
  lintLeft: number
  lintTop: number
  lintWidth: number
  lintHeight: number
  scrollbarWidth: number
  scrollbarHeight: number
  isTabOver: boolean
  resizeFlag: number
  cacheTabMaps: Record<
    string,
    {
      loading: boolean
    }
  >
}

export interface TabsInternalData {
  slTimeout?: undefined | number
}

export interface TabsMethods {
  dispatchEvent(type: ValueOf<VxeTabsEmits>, params: Record<string, any>, evnt: Event | null): void
  /**
   * 定位到指定页签
   */
  scrollToTab(name: VxeTabsPropTypes.ModelValue): Promise<any>
  /**
   * 切换到上一个
   */
  prev(): Promise<any>
  /**
   * 请使用 prev
   * @deprecated
   */
  prevTab(): Promise<any>
  /**
   * 切换到下一个
   */
  next(): Promise<any>
  /**
   * 请使用 next
   * @deprecated
   */
  nextTab(): Promise<any>
}
export interface VxeTabsMethods extends TabsMethods {}

export interface TabsPrivateMethods {}
export interface VxeTabsPrivateMethods extends TabsPrivateMethods {}

export type VxeTabsEmits = ['update:modelValue', 'change', 'tab-change', 'tab-change-fail', 'tab-close', 'tab-close-fail', 'tab-click', 'tab-load']

export namespace VxeTabsDefines {
  export interface TabsEventParams extends VxeComponentEventParams {
    $tabs: VxeTabsConstructor
  }

  export interface ChangeEventParams extends TabsEventParams {
    value: VxeTabsPropTypes.ModelValue
    name: VxeTabsPropTypes.ModelValue
    oldName: VxeTabsPropTypes.ModelValue
    newName: VxeTabsPropTypes.ModelValue
  }

  export interface TabChangeEventParams extends ChangeEventParams {}

  export interface TabChangeFailEventParams extends TabsEventParams {
    value: VxeTabsPropTypes.ModelValue
    name: VxeTabsPropTypes.ModelValue
  }

  export interface TabCloseEventParams extends TabsEventParams {
    value: VxeTabsPropTypes.ModelValue
    name: VxeTabsPropTypes.ModelValue
    nextName: VxeTabsPropTypes.ModelValue | null
  }

  export interface TabCloseFailEventParams extends TabsEventParams {
    name: VxeTabsPropTypes.ModelValue
    nextName: VxeTabsPropTypes.ModelValue | null
  }

  export interface TabClickEventParams extends TabsEventParams {
    name: VxeTabsPropTypes.ModelValue
  }

  export interface TabLoadEventParams extends TabsEventParams {
    name: VxeTabsPropTypes.ModelValue
  }
}

export type VxeTabsEventProps = {
  'onUpdate:modelValue'?: VxeTabsEvents.UpdateModelValue
  onChange?: VxeTabsEvents.Change
  onTabChange?: VxeTabsEvents.TabChange
  onTabChangeFail?: VxeTabsEvents.TabChangeFail
  onTabClose?: VxeTabsEvents.TabClose
  onTabCloseFail?: VxeTabsEvents.TabCloseFail
  onTabClick?: VxeTabsEvents.TabClick
  onTabLoad?: VxeTabsEvents.TabLoad
}

export interface VxeTabsListeners {
  'update:modelValue'?: VxeTabsEvents.UpdateModelValue
  /**
   * 在点击页签发生改变时触发该事件
   */
  change?: VxeTabsEvents.Change
  /**
   * 在点击页签发生改变时触发该事件
   */
  tabChange?: VxeTabsEvents.TabChange
  /**
   * 用于 beforeChangeMethod，在点击页签切换失败时会触发该事件
   */
  tabChangeFail?: VxeTabsEvents.TabChangeFail
  /**
   * 在点击页签关闭时触发该事件
   */
  tabClose?: VxeTabsEvents.TabClose
  /**
   * 用于 beforeCloseMethod，在点击页签关闭失败时会触发该事件
   */
  tabCloseFail?: VxeTabsEvents.TabCloseFail
  /**
   * 当页签被点击时会触发该事件
   */
  tabClick?: VxeTabsEvents.TabClick
  /**
   * 当页签被加载时会触发该事件
   */
  tabLoad?: VxeTabsEvents.TabLoad
}

export namespace VxeTabsEvents {
  export type UpdateModelValue = (modelValue: VxeTabsPropTypes.ModelValue) => void
  export type Change = (params: VxeTabsDefines.ChangeEventParams) => void
  export type TabChange = (params: VxeTabsDefines.TabChangeEventParams) => void
  export type TabChangeFail = (params: VxeTabsDefines.TabChangeFailEventParams) => void
  export type TabClose = (params: VxeTabsDefines.TabCloseEventParams) => void
  export type TabCloseFail = (params: VxeTabsDefines.TabCloseFailEventParams) => void
  export type TabClick = (params: VxeTabsDefines.TabClickEventParams) => void
  export type TabLoad = (params: VxeTabsDefines.TabLoadEventParams) => void
}

export namespace VxeTabsSlotTypes {
  export interface DefaultSlotParams {
    name: VxeTabsPropTypes.ModelValue
  }
  export interface TabPrefixSlotParams extends DefaultSlotParams {}
  export interface TabSuffixSlotParams extends DefaultSlotParams {}
  export interface TopSlotParams extends DefaultSlotParams {}
  export interface FooterSlotParams extends DefaultSlotParams {}
  export interface TitleSlotParams extends DefaultSlotParams {
    title: string
  }
}

export interface VxeTabsSlots {
  /**
   * 自定义插槽模板
   */
  [key: string]:
    | ((params: {
        name: VxeTabsPropTypes.ModelValue

        [key: string]: any
      }) => any)
    | undefined

  default?: (params: VxeTabsSlotTypes.DefaultSlotParams) => any
  'tab-prefix'?: (params: VxeTabsSlotTypes.TabPrefixSlotParams) => any
  /**
   * 自定义页签前缀模板
   */
  tabPrefix?: (params: VxeTabsSlotTypes.TabPrefixSlotParams) => any
  'tab-suffix'?: (params: VxeTabsSlotTypes.TabSuffixSlotParams) => any
  /**
   * 自定义页签后缀模板
   */
  tabSuffix?: (params: VxeTabsSlotTypes.TabSuffixSlotParams) => any
  /**
   * 自定义面板头部模板
   */
  header?(params: VxeTabsSlotTypes.TopSlotParams): any
  /**
   * 自定义面板底部模板
   */
  footer?(params: VxeTabsSlotTypes.FooterSlotParams): any

  /**
   * 已废弃，请使用 suffix
   * @deprecated
   */
  extra?: (params: VxeTabsSlotTypes.TabSuffixSlotParams) => any
}

export const Tabs: typeof VxeTabs
export default VxeTabs
