import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, VxeComponentSizeType, ValueOf } from '@vxe-ui/core'
import { VxeButtonProps } from './button'
import { VxeTableDefines, VxeTableConstructor, VxeTablePrivateMethods } from './table'
import { VxeGridConstructor } from './grid'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeToolbar: DefineVxeComponentApp<VxeToolbarProps, VxeToolbarEventProps, VxeToolbarSlots, VxeToolbarMethods>
export type VxeToolbarComponent = DefineVxeComponentOptions<VxeToolbarProps, VxeToolbarEventProps>

export type VxeToolbarInstance = DefineVxeComponentInstance<VxeToolbarProps, VxeToolbarConstructor>

export interface VxeToolbarConstructor extends VxeComponentBaseOptions, VxeToolbarMethods {
  props: VxeToolbarProps
  context: SetupContext<VxeToolbarEmits>
  reactData: ToolbarReactData
  getRefMaps(): ToolbarPrivateRef
  getComputeMaps(): ToolbarPrivateComputed
  renderVN: RenderFunction
}

export interface ToolbarPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeToolbarPrivateRef extends ToolbarPrivateRef {}

export namespace VxeToolbarPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * 唯一 ID 标识
   */
  export type Id = string
  /**
   * 是否加载中
   */
  export type Loading = boolean

  interface ResizableConfig {
    storage?: boolean
  }
  /**
   * 列宽拖动配置
   */
  export type Resizable = boolean | ResizableConfig
  /**
   * 列宽拖动配置项
   */
  export interface ResizableOpts extends ResizableConfig {}

  interface RefreshOptions {
    queryMethod?(params: { [key: string]: any }): any
    code?: 'query' | 'reload' | '' | null
    icon?: string
    iconLoading?: string
    /**
     * @deprecated 请使用 queryMethod
     */
    query?(params: { [key: string]: any }): Promise<any>
  }
  /**
   * 刷新按钮配置
   */
  export type Refresh = boolean | RefreshOptions

  interface ImportOptions {
    icon?: string
  }
  /**
   * 导入按钮配置（需要设置 "import-config"）
   */
  export type Import = boolean | ImportOptions

  interface ExportOptions {
    icon?: string
  }
  /**
   * 导出按钮配置（需要设置 "export-config"）
   */
  export type Export = boolean | ExportOptions

  /**
   * 打印参数配置项
   */
  export interface PrintOptions {
    /**
     * 自定义图标
     */
    icon?: string
  }
  /**
   * 打印按钮配置
   */
  export type Print = boolean | PrintOptions

  interface ZoomOptions {
    iconIn?: string
    iconOut?: string
  }
  /**
   * 最大化按钮配置项
   */
  export type Zoom = boolean | ZoomOptions

  interface CustomOptions {
    icon?: string

    /**
     * 已废弃，请使用 custom-config.trigger
     * @deprecated
     */
    trigger?: string
    /**
     * 已废弃，请使用 custom-config.immediate
     * @deprecated
     */
    immediate?: boolean
    /**
     * 已废弃，请使用 custom-config.storage
     * @deprecated
     */
    storage?: boolean
    /**
     * 已废弃，请使用 custom-config.checkMethod
     * @deprecated
     */
    checkMethod?(params: { column: VxeTableDefines.ColumnInfo }): boolean
    /**
     * 已废弃，请使用 custom-config.showFooter
     * @deprecated
     */
    showFooter?: boolean
    /**
     * 已废弃，请使用 custom-config.allowFixed
     * @deprecated
     */
    allowFixed?: boolean
    /**
     * 已废弃，请使用 custom-config.resetButtonText
     * @deprecated
     */
    resetButtonText?: string
    /**
     * 已废弃，请使用 custom-config.confirmButtonText
     * @deprecated
     */
    confirmButtonText?: string
    /**
     * 已废弃，请使用 custom-config.showFooter
     * @deprecated
     */
    isFooter?: boolean
  }
  /**
   * 个性化列配置
   */
  export type Custom = boolean | CustomOptions

  interface ButtonAndToolConfig extends VxeButtonProps {
    code?: string
    visible?: boolean
    params?: any
  }

  /**
   * 按钮渲染器配置项
   */
  export interface ButtonRender {
    /**
     * 渲染器名称
     */
    name?: string
    /**
     * 目标组件渲染的参数
     */
    props?: { [key: string]: any }
    /**
     * 目标组件渲染的属性
     */
    attrs?: { [key: string]: any }
    /**
     * 目标组件渲染的事件
     */
    events?: { [key: string]: (...args: any[]) => any }
  }
  /**
   * 按钮配置项
   */
  export interface ButtonConfig extends ButtonAndToolConfig {
    dropdowns?: ButtonConfig[]
    buttonRender?: ButtonRender
  }
  /**
   * 左侧按钮列表
   */
  export type Buttons = ButtonConfig[]

  /**
   * 工具渲染器配置项
   */
  export interface ToolRender {
    /**
     * 渲染器名称
     */
    name?: string
    /**
     * 目标组件渲染的参数
     */
    props?: { [key: string]: any }
    /**
     * 目标组件渲染的属性
     */
    attrs?: { [key: string]: any }
    /**
     * 目标组件渲染的事件
     */
    events?: { [key: string]: (...args: any[]) => any }
  }
  /**
   * 工具配置项
   */
  export interface ToolConfig extends ButtonAndToolConfig {
    dropdowns?: ToolConfig[]
    toolRender?: ToolRender
  }
  /**
   * 右侧工具列表
   */
  export type Tools = ToolConfig[]

  /**
   * 配套的样式
   */
  export type Perfect = boolean

  /**
   * 给工具栏 className
   */
  export type ClassName = string | ((params: { $toolbar: VxeToolbarConstructor }) => string)
}

export type VxeToolbarProps = {
  /**
   * 尺寸
   */
  size?: VxeToolbarPropTypes.Size
  /**
   * 唯一 ID 标识
   */
  id?: VxeToolbarPropTypes.Id
  /**
   * 是否加载中
   */
  loading?: VxeToolbarPropTypes.Loading
  /**
   * 列宽拖动配置
   */
  resizable?: VxeToolbarPropTypes.Resizable
  /**
   * 刷新按钮配置
   */
  refresh?: VxeToolbarPropTypes.Refresh
  /**
   * 刷新参数配置项
   */
  refreshOptions?: VxeToolbarPropTypes.RefreshOptions
  /**
   * 导入按钮配置（需要设置 "import-config"）
   */
  import?: VxeToolbarPropTypes.Import
  /**
   * 导入参数配置项
   */
  importOptions?: VxeToolbarPropTypes.ImportOptions
  /**
   * 导出按钮配置（需要设置 "export-config"）
   */
  export?: VxeToolbarPropTypes.Export
  /**
   * 导出参数配置项
   */
  exportOptions?: VxeToolbarPropTypes.ExportOptions
  /**
   * 打印按钮配置
   */
  print?: VxeToolbarPropTypes.Print
  /**
   * 打印参数配置项
   */
  printOptions?: VxeToolbarPropTypes.PrintOptions
  /**
   * 最大化按钮配置项
   */
  zoom?: VxeToolbarPropTypes.Zoom
  zoomOptions?: VxeToolbarPropTypes.ZoomOptions
  /**
   * 个性化列配置
   */
  custom?: VxeToolbarPropTypes.Custom
  /**
   * 个性化列参数配置项
   */
  customOptions?: VxeToolbarPropTypes.CustomOptions
  /**
   * 左侧按钮列表
   */
  buttons?: VxeToolbarPropTypes.Buttons
  /**
   * 右侧工具列表
   */
  tools?: VxeToolbarPropTypes.Tools
  /**
   * 配套的样式
   */
  perfect?: VxeToolbarPropTypes.Perfect
  /**
   * 给工具栏 className
   */
  className?: VxeToolbarPropTypes.ClassName
}

export interface ToolbarPrivateComputed {}
export interface VxeToolbarPrivateComputed extends ToolbarPrivateComputed {}

export interface ToolbarReactData {
  isRefresh: boolean
  connectFlag: 0
  columns: VxeTableDefines.ColumnInfo[]
}

export interface ToolbarInternalData {
  connectTable: (VxeTableConstructor<any> & VxeTablePrivateMethods<any>) | null | undefined
}

export interface ToolbarMethods {
  dispatchEvent(type: ValueOf<VxeToolbarEmits>, params: Record<string, any>, evnt: Event | null): void
  syncUpdate(params: { collectColumn: VxeTableDefines.ColumnInfo[]; $table: VxeTableConstructor }): void
}
export interface VxeToolbarMethods extends ToolbarMethods {}

export interface ToolbarPrivateMethods {}
export interface VxeToolbarPrivateMethods extends ToolbarPrivateMethods {}

export type VxeToolbarEmits = ['button-click', 'tool-click']

export namespace VxeToolbarDefines {
  export interface ToolbarEventParams<D = any> extends VxeComponentEventParams {
    $toolbar: VxeToolbarConstructor
    $table: VxeTableConstructor<D>
    $grid: VxeGridConstructor<D> | null | undefined
  }

  export interface ButtonClickEventParams<D = any> extends ToolbarEventParams<D> {
    code: string
    button: VxeToolbarPropTypes.ButtonConfig
  }

  export interface ToolClickEndEventParams<D = any> extends ToolbarEventParams<D> {
    code: string
    tool: VxeToolbarPropTypes.ToolConfig
  }
}

export type VxeToolbarEventProps<D = any> = {
  onButtonClick?: VxeToolbarEvents.ButtonClick<D>
  onToolClick?: VxeToolbarEvents.ToolClick<D>
}

export interface VxeToolbarListeners<D = any> {
  /**
   * 只对 buttons 配置时有效，当左侧按钮被点击时会后触发该事件
   */
  buttonClick?: VxeToolbarEvents.ButtonClick<D>
  /**
   * 只对 tools 配置时有效，当右侧工具被点击时会后触发该事件
   */
  toolClick?: VxeToolbarEvents.ToolClick<D>
}

export namespace VxeToolbarEvents {
  export type ButtonClick<D = any> = (params: VxeToolbarDefines.ButtonClickEventParams<D>) => void
  export type ToolClick<D = any> = (params: VxeToolbarDefines.ToolClickEndEventParams<D>) => void
}

export namespace VxeToolbarSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeToolbarSlots {
  /**
   * 按钮列表
   */
  buttons?: (params: VxeToolbarSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义左侧按钮列表前缀插槽模板
   */
  buttonPrefix?: (params: VxeToolbarSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义左侧按钮列表后缀插槽模板
   */
  buttonSuffix?: (params: VxeToolbarSlotTypes.DefaultSlotParams) => any
  /**
   * 右侧工具列表
   */
  tools?: (params: VxeToolbarSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义右侧工具列表前缀插槽模板
   */
  toolPrefix?: (params: VxeToolbarSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义右侧工具列表后缀插槽模板
   */
  toolSuffix?: (params: VxeToolbarSlotTypes.DefaultSlotParams) => any
}

export const Toolbar: typeof VxeToolbar
export default VxeToolbar
