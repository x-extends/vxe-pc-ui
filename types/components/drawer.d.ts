import { RenderFunction, SetupContext, Ref } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams, VxeComponentSizeType, VxeComponentSlotType, ValueOf, VxeComponentIsVScrollbar } from '@vxe-ui/core'
import { VxeScrollbarProps } from './scrollbar'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeDrawer: DefineVxeComponentApp<VxeDrawerProps, VxeDrawerEventProps, VxeDrawerSlots, VxeDrawerMethods>
export type VxeDrawerComponent = DefineVxeComponentOptions<VxeDrawerProps, VxeDrawerEventProps>

export type VxeDrawerInstance = DefineVxeComponentInstance<VxeDrawerProps, VxeDrawerConstructor>

export interface VxeDrawerConstructor extends VxeComponentBaseOptions, VxeDrawerMethods {
  props: VxeDrawerProps
  context: SetupContext<VxeDrawerEmits>
  reactData: DrawerReactData
  getRefMaps(): DrawerPrivateRef
  getComputeMaps(): DrawerPrivateComputed
  renderVN: RenderFunction
}

export interface DrawerPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeDrawerPrivateRef extends DrawerPrivateRef {}

/**
 * 窗口类型
 */
export type DrawerPosition = 'top' | 'bottom' | 'left' | 'right'

/**
 * 窗口事件类型
 */
export type DrawerEventTypes = 'model' | 'mask' | 'close' | 'confirm' | 'cancel' | 'exit' | 'exist'

export namespace VxeDrawerPropTypes {
  /**
   * 权限码
   */
  export type PermissionCode = VxeComponentPermissionCodeType
  /**
   * 自定义权限判断方法
   */
  export type PermissionMethod = VxeComponentPermissionMethod
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * v-model 绑定值
   */
  export type ModelValue = boolean
  /**
   * 窗口唯一标识
   */
  export type ID = string | null
  /**
   * 是否加载中
   */
  export type Loading = boolean
  /**
   * 显示边框
   */
  export type Border = boolean
  /**
   * 给抽屉附加 className
   */
  export type ClassName = string
  /**
   * 只对 type=modal 有效，抽屉的默认位置，可以设置为 center 居中显示
   */
  export type Position = DrawerPosition
  /**
   * 抽屉的标题（支持开启国际化）
   */
  export type Title = string | number
  /**
   * 显示的文本（支持开启国际化）
   */
  export type Content = number | string | null
  /**
   * 显示为 HTML 标签
   */
  export type UseHtml = boolean
  /**
   * 是否显示取消按钮
   */
  export type ShowCancelButton = boolean | null
  /**
   * 只对 type=confirm 有效，取消按钮的文本内容
   */
  export type CancelButtonText = string
  /**
   * 是否显示取消按钮
   */
  export type ShowConfirmButton = boolean | null
  /**
   * 只对 type=alert,confirm 有效，确定按钮的文本内容
   */
  export type ConfirmButtonText = string
  /**
   * 是否锁住页面，不允许抽屉之外的任何操作
   */
  export type LockView = boolean
  /**
   * 是否锁住滚动条，不允许页面滚动
   */
  export type LockScroll = boolean
  /**
   * 是否显示遮罩层
   */
  export type Mask = boolean
  /**
   * 是否允许点击遮罩层关闭抽屉
   */
  export type MaskClosable = boolean
  /**
   * 是否允许按 Esc 键关闭抽屉
   */
  export type EscClosable = boolean
  /**
   * 点击取消按钮时自动关闭抽屉
   */
  export type CancelClosable = boolean
  /**
   * 点击确认按钮时自动关闭抽屉
   */
  export type ConfirmClosable = boolean
  /**
   * 是否显示头部
   */
  export type ShowHeader = boolean
  /**
   * 是否显示底部
   */
  export type ShowFooter = boolean
  /**
   * 是否显示关闭按钮
   */
  export type ShowClose = boolean
  /**
   * 是否预加载
   */
  export type Preload = boolean
  /**
   * 抽屉的宽度
   */
  export type Width = number | string
  /**
   * 抽屉的高度
   */
  export type Height = number | string
  /**
   * 抽屉最小宽度
   */
  export type MinWidth = number | string
  /**
   * 抽屉最小高度
   */
  export type MinHeight = number | string
  /**
   * 是否允许抽屉边缘拖动调整抽屉大小
   */
  export type Resize = boolean
  /**
   * 显示标题背景
   */
  export type ShowTitleBackground = boolean
  /**
   * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
   */
  export type ZIndex = number
  /**
   * 在抽屉关闭时销毁内容
   */
  export type DestroyOnClose = boolean
  /**
   * 设置标题内容过长时显示为省略号
   */
  export type ShowTitleOverflow = boolean
  /**
   * 是否将弹框容器插入于 body 内
   */
  export type Transfer = boolean
  /**
   * 挂载到指定元素下，默认 body
   */
  export type AppendTo = string | HTMLElement | ((params: {}) => string | HTMLElement)
  /**
   * 是否在指定元素 append-to 的范围内显示
   */
  export type IsWithinAppendTo = boolean
  /**
   * 显示边距
   */
  export type Padding = boolean
  /**
   * 在抽屉隐藏之前执行，可以返回 Error 阻止关闭，支持异步
   */
  export type BeforeHideMethod = (params: VxeDrawerDefines.DrawerVisibleParams) => Promise<any>
  /**
   * 自定义插槽模板
   */
  export type Slots = VxeDrawerSlots
  /**
   * 是否使用虚拟滚动条
   */
  export type UseScrollbar = VxeComponentIsVScrollbar
  /**
   * 滚动条配置项
   */
  export interface ScrollbarConfig extends Pick<VxeScrollbarProps, 'xConfig' | 'yConfig' | 'padding' | 'autoHide' | 'fluentOverlay' | 'visible' | 'className' | 'viewAttrs' | 'viewClassName' | 'viewInnerClassName'> {
    /**
     * 抽屉的宽度
     */
    width?: number | string
    /**
     * 抽屉的高度
     */
    height?: number | string
  }
}

export interface VxeDrawerProps {
  /**
   * 尺寸
   */
  size?: VxeDrawerPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxeDrawerPropTypes.ModelValue
  /**
   * 权限码
   */
  permissionCode?: VxeDrawerPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeDrawerPropTypes.PermissionMethod
  /**
   * 窗口唯一标识
   */
  id?: VxeDrawerPropTypes.ID
  /**
   * 是否加载中
   */
  loading?: VxeDrawerPropTypes.Loading
  /**
   * 显示边框
   */
  border?: VxeDrawerPropTypes.Border
  /**
   * 给抽屉附加 className
   */
  className?: VxeDrawerPropTypes.ClassName
  /**
   * 只对 type=modal 有效，抽屉的默认位置，可以设置为 center 居中显示
   */
  position?: VxeDrawerPropTypes.Position
  /**
   * 抽屉的标题（支持开启国际化）
   */
  title?: VxeDrawerPropTypes.Title
  /**
   * 显示的文本（支持开启国际化）
   */
  content?: VxeDrawerPropTypes.Content
  /**
   * 显示为 HTML 标签
   */
  useHtml?: VxeDrawerPropTypes.UseHtml
  /**
   * 是否显示取消按钮
   */
  showCancelButton?: VxeDrawerPropTypes.ShowCancelButton
  /**
   * 只对 type=confirm 有效，取消按钮的文本内容
   */
  cancelButtonText?: VxeDrawerPropTypes.CancelButtonText
  /**
   * 是否显示取消按钮
   */
  showConfirmButton?: VxeDrawerPropTypes.ShowConfirmButton
  /**
   * 只对 type=alert,confirm 有效，确定按钮的文本内容
   */
  confirmButtonText?: VxeDrawerPropTypes.ConfirmButtonText
  /**
   * 是否锁住页面，不允许抽屉之外的任何操作
   */
  lockView?: VxeDrawerPropTypes.LockView
  /**
   * 是否锁住滚动条，不允许页面滚动
   */
  lockScroll?: VxeDrawerPropTypes.LockScroll
  /**
   * 是否显示遮罩层
   */
  mask?: VxeDrawerPropTypes.Mask
  /**
   * 是否允许点击遮罩层关闭抽屉
   */
  maskClosable?: VxeDrawerPropTypes.MaskClosable
  /**
   * 是否允许按 Esc 键关闭抽屉
   */
  escClosable?: VxeDrawerPropTypes.EscClosable
  /**
   * 点击取消按钮时自动关闭抽屉
   */
  cancelClosable?: VxeDrawerPropTypes.CancelClosable
  /**
   * 点击确认按钮时自动关闭抽屉
   */
  confirmClosable?: VxeDrawerPropTypes.ConfirmClosable
  /**
   * 显示标题背景
   */
  showTitleBackground?: VxeDrawerPropTypes.ShowTitleBackground
  /**
   * 是否显示头部
   */
  showHeader?: VxeDrawerPropTypes.ShowHeader
  /**
   * 是否显示底部
   */
  showFooter?: VxeDrawerPropTypes.ShowFooter
  /**
   * 是否显示关闭按钮
   */
  showClose?: VxeDrawerPropTypes.ShowClose
  /**
   * 是否预加载
   */
  preload?: VxeDrawerPropTypes.Preload
  /**
   * 抽屉的宽度
   */
  width?: VxeDrawerPropTypes.Width
  /**
   * 抽屉的高度
   */
  height?: VxeDrawerPropTypes.Height
  /**
   * 抽屉最小宽度
   */
  minWidth?: VxeDrawerPropTypes.MinWidth
  /**
   * 抽屉最小高度
   */
  minHeight?: VxeDrawerPropTypes.MinHeight
  /**
   * 是否允许抽屉边缘拖动调整抽屉大小
   */
  resize?: VxeDrawerPropTypes.Resize
  /**
   * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
   */
  zIndex?: VxeDrawerPropTypes.ZIndex
  /**
   * 在抽屉关闭时销毁内容
   */
  destroyOnClose?: VxeDrawerPropTypes.DestroyOnClose
  /**
   * 设置标题内容过长时显示为省略号
   */
  showTitleOverflow?: VxeDrawerPropTypes.ShowTitleOverflow
  /**
   * 是否将弹框容器插入于 body 内
   */
  transfer?: VxeDrawerPropTypes.Transfer
  /**
   * 挂载到指定元素下，默认 body
   */
  appendTo?: VxeDrawerPropTypes.AppendTo
  /**
   * 是否在指定元素 append-to 的范围内显示
   */
  isWithinAppendTo?: VxeDrawerPropTypes.IsWithinAppendTo
  /**
   * 显示边距
   */
  padding?: VxeDrawerPropTypes.Padding
  /**
   * 在抽屉隐藏之前执行，可以返回 Error 阻止关闭，支持异步
   */
  beforeHideMethod?: VxeDrawerPropTypes.BeforeHideMethod
  /**
   * 自定义插槽模板
   */
  slots?: VxeDrawerPropTypes.Slots
  /**
   * 是否使用虚拟滚动条
   */
  useScrollbar?: VxeDrawerPropTypes.UseScrollbar
  /**
   * 滚动条配置项
   */
  scrollbarConfig?: VxeDrawerPropTypes.ScrollbarConfig
}

export interface DrawerPrivateComputed {}
export interface VxeDrawerPrivateComputed extends DrawerPrivateComputed {}

export interface DrawerReactData {
  initialized: boolean
  visible: boolean
  contentVisible: boolean
  drawerZIndex: number
  resizeFlag: number
}

export interface DrawerMethods {
  dispatchEvent(type: ValueOf<VxeDrawerEmits>, params: Record<string, any>, evnt: Event | null): void
  /**
   * 手动打开窗口
   */
  open(): Promise<any>
  /**
   * 手动关闭窗口
   */
  close(): Promise<any>
  /**
   * 获取当前窗口元素
   */
  getBox(): HTMLElement
}
export interface VxeDrawerMethods extends DrawerMethods {}

export interface DrawerPrivateMethods {}
export interface VxeDrawerPrivateMethods extends DrawerPrivateMethods {}

export type VxeDrawerEmits = ['update:modelValue', 'show', 'hide', 'before-hide', 'close', 'confirm', 'cancel', 'resize']

/**
 * 全局窗口控制器
 */
export interface DrawerController {
  /**
   * 创建窗口
   * @param options 参数
   */
  open(options: VxeDrawerDefines.DrawerOptions): Promise<DrawerEventTypes>
  /**
   * 获取动态的活动窗口
   * @param id 窗口唯一标识
   */
  get(id: string): VxeDrawerConstructor & VxeDrawerMethods
  /**
   * 关闭动态的活动窗口，如果为空则关闭所有
   * @param id 窗口唯一标识
   */
  close(id?: VxeDrawerPropTypes.ID): Promise<any>
}

export namespace VxeDrawerDefines {
  export interface DrawerEventParams extends VxeComponentEventParams {
    $drawer: VxeDrawerConstructor
  }

  export interface DrawerOptions extends VxeDrawerProps, VxeDrawerEventProps {
    key?: string | number
  }

  export interface DrawerVisibleParams {
    type: DrawerEventTypes
  }

  interface DrawerBaseParams extends DrawerVisibleParams {}

  export interface ShowParams extends DrawerBaseParams {}
  export interface ShowEventParams extends DrawerEventParams, ShowParams {}

  export interface HideParams extends DrawerBaseParams {}
  export interface HideEventParams extends DrawerEventParams, HideParams {}

  export interface BeforeHideParams extends DrawerBaseParams {}
  export interface BeforeHideEventParams extends DrawerEventParams, BeforeHideParams {}

  export interface ConfirmParams extends DrawerBaseParams {}
  export interface ConfirmEventParams extends DrawerEventParams, ConfirmParams {}

  export interface CancelParams extends DrawerBaseParams {}
  export interface CancelEventParams extends DrawerEventParams, CancelParams {}

  export interface CloseParams extends DrawerBaseParams {}
  export interface CloseEventParams extends DrawerEventParams, CloseParams {}

  export interface ResizeParams extends DrawerBaseParams {}
  export interface ResizeEventParams extends DrawerEventParams, ResizeParams {}
}

export type VxeDrawerEventProps = {
  'onUpdate:modelValue'?: VxeDrawerEvents.UpdateModelValue
  onShow?: VxeDrawerEvents.Show
  onHide?: VxeDrawerEvents.Hide
  onBeforeHide?: VxeDrawerEvents.BeforeHide
  onConfirm?: VxeDrawerEvents.Confirm
  onCancel?: VxeDrawerEvents.Cancel
  onClose?: VxeDrawerEvents.Close
  onResize?: VxeDrawerEvents.Resize
}

export interface VxeDrawerListeners {
  'update:modelValue'?: VxeDrawerEvents.UpdateModelValue
  /**
   * 在抽屉显示时会触发该事件
   */
  show?: VxeDrawerEvents.Show
  /**
   * 在抽屉隐藏时会触发该事件
   */
  hide?: VxeDrawerEvents.Hide
  beforeHide?: VxeDrawerEvents.BeforeHide
  /**
   * 点击确定按钮时会触发该事件
   */
  confirm?: VxeDrawerEvents.Confirm
  /**
   * 点击取消按钮时会触发该事件
   */
  cancel?: VxeDrawerEvents.Cancel
  /**
   * 点击关闭按钮时会触发该事件
   */
  close?: VxeDrawerEvents.Close
  /**
   * 抽屉调整大小时会触发该事件
   */
  resize?: VxeDrawerEvents.Resize
}

export namespace VxeDrawerEvents {
  export type UpdateModelValue = (modelValue: VxeDrawerPropTypes.ModelValue) => void
  export type Show = (params: VxeDrawerDefines.ShowEventParams) => void
  export type Hide = (params: VxeDrawerDefines.HideEventParams) => void
  export type BeforeHide = (params: VxeDrawerDefines.BeforeHideEventParams) => void
  export type Confirm = (params: VxeDrawerDefines.ConfirmEventParams) => void
  export type Cancel = (params: VxeDrawerDefines.CancelEventParams) => void
  export type Close = (params: VxeDrawerDefines.CloseEventParams) => void
  export type Resize = (params: VxeDrawerDefines.ResizeEventParams) => void
}

export namespace VxeDrawerSlotTypes {
  export interface DefaultSlotParams {
    $drawer: VxeDrawerConstructor
  }
  export interface LeftSlotParams extends DefaultSlotParams {}
  export interface RightSlotParams extends DefaultSlotParams {}
  export interface AsideSlotParams extends DefaultSlotParams {}
  export interface HeaderSlotParams extends DefaultSlotParams {}
  export interface TitleSlotParams extends DefaultSlotParams {}
  export interface CornerSlotParams extends DefaultSlotParams {}
  export interface FooterSlotParams extends DefaultSlotParams {}
  export interface LeftfootSlotParams extends DefaultSlotParams {}
  export interface RightfootSlotParams extends DefaultSlotParams {}
}

export interface VxeDrawerSlots {
  /**
   * 抽屉内容模板
   */
  default?: (params: VxeDrawerSlotTypes.DefaultSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType
  /**
   * 自定义左侧模板
   */
  left?: (params: VxeDrawerSlotTypes.LeftSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType
  /**
   * 自定义右侧模板
   */
  right?: (params: VxeDrawerSlotTypes.RightSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType
  /**
   * 抽屉侧边栏的模板
   */
  aside?: (params: VxeDrawerSlotTypes.AsideSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType
  /**
   * 抽屉头部的模板（如果使用了，则 slots.title 无效）
   */
  header?: (params: VxeDrawerSlotTypes.HeaderSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType
  /**
   * 抽屉标题的模板
   */
  title?: (params: VxeDrawerSlotTypes.TitleSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType
  /**
   * 抽屉右上角的模板
   */
  corner?: (params: VxeDrawerSlotTypes.TitleSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType
  /**
   * 抽屉底部的模板
   */
  footer?: (params: VxeDrawerSlotTypes.FooterSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType
  /**
   * 抽屉底部左侧的模板
   */
  leftfoot?: (params: VxeDrawerSlotTypes.LeftfootSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType
  /**
   * 抽屉底部右侧的模板
   */
  rightfoot?: (params: VxeDrawerSlotTypes.RightfootSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType
}

export const Drawer: typeof VxeDrawer
export default VxeDrawer
