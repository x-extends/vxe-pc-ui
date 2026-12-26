import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentAlignType, VxeComponentBaseOptions, VxeComponentEventParams } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeWatermark: DefineVxeComponentApp<VxeWatermarkProps, VxeWatermarkEventProps, VxeWatermarkSlots, VxeWatermarkMethods>
export type VxeWatermarkComponent = DefineVxeComponentOptions<VxeWatermarkProps, VxeWatermarkEventProps>

export type VxeWatermarkInstance = DefineVxeComponentInstance<VxeWatermarkProps, VxeWatermarkConstructor>

export interface VxeWatermarkConstructor extends VxeComponentBaseOptions, VxeWatermarkMethods {
  props: VxeWatermarkProps
  context: SetupContext<VxeWatermarkEmits>
  reactData: WatermarkReactData
  getRefMaps(): WatermarkPrivateRef
  getComputeMaps(): WatermarkPrivateComputed
  renderVN: RenderFunction
}

export interface WatermarkPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeWatermarkPrivateRef extends WatermarkPrivateRef {}

export namespace VxeWatermarkPropTypes {
  /**
   * 宽度
   */
  export type Width = number | string
  /**
   * 高度
   */
  export type Height = number | string
  /**
   * 水印图片地址
   */
  export type ImageUrl = string
  /**
   * 旋转角度
   */
  export type Rotate = number | string
  /**
   * 间隔
   */
  export type Gap = number | string | (number | string)[]
  /**
   * 内容
   */
  export type Content = number | string | VxeWatermarkDefines.ContentConf | (number | string | VxeWatermarkDefines.ContentConf)[]
  /**
   * 字体配置
   */
  export type Font = {
    /**
     * 字体大小
     */
    fontSize?: number | string
    /**
     * 字体颜色
     */
    color?: string
    align?: VxeComponentAlignType
    /**
     * 字体加粗
     */
    fontWeight?: number | 'normal' | 'bolder' | 'bold' | 'lighter'
    /**
     * 字体类型
     */
    fontFamily?: string
    /**
     * 字体样式
     */
    fontStyle?: 'normal' | 'italic' | 'oblique'
  }
  /**
   * 水印偏移量
   */
  export type Offset = number | string | (number | string)[]
  /**
   * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
   */
  export type ZIndex = number | string
}

export interface VxeWatermarkProps {
  /**
   * 宽度
   */
  width?: VxeWatermarkPropTypes.Width
  /**
   * 高度
   */
  height?: VxeWatermarkPropTypes.Height
  /**
   * 水印图片地址
   */
  imageUrl?: VxeWatermarkPropTypes.ImageUrl
  /**
   * 旋转角度
   */
  rotate?: VxeWatermarkPropTypes.Rotate
  /**
   * 间隔
   */
  gap?: VxeWatermarkPropTypes.Gap
  /**
   * 内容
   */
  content?: VxeWatermarkPropTypes.Content
  /**
   * 字体配置
   */
  font?: VxeWatermarkPropTypes.Font
  /**
   * 水印偏移量
   */
  offset?: VxeWatermarkPropTypes.Offset
  /**
   * 自定义堆叠顺序（对于某些特殊场景，比如被遮挡时可能会用到）
   */
  zIndex?: VxeWatermarkPropTypes.ZIndex
}

export interface WatermarkPrivateComputed {}
export interface VxeWatermarkPrivateComputed extends WatermarkPrivateComputed {}

export interface WatermarkReactData {
  markUrl: string
}

export interface WatermarkMethods {}
export interface VxeWatermarkMethods extends WatermarkMethods {}

export interface WatermarkPrivateMethods {}
export interface VxeWatermarkPrivateMethods extends WatermarkPrivateMethods {}

export type VxeWatermarkEmits = []

export namespace VxeWatermarkDefines {
  export interface WatermarkEventParams extends VxeComponentEventParams {
    $watermark: VxeWatermarkConstructor
  }

  export interface ContentConf {
    font?: VxeWatermarkPropTypes.Font
    textContent: string
  }

  export interface ContentObj {
    text: string
    fontSize: number
    font: VxeWatermarkPropTypes.Font | undefined
    width: number
    height: number
  }
}

export type VxeWatermarkEventProps = {}

export interface VxeWatermarkListeners {}

export namespace VxeWatermarkEvents {}

export namespace VxeWatermarkSlotTypes {}

export interface VxeWatermarkSlots {}

/**
 * 全局水印控制器
 */
export interface WatermarkController {
  /**
   * 加载水印
   * @param options 参数
   */
  load(options: VxeWatermarkProps): Promise<any>
  /**
   * 清除水印
   */
  clear(): Promise<any>
}

export const Watermark: typeof VxeWatermark
export default VxeWatermark
