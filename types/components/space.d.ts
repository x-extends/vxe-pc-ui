import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentSizeType, VxeComponentBaseOptions, VxeComponentEventParams } from '@vxe-ui/core'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeSpace: DefineVxeComponentApp<VxeSpaceProps, VxeSpaceEventProps, VxeSpaceSlots, VxeSpaceMethods>
export type VxeSpaceComponent = DefineVxeComponentOptions<VxeSpaceProps, VxeSpaceEventProps>

export type VxeSpaceInstance = DefineVxeComponentInstance<VxeSpaceProps, VxeSpaceConstructor>

export interface VxeSpaceConstructor extends VxeComponentBaseOptions, VxeSpaceMethods {
  props: VxeSpaceProps
  context: SetupContext<VxeSpaceEmits>
  reactData: SpaceReactData
  getRefMaps(): SpacePrivateRef
  getComputeMaps(): SpacePrivateComputed
  renderVN: RenderFunction
}

export interface SpacePrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeSpacePrivateRef extends SpacePrivateRef {}

export namespace VxeSpacePropTypes {
  /**
   * 尺寸大小
   */
  export type Size = VxeComponentSizeType
  /**
   * 是否自动换行
   */
  export type Wrap = boolean
  /**
   * 宽度
   */
  export type Width = string | number
  /**
   * 自定义间距
   */
  export type Gap = number | string | number[] | VxeSpaceDefines.GapObj
  /**
   * 是否垂直布局
   */
  export type Vertical = boolean
  /**
   * 附加 className
   */
  export type ClassName = string
  /**
   * 给子项附加 className
   */
  export type ItemClassName = string
  /**
   * 分隔符
   */
  export type Separator = string
  /**
   * 对齐方式
   */
  export type Align = 'stretch' | 'start' | 'end' | 'center' | 'baseline' | '' | null
  /**
   * 是否铺满容器
   */
  export type Fill = boolean
  /**
   * 每一项的宽度
   */
  export type ItemWidth = string | number
  /**
   * 每一项的最小宽度
   */
  export type ItemMinWidth = string | number
  /**
   * 每一项的最大宽度
   */
  export type ItemMaxWidth = string | number
  /**
   * 分隔符宽度
   */
  export type SeparatorWidth = string | number
}

export interface VxeSpaceProps {
  /**
   * 尺寸大小
   */
  size?: VxeSpacePropTypes.Size
  /**
   * 是否自动换行
   */
  wrap?: VxeSpacePropTypes.Wrap
  /**
   * 宽度
   */
  width?: VxeSpacePropTypes.Width
  /**
   * 自定义间距
   */
  gap?: VxeSpacePropTypes.Gap
  /**
   * 是否垂直布局
   */
  vertical?: VxeSpacePropTypes.Vertical
  /**
   * 附加 className
   */
  className?: VxeSpacePropTypes.ClassName
  /**
   * 给子项附加 className
   */
  itemClassName?: VxeSpacePropTypes.ItemClassName
  /**
   * 分隔符
   */
  separator?: VxeSpacePropTypes.Separator
  /**
   * 对齐方式
   */
  align?: VxeSpacePropTypes.Align
  /**
   * 是否铺满容器
   */
  fill?: VxeSpacePropTypes.Fill
  /**
   * 每一项的宽度
   */
  itemWidth?: VxeSpacePropTypes.ItemWidth
  /**
   * 每一项的最小宽度
   */
  itemMinWidth?: VxeSpacePropTypes.ItemMinWidth
  /**
   * 每一项的最大宽度
   */
  itemMaxWidth?: VxeSpacePropTypes.ItemMaxWidth
  /**
   * 分隔符宽度
   */
  separatorWidth?: VxeSpacePropTypes.SeparatorWidth
}

export interface SpacePrivateComputed {}
export interface VxeSpacePrivateComputed extends SpacePrivateComputed {}

export interface SpaceReactData {}

export interface SpaceMethods {}
export interface VxeSpaceMethods extends SpaceMethods {}

export interface SpacePrivateMethods {}
export interface VxeSpacePrivateMethods extends SpacePrivateMethods {}

export type VxeSpaceEmits = []

export namespace VxeSpaceDefines {
  export interface GapObj {
    /**
     * 行间距
     */
    rowGap?: number | string
    /**
     * 列间距
     */
    columGap?: number | string
  }
  export interface SpaceEventParams extends VxeComponentEventParams {
    $space: VxeSpaceConstructor
  }
}

export type VxeSpaceEventProps = {}

export interface VxeSpaceListeners {}

export namespace VxeSpaceEvents {}

export namespace VxeSpaceSlotTypes {
  export interface DefaultSlotParams {}
  export interface SeparatorSlotParams {}
}

export interface VxeSpaceSlots {
  /**
   * 自定义内容插槽模板
   */
  default?: (params: VxeSpaceSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义分隔符插槽模板
   */
  separator?: (params: VxeSpaceSlotTypes.SeparatorSlotParams) => any
}

export const Space: typeof VxeSpace
export default VxeSpace
