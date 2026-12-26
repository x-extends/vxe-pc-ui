import { RenderFunction, SetupContext, Ref } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, VxeComponentBaseOptions, VxeComponentEventParams, VxeComponentStyleType, VxeComponentSlotType, VxeComponentPermissionCodeType } from '@vxe-ui/core'
import { VxeFormDefines, VxeFormConstructor, VxeFormPropTypes } from './form'
import { VxeGridConstructor } from './grid'
import { VxeTooltipDefines } from './tooltip'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeFormItem: DefineVxeComponentApp<VxeFormItemProps, VxeFormItemEventProps, VxeFormItemSlots, VxeFormItemMethods>
export type VxeFormItemComponent = DefineVxeComponentOptions<VxeFormItemProps, VxeFormItemEventProps>

export interface VxeFormItemConstructor extends VxeComponentBaseOptions, VxeFormItemMethods {
  props: VxeFormItemProps
  context: SetupContext<VxeFormItemEmits>
  reactData: FormItemReactData
  getRefMaps(): FormItemPrivateRef
  getComputeMaps(): FormItemPrivateComputed
  renderVN: RenderFunction
}

export interface FormItemPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeFormItemPrivateRef extends FormItemPrivateRef {}

export namespace VxeFormItemPropTypes {
  /**
   * 标题（支持开启国际化）
   */
  export type Title = string
  /**
   * 字段名
   */
  export type Field = string
  /**
   * 栅格占据的列数（共 24 分栏）
   */
  export type Span = VxeFormPropTypes.Span
  /**
   * 内容对齐方式
   */
  export type Align = VxeFormPropTypes.Align
  /**
   * 项垂直的对齐方式
   */
  export type VerticalAlign = VxeFormPropTypes.VerticalAlign
  /**
   * 显示标题背景
   */
  export type TitleBackground = boolean
  /**
   * 标题加粗
   */
  export type TitleBold = VxeFormPropTypes.TitleBold
  /**
   * 标题对齐方式
   */
  export type TitleAlign = VxeFormPropTypes.TitleAlign
  /**
   * 标题宽度
   */
  export type TitleWidth = VxeFormPropTypes.TitleWidth
  /**
   * 是否显示标题冒号
   */
  export type TitleColon = VxeFormPropTypes.TitleColon
  /**
   * 是否显示必填字段的红色星号
   */
  export type TitleAsterisk = VxeFormPropTypes.TitleAsterisk
  /**
   * 是否显示标题
   */
  export type ShowTitle = boolean
  /**
   * 使用垂直布局
   */
  export type Vertical = boolean
  /**
   * 显示边距
   */
  export type Padding = boolean

  interface ClassNameParams {
    $form: VxeFormConstructor
    data: any
    item: VxeFormDefines.ItemInfo
    /**
     * 字段名
     */
    field: string
    /**
     * @deprecated
     */
    property: string
  }
  /**
   * 给表单项附加 className
   */
  export type ClassName = string | ((params: ClassNameParams) => string)

  interface ContentClassNameParams extends ClassNameParams {}
  /**
   * 给表单项内容附加 className
   */
  export type ContentClassName = string | ((params: ContentClassNameParams) => string)

  interface ContentStyleParams extends ClassNameParams {}
  /**
   * 给表单项内容附加样式
   */
  export type ContentStyle = VxeComponentStyleType | ((params: ContentStyleParams) => VxeComponentStyleType)

  interface TitleClassNameParams extends ClassNameParams {}
  /**
   * 给表单项标题附加 className
   */
  export type TitleClassName = string | ((params: TitleClassNameParams) => string)

  interface TitleStyleParams extends ClassNameParams {}
  /**
   * 给表单项标题附加样式
   */
  export type TitleStyle = VxeComponentStyleType | ((params: TitleStyleParams) => VxeComponentStyleType)

  /**
   * 是否只读
   */
  export type Readonly = boolean

  /**
   * 前缀配置项
   */
  export type TitlePrefix = VxeTooltipDefines.TooltipHelperOption
  /**
   * 后缀配置项
   */
  export type TitleSuffix = VxeTooltipDefines.TooltipHelperOption

  /**
   * 标题内容过长时显示为省略号
   */
  export type TitleOverflow = VxeFormPropTypes.TitleOverflow

  /**
   * 格式化显示内容
   */
  export type Formatter<D = any> = string | ((params: { $grid: VxeGridConstructor | null | undefined; $form: VxeFormConstructor<D>; data: D; item: VxeFormDefines.ItemInfo; field: string; itemValue: any }) => string | number)

  /**
   * 重置时的默认值
   */
  export type ResetValue = string | number | any[] | object | RegExp | null | undefined | ((params: { $grid: VxeGridConstructor | null | undefined; $form: VxeFormConstructor; data: any; item: VxeFormDefines.ItemInfo; field: string; currentField: string; currentValue: any }) => any)
  /**
   * 默认是否显示
   */
  export type Visible = boolean
  /**
   * 该方法的返回值用来决定该项是否显示
   */
  export type VisibleMethod = (params: FormItemVisibleParams) => boolean
  /**
   * 是否显示内容
   */
  export type ShowContent = boolean
  /**
   * 默认收起
   */
  export type Folding = boolean
  /**
   * 折叠节点
   */
  export type CollapseNode = boolean
  /**
   * 项渲染器配置项
   */
  export interface ItemRender<D = any, P = Record<string, any>> {
    /**
     * 渲染器名称
     */
    name?: string
    /**
     * 渲染的参数（请查看对应组件的 Props）
     */
    props?: P
    attrs?: Record<string, any>
    /**
     * 渲染组件的事件（请查看对应组件的 Events）
     */
    events?: Record<string, (itemParams: VxeFormItemSlotTypes.DefaultSlotParams<D>, ...args: any[]) => any>
    /**
     * 是否在 change 时自动触发提交
     */
    changeToSubmit?: boolean
    /**
     * 下拉选项列表
     */
    options?: any[]
    /**
     * 下拉选项属性参数配置
     */
    optionProps?: {
      value?: string
      label?: string
      disabled?: string
      children?: string
      hasChild?: string
      parent?: string
    }
    /**
     * 下拉分组选项列表
     */
    optionGroups?: any[]
    /**
     * 下拉分组选项属性参数配置
     */
    optionGroupProps?: {
      options?: string
      label?: string
      key?: string
    }
    children?: any[]

    startField?: string
    endField?: string

    /**
     * 渲染组件的内容（仅用于特殊组件）
     */
    content?: string
    autoFocus?: string | boolean
    /**
     * 项默认值（如果是对象类型，一个通过方法来返回值）
     */
    defaultValue?: ((params: { item: VxeFormItemProps }) => any) | null | undefined | string | number | RegExp | object | any[] | Date

    /**
     * 已废弃，请使用 autoFocus
     * @deprecated
     */
    autofocus?: string | boolean
  }
  /**
   * 项的校验规则
   */
  export type Rules<D = any> = VxeFormDefines.FormRule<D>[]
  /**
   * 自定义插槽模板
   */
  export type Slots = {
    /**
     * 标题（支持开启国际化）
     */
    title?: string | ((params: VxeFormItemSlotTypes.TitleSlotParams) => VxeComponentSlotType | VxeComponentSlotType[]) | null
    default?: string | ((params: VxeFormItemSlotTypes.DefaultSlotParams) => VxeComponentSlotType | VxeComponentSlotType[]) | null
    valid?: string | ((params: VxeFormItemSlotTypes.ValidSlotParams) => VxeComponentSlotType | VxeComponentSlotType[]) | null
    prefix?: string | ((params: VxeFormItemSlotTypes.PrefixSlotParams) => VxeComponentSlotType | VxeComponentSlotType[]) | null
    suffix?: string | ((params: VxeFormItemSlotTypes.SuffixSlotParams) => VxeComponentSlotType | VxeComponentSlotType[]) | null
    /**
     * 已废弃，请使用 suffix
     * @deprecated
     */
    extra?: string | ((params: VxeFormItemSlotTypes.SuffixSlotParams) => VxeComponentSlotType | VxeComponentSlotType[]) | null
  }

  /**
   * 权限码
   */
  export type PermissionCode = VxeComponentPermissionCodeType

  /**
   * 额外的参数（可以用来存放一些私有参数）
   */
  export type Params = any
}

export interface VxeFormItemProps<D = any> {
  /**
   * 标题（支持开启国际化）
   */
  title?: VxeFormItemPropTypes.Title
  /**
   * 字段名
   */
  field?: VxeFormItemPropTypes.Field
  /**
   * 栅格占据的列数（共 24 分栏）
   */
  span?: VxeFormItemPropTypes.Span
  /**
   * 内容对齐方式
   */
  align?: VxeFormItemPropTypes.Align
  /**
   * 项垂直的对齐方式
   */
  verticalAlign?: VxeFormItemPropTypes.VerticalAlign
  /**
   * 显示标题背景
   */
  titleBackground?: VxeFormItemPropTypes.TitleBackground
  /**
   * 标题加粗
   */
  titleBold?: VxeFormItemPropTypes.TitleBold
  /**
   * 标题对齐方式
   */
  titleAlign?: VxeFormItemPropTypes.TitleAlign
  /**
   * 标题宽度
   */
  titleWidth?: VxeFormItemPropTypes.TitleWidth
  /**
   * 是否显示标题冒号
   */
  titleColon?: VxeFormItemPropTypes.TitleColon
  /**
   * 是否显示必填字段的红色星号
   */
  titleAsterisk?: VxeFormItemPropTypes.TitleAsterisk
  /**
   * 是否显示标题
   */
  showTitle?: VxeFormItemPropTypes.ShowTitle
  /**
   * 使用垂直布局
   */
  vertical?: VxeFormItemPropTypes.Vertical
  /**
   * 显示边距
   */
  padding?: VxeFormItemPropTypes.Padding
  /**
   * 给表单项附加 className
   */
  className?: VxeFormItemPropTypes.ClassName
  /**
   * 给表单项内容附加 className
   */
  contentClassName?: VxeFormItemPropTypes.ContentClassName
  /**
   * 给表单项内容附加样式
   */
  contentStyle?: VxeFormItemPropTypes.ContentStyle
  /**
   * 给表单项标题附加 className
   */
  titleClassName?: VxeFormItemPropTypes.TitleClassName
  /**
   * 给表单项标题附加样式
   */
  titleStyle?: VxeFormItemPropTypes.TitleStyle
  /**
   * 前缀配置项
   */
  titlePrefix?: VxeFormItemPropTypes.TitlePrefix
  /**
   * 后缀配置项
   */
  titleSuffix?: VxeFormItemPropTypes.TitleSuffix
  /**
   * 标题内容过长时显示为省略号
   */
  titleOverflow?: VxeFormItemPropTypes.TitleOverflow
  /**
   * 格式化显示内容
   */
  formatter?: VxeFormItemPropTypes.Formatter
  /**
   * 重置时的默认值
   */
  resetValue?: VxeFormItemPropTypes.ResetValue
  /**
   * 默认是否显示
   */
  visible?: VxeFormItemPropTypes.Visible
  /**
   * 该方法的返回值用来决定该项是否显示
   */
  visibleMethod?: VxeFormItemPropTypes.VisibleMethod
  /**
   * 是否显示内容
   */
  showContent?: VxeFormItemPropTypes.ShowContent
  /**
   * 默认收起
   */
  folding?: VxeFormItemPropTypes.Folding
  /**
   * 折叠节点
   */
  collapseNode?: VxeFormItemPropTypes.CollapseNode
  /**
   * 项渲染器配置项
   */
  itemRender?: VxeFormItemPropTypes.ItemRender
  /**
   * 项的校验规则
   */
  rules?: VxeFormItemPropTypes.Rules<D>
  /**
   * 自定义插槽模板
   */
  slots?: VxeFormItemPropTypes.Slots
  children?: VxeFormItemProps<D>[]

  /**
   * 权限码
   */
  permissionCode?: VxeFormItemPropTypes.PermissionCode

  /**
   * 额外的参数（可以用来存放一些私有参数）
   */
  params?: VxeFormItemPropTypes.Params
}

export interface FormItemPrivateComputed {}
export interface VxeFormItemPrivateComputed extends FormItemPrivateComputed {}

export interface FormItemReactData {}

export interface FormItemMethods {}
export interface VxeFormItemMethods extends FormItemMethods {}

export interface FormItemPrivateMethods {}
export interface VxeFormItemPrivateMethods extends FormItemPrivateMethods {}

export type VxeFormItemEmits = []

export namespace VxeFormItemDefines {
  export interface FormItemEventParams extends VxeComponentEventParams {
    $formItem: VxeFormItemConstructor
  }
}

/**
 * 项内容渲染参数
 */
export interface FormItemContentRenderParams {
  $form: VxeFormConstructor
  $grid: VxeGridConstructor | null | undefined
  data: any
  item: VxeFormDefines.ItemInfo
  disabled: boolean | undefined
  readonly: boolean | undefined
  field: string
  /**
   * @deprecated
   */
  property: string
}

/**
 * 项可视方法参数
 */
export interface FormItemVisibleParams {
  $form: VxeFormConstructor
  $grid: VxeGridConstructor | null | undefined
  data: any
  item: VxeFormDefines.ItemInfo
  field: string
  /**
   * @deprecated
   */
  property: string
}

/**
 * 项重置方法参数
 */
export interface FormItemResetParams {
  $form: VxeFormConstructor
  $grid: VxeGridConstructor | null | undefined
  data: any
  item: VxeFormDefines.ItemInfo
  field: string
  /**
   * @deprecated
   */
  property: string
}

export type VxeFormItemEventProps = {}

export interface VxeFormItemListeners {}

export namespace VxeFormItemEvents {}

export namespace VxeFormItemSlotTypes {
  export interface DefaultSlotParams<D = any> {
    $form: VxeFormConstructor<D>
    $grid: VxeGridConstructor | null | undefined
    data: D
    item: VxeFormDefines.ItemInfo
    disabled: boolean | undefined
    readonly: boolean | undefined
    field: string
    /**
     * @deprecated
     */
    property: string
  }
  export interface ValidSlotParams<D = any> {
    $form: VxeFormConstructor<D>
    $grid: VxeGridConstructor | null | undefined
    field: string
    rule: VxeFormDefines.FormRule<D>
  }
  export interface TitleSlotParams<D = any> extends DefaultSlotParams<D> {}
  export interface PrefixSlotParams<D = any> extends DefaultSlotParams<D> {}
  export interface SuffixSlotParams<D = any> extends DefaultSlotParams<D> {}
}

export interface VxeFormItemSlots {
  /**
   * 自定义表单项
   */
  default: (params: VxeFormItemSlotTypes.DefaultSlotParams) => any
  /**
   * 自定义标题
   */
  title: (params: VxeFormItemSlotTypes.TitleSlotParams) => any
  valid: (params: VxeFormItemSlotTypes.ValidSlotParams) => any
  /**
   * 自定义标题前缀模板
   */
  prefix: (params: VxeFormItemSlotTypes.PrefixSlotParams) => any
  /**
   * 自定义标题后缀模板
   */
  suffix: (params: VxeFormItemSlotTypes.SuffixSlotParams) => any

  /**
   * 已废弃，被 suffix 替换
   */
  extra: (params: VxeFormItemSlotTypes.SuffixSlotParams) => any
}

export const FormItem: typeof VxeFormItem
export default VxeFormItem
