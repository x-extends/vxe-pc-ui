import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, VxeComponentSizeType, ValueOf } from '@vxe-ui/core'
import { VxeSelectPropTypes } from './select'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxePager: DefineVxeComponentApp<VxePagerProps, VxePagerEventProps, VxePagerSlots, VxePagerMethods>
export type VxePagerComponent = DefineVxeComponentOptions<VxePagerProps, VxePagerEventProps>

export type VxePagerInstance = DefineVxeComponentInstance<VxePagerProps, VxePagerConstructor>

export interface VxePagerConstructor extends VxeComponentBaseOptions, VxePagerMethods {
  props: VxePagerProps
  context: SetupContext<VxePagerEmits>
  reactData: PagerReactData
  getRefMaps(): PagerPrivateRef
  getComputeMaps(): PagerPrivateComputed
  renderVN: RenderFunction
}

export interface PagerPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxePagerPrivateRef extends PagerPrivateRef {}

export type PageSizeItemType =
  | number
  | {
      label?: number | string
      value?: number | string
    }

export namespace VxePagerPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * 自定义布局
   */
  export type Layouts = Array<'Home' | 'PrevJump' | 'PrevPage' | 'Number' | 'JumpNumber' | 'NextPage' | 'NextJump' | 'End' | 'Sizes' | 'Jump' | 'FullJump' | 'PageCount' | 'Total'>
  /**
   * 当前页
   */
  export type CurrentPage = number
  /**
   * 是否加载中
   */
  export type Loading = boolean
  /**
   * 每页大小
   */
  export type PageSize = number
  /**
   * 总条数
   */
  export type Total = number
  /**
   * 显示页码按钮的数量
   */
  export type PagerCount = number
  /**
   * 每页大小选项列表
   */
  export type PageSizes = PageSizeItemType[]
  /**
   * 对齐方式
   */
  export type Align = string
  /**
   * 带边框
   */
  export type Border = boolean
  /**
   * 带背景颜色
   */
  export type Background = boolean
  /**
   * 配套的样式
   */
  export type Perfect = boolean
  /**
   * 当只有一页时自动隐藏
   */
  export type AutoHidden = boolean
  /**
   * 是否将弹框容器插入于 body 内（对于嵌入到表格或者弹窗中被遮挡时需要设置为 true）
   */
  export type Transfer = boolean
  /**
   * 给分页附加 className
   */
  export type ClassName = string | ((params: { $pager: VxePagerConstructor }) => string)
  /**
   * 自定义每页大小下拉框的方向
   */
  export type PageSizePlacement = VxeSelectPropTypes.Placement
  /**
   * 自定义上一页图标
   */
  export type IconPrevPage = string
  /**
   * 自定义向上跳页图标
   */
  export type IconJumpPrev = string
  /**
   * 自定义向下跳页图标
   */
  export type IconJumpNext = string
  /**
   * 自定义下一页图标
   */
  export type IconNextPage = string
  /**
   * 自定义跳页显示图标
   */
  export type IconJumpMore = string
  /**
   * 自定义首页图标
   */
  export type IconHomePage = string
  /**
   * 自定义末页图标
   */
  export type IconEndPage = string
}

export interface VxePagerProps {
  /**
   * 尺寸
   */
  size?: VxePagerPropTypes.Size
  /**
   * 自定义布局
   */
  layouts?: VxePagerPropTypes.Layouts
  /**
   * 当前页
   */
  currentPage?: VxePagerPropTypes.CurrentPage
  /**
   * 是否加载中
   */
  loading?: VxePagerPropTypes.Loading
  /**
   * 每页大小
   */
  pageSize?: VxePagerPropTypes.PageSize
  /**
   * 总条数
   */
  total?: VxePagerPropTypes.Total
  /**
   * 显示页码按钮的数量
   */
  pagerCount?: VxePagerPropTypes.PagerCount
  /**
   * 每页大小选项列表
   */
  pageSizes?: VxePagerPropTypes.PageSizes
  /**
   * 对齐方式
   */
  align?: VxePagerPropTypes.Align
  /**
   * 带边框
   */
  border?: VxePagerPropTypes.Border
  /**
   * 带背景颜色
   */
  background?: VxePagerPropTypes.Background
  /**
   * 配套的样式
   */
  perfect?: VxePagerPropTypes.Perfect
  /**
   * 当只有一页时自动隐藏
   */
  autoHidden?: VxePagerPropTypes.AutoHidden
  /**
   * 是否将弹框容器插入于 body 内（对于嵌入到表格或者弹窗中被遮挡时需要设置为 true）
   */
  transfer?: VxePagerPropTypes.Transfer
  /**
   * 给分页附加 className
   */
  className?: VxePagerPropTypes.ClassName
  /**
   * 自定义每页大小下拉框的方向
   */
  pageSizePlacement?: VxePagerPropTypes.PageSizePlacement
  /**
   * 自定义上一页图标
   */
  iconPrevPage?: VxePagerPropTypes.IconPrevPage
  /**
   * 自定义向上跳页图标
   */
  iconJumpPrev?: VxePagerPropTypes.IconJumpPrev
  /**
   * 自定义向下跳页图标
   */
  iconJumpNext?: VxePagerPropTypes.IconJumpNext
  /**
   * 自定义下一页图标
   */
  iconNextPage?: VxePagerPropTypes.IconNextPage
  /**
   * 自定义跳页显示图标
   */
  iconJumpMore?: VxePagerPropTypes.IconJumpMore
  /**
   * 自定义首页图标
   */
  iconHomePage?: VxePagerPropTypes.IconHomePage
  /**
   * 自定义末页图标
   */
  iconEndPage?: VxePagerPropTypes.IconEndPage
}

export interface PagerPrivateComputed {}
export interface VxePagerPrivateComputed extends PagerPrivateComputed {}

export interface PagerReactData {
  inpCurrPage: string | number
}

export interface PagerMethods {
  dispatchEvent(type: ValueOf<VxePagerEmits>, params: Record<string, any>, evnt: Event | null): void
  /**
   * 修改每页大小
   */
  setPageSize(pageSize: number | string | null | undefined): Promise<any>
  setPageSizeByEvent(evnt: Event, pageSize: number | string | null | undefined): void
  /**
   * 首页
   */
  homePage(): Promise<any>
  homePageByEvent(evnt: Event): void
  /**
   * 末页
   */
  endPage(): Promise<any>
  endPageByEvent(evnt: Event): void
  /**
   * 上一页
   */
  prevPage(): Promise<any>
  prevPageByEvent(evnt: Event): void
  /**
   * 下一页
   */
  nextPage(): Promise<any>
  nextPageByEvent(evnt: Event): void
  /**
   * 向上翻页
   */
  prevJump(): Promise<any>
  prevJumpByEvent(evnt: Event): void
  /**
   * 向下翻页
   */
  nextJump(): Promise<any>
  nextJumpByEvent(evnt: Event): void
  /**
   * 修改每当前页数
   */
  setCurrentPage(currentPage: number | string | null | undefined): Promise<any>
  setCurrentPageByEvent(evnt: Event, currentPage: number | string | null | undefined): void

  /**
   * 已废弃，被 setCurrentPage 替换
   * @deprecated
   */
  jumpPage(currentPage: number | string | null | undefined): Promise<any>
}
export interface VxePagerMethods extends PagerMethods {}

export interface PagerPrivateMethods {
  handlePrevPage(evnt: Event): void
  handleNextPage(evnt: Event): void
  handlePrevJump(evnt: Event): void
  handleNextJump(evnt: Event): void
}
export interface VxePagerPrivateMethods extends PagerPrivateMethods {}

export type VxePagerEmits = ['update:pageSize', 'update:currentPage', 'page-change']

export namespace VxePagerDefines {
  export interface PagerEventParams extends VxeComponentEventParams {
    $pager: VxePagerConstructor
  }

  export type PageChangeParams = {
    type: 'current' | 'size'
    pageSize: number
    currentPage: number
  }
  export interface PageChangeEventParams extends PagerEventParams, PageChangeParams {}
}

export type VxePagerEventProps = {
  'onUpdate:pageSize'?: VxePagerEvents.UpdatePageSizeValue
  'onUpdate:currentPage'?: VxePagerEvents.UpdateCurrentPageValue
  onPageChange?: VxePagerEvents.PageChange
}

export interface VxePagerListeners {
  'update:pageSize'?: VxePagerEvents.UpdatePageSizeValue
  'update:currentPage'?: VxePagerEvents.UpdateCurrentPageValue
  /**
   * 分页发生改变时会触发该事件
   */
  pageChange?: VxePagerEvents.PageChange
}

export namespace VxePagerEvents {
  export type UpdatePageSizeValue = (modelValue: VxePagerPropTypes.PageSize) => void
  export type UpdateCurrentPageValue = (modelValue: VxePagerPropTypes.CurrentPage) => void
  export type PageChange = (params: VxePagerDefines.PageChangeEventParams) => void
}

export namespace VxePagerSlotTypes {
  export interface DefaultSlotParams {
    [key: string]: any
  }
  export interface LeftSlotParams {}
  export interface RightSlotParams {}
  export interface HomeSlotParams {
    currentPage: number
    total: number
    pageCount: number
  }
  export interface PrevPageSlotParams {
    currentPage: number
    total: number
    pageCount: number
  }
  export interface PrevJumpSlotParams {
    currentPage: number
    total: number
    pageCount: number
  }
  export interface NextJumpSlotParams {
    currentPage: number
    total: number
    pageCount: number
  }
  export interface NextPageSlotParams {
    currentPage: number
    total: number
    pageCount: number
  }
  export interface EndSlotParams {
    currentPage: number
    total: number
    pageCount: number
  }
  export interface NumberJumpSlotParams {
    numList: number[]
    currentPage: number
    total: number
    pageCount: number
  }
  export interface SizesSlotParams {
    currentPage: number
    total: number
    pageCount: number
    pageSize: number
    options: {
      label: number | string
      value: number | string
    }[]
  }
  export interface FullJumpSlotParams {
    currentPage: number
    total: number
    pageCount: number
  }
  export interface PageCountSlotParams {
    currentPage: number
    total: number
    pageCount: number
  }
  export interface TotalSlotParams {
    currentPage: number
    total: number
    pageCount: number
  }
}

export interface VxePagerSlots {
  /**
   * 自定义左侧模板
   */
  left?: (params: VxePagerSlotTypes.LeftSlotParams) => any

  /**
   * 自定义右侧模板
   */
  right?: (params: VxePagerSlotTypes.RightSlotParams) => any

  /**
   * 自定义首页按钮模板
   */
  home?: (params: VxePagerSlotTypes.HomeSlotParams) => any

  /**
   * 自定义上一页按钮模板
   */
  prevPage?: (params: VxePagerSlotTypes.PrevPageSlotParams) => any
  'prev-page'?: (params: VxePagerSlotTypes.PrevPageSlotParams) => any

  /**
   * 自定义向上跳页按钮模板
   */
  prevJump?: (params: VxePagerSlotTypes.PrevJumpSlotParams) => any
  'prev-jump'?: (params: VxePagerSlotTypes.PrevJumpSlotParams) => any

  /**
   * 自定义向下跳页按钮模板
   */
  nextJump?: (params: VxePagerSlotTypes.NextJumpSlotParams) => any
  'next-jump'?: (params: VxePagerSlotTypes.NextJumpSlotParams) => any

  /**
   * 自定义下一页按钮模板
   */
  nextPage?: (params: VxePagerSlotTypes.NextPageSlotParams) => any
  'next-page'?: (params: VxePagerSlotTypes.NextPageSlotParams) => any

  /**
   * 自定义末页按钮模板
   */
  end?: (params: VxePagerSlotTypes.EndSlotParams) => any

  /**
   * 自定义页数按钮模板
   */
  number?: (params: VxePagerSlotTypes.NumberJumpSlotParams) => any
  /**
   * 自定义页数带跳页按钮模板
   */
  numberJump?: (params: VxePagerSlotTypes.NumberJumpSlotParams) => any
  'number-jump'?: (params: VxePagerSlotTypes.NumberJumpSlotParams) => any

  /**
   * 自定义页大小切换按钮模板
   */
  sizes?: (params: VxePagerSlotTypes.SizesSlotParams) => any

  /**
   * 自定义完整跳页按钮模板
   */
  fullJump?: (params: VxePagerSlotTypes.FullJumpSlotParams) => any
  'full-jump'?: (params: VxePagerSlotTypes.FullJumpSlotParams) => any
  /**
   * 自定义跳页按钮模板
   */
  jump?: (params: VxePagerSlotTypes.FullJumpSlotParams) => any

  /**
   * 自定义总页数按钮模板
   */
  pageCount?: (params: VxePagerSlotTypes.PageCountSlotParams) => any
  'page-count'?: (params: VxePagerSlotTypes.PageCountSlotParams) => any

  /**
   * 自定义总条数按钮模板
   */
  total?: (params: VxePagerSlotTypes.TotalSlotParams) => any
}

export const Pager: typeof VxePager
export default VxePager
