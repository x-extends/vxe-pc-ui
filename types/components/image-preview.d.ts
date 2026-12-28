import { RenderFunction, SetupContext, Ref, ComputedRef } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams, ValueOf } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeImagePreview: DefineVxeComponentApp<VxeImagePreviewProps, VxeImagePreviewEventProps, VxeImagePreviewSlots, VxeImagePreviewMethods>
export type VxeImagePreviewComponent = DefineVxeComponentOptions<VxeImagePreviewProps, VxeImagePreviewEventProps>

export type VxeImagePreviewInstance = DefineVxeComponentInstance<VxeImagePreviewProps, VxeImagePreviewConstructor>

export interface VxeImagePreviewConstructor extends VxeComponentBaseOptions, VxeImagePreviewMethods {
  props: VxeImagePreviewProps
  context: SetupContext<VxeImagePreviewEmits>
  reactData: ImagePreviewReactData
  getRefMaps(): ImagePreviewPrivateRef
  getComputeMaps(): ImagePreviewPrivateComputed
  renderVN: RenderFunction
}

export interface ImagePreviewPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeImagePreviewPrivateRef extends ImagePreviewPrivateRef {}

export namespace VxeImagePreviewPropTypes {
  /**
   * 权限码
   */
  export type PermissionCode = VxeComponentPermissionCodeType
  /**
   * 自定义权限判断方法
   */
  export type PermissionMethod = VxeComponentPermissionMethod
  /**
   * v-model 绑定值
   */
  export type ModelValue = null | number
  /**
   * 图片路径
   */
  export type Url = string
  /**
   * 链接列表
   */
  export type UrlList = any[]
  /**
   * 路径取值字段
   */
  export type UrlField = string
  /**
   * 是否允许点击遮罩层关闭预览
   */
  export type MaskClosable = boolean
  /**
   * 用于设置图片可拖动界限范围
   */
  export type MarginSize = string | number
  /**
   * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
   */
  export type ZIndex = number
  /**
   * 显示打印按钮
   */
  export type ShowPrintButton = boolean
  /**
   * 显示下载按钮
   */
  export type ShowDownloadButton = boolean
  /**
   * 工具栏配置项
   */
  export interface ToolbarConfig {
    layouts?: ('PageNumber' | 'ZoomOut' | 'ZoomIn' | 'PctFull' | 'Pct11' | 'RotateLeft' | 'RotateRight' | 'Print' | 'Download')[]
    zoomOut?:
      | boolean
      | {
          icon?: string
        }
    zoomIn?:
      | boolean
      | {
          icon?: string
        }
    pctFull?:
      | boolean
      | {
          icon?: string
        }
    pct11?:
      | boolean
      | {
          icon?: string
        }
    rotateLeft?:
      | boolean
      | {
          icon?: string
        }
    rotateRight?:
      | boolean
      | {
          icon?: string
        }
    print?:
      | boolean
      | {
          icon?: string
        }
    download?:
      | boolean
      | {
          icon?: string
          /**
           * 用于 download-method ，图片下载之前方法，该方法的返回值用来决定文件是否可以被下载
           */
          beforeDownloadMethod?: BeforeDownloadMethod
          /**
           * 自定义图片下载，用于重写默认的下载方法
           */
          downloadMethod?: DownloadMethod
        }
  }
  /**
   * 用于 download-method ，图片下载之前方法，该方法的返回值用来决定文件是否可以被下载
   */
  export type BeforeDownloadMethod = undefined | ((params: { $imagePreview: VxeImagePreviewConstructor; url: any; index: number }) => boolean | Promise<boolean>)
  /**
   * 自定义图片下载，用于重写默认的下载方法
   */
  export type DownloadMethod = undefined | ((params: { $imagePreview: VxeImagePreviewConstructor; url: any; index: number }) => Promise<any>)
}

export type VxeImagePreviewProps = {
  /**
   * v-model 绑定值
   */
  modelValue?: VxeImagePreviewPropTypes.ModelValue
  /**
   * 权限码
   */
  permissionCode?: VxeImagePreviewPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeImagePreviewPropTypes.PermissionMethod
  /**
   * 链接列表
   */
  urlList?: VxeImagePreviewPropTypes.UrlList
  /**
   * 路径取值字段
   */
  urlField?: VxeImagePreviewPropTypes.UrlField
  /**
   * 是否允许点击遮罩层关闭预览
   */
  maskClosable?: VxeImagePreviewPropTypes.MaskClosable
  /**
   * 用于设置图片可拖动界限范围
   */
  marginSize?: VxeImagePreviewPropTypes.MarginSize
  /**
   * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
   */
  zIndex?: VxeImagePreviewPropTypes.ZIndex
  /**
   * 工具栏配置项
   */
  toolbarConfig?: VxeImagePreviewPropTypes.ToolbarConfig
  /**
   * 显示打印按钮
   */
  showPrintButton?: VxeImagePreviewPropTypes.ShowPrintButton
  /**
   * 显示下载按钮
   */
  showDownloadButton?: VxeImagePreviewPropTypes.ShowDownloadButton
  /**
   * 自定义图片下载，用于重写默认的下载方法
   */
  downloadMethod?: VxeImagePreviewPropTypes.DownloadMethod
  /**
   * 用于 download-method ，图片下载之前方法，该方法的返回值用来决定文件是否可以被下载
   */
  beforeDownloadMethod?: VxeImagePreviewPropTypes.BeforeDownloadMethod
}

export interface ImagePreviewPrivateComputed {
  computeImgList: ComputedRef<string[]>
}
export interface VxeImagePreviewPrivateComputed extends ImagePreviewPrivateComputed {}

export interface ImagePreviewReactData {
  activeIndex: undefined | VxeImagePreviewPropTypes.ModelValue
  offsetPct11: boolean
  offsetScale: number
  offsetRotate: number
  offsetLeft: number
  offsetTop: number
}

export interface ImagePreviewMethods {
  dispatchEvent(type: ValueOf<VxeImagePreviewEmits>, params: Record<string, any>, evnt: Event | null): void
}
export interface VxeImagePreviewMethods extends ImagePreviewMethods {}

export interface ImagePreviewPrivateMethods {}
export interface VxeImagePreviewPrivateMethods extends ImagePreviewPrivateMethods {}

export type VxeImagePreviewEmits = ['update:modelValue', 'change', 'download', 'download-fail', 'rotate', 'close']

export namespace VxeImagePreviewDefines {
  export interface ImagePreviewEventParams extends VxeComponentEventParams {
    $imagePreview: VxeImagePreviewConstructor
  }

  export type ToolbarCode = 'zoomOut' | 'zoomIn' | 'pctFull' | 'pct11' | 'rotateLeft' | 'rotateRight' | 'print' | 'download'

  export type ChangeParams = {
    url: string
    activeIndex: number
  }
  export interface ChangeEventParams extends ImagePreviewEventParams, ChangeParams {}

  export interface RotateEventParams extends ImagePreviewEventParams {
    url: string
    rotateValue: number
  }
}

export type VxeImagePreviewEventProps = {
  onChange?: VxeImagePreviewEvents.Change
  onRotate?: VxeImagePreviewEvents.Rotate
}

export interface VxeImagePreviewListeners {
  /**
   * 当有多种图片在切换图片时会触发该事件
   */
  change?: VxeImagePreviewEvents.Change
  /**
   * 在图片旋转时会触发该事件
   */
  rotate?: VxeImagePreviewEvents.Rotate
}

export namespace VxeImagePreviewEvents {
  export type Change = (params: VxeImagePreviewDefines.ChangeEventParams) => void
  export type Rotate = (params: VxeImagePreviewDefines.RotateEventParams) => void
}

export namespace VxeImagePreviewSlotTypes {
  export interface DefaultSlotParams {
    [key: string]: any
  }
}

export interface VxeImagePreviewSlots {
  default: (params: VxeImagePreviewSlotTypes.DefaultSlotParams) => any
}

export const ImagePreview: typeof VxeImagePreview
export default VxeImagePreview
