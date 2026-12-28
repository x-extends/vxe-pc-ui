import { RenderFunction, SetupContext, Ref, ComputedRef } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentSizeType, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams, ValueOf, VxeComponentSlotType, VxeComponentIsVScrollbar } from '@vxe-ui/core'
import { VxeScrollbarProps } from './scrollbar'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeModal: DefineVxeComponentApp<VxeModalProps, VxeModalEventProps, VxeModalSlots, VxeModalMethods>
export type VxeModalComponent = DefineVxeComponentOptions<VxeModalProps, VxeModalEventProps>

export type VxeModalInstance = DefineVxeComponentInstance<VxeModalProps, VxeModalConstructor>

export interface VxeModalConstructor extends VxeComponentBaseOptions, VxeModalMethods {
  props: VxeModalProps
  context: SetupContext<VxeModalEmits>
  reactData: ModalReactData
  getRefMaps(): ModalPrivateRef
  getComputeMaps(): ModalPrivateComputed
  renderVN: RenderFunction
}

export interface ModalPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeModalPrivateRef extends ModalPrivateRef {}

/**
 * 窗口类型
 */
export type ModalType = 'alert' | 'confirm' | 'message' | 'notification' | 'modal'

/**
 * 窗口状态
 */
export type ModalStatus = 'info' | 'success' | 'warning' | 'question' | 'error' | 'loading'

export type ModalPosition = {
  top?: number | string
  left?: number | string
}

/**
 * 窗口事件类型
 */
export type ModalEventTypes = 'model' | 'mask' | 'close' | 'confirm' | 'cancel' | 'exit' | 'exist'

export namespace VxeModalPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * v-model 绑定值
   */
  export type ModelValue = boolean
  /**
   * 权限码
   */
  export type PermissionCode = VxeComponentPermissionCodeType
  /**
   * 自定义权限判断方法
   */
  export type PermissionMethod = VxeComponentPermissionMethod
  /**
   * 窗口唯一标识
   */
  export type ID = string | null
  /**
   * 窗口类型
   */
  export type Type = ModalType
  /**
   * 是否加载中
   */
  export type Loading = boolean
  /**
   * 只对 type=alert,confirm,message 有效，消息状态
   */
  export type Status = ModalStatus
  /**
   * 自定义状态图标
   */
  export type IconStatus = string
  /**
   * 显示边框
   */
  export type Border = boolean
  /**
   * 给窗口附加 className
   */
  export type ClassName = string
  /**
   * 只对 type=message 有效，消息距离顶部的位置
   */
  export type Top = number | string
  /**
   * 只对 type=modal 有效，窗口的默认位置，可以设置为 center 居中显示
   */
  export type Position = 'center' | 'top-left' | 'top-right' | ModalPosition
  /**
   * 窗口的标题（支持开启国际化）
   */
  export type Title = string | number
  /**
   * 只对 type=message、notification 有效，自动关闭的延时，如果为 -1 禁用自动关闭
   */
  export type Duration = number | string
  /**
   * 显示的文本（支持开启国际化）
   */
  export type Content = number | string | null
  /**
   * 显示为 HTML 标签
   */
  export type UseHtml = boolean
  /**
   * 已废弃，请使用 content
   */
  export type Message = Content
  /**
   * 是否显示取消按钮
   */
  export type ShowCancelButton = boolean | null
  /**
   * 只对 type=confirm 有效，取消按钮的文本内容
   */
  export type CancelButtonText = string
  /**
   * 是否显示确认按钮
   */
  export type ShowConfirmButton = boolean | null
  /**
   * 只对 type=alert,confirm 有效，确定按钮的文本内容
   */
  export type ConfirmButtonText = string
  /**
   * 是否锁住页面，不允许窗口之外的任何操作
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
   * 是否允许点击遮罩层关闭窗口
   */
  export type MaskClosable = boolean
  /**
   * 是否允许按 Esc 键关闭窗口
   */
  export type EscClosable = boolean
  /**
   * 点击取消按钮时自动关闭窗口
   */
  export type CancelClosable = boolean
  /**
   * 点击确认按钮时自动关闭窗口
   */
  export type ConfirmClosable = boolean
  /**
   * 是否允许窗口边缘拖动调整窗口大小
   */
  export type Resize = boolean
  /**
   * 显示标题背景
   */
  export type ShowTitleBackground = boolean
  /**
   * 是否显示头部
   */
  export type ShowHeader = boolean
  /**
   * 是否显示底部
   */
  export type ShowFooter = boolean
  /**
   * 不建议使用，被 show-maximize 和 show-minimize 替换
   */
  export type ShowZoom = boolean
  /**
   * 是否预加载
   */
  export type Preload = boolean
  /**
   * 缩放配置项
   */
  export interface ZoomConfig {
    /**
     * 用于窗口最小化，排列模式，支持窗口最小化后的纵向和横向排列
     */
    minimizeLayout?: null | '' | 'vertical' | 'horizontal'
    /**
     * 用于窗口最小化，限制最小化窗口的数量
     */
    minimizeMaxSize?: number
    /**
     * 用于窗口最小化，自定义排列位置的方法，返回定位 top 和 left 信息
     */
    minimizeOffsetMethod?(params: { $modal: VxeModalConstructor; top: number; left: number }): {
      /**
       * 只对 type=message 有效，消息距离顶部的位置
       */
      top: number
      left: number
    }
    /**
     * 用于窗口最小化，设置窗口纵向排列的偏移量
     */
    minimizeVerticalOffset?: {
      /**
       * 只对 type=message 有效，消息距离顶部的位置
       */
      top?: number
      left?: number
    }
    /**
     * 用于窗口最小化，设置窗口横向排列的偏移量
     */
    minimizeHorizontalOffset?: {
      /**
       * 只对 type=message 有效，消息距离顶部的位置
       */
      top?: number
      left?: number
    }
  }
  /**
   * 是否显示最大化按钮
   */
  export type ShowMaximize = boolean
  /**
   * 是否显示最小化按钮
   */
  export type ShowMinimize = boolean
  /**
   * 是否显示关闭按钮
   */
  export type ShowClose = boolean
  /**
   * 只对 type=modal 有效，是否允许通过双击头部放大或还原窗口
   */
  export type DblclickZoom = boolean
  /**
   * 窗口的宽度
   */
  export type Width = number | string | null
  /**
   * 窗口的高度
   */
  export type Height = number | string | null
  /**
   * 窗口的最小宽度
   */
  export type MinWidth = number | string | null
  /**
   * 窗口的最小高度
   */
  export type MinHeight = number | string | null
  /**
   * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
   */
  export type ZIndex = number
  /**
   * 只对 resize 启用后有效，用于设置可拖动界限范围，如果为负数则允许拖动超出屏幕边界
   */
  export type MarginSize = number | string
  /**
   * 窗口打开时默认最大化显示（默认只会在首次打开触发一次，如果需要每次都发可以通过 remember 设置）
   */
  export type Fullscreen = boolean
  /**
   * 是否启用窗口拖动
   */
  export type Draggable = boolean
  /**
   * 记忆功能，会记住最后操作状态，再次打开窗口时还原窗口状态
   */
  export type Remember = boolean
  /**
   * 在窗口关闭时销毁内容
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
   * 是否启用 localStorage 本地保存，会将窗口拖动的状态保存到本地（需要有 id）
   */
  export type Storage = boolean
  /**
   * 只对 storage 有效，本地保存支持 indexedDB 和 localStorage，如果设置为 indexedDB，当运行环境不支持 indexedDB 时会自动降为 localStorage 模式
   */
  export type StoreDriver = 'indexedDB' | 'localStorage'
  /**
   * 窗口位置的本地存储键名
   */
  export type StorageKey = string
  /**
   * 是否开启动画效果
   */
  export type Animat = boolean
  /**
   * 显示边距
   */
  export type Padding = boolean
  /**
   * 在窗口隐藏之前执行，可以返回 Error 阻止关闭，支持异步
   */
  export type BeforeHideMethod = (params: { type: ModalEventTypes }) => Promise<any>
  /**
   * 自定义插槽模板
   */
  export type Slots = VxeModalSlots
  /**
   * 是否使用虚拟滚动条
   */
  export type UseScrollbar = VxeComponentIsVScrollbar
  /**
   * 滚动条配置项
   */
  export interface ScrollbarConfig extends Pick<VxeScrollbarProps, 'xConfig' | 'yConfig' | 'padding' | 'autoHide' | 'fluentOverlay' | 'visible' | 'className' | 'viewAttrs' | 'viewClassName' | 'viewInnerClassName'> {
    /**
     * 窗口的宽度
     */
    width?: number | string
    /**
     * 窗口的高度
     */
    height?: number | string
  }
}

export interface VxeModalProps {
  /**
   * 尺寸
   */
  size?: VxeModalPropTypes.Size
  /**
   * v-model 绑定值
   */
  modelValue?: VxeModalPropTypes.ModelValue
  /**
   * 权限码
   */
  permissionCode?: VxeModalPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeModalPropTypes.PermissionMethod
  /**
   * 设置唯一的 id（对于 Message 防止重复弹出 或 Storage 拖动状态保存等场景可能会用到）
   */
  id?: VxeModalPropTypes.ID
  /**
   * 窗口类型
   */
  type?: VxeModalPropTypes.Type
  /**
   * 是否加载中
   */
  loading?: VxeModalPropTypes.Loading
  /**
   * 只对 type=alert,confirm,message 有效，消息状态
   */
  status?: VxeModalPropTypes.Status
  /**
   * 自定义状态图标
   */
  iconStatus?: VxeModalPropTypes.IconStatus
  /**
   * 显示边框
   */
  border?: VxeModalPropTypes.Border
  /**
   * 给窗口附加 className
   */
  className?: VxeModalPropTypes.ClassName
  /**
   * 只对 type=message 有效，消息距离顶部的位置
   */
  top?: VxeModalPropTypes.Top
  /**
   * 只对 type=modal 有效，窗口的默认位置，可以设置为 center 居中显示
   */
  position?: VxeModalPropTypes.Position
  /**
   * 窗口的标题（支持开启国际化）
   */
  title?: VxeModalPropTypes.Title
  /**
   * 只对 type=message、notification 有效，自动关闭的延时，如果为 -1 禁用自动关闭
   */
  duration?: VxeModalPropTypes.Duration
  /**
   * 显示的文本（支持开启国际化）
   */
  content?: VxeModalPropTypes.Content
  /**
   * 显示为 HTML 标签
   */
  useHtml?: VxeModalPropTypes.UseHtml
  /**
   * 是否显示取消按钮
   */
  showCancelButton?: VxeModalPropTypes.ShowCancelButton
  /**
   * 只对 type=confirm 有效，取消按钮的文本内容
   */
  cancelButtonText?: VxeModalPropTypes.CancelButtonText
  /**
   * 是否显示确认按钮
   */
  showConfirmButton?: VxeModalPropTypes.ShowConfirmButton
  /**
   * 只对 type=alert,confirm 有效，确定按钮的文本内容
   */
  confirmButtonText?: VxeModalPropTypes.ConfirmButtonText
  /**
   * 是否锁住页面，不允许窗口之外的任何操作
   */
  lockView?: VxeModalPropTypes.LockView
  /**
   * 是否锁住滚动条，不允许页面滚动
   */
  lockScroll?: VxeModalPropTypes.LockScroll
  /**
   * 是否显示遮罩层
   */
  mask?: VxeModalPropTypes.Mask
  /**
   * 是否允许点击遮罩层关闭窗口
   */
  maskClosable?: VxeModalPropTypes.MaskClosable
  /**
   * 是否允许按 Esc 键关闭窗口
   */
  escClosable?: VxeModalPropTypes.EscClosable
  /**
   * 点击取消按钮时自动关闭窗口
   */
  cancelClosable?: VxeModalPropTypes.CancelClosable
  /**
   * 点击确认按钮时自动关闭窗口
   */
  confirmClosable?: VxeModalPropTypes.ConfirmClosable
  /**
   * 是否允许窗口边缘拖动调整窗口大小
   */
  resize?: VxeModalPropTypes.Resize
  /**
   * 显示标题背景
   */
  showTitleBackground?: VxeModalPropTypes.ShowTitleBackground
  /**
   * 是否显示头部
   */
  showHeader?: VxeModalPropTypes.ShowHeader
  /**
   * 是否显示底部
   */
  showFooter?: VxeModalPropTypes.ShowFooter
  /**
   * 不建议使用，被 show-maximize 和 show-minimize 替换
   */
  showZoom?: VxeModalPropTypes.ShowZoom
  /**
   * 是否预加载
   */
  preload?: VxeModalPropTypes.Preload
  /**
   * 缩放配置项
   */
  zoomConfig?: VxeModalPropTypes.ZoomConfig
  /**
   * 是否显示最大化按钮
   */
  showMaximize?: VxeModalPropTypes.ShowMaximize
  /**
   * 是否显示最小化按钮
   */
  showMinimize?: VxeModalPropTypes.ShowMinimize
  /**
   * 是否显示关闭按钮
   */
  showClose?: VxeModalPropTypes.ShowClose
  /**
   * 只对 type=modal 有效，是否允许通过双击头部放大或还原窗口
   */
  dblclickZoom?: VxeModalPropTypes.DblclickZoom
  /**
   * 是否启用窗口拖动
   */
  draggable?: VxeModalPropTypes.Draggable
  /**
   * 窗口的宽度
   */
  width?: VxeModalPropTypes.Width
  /**
   * 窗口的高度
   */
  height?: VxeModalPropTypes.Height
  /**
   * 窗口的最小宽度
   */
  minWidth?: VxeModalPropTypes.MinWidth
  /**
   * 窗口的最小高度
   */
  minHeight?: VxeModalPropTypes.MinHeight
  /**
   * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
   */
  zIndex?: VxeModalPropTypes.ZIndex
  /**
   * 只对 resize 启用后有效，用于设置可拖动界限范围，如果为负数则允许拖动超出屏幕边界
   */
  marginSize?: VxeModalPropTypes.MarginSize
  /**
   * 窗口打开时默认最大化显示（默认只会在首次打开触发一次，如果需要每次都发可以通过 remember 设置）
   */
  fullscreen?: VxeModalPropTypes.Fullscreen
  /**
   * 记忆功能，会记住最后操作状态，再次打开窗口时还原窗口状态
   */
  remember?: VxeModalPropTypes.Remember
  /**
   * 在窗口关闭时销毁内容
   */
  destroyOnClose?: VxeModalPropTypes.DestroyOnClose
  /**
   * 设置标题内容过长时显示为省略号
   */
  showTitleOverflow?: VxeModalPropTypes.ShowTitleOverflow
  /**
   * 是否将弹框容器插入于 body 内
   */
  transfer?: VxeModalPropTypes.Transfer
  /**
   * 挂载到指定元素下，默认 body
   */
  appendTo?: VxeModalPropTypes.AppendTo
  /**
   * 是否在指定元素 append-to 的范围内显示
   */
  isWithinAppendTo?: VxeModalPropTypes.IsWithinAppendTo
  /**
   * 是否启用 localStorage 本地保存，会将窗口拖动的状态保存到本地（需要有 id）
   */
  storage?: VxeModalPropTypes.Storage
  /**
   * 只对 storage 有效，本地保存支持 indexedDB 和 localStorage，如果设置为 indexedDB，当运行环境不支持 indexedDB 时会自动降为 localStorage 模式
   */
  storeDriver?: VxeModalPropTypes.StoreDriver
  /**
   * 窗口位置的本地存储键名
   */
  storageKey?: VxeModalPropTypes.StorageKey
  /**
   * 是否开启动画效果
   */
  animat?: VxeModalPropTypes.Animat
  /**
   * 显示边距
   */
  padding?: VxeModalPropTypes.Padding
  /**
   * 在窗口隐藏之前执行，可以返回 Error 阻止关闭，支持异步
   */
  beforeHideMethod?: VxeModalPropTypes.BeforeHideMethod
  /**
   * 是否使用虚拟滚动条
   */
  useScrollbar?: VxeModalPropTypes.UseScrollbar
  /**
   * 滚动条配置项
   */
  scrollbarConfig?: VxeModalPropTypes.ScrollbarConfig
  /**
   * 自定义插槽模板
   */
  slots?: VxeModalPropTypes.Slots
  /**
   * 已废弃，请使用 content
   */
  message?: VxeModalPropTypes.Content
}

export interface ModalPrivateComputed {
  computeSize: ComputedRef<VxeModalPropTypes.Size>
  computeZoomOpts: ComputedRef<VxeModalPropTypes.ZoomConfig>
}
export interface VxeModalPrivateComputed extends ModalPrivateComputed {}

export interface ModalReactData {
  initialized: boolean
  visible: boolean
  contentVisible: boolean
  modalTop: number
  modalZindex: number
  prevZoomStatus: '' | 'minimize' | 'maximize'
  zoomStatus: '' | 'minimize' | 'maximize'
  revertLocat: {
    left: number
    top: number
    width: number
    height: number
  } | null
  prevLocat: {
    left: number
    top: number
    width: number
    height: number
  } | null
  firstOpen: boolean
  resizeFlag: number
}

export interface ModalInternalData {
  msgTimeout?: number
  isMoveStatus: boolean
}

export interface ModalMethods {
  dispatchEvent(type: ValueOf<VxeModalEmits>, params: Record<string, any>, evnt: Event | null): void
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
  /**
   * 获取窗口位置
   */
  getPosition(): {
    top?: number
    left?: number
  } | null
  /**
   * 设置窗口位置
   */
  setPosition(top?: number, left?: number): Promise<any>
  /**
   * 判断是否处于最小化
   */
  isMinimized(): boolean
  /**
   * 判断是否处于最大化
   */
  isMaximized(): boolean
  /**
   * 在窗口最大化/还原/最小化之间切换状态
   */
  zoom(type?: '' | 'minimize' | 'maximize' | 'revert'): Promise<'minimize' | 'maximize' | 'revert'>
  /**
   * 如果窗口处于常规状态，则最小化窗口
   */
  minimize(): Promise<{
    status: boolean
  }>
  /**
   * 如果窗口处于常规状态，则最大化窗口
   */
  maximize(): Promise<{
    status: boolean
  }>
  /**
   * 如果窗口处于最大化状态，则还原窗口
   */
  revert(): Promise<{
    status: boolean
  }>
}
export interface VxeModalMethods extends ModalMethods {}

export interface ModalPrivateMethods {}
export interface VxeModalPrivateMethods extends ModalPrivateMethods {}

export type VxeModalEmits = ['update:modelValue', 'show', 'hide', 'before-hide', 'close', 'confirm', 'cancel', 'zoom', 'resize', 'move']

export namespace VxeModalDefines {
  export interface ModalOptions extends VxeModalProps, VxeModalEventProps {
    key?: string | number
  }

  export interface MessageOptions extends Omit<VxeModalProps, 'type'>, VxeModalEventProps {
    key?: string | number
  }

  export interface NotificationOptions extends Omit<VxeModalProps, 'type'>, VxeModalEventProps {
    key?: string | number
  }

  export interface AlertOptions extends Omit<VxeModalProps, 'top' | 'duration'>, VxeModalEventProps {
    key?: string | number
  }

  export interface ConfirmOptions extends Omit<VxeModalProps, 'top' | 'duration'>, VxeModalEventProps {
    key?: string | number
  }

  interface ModalEventParams extends VxeComponentEventParams {
    $modal: VxeModalConstructor
  }

  interface ModalBaseParams {
    type: ModalEventTypes
  }

  export interface ShowParams extends ModalBaseParams {}
  export interface ShowEventParams extends ModalEventParams, ShowParams {}

  export interface HideParams extends ModalBaseParams {}
  export interface HideEventParams extends ModalEventParams, HideParams {}

  export interface BeforeHideParams extends ModalBaseParams {}
  export interface BeforeHideEventParams extends ModalEventParams, BeforeHideParams {}

  export interface ConfirmParams extends ModalBaseParams {}
  export interface ConfirmEventParams extends ModalEventParams, ConfirmParams {}

  export interface CancelParams extends ModalBaseParams {}
  export interface CancelEventParams extends ModalEventParams, CancelParams {}

  export interface CloseParams extends ModalBaseParams {}
  export interface CloseEventParams extends ModalEventParams, CloseParams {}

  export interface ZoomParams extends ModalBaseParams {}
  export interface ZoomEventParams extends ModalEventParams, ZoomParams {}

  export interface ResizeParams extends ModalBaseParams {}
  export interface ResizeEventParams extends ModalEventParams, ResizeParams {}

  export interface MoveParams extends ModalBaseParams {}
  export interface MoveEventParams extends ModalEventParams, MoveParams {}
}

export type VxeModalEventProps = {
  'onUpdate:modelValue'?: VxeModalEvents.UpdateModelValue
  onShow?: VxeModalEvents.Show
  onHide?: VxeModalEvents.Hide
  onBeforeHide?: VxeModalEvents.BeforeHide
  onConfirm?: VxeModalEvents.Confirm
  onCancel?: VxeModalEvents.Cancel
  onClose?: VxeModalEvents.Close
  onZoom?: VxeModalEvents.Zoom
  onResize?: VxeModalEvents.Resize
  onMove?: VxeModalEvents.Move
}

export interface VxeModalListeners {
  'update:modelValue'?: VxeModalEvents.UpdateModelValue
  /**
   * 在窗口显示时会触发该事件
   */
  show?: VxeModalEvents.Show
  /**
   * 在窗口隐藏时会触发该事件
   */
  hide?: VxeModalEvents.Hide
  beforeHide?: VxeModalEvents.BeforeHide
  /**
   * 点击确定按钮时会触发该事件
   */
  confirm?: VxeModalEvents.Confirm
  /**
   * 点击取消按钮时会触发该事件
   */
  cancel?: VxeModalEvents.Cancel
  /**
   * 点击关闭按钮时会触发该事件
   */
  close?: VxeModalEvents.Close
  /**
   * 窗口缩放时会触发该事件
   */
  zoom?: VxeModalEvents.Zoom
  /**
   * 窗口调整大小时会触发该事件
   */
  resize?: VxeModalEvents.Resize
  /**
   * 窗口移动时会触发该事件
   */
  move?: VxeModalEvents.Move
}

/**
 * 全局窗口控制器
 */
export interface ModalController {
  /**
   * 创建窗口
   * @param options 参数
   */
  open(options: VxeModalDefines.ModalOptions): Promise<ModalEventTypes>
  /**
   * 创建提示框
   * @param content 消息内容
   * @param title 标题
   * @param options 参数
   */
  alert(content: VxeModalPropTypes.Content, title?: VxeModalPropTypes.Title, options?: VxeModalDefines.AlertOptions): Promise<ModalEventTypes>
  /**
   * 创建提示框
   * @param options 参数
   */
  alert(options: VxeModalDefines.AlertOptions): Promise<ModalEventTypes>
  /**
   * 创建确认框
   * @param content 消息内容
   * @param title 标题
   * @param options 参数
   */
  confirm(content: VxeModalPropTypes.Content, title?: VxeModalPropTypes.Title, options?: VxeModalDefines.ConfirmOptions): Promise<ModalEventTypes>
  /**
   * 创建确认框
   * @param options 参数
   */
  confirm(options: VxeModalDefines.ConfirmOptions): Promise<ModalEventTypes>
  /**
   * 创建消息提示
   * @param content 消息内容
   * @param title 标题
   * @param options 参数
   */
  message(content: VxeModalPropTypes.Content, options?: VxeModalDefines.MessageOptions): Promise<ModalEventTypes>
  /**
   * 创建消息提示
   * @param options 参数
   */
  message(options: VxeModalDefines.MessageOptions): Promise<ModalEventTypes>
  /**
   * 创建消息通知
   * @param content 消息内容
   * @param title 标题
   * @param options 参数
   */
  notification(content: VxeModalPropTypes.Content, title?: VxeModalPropTypes.Title, options?: VxeModalDefines.NotificationOptions): Promise<ModalEventTypes>
  /**
   * 创建消息通知
   * @param options 参数
   */
  notification(options: VxeModalDefines.NotificationOptions): Promise<ModalEventTypes>
  /**
   * 获取动态的活动窗口
   * @param id 窗口唯一标识
   */
  get(id: string): VxeModalConstructor
  /**
   * 关闭动态的活动窗口，如果为空则关闭所有
   * @param id 窗口唯一标识
   */
  close(id?: VxeModalPropTypes.ID): Promise<any>
}

/**
 * @deprecated
 */
export interface ModalDefaultSlotParams {
  $modal: VxeModalConstructor
}
/**
 * @deprecated
 */
export interface ModalHeaderSlotParams extends ModalDefaultSlotParams {}
/**
 * @deprecated
 */
export interface ModalTitleSlotParams extends ModalDefaultSlotParams {}
/**
 * @deprecated
 */
export interface ModalFooterSlotParams extends ModalDefaultSlotParams {}

interface ModalVisibleParams {
  type: ModalEventTypes
}

export namespace VxeModalEvents {
  export type UpdateModelValue = (modelValue: VxeModalPropTypes.ModelValue) => void
  export type Show = (params: VxeModalDefines.ShowEventParams) => void
  export type Hide = (params: VxeModalDefines.HideEventParams) => void
  export type BeforeHide = (params: VxeModalDefines.BeforeHideEventParams) => void
  export type Confirm = (params: VxeModalDefines.ConfirmEventParams) => void
  export type Cancel = (params: VxeModalDefines.CancelEventParams) => void
  export type Close = (params: VxeModalDefines.CloseEventParams) => void
  export type Zoom = (params: VxeModalDefines.ZoomEventParams) => void
  export type Resize = (params: VxeModalDefines.ResizeEventParams) => void
  export type Move = (params: VxeModalDefines.MoveEventParams) => void
}

export namespace VxeModalSlotTypes {
  export interface DefaultSlotParams {
    $modal: VxeModalConstructor
  }

  export interface LeftSlotParams extends DefaultSlotParams {}
  export interface RightSlotParams extends DefaultSlotParams {}
  export interface AsideSlotParams extends DefaultSlotParams {}
  export interface HeaderSlotParams extends DefaultSlotParams {}
  export interface TitleSlotParams extends DefaultSlotParams {
    minimized: boolean
    maximized: boolean
  }
  export interface CornerSlotParams extends DefaultSlotParams {}
  export interface FooterSlotParams extends DefaultSlotParams {}
  export interface LeftfootSlotParams extends DefaultSlotParams {}
  export interface RightfootSlotParams extends DefaultSlotParams {}
}

export interface VxeModalSlots {
  /**
   * 窗口内容模板
   */
  default?: (params: VxeModalSlotTypes.DefaultSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType
  /**
   * 自定义左侧模板
   */
  left?: (params: VxeModalSlotTypes.LeftSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType
  /**
   * 自定义右侧模板
   */
  right?: (params: VxeModalSlotTypes.RightSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType
  /**
   * 窗口侧边栏的模板
   */
  aside?: (params: VxeModalSlotTypes.AsideSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType
  /**
   * 窗口头部的模板（如果使用了，则 slot title 无效）
   */
  header?: (params: VxeModalSlotTypes.HeaderSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType
  /**
   * 窗口标题的模板
   */
  title?: (params: VxeModalSlotTypes.TitleSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType
  /**
   * 窗口右上角的模板
   */
  corner?: (params: VxeModalSlotTypes.CornerSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType
  /**
   * 窗口底部的模板
   */
  footer?: (params: VxeModalSlotTypes.FooterSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType
  /**
   * 窗口底部左侧的模板
   */
  leftfoot?: (params: VxeModalSlotTypes.LeftfootSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType
  /**
   * 窗口底部右侧的模板
   */
  rightfoot?: (params: VxeModalSlotTypes.RightfootSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType
}

export const Modal: typeof VxeModal
export default VxeModal
