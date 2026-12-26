import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, ValueOf, VxeComponentSizeType } from '@vxe-ui/core'
import { VxeImagePreviewPropTypes } from './image-preview'
import { VxeImagePropTypes } from './image'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeImageGroup: DefineVxeComponentApp<VxeImageGroupProps, VxeImageGroupEventProps, VxeImageGroupSlots, VxeImageGroupMethods>
export type VxeImageGroupComponent = DefineVxeComponentOptions<VxeImageGroupProps, VxeImageGroupEventProps>

export type VxeImageGroupInstance = DefineVxeComponentInstance<VxeImageGroupProps, VxeImageGroupConstructor>

export interface VxeImageGroupConstructor extends VxeComponentBaseOptions, VxeImageGroupMethods {
  props: VxeImageGroupProps
  context: SetupContext<VxeImageGroupEmits>
  reactData: ImageGroupReactData
  getRefMaps(): ImageGroupPrivateRef
  getComputeMaps(): ImageGroupPrivateComputed
  renderVN: RenderFunction
}

export interface ImageGroupPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeImageGroupPrivateRef extends ImageGroupPrivateRef {}

export namespace VxeImageGroupPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * 点击图片后打开预览
   */
  export type ShowPreview = boolean
  /**
   * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
   */
  export type ZIndex = number
  /**
   * 链接列表
   */
  export type UrlList =
    | string
    | string[]
    | {
        url?: string
        alt?: string | number
      }[]
  /**
   * 图片样式
   */
  export interface ImageStyle {
    /**
     * 图片宽度
     */
    width?: number | string
    /**
     * 图片高度
     */
    height?: number | string
  }
  /**
   * 工具栏配置项
   */
  export type ToolbarConfig = VxeImagePreviewPropTypes.ToolbarConfig
  /**
   * 显示打印按钮
   */
  export type ShowPrintButton = boolean
  /**
   * 显示下载按钮
   */
  export type ShowDownloadButton = boolean
  /**
   * 自定义获取图片缩略图路径的方法
   */
  export type GetThumbnailUrlMethod = VxeImagePropTypes.GetThumbnailUrlMethod
}

export type VxeImageGroupProps = {
  /**
   * 尺寸
   */
  size?: VxeImageGroupPropTypes.Size
  /**
   * 点击图片后打开预览
   */
  showPreview?: VxeImageGroupPropTypes.ShowPreview
  /**
   * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
   */
  zIndex?: VxeImageGroupPropTypes.ZIndex
  /**
   * 链接列表
   */
  urlList?: VxeImageGroupPropTypes.UrlList
  /**
   * 图片样式
   */
  imageStyle?: VxeImageGroupPropTypes.ImageStyle
  /**
   * 工具栏配置项
   */
  toolbarConfig?: VxeImageGroupPropTypes.ToolbarConfig
  /**
   * 显示打印按钮
   */
  showPrintButton?: VxeImageGroupPropTypes.ShowPrintButton
  /**
   * 显示下载按钮
   */
  showDownloadButton?: VxeImageGroupPropTypes.ShowDownloadButton
  /**
   * 自定义获取图片缩略图路径的方法
   */
  getThumbnailUrlMethod?: VxeImageGroupPropTypes.GetThumbnailUrlMethod
}

export interface ImageGroupPrivateComputed {}
export interface VxeImageGroupPrivateComputed extends ImageGroupPrivateComputed {}

export interface ImageGroupReactData {}

export interface ImageGroupMethods {
  dispatchEvent(type: ValueOf<VxeImageGroupEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeImageGroupMethods extends ImageGroupMethods {}

export interface ImageGroupPrivateMethods {
  handleClickImgEvent(evnt: Event, params: { url: string }): void
}
export interface VxeImageGroupPrivateMethods extends ImageGroupPrivateMethods {}

export type VxeImageGroupEmits = ['click', 'change', 'rotate']

export namespace VxeImageGroupDefines {
  export interface ImageGroupEventParams extends VxeComponentEventParams {
    $imageGroup: VxeImageGroupConstructor
  }

  export interface ClickEventParams extends ImageGroupEventParams {
    url: string
  }

  export interface ChangeEventParams extends ImageGroupEventParams {
    url: string
    activeIndex: number
  }

  export interface RotateEventParams extends ImageGroupEventParams {
    url: string
    rotateValue: number
  }
}

export type VxeImageGroupEventProps = {
  onClick?: VxeImageGroupEvents.Click
  onChange?: VxeImageGroupEvents.Change
  onRotate?: VxeImageGroupEvents.Rotate
}

export interface VxeImageGroupListeners {
  /**
   * 在单击图片时触发该事件
   */
  click?: VxeImageGroupEvents.Click
  /**
   * 当有多种图片在切换图片时会触发该事件
   */
  change?: VxeImageGroupEvents.Change
  /**
   * 在图片旋转时会触发该事件
   */
  rotate?: VxeImageGroupEvents.Rotate
}

export namespace VxeImageGroupEvents {
  export type Click = (params: VxeImageGroupDefines.ClickEventParams) => void
  export type Change = (params: VxeImageGroupDefines.ChangeEventParams) => void
  export type Rotate = (params: VxeImageGroupDefines.RotateEventParams) => void
}

export namespace VxeImageGroupSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeImageGroupSlots {
  default: (params: VxeImageGroupSlotTypes.DefaultSlotParams) => any
}

export const ImageGroup: typeof VxeImageGroup
export default VxeImageGroup
