import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, ValueOf, VxeComponentSizeType } from '@vxe-ui/core'
import { VxeImagePreviewProps, VxeImagePreviewPropTypes, VxeImagePreviewListeners } from './image-preview'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeImage: DefineVxeComponentApp<VxeImageProps, VxeImageEventProps, VxeImageSlots, VxeImageMethods>
export type VxeImageComponent = DefineVxeComponentOptions<VxeImageProps, VxeImageEventProps>

export type VxeImageInstance = DefineVxeComponentInstance<VxeImageProps, VxeImageConstructor>

export interface VxeImageConstructor extends VxeComponentBaseOptions, VxeImageMethods {
  props: VxeImageProps
  context: SetupContext<VxeImageEmits>
  reactData: ImageReactData
  internalData: ImageInternalData
  getRefMaps(): ImagePrivateRef
  getComputeMaps(): ImagePrivateComputed
  renderVN: RenderFunction
}

export interface ImagePrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeImagePrivateRef extends ImagePrivateRef {}

export namespace VxeImagePropTypes {
  /**
   * 路径
   */
  export type Src =
    | string
    | string[]
    | {
        url?: string
        /**
         * 当图像无法显示时的替代文本
         */
        alt?: string | number
      }[]
  /**
   * 当图像无法显示时的替代文本
   */
  export type Alt = number | string
  /**
   * 懒加载
   */
  export type Loading = '' | 'lazy'
  /**
   * 标题
   */
  export type Title = number | string
  /**
   * 宽度
   */
  export type Width = number | string
  /**
   * 高度
   */
  export type Height = number | string
  /**
   * 最小宽度
   */
  export type MinWidth = number | string
  /**
   * 最小高度
   */
  export type MinHeight = number | string
  /**
   * 最大宽度
   */
  export type MaxWidth = number | string
  /**
   * 最大高度
   */
  export type MaxHeight = number | string
  /**
   * 圆形
   */
  export type Circle = boolean
  /**
   * 是否允许点击遮罩层关闭图片预览
   */
  export type MaskClosable = boolean
  /**
   * 工具栏配置
   */
  export type ToolbarConfig = VxeImagePreviewPropTypes.ToolbarConfig
  /**
   * 点击图片后打开预览
   */
  export type ShowPreview = boolean
  /**
   * 显示打印按钮
   */
  export type ShowPrintButton = boolean
  /**
   * 显示下载按钮
   */
  export type ShowDownloadButton = boolean
  /**
   * 是否允许拖拽
   */
  export type Draggable = boolean | string | null
  /**
   * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
   */
  export type ZIndex = number
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * 自定义获取图片缩略图路径的方法
   */
  export type GetThumbnailUrlMethod = (params: { $image: VxeImageConstructor; url: string }) => string
}

export interface VxeImageProps {
  /**
   * 路径
   */
  src?: VxeImagePropTypes.Src
  /**
   * 当图像无法显示时的替代文本
   */
  alt?: VxeImagePropTypes.Alt
  /**
   * 懒加载
   */
  loading?: VxeImagePropTypes.Loading
  /**
   * 标题
   */
  title?: VxeImagePropTypes.Title
  /**
   * 宽度
   */
  width?: VxeImagePropTypes.Width
  /**
   * 高度
   */
  height?: VxeImagePropTypes.Height
  /**
   * 最小宽度
   */
  minWidth?: VxeImagePropTypes.MinWidth
  /**
   * 最小高度
   */
  minHeight?: VxeImagePropTypes.MinHeight
  /**
   * 最大宽度
   */
  maxWidth?: VxeImagePropTypes.MaxWidth
  /**
   * 最大高度
   */
  maxHeight?: VxeImagePropTypes.MaxHeight
  /**
   * 圆形
   */
  circle?: VxeImagePropTypes.Circle
  /**
   * 是否允许点击遮罩层关闭图片预览
   */
  maskClosable?: VxeImagePropTypes.MaskClosable
  /**
   * 工具栏配置
   */
  toolbarConfig?: VxeImagePropTypes.ToolbarConfig
  /**
   * 点击图片后打开预览
   */
  showPreview?: VxeImagePropTypes.ShowPreview
  /**
   * 显示打印按钮
   */
  showPrintButton?: VxeImagePropTypes.ShowPrintButton
  /**
   * 显示下载按钮
   */
  showDownloadButton?: VxeImagePropTypes.ShowDownloadButton
  /**
   * 是否允许拖拽
   */
  draggable?: VxeImagePropTypes.Draggable
  /**
   * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
   */
  zIndex?: VxeImagePropTypes.ZIndex
  /**
   * 尺寸
   */
  size?: VxeImagePropTypes.Size
  /**
   * 自定义获取图片缩略图路径的方法
   */
  getThumbnailUrlMethod?: VxeImagePropTypes.GetThumbnailUrlMethod
}

export interface ImagePrivateComputed {}
export interface VxeImagePrivateComputed extends ImagePrivateComputed {}

export interface ImageReactData {}
export interface ImageInternalData {
  dgTime?: number
  mdTime?: number
}

export interface ImageMethods {
  dispatchEvent(type: ValueOf<VxeImageEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeImageMethods extends ImageMethods {}

export interface ImagePrivateMethods {}
export interface VxeImagePrivateMethods extends ImagePrivateMethods {}

export type VxeImageEmits = ['click', 'change', 'rotate', 'dragstart', 'drag', 'dragend']

export namespace VxeImageDefines {
  export interface ImageEventParams extends VxeComponentEventParams {
    $image: VxeImageConstructor
  }

  export interface ClickEventParams extends ImageEventParams {
    url: string
  }

  export interface ChangeEventParams extends ImageEventParams {
    url: string
    activeIndex: number
  }

  export interface RotateEventParams extends ImageEventParams {
    url: string
    rotateValue: number
  }

  export interface DragstartEventParams extends ImageEventParams {}
  export interface DragEventParams extends ImageEventParams {}
  export interface DragendEventParams extends ImageEventParams {}

  export type PreviewImageFunction = (
    options: VxeImagePreviewProps & {
      activeIndex?: VxeImagePreviewPropTypes.ModelValue
      escClosable?: boolean
      events?: VxeImagePreviewListeners
    }
  ) => Promise<any>
}

export type VxeImageEventProps = {
  onClick?: VxeImageEvents.Click
  onChange?: VxeImageEvents.Change
  onRotate?: VxeImageEvents.Rotate
  onDragstart?: VxeImageEvents.Dragstart
  onDrag?: VxeImageEvents.Drag
  onDragend?: VxeImageEvents.Dragend
}

export interface VxeImageListeners {
  /**
   * 在单击图片时触发该事件
   */
  click?: VxeImageEvents.Click
  /**
   * 当有多种图片在切换图片时会触发该事件
   */
  change?: VxeImageEvents.Change
  /**
   * 在图片旋转时会触发该事件
   */
  rotate?: VxeImageEvents.Rotate
  /**
   * 在图片拖拽开始时会触发该事件
   */
  dragstart?: VxeImageEvents.Dragstart
  /**
   * 在图片拖拽过程中会触发该事件
   */
  drag?: VxeImageEvents.Drag
  /**
   * 在图片拖拽结束时会触发该事件
   */
  dragend?: VxeImageEvents.Dragend
}

export namespace VxeImageEvents {
  export type Click = (params: VxeImageDefines.ClickEventParams) => void
  export type Change = (params: VxeImageDefines.ChangeEventParams) => void
  export type Rotate = (params: VxeImageDefines.RotateEventParams) => void
  export type Dragstart = (params: VxeImageDefines.DragstartEventParams) => void
  export type Drag = (params: VxeImageDefines.DragEventParams) => void
  export type Dragend = (params: VxeImageDefines.DragendEventParams) => void
}

export namespace VxeImageSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeImageSlots {
  default: (params: VxeImageSlotTypes.DefaultSlotParams) => any
}

export const Image: typeof VxeImage
export default VxeImage
