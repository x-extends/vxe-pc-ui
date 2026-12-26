import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, ValueOf, VxeComponentSlotType, VxeComponentAlignType } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxePrint: DefineVxeComponentApp<VxePrintProps, VxePrintEventProps, VxePrintSlots, VxePrintMethods>
export type VxePrintComponent = DefineVxeComponentOptions<VxePrintProps, VxePrintEventProps>

export type VxePrintInstance = DefineVxeComponentInstance<VxePrintProps, VxePrintConstructor>

export interface VxePrintConstructor extends VxeComponentBaseOptions, VxePrintMethods {
  props: VxePrintProps
  context: SetupContext<VxePrintEmits>
  reactData: PrintReactData
  getRefMaps(): PrintPrivateRef
  getComputeMaps(): PrintPrivateComputed
  renderVN: RenderFunction
}

export interface PrintPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxePrintPrivateRef extends PrintPrivateRef {}

export namespace VxePrintPropTypes {
  /**
   * 对齐方式
   */
  export type Align = VxeComponentAlignType
  /**
   * 标题
   */
  export type Title = string
  /**
   * 页眉对齐方式
   */
  export type HeaderAlign = VxeComponentAlignType
  /**
   * 已废弃，请使用 html
   * @deprecated
   */
  export type Content = string
  /**
   * 自定义内容 Html 代码
   */
  export type Html = string
  /**
   * 是否使用自定义布局
   */
  export type CustomLayout = boolean
  /**
   * 页尾对应方式
   */
  export type FooterAlign = VxeComponentAlignType
  /**
   * 分页打印配置项
   */
  export type PageBreaks = VxePrintDefines.PageBreakObj[]
  /**
   * 显示页码
   */
  export type ShowPageNumber = boolean
  /**
   * 页面样式
   */
  export interface PageStyle {
    /**
     * 边距
     */
    margin?: number | string | null
    /**
     * 上边距
     */
    marginTop?: number | string | null
    /**
     * 下边距
     */
    marginBottom?: number | string | null
    /**
     * 左边距
     */
    marginLeft?: number | string | null
    /**
     * 右边距
     */
    marginRight?: number | string | null
    fontSize?: number | string | null
    color?: string | null
    /**
     * 对齐方式
     */
    textAlign?: VxeComponentAlignType
    /**
     * 页眉样式
     */
    header?: {
      /**
       * 高度
       */
      height?: number | string | null
      /**
       * 对齐方式
       */
      textAlign?: VxeComponentAlignType
    }
    /**
     * 标题样式
     */
    title?: {
      /**
       * 字体大小
       */
      fontSize?: number | string | null
      /**
       * 字体颜色
       */
      color?: string | null
      /**
       * 对齐方式
       */
      textAlign?: VxeComponentAlignType
    }
    /**
     * 页尾样式
     */
    footer?: {
      /**
       * 高度
       */
      height?: number | string | null
      /**
       * 对齐方式
       */
      textAlign?: VxeComponentAlignType
    }
    /**
     * 分页样式
     */
    pageNumber?: {
      /**
       * 字体大小
       */
      fontSize?: number | string | null
      /**
       * 字体颜色
       */
      color?: string | null
      /**
       * 对齐方式
       */
      textAlign?: VxeComponentAlignType
    }
  }
  /**
   * 自定义样式
   */
  export type CustomStyle = string
  /**
   * 引入样式文件
   */
  export type StyleUrls = string[]
  /**
   * 每一页都显示页面标题
   */
  export type ShowAllPageTitle = boolean
  /**
   * 自定义页眉 Html 代码
   */
  export type HeaderHtml = string | ((params: VxePrintDefines.PageBreakParams) => string)
  /**
   * 自定义页尾 Html 代码
   */
  export type FooterHtml = string | ((params: VxePrintDefines.PageBreakParams) => string)
  /**
   * 自定义左侧 Html 代码
   */
  export type LeftHtml = string | ((params: VxePrintDefines.PageBreakParams) => string)
  /**
   * 自定义右侧 Html 代码
   */
  export type RightHtml = string | ((params: VxePrintDefines.PageBreakParams) => string)
  /**
   * 打印之前方法
   */
  export type BeforeMethod = (params: {
    /**
     * 自定义内容 Html 代码
     */
    html: string
    options: VxePrintProps

    /**
     * 已废弃，请使用 html
     * @deprecated
     */
    content: string
  }) => string | boolean
  /**
   * 打印之前的方法，可以返回 false 阻止打印行为
   */
  export type BeforePrintMethod = (params: {
    /**
     * 自定义内容 Html 代码
     */
    html: string
    options: VxePrintProps

    /**
     * 已废弃，请使用 html
     * @deprecated
     */
    content: string
  }) => string | boolean
  /**
   * 自定义打印方法，可以通过返回自定义打印的内容
   */
  export type PrintMethod = (params: {
    /**
     * 自定义内容 Html 代码
     */
    html: string
    options: VxePrintProps

    /**
     * 已废弃，请使用 html
     * @deprecated
     */
    content: string
  }) => string
  /**
   * 打印之后的方法
   */
  export type AfterPrintMethod = (params: { html: string; options: VxePrintProps }) => void
}

export interface VxePrintProps {
  /**
   * 对齐方式
   */
  align?: VxePrintPropTypes.Align
  /**
   * 标题
   */
  title?: VxePrintPropTypes.Title
  /**
   * 页眉对齐方式
   */
  headerAlign?: VxePrintPropTypes.HeaderAlign
  /**
   * 自定义内容 Html 代码
   */
  html?: VxePrintPropTypes.Html
  /**
   * 是否使用自定义布局
   */
  customLayout?: VxePrintPropTypes.CustomLayout
  /**
   * 显示页码
   */
  showPageNumber?: VxePrintPropTypes.ShowPageNumber
  /**
   * 页尾对应方式
   */
  footerAlign?: VxePrintPropTypes.FooterAlign
  /**
   * 页面样式
   */
  pageStyle?: VxePrintPropTypes.PageStyle
  /**
   * 自定义样式
   */
  customStyle?: VxePrintPropTypes.CustomStyle
  /**
   * 引入样式文件
   */
  styleUrls?: VxePrintPropTypes.StyleUrls
  /**
   * 自定义页眉 Html 代码
   */
  headerHtml?: VxePrintPropTypes.HeaderHtml
  /**
   * 自定义页尾 Html 代码
   */
  footerHtml?: VxePrintPropTypes.FooterHtml
  /**
   * 自定义左侧 Html 代码
   */
  leftHtml?: VxePrintPropTypes.LeftHtml
  /**
   * 自定义右侧 Html 代码
   */
  rightHtml?: VxePrintPropTypes.RightHtml
  /**
   * 分页打印配置项
   */
  pageBreaks?: VxePrintPropTypes.PageBreaks
  /**
   * 每一页都显示页面标题
   */
  showAllPageTitle?: VxePrintPropTypes.ShowAllPageTitle
  /**
   * 打印之前方法
   */
  beforeMethod?: VxePrintPropTypes.BeforeMethod
  /**
   * 打印之前的方法，可以返回 false 阻止打印行为
   */
  beforePrintMethod?: VxePrintPropTypes.BeforePrintMethod
  /**
   * 自定义打印方法，可以通过返回自定义打印的内容
   */
  printMethod?: VxePrintPropTypes.PrintMethod
  /**
   * 打印之后的方法
   */
  afterPrintMethod?: VxePrintPropTypes.AfterPrintMethod

  /**
   * 已废弃，请使用 html
   * @deprecated
   */
  content?: VxePrintPropTypes.Content
}

export interface PrintPrivateComputed {}
export interface VxePrintPrivateComputed extends PrintPrivateComputed {}

export interface PrintReactData {
  staticPageBreaks: VxePrintDefines.PageBreakConfig[]
}

export interface PrintMethods {
  dispatchEvent(type: ValueOf<VxePrintEmits>, params: Record<string, any>, evnt: Event | null): void
  print(): Promise<any>
}
export interface VxePrintMethods extends PrintMethods {}

export interface PrintPrivateMethods {}
export interface VxePrintPrivateMethods extends PrintPrivateMethods {}

export type VxePrintEmits = []

export namespace VxePrintDefines {
  export interface PrintEventParams extends VxeComponentEventParams {
    $print: VxePrintConstructor
  }

  export interface PageBreakParams {
    currentPage: number
    pageCount: number
  }

  export interface PageBreakObj {
    bodyHtml?: string | ((params: VxePrintDefines.PageBreakParams) => string)
    headerHtml?: string | VxePrintPropTypes.HeaderHtml
    footerHtml?: string | VxePrintPropTypes.FooterHtml
    leftHtml?: string | VxePrintPropTypes.LeftHtml
    rightHtml?: string | VxePrintPropTypes.RightHtml
  }

  export interface PageBreakConfig {
    id: string
    slots?: {
      default?: ((params: VxePrintSlotTypes.DefaultSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType) | null
      header?: ((params: VxePrintSlotTypes.DefaultSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType) | null
      footer?: ((params: VxePrintSlotTypes.DefaultSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType) | null
      left?: ((params: VxePrintSlotTypes.DefaultSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType) | null
      right?: ((params: VxePrintSlotTypes.DefaultSlotParams) => VxeComponentSlotType[] | VxeComponentSlotType) | null
    }
  }

  export type PrintFunction = (
    options?: VxePrintProps & {
      /**
       * 请使用 title
       * @deprecated
       */
      sheetName?: string
      /**
       * 请使用 customStyle
       * @deprecated
       */
      style?: string
    }
  ) => Promise<{
    status: boolean
  }>
}

export type VxePrintEventProps = {}

export interface VxePrintListeners {}

export namespace VxePrintEvents {}

export namespace VxePrintSlotTypes {
  export interface HeaderSlotParams extends VxePrintDefines.PageBreakParams {}
  export interface DefaultSlotParams {}
  export interface FooterSlotParams extends VxePrintDefines.PageBreakParams {}
  export interface LeftSlotParams extends VxePrintDefines.PageBreakParams {}
  export interface RightSlotParams extends VxePrintDefines.PageBreakParams {}
}

export interface VxePrintSlots {
  default?: (params: VxePrintSlotTypes.DefaultSlotParams) => any
  header?: (params: VxePrintSlotTypes.HeaderSlotParams) => any
  footer?: (params: VxePrintSlotTypes.FooterSlotParams) => any
  left?: (params: VxePrintSlotTypes.LeftSlotParams) => any
  right?: (params: VxePrintSlotTypes.RightSlotParams) => any
}

export const Print: typeof VxePrint
export default VxePrint
