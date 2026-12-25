import { RenderFunction, SetupContext, Ref, ComputedRef } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, VxeComponentSizeType, ValueOf, VxeComponentIsVScrollbar, VxeUseInitVScrollbarReactData, VxeUseInitVScrollbarInternalData } from '@vxe-ui/core'
import { VxeContextMenuPropTypes, VxeContextMenuDefines } from './context-menu'
import { VxeTooltipPropTypes } from './tooltip'
import { VxeScrollbarProps } from './scrollbar'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeTree: DefineVxeComponentApp<VxeTreeProps, VxeTreeEventProps, VxeTreeSlots, VxeTreeMethods>
export type VxeTreeComponent = DefineVxeComponentOptions<VxeTreeProps, VxeTreeEventProps>

export type VxeTreeInstance<D = any> = DefineVxeComponentInstance<VxeTreeProps<D>, VxeTreeConstructor<D>>

export interface VxeTreeConstructor<D = any> extends VxeComponentBaseOptions, VxeTreeMethods<D> {
  props: VxeTreeProps
  context: SetupContext<VxeTreeEmits>
  internalData: TreeInternalData
  reactData: TreeReactData
  getRefMaps(): TreePrivateRef
  getComputeMaps(): TreePrivateComputed
  renderVN: RenderFunction
}

export interface TreePrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeTreePrivateRef extends TreePrivateRef { }

export namespace VxeTreePropTypes {
  /**
   * 数据
   */
  export type Data<D = any> = D[]
  /**
   * 是否加载中
   */
  export type Loading = boolean
  /**
   * 是否自动跟随父容器尺寸变化
   */
  export type AutoResize = boolean
  /**
   * 当内容过长时显示为省略号，该功能目前只能是 true 不支持关闭
   */
  export type ShowOverflow = boolean
  /**
   * 空数据时显示的内容
   */
  export type EmptyText = string | number
  /**
   * tooltip 配置项
   */
  export interface TooltipConfig<D = any> {
    /**
     * 当设置 show-overflow=true 的默认值
     */
    mode?: 'ellipsis' | 'title' | 'tooltip' | '' | null
    /**
     * 所有单元格开启工具提示
     */
    showAll?: boolean
    /**
     * 主题样式
     */
    theme?: VxeTooltipPropTypes.Theme
    /**
     * 鼠标是否可进入到 tooltip 中
     */
    enterable?: VxeTooltipPropTypes.Enterable
    /**
     * 鼠标移入后延时多少才显示 tooltip
     */
    enterDelay?: VxeTooltipPropTypes.EnterDelay
    /**
     * 鼠标移出后延时多少才隐藏 tooltip
     */
    leaveDelay?: VxeTooltipPropTypes.LeaveDelay
    /**
     * 宽度
     */
    width?: VxeTooltipPropTypes.Width
    /**
     * 树的高度
     */
    height?: VxeTooltipPropTypes.Height
    /**
     * 最小宽度
     */
    minWidth?: VxeTooltipPropTypes.MinWidth
    /**
     * 树最小高度
     */
    minHeight?: VxeTooltipPropTypes.MinHeight
    /**
     * 最大宽度
     */
    maxWidth?: VxeTooltipPropTypes.MaxWidth
    /**
     * 树的最大高度
     */
    maxHeight?: VxeTooltipPropTypes.MaxHeight
    /**
     * 显示为 HTML 标签
     */
    useHtml?: VxeTooltipPropTypes.UseHtml
    /**
     * 固定方向
     */
    placement?: VxeTooltipPropTypes.Placement
    /**
     * 默认方向
     */
    defaultPlacement?: VxeTooltipPropTypes.DefaultPlacement
    /**
     * 给下拉容器附加 className
     */
    popupClassName?: VxeTooltipPropTypes.PopupClassName
    /**
     * 该方法可以通过返回值来重写默认的提示内容
     */
    contentMethod?(params: { $tree: VxeTreeConstructor<D>; node: D; $event: any }): string | boolean | null | void
  }
  /**
   * 加载中配置项
   */
  export interface LoadingConfig {
    /**
     * 显示图标
     */
    icon?: string
    /**
     * 显示文字
     */
    text?: string
  }
  /**
   * 对于同一级的节点，每次只能展开一个
   */
  export type Accordion = boolean
  /**
   * 树的高度
   */
  export type Height = string | number
  /**
   * 树最小高度
   */
  export type MinHeight = string | number
  /**
   * 树的最大高度
   */
  export type MaxHeight = string | number
  /**
   * 用于 transform，父节点字段
   */
  export type ParentField = string
  /**
   * 节点选定值字段
   */
  export type ValueField = string
  /**
   * 节点主键字段
   */
  export type KeyField = string
  /**
   * 节点标题字段
   */
  export type TitleField = string
  /**
   * 子节点字段
   */
  export type ChildrenField = string
  /**
   * 只对 lazy 有效，是否懒加载子节点字段
   */
  export type HasChildField = string
  /**
   * 只对 lazy 有效，自定义子节点字段
   */
  export type MapChildrenField = string
  /**
   * 自动将列表转为树结构
   */
  export type Transform = boolean
  /**
   * 用于 transform 模式，指定根节点的父级节点值
   */
  export type RootParentValue = string | number | null
  /**
   * 用于 transform 模式，指定根节点的值
   */
  export type RootValues = (string | number)[]
  /**
   * 树节点触发方式
   */
  export type Trigger = '' | 'default' | 'node'
  /**
   * 已废弃，请使用 node-config.isCurrent
   */
  export type IsCurrent = boolean
  /**
   * 已废弃，请使用 node-config.isHover
   */
  export type IsHover = boolean
  /**
   * 是否显示连接线
   */
  export type ShowLine = boolean

  /**
   * 连接线配置项
   */
  export interface LineConfig {
    /**
     * 连接线的样式（实线、虚线、点线）
     */
    lineType?: 'solid' | 'dashed' | 'dotted' | '' | null
    /**
     * 连接线的宽度（单位 px）
     */
    lineWidth?: number | string
    /**
     * 连接线的颜色
     */
    lineColor?: string
    /**
     * 是否显示树的根节点连接线
     */
    showRootLine?: boolean
  }

  /**
   * 树节点的缩进
   */
  export type Indent = number
  /**
   * 默认展开所有节点（只会在初始化时被触发一次）
   */
  export type ExpandAll = boolean
  /**
   * 默认展开指定节点（只会在初始化时被触发一次）
   */
  export type ExpandNodeKeys = string[] | number[]
  /**
   * 是否显示单选框
   */
  export type ShowRadio = boolean
  /**
   * 双向绑定单选框值
   */
  export type CheckNodeKey = string | number | null
  /**
   * 单选框配置项
   */
  export interface RadioConfig<D = any> {
    /**
     * 严格模式，选中后不能取消
     */
    strict?: boolean
    /**
     * 节点显示方式
     */
    visibleMode?: 'all' | 'first' | 'last' | '' | null
    /**
     * 是否允许勾选的方法，该方法的返回值用来决定这一行的 radio 是否显示
     */
    visibleMethod?: (params: { $tree: VxeTreeConstructor; node: D }) => boolean
    /**
     * 节点可选中方式
     */
    checkMode?: 'all' | 'first' | 'last' | '' | null
    /**
     * 是否允许选中的方法，该方法的返回值用来决定这一行的 radio 是否可以选中
     */
    checkMethod?: (params: { $tree: VxeTreeConstructor; node: D }) => boolean
    /**
     * 高亮选中行
     */
    highlight?: boolean
    /**
     * 是否显示图标按钮
     */
    showIcon?: boolean
    /**
     * 树节点触发方式
     */
    trigger?: '' | 'default' | 'node'
  }
  /**
   * 双向绑定复选框值
   */
  export type CheckNodeKeys = (string | number | null)[]
  /**
   * 是否显示复选框
   */
  export type ShowCheckbox = boolean
  /**
   * 复选框配置项
   */
  export interface CheckboxConfig<D = any> {
    /**
     * 是否严格的遵循父子不互相关联的做法
     */
    checkStrictly?: boolean
    /**
     * 高亮勾选行
     */
    highlight?: boolean
    /**
     * 节点显示方式
     */
    visibleMode?: 'all' | 'first' | 'last' | '' | null
    /**
     * 是否允许勾选的方法，该方法的返回值用来决定这一行的 checkbox 是否显示
     */
    visibleMethod?: (params: { $tree: VxeTreeConstructor; node: D }) => boolean
    /**
     * 节点可选中方式
     */
    checkMode?: 'all' | 'first' | 'last' | '' | null
    /**
     * 是否允许勾选的方法，该方法的返回值用来决定这一行的 checkbox 是否可以勾选
     */
    checkMethod?: (params: { $tree: VxeTreeConstructor; node: D }) => boolean
    /**
     * 是否显示图标按钮
     */
    showIcon?: boolean
    /**
     * 树节点触发方式
     */
    trigger?: '' | 'default' | 'node'
    /**
     * 设置节点的样式
     */
    nodeStyle?: {
      /**
       * 设置半选节点的字体颜色
       */
      indeterminateColor?: string
      /**
       * 设置选中节点的字体颜色
       */
      checkedColor?: string
    }
  }
  /**
   * 节点配置项
   */
  export interface NodeConfig<D = any> {
    /**
     * 已废弃，请使用 node-config.isHover
     */
    isHover?: boolean
    /**
     * 已废弃，请使用 node-config.isCurrent
     */
    isCurrent?: boolean
    /**
     * 是否允许选中当前节点的方法，该方法的返回值用来决定这一节点是否可以选中
     */
    currentMethod?: (params: { node: D }) => boolean
    /**
     * 树节点触发方式
     */
    trigger?: '' | 'default' | 'all' | 'parent' | 'child'
  }
  /**
   * 是否使用懒加载（启用后只有指定 hasChildField 字段的节点才允许被点击）
   */
  export type Lazy = boolean
  /**
   * 该方法的返回值用来决定该树节点图标是否显示
   */
  export type VisibleMethod<D = any> = (params: { $tree: VxeTreeConstructor; node: D }) => boolean
  /**
   * 该方法在展开或关闭触发之前调用，可以通过返回值来决定是否允许继续执行
   */
  export type ToggleMethod<D = any> = (params: { $tree: VxeTreeConstructor; expanded: boolean; node: D }) => boolean
  /**
   * 只对 lazy 有效，该方法用于异步加载子节点
   */
  export type LoadMethod<D = any> = (params: { $tree: VxeTreeConstructor; node: D }) => Promise<any[]>
  /**
   * 是否显示图标按钮
   */
  export type ShowIcon = boolean
  /**
   * 自定义展开后显示的图标
   */
  export type IconOpen = string
  /**
   * 自定义收起后显示的图标
   */
  export type IconClose = string
  /**
   * 只对 lazy 有效，自定义懒加载中显示的图标
   */
  export type IconLoaded = string
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType

  interface SortConfigDefaultSort {
    /**
     * 列字段名
     */
    field: string
    /**
     * 排序方式
     */
    order: 'asc' | 'desc' | null
  }

  /**
   * 排序配置项
   */
  export interface SortConfig<D = any> {
    /**
     * 是否启用
     */
    enabled?: boolean
    /**
     * 默认排序
     */
    defaultSort?: SortConfigDefaultSort | SortConfigDefaultSort[]
    /**
     * 自定义排序方法，当触发排序时会调用该函数，返回排序后的列表
     */
    sortMethod?(params: {
      $tree: VxeTreeConstructor<D>
      /**
       * 数据
       */
      data: D[]
    }): any[]
  }

  /**
   * 行拖拽配置项
   */
  export type Drag = boolean
  /**
   * 行拖拽配置项
   */
  export interface DragConfig<D = any> {
    /**
     * 自定义图标
     */
    icon?: string
    /**
     * 是否显示图标按钮
     */
    showIcon?: boolean
    /**
     * 显示拖拽提示，拖拽过程中显示信息
     */
    showDragTip?: boolean
    /**
     * 树节点触发方式
     */
    trigger?: 'default' | 'node' | '' | null
    /**
     * 是否允许同级行拖拽，用于树结构，启用后允许同层级之间进行拖拽
     */
    isPeerDrag?: boolean
    /**
     * 是否跨节点拖拽，用于树结构，启用后允许跨级拖拽到其他的节点的子节点，除自身相邻节点之外
     */
    isCrossDrag?: boolean
    /**
     * 是否允许拖拽成目标节点的子级
     */
    isToChildDrag?: boolean
    /**
     * 是否允许将自己拖拽到子孙节点中
     */
    isSelfToChildDrag?: boolean
    /**
     * 需要 isToChildDrag 启用有效，只对 lazy 启用有效，是否在拖拽到未展开的懒加载树节点时，自动触发加载子级并将当前数据插入子级；如果已设置 isAutoExpandToChild 则该属性会被忽略
     */
    isAutoLazyLoadToChild?: boolean
    /**
     * 需要 isToChildDrag 启用有效，是否在拖拽成子级时自动展开目标节点
     */
    isAutoExpandToChild?: boolean
    /**
     * 是否允许在不同树之间进行拖拽
     */
    isCrossTreeDrag?: boolean
    /**
     * 是否显示拖拽辅助状态显示
     */
    showGuidesStatus?: boolean
    /**
     * 是否显示拖拽动画
     */
    animation?: boolean
    /**
     * 是否禁用拖拽按钮，该返回值决定是否为拖拽按钮禁用状态
     */
    disabledMethod?(params: { $tree: VxeTreeConstructor; node: D }): boolean
    /**
     * 是否显示拖拽按钮，该返回值决定该行是否显示拖拽按钮
     */
    visibleMethod?(params: { $tree: VxeTreeConstructor; node: D }): boolean
    /**
     * 自定义提示内容
     */
    tooltipMethod?(params: { $tree: VxeTreeConstructor; node: D }): string | number | null
    /**
     * 拖拽开始时，可以通过返回值是否允许拖拽
     */
    dragStartMethod?(params: VxeTreeDefines.NodeDragstartEventParams<D>): boolean
    /**
     * 拖拽结束时，可以通过返回值是否插入目标位置
     */
    dragEndMethod?(params: Omit<VxeTreeDefines.NodeDragendEventParams<D>, '_index'>): Promise<boolean> | boolean
    /**
     * 用于 isToChildDrag，在拖拽完成后，该方法的返回值用于决定是否拖拽成子级
     */
    dragToChildMethod?(params: Omit<VxeTreeDefines.NodeDragToChildMethod<D>, '_index'>): boolean
  }

  /**
   * 右键菜单配置项
   */
  export interface MenuConfig<D = any> {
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
    visibleMethod?(params: { $tree: VxeTreeConstructor; options: VxeContextMenuPropTypes.Options; node: D }): boolean
  }

  /**
   * 根据指定值对树节点进行过滤
   */
  export type FilterValue = string | number | null | undefined
  /**
   * 搜索配置项
   */
  export interface FilterConfig<D = any> {
    /**
     * 触发过滤时是否自动展开与收起全部节点
     */
    autoExpandAll?: boolean
    /**
     * 过滤之前的方法
     */
    beforeFilterMethod?(params: { $tree: VxeTreeConstructor; filterValue: FilterValue }): void
    /**
     * 自定义查找方法，当触发过滤时会调用该函数，返回是否有效
     */
    filterMethod?: (params: { $tree: VxeTreeConstructor; node: D; filterValue: FilterValue }) => boolean
    /**
     * 过滤之后的方法
     */
    afterFilterMethod?(params: { $tree: VxeTreeConstructor; filterValue: FilterValue }): void
  }

  /**
   * 纵向虚拟滚动配置项
   */
  export interface VirtualYConfig {
    /**
     * 指定大于指定节点时自动启动纵向虚拟滚动，如果为 0 则总是启用；如果需要关闭，可以设置 enabled 为 false
     */
    gt?: number
    /**
     * 指定每次渲染更多的数据，值越大渲染耗时就越久
     */
    oSize?: number
    /**
     * 是否启用
     */
    enabled?: boolean
  }
  /**
   * 是否使用虚拟滚动条
   */
  export type UseScrollbar = VxeComponentIsVScrollbar
  /**
   * 滚动条配置项
   */
  export interface ScrollbarConfig extends Pick<VxeScrollbarProps, 'xConfig' | 'yConfig' | 'padding' | 'autoHide' | 'fluentOverlay' | 'visible'> {
    /**
     * 滚动条宽度
     */
    width?: number | string
    /**
     * 树的高度
     */
    height?: number | string
  }
}

export interface VxeTreeProps<D = any> {
  /**
   * 数据
   */
  data?: VxeTreePropTypes.Data<D>
  /**
   * 是否自动跟随父容器尺寸变化
   */
  autoResize?: VxeTreePropTypes.AutoResize
  /**
   * 树的高度
   */
  height?: VxeTreePropTypes.Height
  /**
   * 树最小高度
   */
  minHeight?: VxeTreePropTypes.MinHeight
  /**
   * 树的最大高度
   */
  maxHeight?: VxeTreePropTypes.MaxHeight
  /**
   * 是否加载中
   */
  loading?: VxeTreePropTypes.Loading
  /**
   * 加载中配置项
   */
  loadingConfig?: VxeTreePropTypes.LoadingConfig
  /**
   * 空数据时显示的内容
   */
  emptyText?: VxeTreePropTypes.EmptyText
  /**
   * 对于同一级的节点，每次只能展开一个
   */
  accordion?: VxeTreePropTypes.Accordion
  /**
   * 用于 transform，父节点字段
   */
  parentField?: VxeTreePropTypes.ParentField
  /**
   * 节点选定值字段
   */
  valueField?: VxeTreePropTypes.ValueField
  /**
   * 节点主键字段
   */
  keyField?: VxeTreePropTypes.KeyField
  /**
   * 节点标题字段
   */
  titleField?: VxeTreePropTypes.TitleField
  /**
   * 子节点字段
   */
  childrenField?: VxeTreePropTypes.ChildrenField
  /**
   * 只对 lazy 有效，是否懒加载子节点字段
   */
  hasChildField?: VxeTreePropTypes.HasChildField
  /**
   * 只对 lazy 有效，自定义子节点字段
   */
  mapChildrenField?: VxeTreePropTypes.MapChildrenField
  /**
   * 当内容过长时显示为省略号，该功能目前只能是 true 不支持关闭
   */
  showOverflow?: VxeTreePropTypes.ShowOverflow
  /**
   * tooltip 配置项
   */
  tooltipConfig?: VxeTreePropTypes.TooltipConfig
  /**
   * 默认展开所有节点（只会在初始化时被触发一次）
   */
  expandAll?: VxeTreePropTypes.ExpandAll
  /**
   * 默认展开指定节点（只会在初始化时被触发一次）
   */
  expandNodeKeys?: VxeTreePropTypes.ExpandNodeKeys
  /**
   * 自动将列表转为树结构
   */
  transform?: VxeTreePropTypes.Transform
  /**
   * 用于 transform 模式，指定根节点的父级节点值
   */
  rootParentValue?: VxeTreePropTypes.RootParentValue
  /**
   * 用于 transform 模式，指定根节点的值
   */
  rootValues?: VxeTreePropTypes.RootValues
  /**
   * 树节点触发方式
   */
  trigger?: VxeTreePropTypes.Trigger
  /**
   * 已废弃，请使用 node-config.isCurrent
   */
  isCurrent?: VxeTreePropTypes.IsCurrent
  /**
   * 已废弃，请使用 node-config.isHover
   */
  isHover?: VxeTreePropTypes.IsHover
  /**
   * 是否显示连接线
   */
  showLine?: VxeTreePropTypes.ShowLine
  /**
   * 连接线配置项
   */
  lineConfig?: VxeTreePropTypes.LineConfig
  /**
   * 树节点的缩进
   */
  indent?: VxeTreePropTypes.Indent
  /**
   * 是否显示单选框
   */
  showRadio?: VxeTreePropTypes.ShowRadio
  /**
   * 双向绑定单选框值
   */
  checkNodeKey?: VxeTreePropTypes.CheckNodeKey
  /**
   * 单选框配置项
   */
  radioConfig?: VxeTreePropTypes.RadioConfig<D>
  /**
   * 是否显示复选框
   */
  showCheckbox?: VxeTreePropTypes.ShowCheckbox
  /**
   * 双向绑定复选框值
   */
  checkNodeKeys?: VxeTreePropTypes.CheckNodeKeys
  /**
   * 复选框配置项
   */
  checkboxConfig?: VxeTreePropTypes.CheckboxConfig<D>
  /**
   * 节点配置项
   */
  nodeConfig?: VxeTreePropTypes.NodeConfig<D>
  /**
   * 右键菜单配置项
   */
  menuConfig?: VxeTreePropTypes.MenuConfig<D>
  /**
   * 根据指定值对树节点进行过滤
   */
  filterValue?: VxeTreePropTypes.FilterValue
  /**
   * 搜索配置项
   */
  filterConfig?: VxeTreePropTypes.FilterConfig
  /**
   * 是否使用懒加载（启用后只有指定 hasChildField 字段的节点才允许被点击）
   */
  lazy?: VxeTreePropTypes.Lazy
  /**
   * 该方法的返回值用来决定该树节点图标是否显示
   */
  visibleMethod?: VxeTreePropTypes.VisibleMethod<D>
  /**
   * 该方法在展开或关闭触发之前调用，可以通过返回值来决定是否允许继续执行
   */
  toggleMethod?: VxeTreePropTypes.ToggleMethod<D>
  /**
   * 只对 lazy 有效，该方法用于异步加载子节点
   */
  loadMethod?: VxeTreePropTypes.LoadMethod<D>
  /**
   * 排序配置项
   */
  sortConfig?: VxeTreePropTypes.SortConfig<D>
  /**
   * 行拖拽配置项
   */
  drag?: VxeTreePropTypes.Drag
  /**
   * 行拖拽配置项
   */
  dragConfig?: VxeTreePropTypes.DragConfig
  /**
   * 是否显示图标按钮
   */
  showIcon?: VxeTreePropTypes.ShowIcon
  /**
   * 自定义展开后显示的图标
   */
  iconOpen?: VxeTreePropTypes.IconOpen
  /**
   * 自定义收起后显示的图标
   */
  iconClose?: VxeTreePropTypes.IconClose
  /**
   * 只对 lazy 有效，自定义懒加载中显示的图标
   */
  iconLoaded?: VxeTreePropTypes.IconLoaded
  /**
   * 尺寸
   */
  size?: VxeTreePropTypes.Size
  /**
   * 纵向虚拟滚动配置项
   */
  virtualYConfig?: VxeTreePropTypes.VirtualYConfig
  /**
   * 是否使用虚拟滚动条
   */
  useScrollbar?: VxeTreePropTypes.UseScrollbar
  /**
   * 滚动条配置项
   */
  scrollbarConfig?: VxeTreePropTypes.ScrollbarConfig
}

export interface TreePrivateComputed<D = any> {
  computeKeyField: ComputedRef<string>
  computeParentField: ComputedRef<string>
  computeChildrenField: ComputedRef<string>
  computeMapChildrenField: ComputedRef<string>
  computeRadioOpts: ComputedRef<VxeTreePropTypes.RadioConfig<D>>
  computeCheckboxOpts: ComputedRef<VxeTreePropTypes.CheckboxConfig<D>>
  computeNodeOpts: ComputedRef<VxeTreePropTypes.NodeConfig<D>>
  computeDragOpts: ComputedRef<VxeTreePropTypes.DragConfig<D>>
}
export interface VxeTreePrivateComputed extends TreePrivateComputed { }

export interface TreeReactData extends VxeUseInitVScrollbarReactData {
  parentHeight: number
  customHeight: number
  customMinHeight: number
  customMaxHeight: number
  currentNode: any
  scrollYLoad: boolean
  bodyHeight: number
  topSpaceHeight: number
  selectRadioKey: VxeTreePropTypes.CheckNodeKey | null
  treeList: any[]
  updateExpandedFlag: number
  updateCheckboxFlag: number
  updateLazyLoadFlag: number

  insertNodeFlag: number
  removeNodeFlag: number

  dragNode: any
  dragTipText: string
  isCrossDragNode: boolean

  tooltipStore: {
    visible: boolean
    node: any
  }
}

export interface TreeInternalData extends VxeUseInitVScrollbarInternalData {
  initialized?: boolean
  lastFilterValue?: string
  afterTreeList: any[]
  treeFullData: any[]
  afterVisibleList: any[]
  nodeMaps: Map<string | number, VxeTreeDefines.NodeCacheItem>
  indeterminateNodeMaps: Map<string | number, any>
  selectCheckboxMaps: Map<string | number, any>
  treeExpandedMaps: Set<string | number>
  treeExpandLazyLoadedMaps: Set<string | number>

  resizeObserver?: ResizeObserver

  scrollYStore: {
    startIndex: number
    endIndex: number
    visibleSize: number
    offsetSize: number
    rowHeight: number
  }
  lastScrollTime: number
  hpTimeout?: undefined | number
  tipTimeout?: any

  insertNodeMaps: Map<string | number, any>
  removeNodeMaps: Map<string | number, any>

  prevDragNode?: any
  prevDragToChild?: boolean
  prevDragPos?: 'top' | 'bottom' | ''
}

export interface TreeMethods<D = any> {
  dispatchEvent(type: ValueOf<VxeTreeEmits>, params: Record<string, any>, evnt: Event | null): void
  /**
   * 获取滚动视图元素
   */
  getScrollViewElem(): HTMLElement | null | undefined
  /**
   * 加载数据
   */
  loadData(data: any[]): Promise<any>
  /**
   * 加载数据并清除所有状态
   */
  reloadData(data: any[]): Promise<any>
  /**
   * 根据节点获取的主键
   * @param node
   */
  getNodeId(node: any): string
  /**
   * 根据唯一主键获取节点
   * @param nodeid
   */
  getNodeById(nodeid: string): D
  /**
   * 获取当前选中节点的主键
   */
  getCurrentNodeId(): string | number | null
  /**
   * 获取当前选中节点
   */
  getCurrentNode(): any | null
  /**
   * 清除当前选中节点
   */
  clearCurrentNode(): Promise<any>
  /**
   * 根据主键设置当前节点是否被选中
   */
  setCurrentNodeId(nodeKey: string | number | null): Promise<any>
  /**
   * 根据节点设置当前节点是否被选中
   */
  setCurrentNode(node: any): Promise<any>
  /**
   * 只对 show-radio 有效，获取单选框的节点对应的键值
   */
  getRadioNodeId(): string | number | null
  /**
   * 只对 show-radio 有效，获取单选框的节点
   */
  getRadioNode(): any | null
  /**
   * 用于 showRadio，手动清空单选框的
   */
  clearRadioNode(): Promise<any>
  /**
   * 只对 show-radio 有效，通过键值设置节点是否被选中
   */
  setRadioNodeId(nodeKey: string | number | null): Promise<any>
  /**
   * 用于 showRadio 单选框，设置指定节点为选中状态
   */
  setRadioNode(node: any): Promise<any>
  /**
   * 只对 show-checkbox 有效，获取复选框的节点对应的键值
   */
  getCheckboxNodeIds(): (string | number)[]
  /**
   * 只对 show-checkbox 有效，获取复选框的节点
   */
  getCheckboxNodes(): D[]
  /**
   * 只对 show-checkbox 有效，获取复选框的节点
   */
  getCheckboxRecords(): D[]
  /**
   * 用于 showCheckbox，手动清空复选框的
   */
  clearCheckboxNode(): Promise<{
    checkNodes: D[]
    checkNodeKeys: (string | number)[]
  }>
  /**
   * 用于 showCheckbox，设置所有节点的选中状态
   */
  setAllCheckboxNode(checked: boolean): Promise<{
    checkNodes: D[]
    checkNodeKeys: (string | number)[]
  }>
  /**
   * 用于 showCheckbox 复选框，设置指定节点为选中状态，第二个参数为选中与否
   */
  setCheckboxNode(nodeList: any | any[], checked: boolean): Promise<any>
  /**
   * 用于 showCheckbox 复选框，设置指定节点 key 为选中状态，第二个参数为选中与否
   */
  setCheckboxByNodeId(nodeKeys: string | number | null | (string | number | null)[], checked: boolean): Promise<any>
  /**
   * 已废弃，请使用 clearAllExpandNode
   * @deprecated
   */
  clearExpandNode(): Promise<any>
  /**
   * 手动清除所有树节点的展开状态
   */
  clearAllExpandNode(): Promise<any>
  /**
   * 设置指定节点 key 为展开状态，第二个参数为选中与否
   */
  setExpandByNodeId(nodeKeys: string | number | null | (string | number | null)[], expanded: boolean): Promise<any>
  /**
   * 设置指定节点为展开状态
   */
  setExpandNode(nodeList: any | any[], expanded: boolean): Promise<any>
  /**
   * 根据节点主键切换指定节点为展开状态
   */
  toggleExpandByNodeId(nodeKeys: string | number | null | (string | number | null)[]): Promise<any>
  /**
   * 切换指定节点为展开状态
   */
  toggleExpandNode(nodeList: any | any[]): Promise<any>
  /**
   * 设置全部节点为展开状态
   */
  setAllExpandNode(expanded: boolean): Promise<any>
  /**
   * 获取已展开的节点对应的键值
   */
  getExpandNodeIds(): (string | number)[]
  /**
   * 获取已展开的节点
   */
  getExpandNodes(): D[]
  /**
   * 重新懒加载树节点，并展开该节点
   * @param rows 指定行
   * @param autoExpand 默认true，自动展开
   */
  reloadExpandNode(node: any, autoExpand?: boolean): Promise<any>
  /**
   * 清除指定节点的懒加载状态，恢复成未加载之前状态
   */
  clearExpandLoaded(node: any): Promise<any>
  loadChildrenNode(node: any, childRecords: any[]): Promise<any>
  /**
   * 判断指定节点是否为展开状态
   */
  isExpandByNode(node: any): boolean
  /**
   * 用于 show-radio，根据节点主键判断指定节点是否为选中状态
   */
  isCheckedByRadioNodeId(nodeKey: string | number | null): boolean
  /**
   * 用于 show-radio，判断指定节点是否为选中状态
   */
  isCheckedByRadioNode(node: any): boolean
  /**
   * 用于 show-checkbox，根据节点主键判断指定节点是否为选中状态
   */
  isCheckedByCheckboxNodeId(nodeKey: string | number | null): boolean
  /**
   * 用于 show-checkbox，判断指定节点是否为半选状态
   */
  isIndeterminateByCheckboxNode(node: any): boolean
  /**
   * 用于 show-checkbox，判断指定节点是否为选中状态
   */
  isCheckedByCheckboxNode(node: any): boolean
  /**
   * 用于 show-checkbox，获取半选状态的节点
   */
  getCheckboxIndeterminateNodes(): D[]
  /**
   * 重新计算列表
   */
  recalculate(): Promise<void>
  /**
   * 获取数据的全量数据
   */
  getFullData(): D[]

  /**
   * 如果有滚动条，则滚动到对应的位置
   */
  scrollTo(
    x:
      | {
        top?: number | null
        left?: number | null
      }
      | number
      | null
      | undefined,
    y?: number | null
  ): Promise<void>
  /**
   * 如果有滚动条，则滚动到指定的节点位置
   */
  scrollToNode(node: any): Promise<void>
  /**
   * 如果有滚动条，则根据节点主键滚动到对应的节点位置
   */
  scrollToNodeId(nodeKey: string | number | null): Promise<void>

  /**
   * 手动清除滚动相关信息，还原到初始状态
   */
  clearScroll(): Promise<void>

  /**
   * 往表格插入临时数据，从第一个节点新增一个节点或多个节点新数据
   */
  insert(records: any): Promise<{ node: D; nodes: D[] }>
  /**
   * 用于 transform 模式，往表格指定节点中插入临时数据
   * 如果 node 为空则从插入到顶部，如果为树结构，则插入到目标节点顶部
   * 如果 node 为 -1 则从插入到底部，如果为树结构，则插入到目标节点底部
   * 如果 node 为有效节点则插入到该节点的位置，如果为树结构，则有插入到效的目标节点该节点的位置
   */
  insertAt(records: any, targetNodeOrNodeKey?: any | -1 | null): Promise<{ node: D; nodes: D[] }>
  /**
   * 用于 transform 模式，与 insertAt 节点为一致，区别就是会插入指定目标的到下一节点
   */
  insertNextAt(records: any, targetNodeOrNodeKey?: any | -1 | null): Promise<{ node: D; nodes: D[] }>
  /**
   * 用于树结构，往指定节点插入子级临时数据，从子级的第一行新增一行或多行新数据
   */
  insertChild(records: any, parentNodeOrParentId: any): Promise<{ node: D; nodes: D[] }>
  /**
   * 用于树结构，往指定节点插入子级临时数据
   * 如果 targetNode 为空则从插入到顶部，如果为树结构，则插入到目标节点顶部
   * 如果 targetNode 为 -1 则从插入到底部，如果为树结构，则插入到目标节点底部
   * 如果 targetNode 为有效行则插入到该行的位置，如果为树结构，则有插入到效的目标节点该行的位置
   */
  insertChildAt(records: any, parentNodeOrParentId: any, targetNodeOrNodeid: any | -1 | null): Promise<{ node: D; nodes: D[] }>
  /**
   * 与 insertChildAt 行为一致，区别就是会插入指定目标子级的到下一行
   */
  insertChildNextAt(records: any, parentNodeOrParentId: any, targetNodeOrNodeid: any | -1 | null): Promise<{ node: D; nodes: D[] }>
  /**
   * 判断行是否为新增的临时数据
   */
  isInsertByNode(node: any | null): boolean
  /**
   * 用于 transform 模式，删除指定节点数据，指定 node 或 [node, ...] 删除多条数据，如果为空则删除所有数据
   */
  remove(nodes?: any | any[]): Promise<{ node: D; nodes: D[] }>
  /**
   * 用于 transform 模式，获取新增的临时数据
   */
  getInsertRecords(): D[]
  /**
   * 用于 transform 模式，获取已删除的数据
   */
  getRemoveRecords(): D[]
  /**
   * 判断数据是否被删除
   */
  isRemoveByNode(node: any | null): boolean
  /**
   * 手动关闭工具提示
   */
  closeTooltip(): Promise<void>
  /**
   * 获取列表数据集
   * 获取新增、删除的数据
   */
  getRecordset(): {
    insertRecords: D[]
    removeRecords: D[]
  }
}
export interface VxeTreeMethods<D = any> extends TreeMethods<D> { }

export interface TreePrivateMethods {
    /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleData(force?: boolean): void
    /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  cacheNodeMap(isReset: boolean, isReLoaded: boolean): void
    /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  updateAfterDataIndex(): void
    /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  updateCheckboxStatus(): void
    /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  updateYSpace(): void
    /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  findNodeIndexOf(list: any[], node: any): number
    /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  eqNode(node1: any, node2: any): boolean
    /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleCrossTreeNodeDragInsertEvent(evnt: DragEvent): void
    /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleCrossTreeNodeDragCancelEvent(evnt: DragEvent): void
    /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleCrossTreeNodeDragFinishEvent(evnt: DragEvent): void
    /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleCrossTreeNodeDragoverEmptyEvent(evnt: DragEvent): void
    /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  hideCrossTreeNodeDropClearStatus(): void
}
export interface VxeTreePrivateMethods extends TreePrivateMethods { }

export type VxeTreeEmits = [
  'update:modelValue',
  'update:checkNodeKey',
  'update:checkNodeKeys',
  'node-click',
  'node-dblclick',
  'current-change',
  'radio-change',
  'checkbox-change',
  'load-success',
  'load-error',
  'scroll',
  'node-dragstart',
  'node-dragover',
  'node-dragend',
  'node-remove-dragend',
  'node-insert-dragend',
  'node-expand',
  'node-menu',
  'menu-click'
]

export namespace VxeTreeDefines {
  export interface TreeEventParams<D = any> extends VxeComponentEventParams {
    $tree: VxeTreeConstructor<D>
  }

  export interface NodeCacheTreeLineData {
    type: string; // 'v', 'h', 'v cut-full', 'v cut-top', 'v cut-bottom'
    style: Record<string, string>;
  }

  export interface NodeCacheItem {
    item: any
    index: number
    $index: number
    _index: number
    items: any[]
    nodes: any[]
    parent: any
    level: number
    treeIndex: number
    lineCount: number
    treeLoaded: boolean
    linesMask: number
    treeLines?: NodeCacheTreeLineData[]
  }

  export interface NodeDragstartEventParams<D = any> {
    node: D
  }

  export interface NodeDragoverEventParams<D = any> {
    oldNode: D
    targetNode: D
    dragNode: D
    dragPos: 'top' | 'bottom'
    offsetIndex: 0 | 1
  }

  export interface NodeDragendEventParams<D = any> {
    newNode: D
    oldNode: D
    dragNode: D
    dragPos: 'top' | 'bottom'
    dragToChild: boolean
    offsetIndex: 0 | 1
    _index: {
      newIndex: number
      oldIndex: number
    }
  }

  export interface NodeDragToChildMethod<D = any> extends NodeDragendEventParams<D> { }

  export interface NodeClickParams<D = any> {
    node: D
  }
  export interface NodeClickEventParams<D = any> extends TreeEventParams<D>, NodeClickParams<D> { }

  export interface NodeDblclickEventParams<D = any> extends NodeClickEventParams<D> { }

  export interface CurrentChangeEventParams<D = any> extends TreeEventParams<D> {
    node: D
    checked: boolean
  }

  export interface RadioChangeEventParams<D = any> extends TreeEventParams<D> {
    node: D
    checked: boolean
    value: VxeTreePropTypes.CheckNodeKey
  }
  export interface CheckboxChangeEventParams<D = any> extends TreeEventParams<D> {
    node: D
    checked: boolean
    value: VxeTreePropTypes.CheckNodeKeys
  }

  export interface LoadSuccessEventParams<D = any> extends TreeEventParams<D> {
    node: D
  }

  export interface LoadErrorEventParams<D = any> extends TreeEventParams<D> {
    node: D
  }

  export interface NodeExpandEventParams<D = any> extends NodeClickEventParams<D> {
    expanded: boolean
  }

  export interface NodeMenuEventParams<D = any> extends TreeEventParams<D> {
    node: D
  }
  export interface MenuClickEventParams<D = any> extends TreeEventParams<D> {
    node: D
    menu: VxeContextMenuDefines.MenuFirstOption | VxeContextMenuDefines.MenuChildOption

    /**
     * @deprecated
     */
    option: VxeContextMenuDefines.MenuFirstOption | VxeContextMenuDefines.MenuChildOption
  }
}

export type VxeTreeEventProps<D = any> = {
  /**
   * 树节点被单击时会触发该事件
   */
  onNodeClick?: VxeTreeEvents.NodeClick<D>
  /**
   * 树节点被双击时会触发该事件
   */
  onNodeDblclick?: VxeTreeEvents.NodeDblclick<D>
  /**
   * 用于 node-config.isCurrent 树节点被选中时会触发该事件
   */
  onCurrentChange?: VxeTreeEvents.CurrentChange<D>
  /**
   * 用于 show-radio 单选框值被改变时会触发该事件
   */
  onRadioChange?: VxeTreeEvents.RadioChange<D>
  /**
   * 用于 show-checkbox 复选框值被改变时会触发该事件
   */
  onCheckboxChange?: VxeTreeEvents.CheckboxChange<D>
  /**
   * 只对 lazy 有效，懒加载完成时会触发该事件
   */
  onLoadSuccess?: VxeTreeEvents.LoadSuccess<D>
  /**
   * 只对 lazy 有效，懒加载失败时会触发该事件
   */
  onLoadError?: VxeTreeEvents.LoadError<D>
  /**
   * 用于 drag-config，当节点拖拽开始时会触发该事件
   */
  onNodeDragstart?: VxeTreeEvents.NodeDragstart<D>
  /**
   * 用于 drag-config，当节点拖拽过程中会触发该事件
   */
  onNodeDragover?: VxeTreeEvents.NodeDragover<D>
  /**
   * 用于 drag-config，当节点拖拽结束时会触发该事件
   */
  onNodeDragend?: VxeTreeEvents.NodeDragend<D>
  /**
   * 在节点展开或收起时会触发该事件
   */
  onNodeExpand?: VxeTreeEvents.NodeExpand<D>
  /**
   * 在该节点中右键时会触发该事件
   */
  onNodeMenu?: VxeTreeEvents.NodeMenu<D>
  /**
   * 只对 menu-config 配置时有效，当点击右键菜单时会触发该事件
   */
  onMenuClick?: VxeTreeEvents.MenuClick<D>
}

export interface VxeTreeListeners<D = any> {
  /**
   * 树节点被单击时会触发该事件
   */
  nodeClick?: VxeTreeEvents.NodeClick<D>
  /**
   * 树节点被双击时会触发该事件
   */
  nodeDblclick?: VxeTreeEvents.NodeDblclick<D>
  /**
   * 用于 node-config.isCurrent 树节点被选中时会触发该事件
   */
  currentChange?: VxeTreeEvents.CurrentChange<D>
  /**
   * 用于 show-radio 单选框值被改变时会触发该事件
   */
  radioChange?: VxeTreeEvents.RadioChange<D>
  /**
   * 用于 show-checkbox 复选框值被改变时会触发该事件
   */
  checkboxChange?: VxeTreeEvents.CheckboxChange<D>
  /**
   * 只对 lazy 有效，懒加载完成时会触发该事件
   */
  loadSuccess?: VxeTreeEvents.LoadSuccess<D>
  /**
   * 只对 lazy 有效，懒加载失败时会触发该事件
   */
  loadError?: VxeTreeEvents.LoadError<D>
  /**
   * 用于 drag-config，当节点拖拽开始时会触发该事件
   */
  nodeDragstart?: VxeTreeEvents.NodeDragstart<D>
  /**
   * 用于 drag-config，当节点拖拽过程中会触发该事件
   */
  nodeDragover?: VxeTreeEvents.NodeDragover<D>
  /**
   * 用于 drag-config，当节点拖拽结束时会触发该事件
   */
  nodeDragend?: VxeTreeEvents.NodeDragend<D>
  /**
   * 在节点展开活收起时会触发该事件
   */
  nodeExpand?: VxeTreeEvents.NodeExpand<D>
  /**
   * 在该节点中右键时会触发该事件
   */
  nodeMenu?: VxeTreeEvents.NodeMenu<D>
  /**
   * 只对 menu-config 配置时有效，当点击右键菜单时会触发该事件
   */
  menuClick?: VxeTreeEvents.MenuClick<D>
}

export namespace VxeTreeEvents {
  export type NodeClick<D = any> = (params: VxeTreeDefines.NodeClickEventParams<D>) => void
  export type NodeDblclick<D = any> = (params: VxeTreeDefines.NodeDblclickEventParams<D>) => void
  export type CurrentChange<D = any> = (params: VxeTreeDefines.CurrentChangeEventParams<D>) => void
  export type RadioChange<D = any> = (params: VxeTreeDefines.RadioChangeEventParams<D>) => void
  export type CheckboxChange<D = any> = (params: VxeTreeDefines.CheckboxChangeEventParams<D>) => void
  export type LoadSuccess<D = any> = (params: VxeTreeDefines.LoadSuccessEventParams<D>) => void
  export type LoadError<D = any> = (params: VxeTreeDefines.LoadErrorEventParams<D>) => void
  export type NodeDragstart<D = any> = (params: VxeTreeDefines.NodeDragstartEventParams<D>) => void
  export type NodeDragover<D = any> = (params: VxeTreeDefines.NodeDragoverEventParams<D>) => void
  export type NodeDragend<D = any> = (params: VxeTreeDefines.NodeDragendEventParams<D>) => void
  export type NodeExpand<D = any> = (params: VxeTreeDefines.NodeExpandEventParams<D>) => void
  export type NodeMenu<D = any> = (params: VxeTreeDefines.NodeMenuEventParams<D>) => void
  export type MenuClick<D = any> = (params: VxeTreeDefines.MenuClickEventParams<D>) => void
}

export namespace VxeTreeSlotTypes {
  export interface DefaultSlotParams {
    node: any
    isExpand: boolean
  }
  export interface IconSlotParams {
    node: any
    isExpand: boolean
  }
  export interface TitleSlotParams extends DefaultSlotParams { }
  export interface ExtraSlotParams extends DefaultSlotParams { }

  export interface HeaderSlotParams { }
  export interface FooterSlotParams { }
  export interface LoadingSlotParams { }
  export interface TooltipSlotParams {
    node: any
  }
  export interface EmptySlotParams { }

  export interface DragTipSlotParams {
    node: any
    tipContent: string
  }
}

export interface VxeTreeSlots {
  /**
   * 自定义图标插槽
   */
  icon?: (params: VxeTreeSlotTypes.IconSlotParams) => any
  /**
   * 自定义标题模板
   */
  title?: (params: VxeTreeSlotTypes.TitleSlotParams) => any
  /**
   * 自定义标题右侧模板
   */
  extra?: (params: VxeTreeSlotTypes.ExtraSlotParams) => any
  /**
   * 自定义头部模板
   */
  header?: (params: VxeTreeSlotTypes.HeaderSlotParams) => any
  /**
   * 自定义尾部模板
   */
  footer?: (params: VxeTreeSlotTypes.FooterSlotParams) => any
  /**
   * 自定义加载中模板
   */
  loading?: (params: VxeTreeSlotTypes.LoadingSlotParams) => any
  /**
   * 用于 show-overflow=tooltip，自定义单元格提示内容模板
   */
  tooltip?: (params: VxeTreeSlotTypes.TooltipSlotParams) => any
  /**
   * 自定义空数据时显示模板
   */
  empty?: (params: VxeTreeSlotTypes.EmptySlotParams) => any
  /**
   * 自定义拖拽提示模板
   */
  dragTip?: (params: VxeTreeSlotTypes.DragTipSlotParams) => any
  /**
   * 自定义拖拽提示模板
   */
  'drag-tip'?: (params: VxeTreeSlotTypes.DragTipSlotParams) => any
}

export const Tree: typeof VxeTree
export default VxeTree
