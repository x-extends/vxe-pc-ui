import { RenderFunction, SetupContext, Ref, ComputedRef } from 'vue'
import { VxeComponentPermissionMethod, DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentPermissionCodeType, VxeComponentEventParams, ValueOf, VxeComponentSizeType } from '@vxe-ui/core'
import { VxeImagePropTypes } from './image'
import { VxeImagePreviewProps } from './image-preview'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeUpload: DefineVxeComponentApp<VxeUploadProps, VxeUploadEventProps, VxeUploadSlots, VxeUploadMethods>
export type VxeUploadComponent = DefineVxeComponentOptions<VxeUploadProps, VxeUploadEventProps>

export type VxeUploadInstance = DefineVxeComponentInstance<VxeUploadProps, VxeUploadConstructor>

export interface VxeUploadConstructor extends VxeComponentBaseOptions, VxeUploadMethods {
  props: VxeUploadProps
  context: SetupContext<VxeUploadEmits>
  reactData: UploadReactData
  getRefMaps(): UploadPrivateRef
  getComputeMaps(): UploadPrivateComputed
  renderVN: RenderFunction
}

export interface UploadPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeUploadPrivateRef extends UploadPrivateRef {}

export namespace VxeUploadPropTypes {
  /**
   * v-model 绑定值
   */
  export type ModelValue = VxeUploadDefines.FileObjItem | VxeUploadDefines.FileObjItem[] | string | string[]
  /**
   * 附加 className
   */
  export type ClassName = string | ((params: { $upload: VxeUploadConstructor }) => string)
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * 显示已上传的文件列表
   */
  export type ShowList = boolean
  /**
   * 显示更多的配置项，当文件超过指定数量时，自动收起，显示更多按钮，点击后可以显示全部
   */
  export interface MoreConfig {
    /**
     * 最大显示数量
     */
    maxCount?: number
    /**
     * 是否显示更多按钮
     */
    showMoreButton?: boolean
    /**
     * 排版方式，支持横向和纵向
     */
    layout?: '' | 'vertical' | 'horizontal'
    /**
     * 自动显示“更多”，“文件”，“图片”
     */
    moreButtonText?: string | ((params: { $upload: VxeUploadConstructor; options: VxeUploadDefines.FileObjItem[] }) => string | number)
  }
  /**
   * 上传模式
   */
  export type Mode = null | '' | 'all' | 'image'
  /**
   * 是否只读
   */
  export type Readonly = boolean
  /**
   * 是否禁用
   */
  export type Disabled = boolean
  /**
   * 权限码
   */
  export type PermissionCode = VxeComponentPermissionCodeType
  /**
   * 自定义权限判断方法
   */
  export type PermissionMethod = VxeComponentPermissionMethod
  /**
   * 是否自动上传，关闭后可以配合 submit 方法实现手动上传
   */
  export type AutoSubmit = boolean
  /**
   * 用于 mode=image，指定图片的类型列表
   */
  export type ImageTypes = string[]
  /**
   * 只对 mode=image 有效，图片配置项
   */
  export interface ImageConfig {
    /**
     * 图片宽度
     */
    width?: VxeImagePropTypes.Width
    /**
     * 图片高度
     */
    height?: VxeImagePropTypes.Height
    /**
     * 是否显示圆角图片
     */
    circle?: VxeImagePropTypes.Circle
  }
  /**
   * 已废弃，请使用 image-config
   */
  export interface ImageStyle {
    /**
     * 图片宽度
     */
    width?: VxeImagePropTypes.Width
    /**
     * 图片高度
     */
    height?: VxeImagePropTypes.Height
  }
  /**
   * 用于 mode=all，指定文件的类型列表
   */
  export type FileTypes = string[]
  /**
   * 用于 multiple=false，设置为单一模式后，绑定值由原先对象数组转为单个对象
   */
  export type SingleMode = boolean
  /**
   * 是否允许拖拽排序
   */
  export type DragSort = boolean
  /**
   * 启用拖拽上传功能
   */
  export type DragToUpload = boolean
  /**
   * 自定义拖拽时显示的提示语
   */
  export type DragPlaceholder = string
  /**
   * 启用粘贴上传功能
   */
  export type PasteToUpload = boolean
  /**
   * 是否支持文件夹上传，需配合 multiple 使用；开启后选择框改为选择文件夹，拖拽文件夹会递归读取内部文件
   */
  export type Directory = boolean
  /**
   * 主键字段名
   */
  export type KeyField = string
  /**
   * 设置绑定值为字符串模式，直接将值由原先对象数组转为字符数组
   */
  export type UrlMode = boolean
  /**
   * url-mode 开启时，是否将文件名附加到 URL 参数
   */
  export type UrlArgs = boolean
  /**
   * 是否多选
   */
  export type Multiple = boolean
  /**
   * 限制上传文件大小
   */
  export type LimitSize = number | string
  /**
   * 是否显示超出文件大小提示语
   */
  export type ShowLimitSize = boolean
  /**
   * 自定义超出文件大小时的提示语
   */
  export type LimitSizeText = number | string | ((params: { maxSize: number }) => number | string)
  /**
   * 限制上传文件数量
   */
  export type LimitCount = number | string
  /**
   * 是否显示超出文件数量提示语
   */
  export type ShowLimitCount = boolean
  /**
   * 自定义超出文件数量时的提示语
   */
  export type LimitCountText = number | string | ((params: { maxCount: number }) => number | string)
  /**
   * 文件字段名
   */
  export type NameField = string
  /**
   * 类型的字段名
   */
  export type TypeField = string
  /**
   * 路径的字段名
   */
  export type UrlField = string
  /**
   * 大小的字段名
   */
  export type SizeField = string
  /**
   * 是否显示上传按钮提示语
   */
  export type ShowTip = boolean
  /**
   * 用于 multiple，最大同时上传数量
   */
  export type MaxSimultaneousUploads = number | string
  /**
   * 自定义上传按钮提示语
   */
  export type TipText = number | string | ((params: {}) => number | string)
  /**
   * 自定义上传按钮文字
   */
  export type ButtonText = number | string | ((params: {}) => number | string)
  /**
   * 自定义上传按钮图标
   */
  export type ButtonIcon = string
  /**
   * 显示上传按钮的文字
   */
  export type ShowButtonText = boolean
  /**
   * 显示上传按钮的图标
   */
  export type ShowButtonIcon = boolean
  /**
   * 显示删除按钮
   */
  export type ShowRemoveButton = boolean
  /**
   * 显示下载按钮
   */
  export type ShowDownloadButton = boolean
  /**
   * 是否允许预览
   */
  export type ShowPreview = boolean
  /**
   * 显示上传错误状态，当上传失败时，会显示重新上传按钮
   */
  export type ShowErrorStatus = boolean
  /**
   * 是否显示上传进度，配合 upload-method 中调用更新进度值来实现
   */
  export type ShowProgress = boolean
  /**
   * 上传进度中显示的内容
   */
  export type ProgressText = number | string | ((params: {}) => number | string)
  /**
   * 关闭自动上传时，是否显示手动上传按钮
   */
  export type ShowSubmitButton = boolean
  /**
   * 当上传数量超过指定数量时，是否自动隐藏上传按钮
   */
  export type AutoHiddenButton = boolean
  /**
   * 显示上传按钮
   */
  export type ShowUploadButton = boolean
  /**
   * 预览图片配置项
   */
  export interface PreviewImageConfig extends Omit<VxeImagePreviewProps, 'modelValue' | 'urlList' | 'urlField'> {}
  /**
   * 自定义文件预览，用于重写默认的预览方法
   */
  export type PreviewMethod = undefined | ((params: { $upload: VxeUploadConstructor; option: VxeUploadDefines.FileObjItem }) => Promise<any>)
  /**
   * 选择文件之前的方法，该方法的返回值用来决定文件是否可以被添加到文件列表
   */
  export type BeforeSelectMethod = undefined | ((params: { $upload: VxeUploadConstructor; file: File }) => boolean)
  /**
   * 文件上传方法
   */
  export type UploadMethod = undefined | ((params: { $upload: VxeUploadConstructor; file: File; option: VxeUploadDefines.FileObjItem; updateProgress: (percentNum: number) => void }) => Promise<any>)
  /**
   * 用于 remove-method ，文件删除之前方法，该方法的返回值用来决定文件是否可以被删除
   */
  export type BeforeRemoveMethod = undefined | ((params: { $upload: VxeUploadConstructor; option: VxeUploadDefines.FileObjItem }) => boolean | Promise<boolean>)
  /**
   * 文件删除方法
   */
  export type RemoveMethod = undefined | ((params: { $upload: VxeUploadConstructor; option: VxeUploadDefines.FileObjItem }) => Promise<any>)
  /**
   * 用于 download-method ，文件下载之前方法，该方法的返回值用来决定文件是否可以被下载
   */
  export type BeforeDownloadMethod = undefined | ((params: { $upload: VxeUploadConstructor; option: VxeUploadDefines.FileObjItem }) => boolean | Promise<boolean>)
  /**
   * 自定义文件下载，用于重写默认的下载方法
   */
  export type DownloadMethod = undefined | ((params: { $upload: VxeUploadConstructor; option: VxeUploadDefines.FileObjItem }) => Promise<any>)
  /**
   * 自定义获取文件路径的方法，默认取值 url-field 字段名
   */
  export type GetUrlMethod = undefined | ((params: { $upload: VxeUploadConstructor; option: VxeUploadDefines.FileObjItem }) => string)
  /**
   * 用于 mode=image，自定义获取图片缩略图路径的方法，默认取值 url-field 字段名
   */
  export type GetThumbnailUrlMethod = undefined | ((params: { $upload: VxeUploadConstructor; option: VxeUploadDefines.FileObjItem }) => string)

  /**
   * 已废弃，请使用 TipText
   * @deprecated
   */
  export type HintText = string
}

export interface VxeUploadProps {
  /**
   * v-model 绑定值
   */
  modelValue?: VxeUploadPropTypes.ModelValue
  /**
   * 附加 className
   */
  className?: VxeUploadPropTypes.ClassName
  /**
   * 权限码
   */
  permissionCode?: VxeUploadPropTypes.PermissionCode
  /**
   * 自定义权限判断方法
   */
  permissionMethod?: VxeUploadPropTypes.PermissionMethod
  /**
   * 尺寸
   */
  size?: VxeUploadPropTypes.Size
  /**
   * 显示已上传的文件列表
   */
  showList?: VxeUploadPropTypes.ShowList
  /**
   * 显示更多的配置项，当文件超过指定数量时，自动收起，显示更多按钮，点击后可以显示全部
   */
  moreConfig?: VxeUploadPropTypes.MoreConfig
  /**
   * 上传模式
   */
  mode?: VxeUploadPropTypes.Mode
  /**
   * 是否只读
   */
  readonly?: VxeUploadPropTypes.Readonly
  /**
   * 是否禁用
   */
  disabled?: VxeUploadPropTypes.Disabled
  /**
   * 是否自动上传，关闭后可以配合 submit 方法实现手动上传
   */
  autoSubmit?: VxeUploadPropTypes.AutoSubmit
  /**
   * 用于 mode=image，指定图片的类型列表
   */
  imageTypes?: VxeUploadPropTypes.ImageTypes
  /**
   * 只对 mode=image 有效，图片配置项
   */
  imageConfig?: VxeUploadPropTypes.ImageConfig
  /**
   * 已废弃，请使用 image-config
   */
  imageStyle?: VxeUploadPropTypes.ImageStyle
  /**
   * 用于 mode=all，指定文件的类型列表
   */
  fileTypes?: VxeUploadPropTypes.FileTypes
  /**
   * 是否多选
   */
  multiple?: VxeUploadPropTypes.Multiple
  /**
   * 用于 multiple=false，设置为单一模式后，绑定值由原先对象数组转为单个对象
   */
  singleMode?: VxeUploadPropTypes.SingleMode
  /**
   * 是否允许拖拽排序
   */
  dragSort?: VxeUploadPropTypes.DragSort
  /**
   * 启用拖拽上传功能
   */
  dragToUpload?: VxeUploadPropTypes.DragToUpload
  /**
   * 自定义拖拽时显示的提示语
   */
  dragPlaceholder?: VxeUploadPropTypes.DragPlaceholder
  /**
   * 启用粘贴上传功能
   */
  pasteToUpload?: VxeUploadPropTypes.PasteToUpload
  /**
   * 是否支持文件夹上传，需配合 multiple 使用；开启后选择框改为选择文件夹，拖拽文件夹会递归读取内部文件
   */
  directory?: VxeUploadPropTypes.Directory
  /**
   * 主键字段名
   */
  keyField?: VxeUploadPropTypes.KeyField
  /**
   * 设置绑定值为字符串模式，直接将值由原先对象数组转为字符数组
   */
  urlMode?: VxeUploadPropTypes.UrlMode
  /**
   * url-mode 开启时，是否将文件名附加到 URL 参数
   */
  urlArgs?: VxeUploadPropTypes.UrlArgs
  /**
   * 限制上传文件大小
   */
  limitSize?: VxeUploadPropTypes.LimitSize
  /**
   * 是否显示超出文件大小提示语
   */
  showLimitSize?: VxeUploadPropTypes.ShowLimitSize
  /**
   * 自定义超出文件大小时的提示语
   */
  limitSizeText?: VxeUploadPropTypes.LimitSizeText
  /**
   * 限制上传文件数量
   */
  limitCount?: VxeUploadPropTypes.LimitCount
  /**
   * 是否显示超出文件数量提示语
   */
  showLimitCount?: VxeUploadPropTypes.ShowLimitCount
  /**
   * 自定义超出文件数量时的提示语
   */
  limitCountText?: VxeUploadPropTypes.LimitCountText
  /**
   * 文件字段名
   */
  nameField?: VxeUploadPropTypes.NameField
  /**
   * 类型的字段名
   */
  typeField?: VxeUploadPropTypes.TypeField
  /**
   * 路径的字段名
   */
  urlField?: VxeUploadPropTypes.UrlField
  /**
   * 大小的字段名
   */
  sizeField?: VxeUploadPropTypes.SizeField
  /**
   * 自定义上传按钮文字
   */
  buttonText?: VxeUploadPropTypes.ButtonText
  /**
   * 自定义上传按钮图标
   */
  buttonIcon?: VxeUploadPropTypes.ButtonIcon
  /**
   * 显示上传按钮的文字
   */
  showButtonText?: VxeUploadPropTypes.ShowButtonText
  /**
   * 显示上传按钮
   */
  showUploadButton?: VxeUploadPropTypes.ShowUploadButton
  /**
   * 显示上传按钮的图标
   */
  showButtonIcon?: VxeUploadPropTypes.ShowButtonIcon
  /**
   * 显示删除按钮
   */
  showRemoveButton?: VxeUploadPropTypes.ShowRemoveButton
  /**
   * 显示下载按钮
   */
  showDownloadButton?: VxeUploadPropTypes.ShowDownloadButton
  /**
   * 是否允许预览
   */
  showPreview?: VxeUploadPropTypes.ShowPreview
  /**
   * 预览图片配置项
   */
  previewImageConfig?: VxeUploadPropTypes.PreviewImageConfig
  /**
   * 显示上传错误状态，当上传失败时，会显示重新上传按钮
   */
  showErrorStatus?: VxeUploadPropTypes.ShowErrorStatus
  /**
   * 是否显示上传进度，配合 upload-method 中调用更新进度值来实现
   */
  showProgress?: VxeUploadPropTypes.ShowProgress
  /**
   * 上传进度中显示的内容
   */
  progressText?: VxeUploadPropTypes.ProgressText
  /**
   * 关闭自动上传时，是否显示手动上传按钮
   */
  showSubmitButton?: VxeUploadPropTypes.ShowSubmitButton
  /**
   * 当上传数量超过指定数量时，是否自动隐藏上传按钮
   */
  autoHiddenButton?: VxeUploadPropTypes.AutoHiddenButton
  /**
   * 是否显示上传按钮提示语
   */
  showTip?: VxeUploadPropTypes.ShowTip
  /**
   * 自定义上传按钮提示语
   */
  tipText?: VxeUploadPropTypes.TipText
  /**
   * 用于 multiple，最大同时上传数量
   */
  maxSimultaneousUploads?: VxeUploadPropTypes.MaxSimultaneousUploads
  /**
   * 自定义文件预览，用于重写默认的预览方法
   */
  previewMethod?: VxeUploadPropTypes.PreviewMethod
  /**
   * 选择文件之前的方法，该方法的返回值用来决定文件是否可以被添加到文件列表
   */
  beforeSelectMethod?: VxeUploadPropTypes.BeforeSelectMethod
  /**
   * 文件上传方法
   */
  uploadMethod?: VxeUploadPropTypes.UploadMethod
  /**
   * 用于 remove-method ，文件删除之前方法，该方法的返回值用来决定文件是否可以被删除
   */
  beforeRemoveMethod?: VxeUploadPropTypes.BeforeRemoveMethod
  /**
   * 文件删除方法
   */
  removeMethod?: VxeUploadPropTypes.RemoveMethod
  /**
   * 用于 download-method ，文件下载之前方法，该方法的返回值用来决定文件是否可以被下载
   */
  beforeDownloadMethod?: VxeUploadPropTypes.BeforeDownloadMethod
  /**
   * 自定义文件下载，用于重写默认的下载方法
   */
  downloadMethod?: VxeUploadPropTypes.DownloadMethod
  /**
   * 自定义获取文件路径的方法，默认取值 url-field 字段名
   */
  getUrlMethod?: VxeUploadPropTypes.GetUrlMethod
  /**
   * 用于 mode=image，自定义获取图片缩略图路径的方法，默认取值 url-field 字段名
   */
  getThumbnailUrlMethod?: VxeUploadPropTypes.GetThumbnailUrlMethod

  /**
   * 已废弃，请使用 tipText
   * @deprecated
   */
  hintText?: VxeUploadPropTypes.HintText
}

export interface UploadPrivateComputed {
  computeUrlProp: ComputedRef<string>
}
export interface VxeUploadPrivateComputed extends UploadPrivateComputed {}

export interface UploadReactData {
  isDragUploadStatus: boolean
  showMorePopup: boolean
  isActivated: boolean
  fileList: VxeUploadDefines.FileObjItem[]
  fileCacheMaps: Record<string, VxeUploadDefines.FileCacheItem>
  isDragMove: boolean
  dragIndex: number
  dragTipText: string
}

export interface UploadInternalData {
  moreId: string
  imagePreviewTypes: string[]
  prevDragIndex: number
  prevDragPos?: 'top' | 'bottom' | 'left' | 'right' | ''
}

export interface UploadMethods {
  dispatchEvent(type: ValueOf<VxeUploadEmits>, params: Record<string, any>, evnt: Event | null): void
  /**
   * 手动调用选择文件
   */
  choose(): Promise<{
    status: boolean
    files: File[]
    file: File | null
  }>
  /**
   * 获取未上传的文件对象
   */
  getPendingFiles(): File[]
  /**
   * 用于 auto-upload 模式，手动调用上传附件；如果传 true，这包含未上传和上传失败的都会重新提交
   */
  submit(isFull?: boolean): Promise<void>
  /**
   * 清除所有文件
   */
  clear(): Promise<
    {
      url: string
      status: boolean
    }[]
  >
  /**
   * 区别就是会触发对应的事件
   */
  clearByEvent(event: Event): Promise<
    {
      url: string
      status: boolean
    }[]
  >
  /**
   * 获取更多弹窗的可视状态
   */
  getMoreVisible(): boolean
  /**
   * 打开更多弹窗
   */
  openMore(): Promise<void>
  /**
   * 区别就是会触发对应的事件
   */
  openMoreByEvent(event: Event): Promise<void>
  /**
   * 关闭更多弹窗
   */
  closeMore(): Promise<void>
  /**
   * 删除指定文件
   */
  remove(urlOrItem: string | VxeUploadDefines.FileObjItem | string[] | VxeUploadDefines.FileObjItem[] | null): Promise<
    {
      url: string
      status: boolean
    }[]
  >
  /**
   * 区别就是会触发对应的事件
   */
  removeByEvent(
    event: Event,
    urlOrItem: string | VxeUploadDefines.FileObjItem | string[] | VxeUploadDefines.FileObjItem[] | null
  ): Promise<
    {
      url: string
      status: boolean
    }[]
  >
}
export interface VxeUploadMethods extends UploadMethods {}

export interface UploadPrivateMethods {
  /**
   * 内部属性，不能被使用
   * @private
   */
  removeFileEvent(evnt: Event | null, item: VxeUploadDefines.FileObjItem, index: number): Promise<any>
}
export interface VxeUploadPrivateMethods extends UploadPrivateMethods {}

export type VxeUploadEmits = ['update:modelValue', 'change', 'add', 'remove', 'remove-fail', 'download', 'download-fail', 'upload-start', 'upload-success', 'upload-error', 'upload-end', 'upload-queue-start', 'upload-queue-end', 'sort-dragend', 'more-visible']

export namespace VxeUploadDefines {
  export interface UploadEventParams extends VxeComponentEventParams {
    $upload: VxeUploadConstructor
  }

  export type SaveFileFunction = (
    options:
      | {
          filename: string
          type: string
          content: string | Blob
        }
      | {
          filename: string
          type?: string
          content: Blob
        }
  ) => Promise<any>

  export type ReadFileFunction = (options?: {
    multiple?: boolean;
    directory?: boolean;
    types?: string[];
    message?: boolean
  }) => Promise<{
    status: boolean
    files: File[]
    file: File
  }>

  export interface UploadResultObj {
    option: VxeUploadDefines.FileObjItem
    status: 'error' | 'success' | 'pending' | null
    response: any
  }

  export interface FileCacheItem {
    file: File
    loading: boolean
    status: 'error' | 'success' | 'pending'
    percent: number
    response: any
  }

  export interface FileObjItem {
    [key: string]: any
  }

  export interface ChangeEventParams {
    value: VxeUploadPropTypes.ModelValue
  }

  export interface AddParams {
    options: VxeUploadDefines.FileObjItem[]
    option: VxeUploadDefines.FileObjItem
  }
  export interface AddEventParams extends UploadEventParams, AddParams {}

  export interface RemoveEventParams extends UploadEventParams {
    options: VxeUploadDefines.FileObjItem[]
    option: VxeUploadDefines.FileObjItem
  }
  export interface RemoveFailEventParams extends RemoveEventParams {}

  export interface DownloadEventParams extends UploadEventParams {
    options: VxeUploadDefines.FileObjItem[]
    option: VxeUploadDefines.FileObjItem
  }
  export interface DownloadFailEventParams extends DownloadEventParams {}

  export interface UploadSuccessEventParams extends UploadEventParams {
    options: VxeUploadDefines.FileObjItem[]
    option: VxeUploadDefines.FileObjItem
    data: any
  }
  export interface UploadErrorEventParams extends UploadSuccessEventParams {}

  export interface UploadStartEventParams extends UploadSuccessEventParams {
    option: VxeUploadDefines.FileObjItem
  }
  export interface UploadEndEventParams extends UploadStartEventParams {
    results: VxeUploadDefines.UploadResultObj
  }

  export interface UploadQueueStartEventParams extends UploadSuccessEventParams {
    files: File[]
  }
  export interface UploadQueueEndEventParams extends UploadQueueStartEventParams {
    value: VxeUploadPropTypes.ModelValue
    options: VxeUploadDefines.FileObjItem[]
    results: VxeUploadDefines.UploadResultObj[]
  }

  export interface MoreVisibleEventParams {
    visible: boolean
  }
}

export type VxeUploadEventProps = {
  'onUpdate:modelValue'?: VxeUploadEvents.UpdateModelValue
  onChange?: VxeUploadEvents.Change
  onAdd?: VxeUploadEvents.Add
  onRemove?: VxeUploadEvents.Remove
  onRemoveFail?: VxeUploadEvents.RemoveFail
  onDownload?: VxeUploadEvents.Download
  onDownloadFail?: VxeUploadEvents.DownloadFail
  onUploadSuccess?: VxeUploadEvents.UploadSuccess
  onUploadError?: VxeUploadEvents.UploadError
  onUploadStart?: VxeUploadEvents.UploadStart
  onUploadEnd?: VxeUploadEvents.UploadEnd
  onUploadQueueStart?: VxeUploadEvents.UploadQueueStart
  onUploadQueueEnd?: VxeUploadEvents.UploadQueueEnd
  onMoreVisible?: VxeUploadEvents.MoreVisible
}

export interface VxeUploadListeners {
  'update:modelValue'?: VxeUploadEvents.UpdateModelValue
  /**
   * 在值发生改变时触发该事件
   */
  change?: VxeUploadEvents.Change
  /**
   * 当点击上传按钮，文件被添加到列表时会触发该事件
   */
  add?: VxeUploadEvents.Add
  /**
   * 当点击删除，按钮文件从列表删除时会触发该事件
   */
  remove?: VxeUploadEvents.Remove
  /**
   * 用于 before-remove-method ，当阻止删除时会触发该事件
   */
  removeFail?: VxeUploadEvents.RemoveFail
  /**
   * 当文件被点击下载时会触发该事件
   */
  download?: VxeUploadEvents.Download
  /**
   * 用于 before-download-method ，当阻止下载时会触发该事件
   */
  downloadFail?: VxeUploadEvents.DownloadFail
  /**
   * 当 upload-method 方法上传单个文件成功时会触发该事件
   */
  uploadSuccess?: VxeUploadEvents.UploadSuccess
  /**
   * 当 upload-method 方法上传单个文件失败时会触发该事件
   */
  uploadError?: VxeUploadEvents.UploadError
  /**
   * 当 upload-method 方法上传单个文件开始时会触发该事件
   */
  uploadStart?: VxeUploadEvents.UploadStart
  /**
   * 当 upload-method 方法上传单个文件结束时（不区分成功或失败）会触发该事件
   */
  uploadEnd?: VxeUploadEvents.UploadEnd
  /**
   * 当选择附件后，队列的附件上传开始时会触发该事件
   */
  uploadQueueStart?: VxeUploadEvents.UploadQueueStart
  /**
   * 当选择附件后，队列的附件上传结束时（不区分成功或失败）会触发该事件
   */
  uploadQueueEnd?: VxeUploadEvents.UploadQueueEnd
  /**
   * 当点击打开更多弹窗或关闭弹窗时会触发该事件
   */
  moreVisible?: VxeUploadEvents.MoreVisible
}

export namespace VxeUploadEvents {
  export type UpdateModelValue = (modelValue: VxeUploadPropTypes.ModelValue) => void
  export type Change = (params: VxeUploadDefines.ChangeEventParams) => void
  export type Add = (params: VxeUploadDefines.AddEventParams) => void
  export type Remove = (params: VxeUploadDefines.RemoveEventParams) => void
  export type RemoveFail = (params: VxeUploadDefines.RemoveFailEventParams) => void
  export type Download = (params: VxeUploadDefines.DownloadEventParams) => void
  export type DownloadFail = (params: VxeUploadDefines.DownloadFailEventParams) => void
  export type UploadSuccess = (params: VxeUploadDefines.UploadSuccessEventParams) => void
  export type UploadError = (params: VxeUploadDefines.UploadErrorEventParams) => void
  export type UploadStart = (params: VxeUploadDefines.UploadStartEventParams) => void
  export type UploadEnd = (params: VxeUploadDefines.UploadEndEventParams) => void
  export type UploadQueueStart = (params: VxeUploadDefines.UploadQueueStartEventParams) => void
  export type UploadQueueEnd = (params: VxeUploadDefines.UploadQueueEndEventParams) => void
  export type MoreVisible = (params: VxeUploadDefines.MoreVisibleEventParams) => void
}

export namespace VxeUploadSlotTypes {
  export interface DefaultSlotParams {
    options: VxeUploadDefines.FileObjItem[]
    isMoreView: boolean
  }
  export interface TipSlotParams extends DefaultSlotParams {}

  export interface OptionSlotParams {
    options: VxeUploadDefines.FileObjItem[]
    option: VxeUploadDefines.FileObjItem
    isMoreView: boolean
  }
  export interface ActionSlotParams extends OptionSlotParams {}
  export interface NameSlotParams extends OptionSlotParams {}

  export interface MoreButtonSlotParams {
    options: VxeUploadDefines.FileObjItem[]
  }

  export interface MoreContentSlotParams {
    options: VxeUploadDefines.FileObjItem[]
  }
}

export interface VxeUploadSlots {
  /**
   * 自定义上传按钮模板
   */
  default?: (params: VxeUploadSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义上传按钮提示语模板
   */
  tip?: (params: VxeUploadSlotTypes.TipSlotParams) => any
  /**
   * 自定义操作按钮模板
   */
  action?: (params: VxeUploadSlotTypes.ActionSlotParams) => any
  /**
   * 自定义额外的操作按钮模板
   */
  corner?: (params: VxeUploadSlotTypes.ActionSlotParams) => any
  /**
   * 自定义文件名称模板
   */
  name?: (params: VxeUploadSlotTypes.NameSlotParams) => any
  /**
   * 自定义文件项模板
   */
  option?: (params: VxeUploadSlotTypes.OptionSlotParams) => any
  /**
   * 自定义更多按钮模板
   */
  moreButton?: (params: VxeUploadSlotTypes.MoreButtonSlotParams) => any
  'more-button'?: (params: VxeUploadSlotTypes.MoreButtonSlotParams) => any
  /**
   * 自动更多弹窗模版
   */
  moreContent?: (params: VxeUploadSlotTypes.MoreContentSlotParams) => any
  'more-content'?: (params: VxeUploadSlotTypes.MoreContentSlotParams) => any
}

export const Upload: typeof VxeUpload
export default VxeUpload
