import { RenderFunction, SetupContext, Ref, ComputedRef } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, VxeComponentSizeType, ValueOf, VxeComponentSlotType, VxeComponentAlignType } from '@vxe-ui/core'
import { VxeFormItemPropTypes, VxeFormItemProps } from './form-item'
import { VxeGridConstructor } from './grid'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeForm: DefineVxeComponentApp<VxeFormProps, VxeFormEventProps, VxeFormSlots, VxeFormMethods>
export type VxeFormComponent<D = any> = DefineVxeComponentOptions<VxeFormProps<D>, VxeFormEventProps>

export type VxeFormInstance<D = any> = DefineVxeComponentInstance<VxeFormProps<D>, VxeFormConstructor<D>>

export interface VxeFormConstructor<D = any> extends VxeComponentBaseOptions, VxeFormMethods<D> {
  props: VxeFormProps<D>
  context: SetupContext<VxeFormEmits>
  reactData: FormReactData
  internalData: FormInternalData
  getRefMaps(): FormPrivateRef
  getComputeMaps(): FormPrivateComputed
  renderVN: RenderFunction

  xeGrid: VxeGridConstructor | null
}

export interface FormPrivateRef {
  refElem: Ref<HTMLFormElement | undefined>
}
export interface VxeFormPrivateRef extends FormPrivateRef {}

export namespace VxeFormPropTypes {
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
  /**
   * v-model 绑定值，折叠状态
   */
  export type CollapseStatus = boolean
  /**
   * 是否加载中
   */
  export type Loading = boolean
  /**
   * 表单数据
   */
  export type Data = any
  /**
   * 所有项的栅格占据的列数（共 24 分栏）
   */
  export type Span = string | number
  /**
   * 所有项的内容对齐方式
   */
  export type Align = VxeComponentAlignType
  /**
   * 所有项垂直的对齐方式
   */
  export type VerticalAlign = 'center' | '' | null
  /**
   * 显示边框
   */
  export type Border = boolean
  /**
   * 所有项显示标题背景
   */
  export type TitleBackground = boolean
  /**
   * 所有项的标题是否加粗
   */
  export type TitleBold = boolean
  /**
   * 所有项的标题对齐方式
   */
  export type TitleAlign = VxeComponentAlignType
  /**
   * 所有项的标题宽度
   */
  export type TitleWidth = string | number
  /**
   * 是否显示标题冒号
   */
  export type TitleColon = boolean
  /**
   * 是否显示必填字段的红色星号
   */
  export type TitleAsterisk = boolean
  /**
   * 所有设置标题内容过长时显示为省略号
   */
  export type TitleOverflow = boolean | 'ellipsis' | 'title' | 'tooltip' | '' | null
  /**
   * 所有项使用垂直布局
   */
  export type Vertical = boolean
  /**
   * 显示边距
   */
  export type Padding = boolean

  interface ClassNameParams {
    $form: VxeFormConstructor
    /**
     * 表单数据
     */
    data: any
    /**
     * 项列表
     */
    items: VxeFormDefines.ItemInfo[]
  }
  /**
   * 给表单附加 className
   */
  export type ClassName = string | ((params: ClassNameParams) => string)

  /**
   * 项列表
   */
  export type Items = VxeFormItemProps[]

  /**
   * 设置表单为只读状态，所有被支持的控件会默认继承该属性，在只读模式中，校验功能是无效的
   */
  export type Readonly = boolean
  /**
   * 设置表单为禁用状态，所有被支持的控件会默认继承该属性，在禁用模式中，校验功能是有效的
   */
  export type Disabled = boolean

  /**
   * 校验规则配置项
   */
  export interface Rules<D = any> {
    [field: string]: VxeFormDefines.FormRule<D>[]
  }

  /**
   * 是否禁用默认的回车提交方式，禁用后配合 validate() 方法可以更加自由的控制提交逻辑
   */
  export type PreventSubmit = boolean
  /**
   * 检验配置项
   */
  export type ValidConfig = {
    /**
     * 是否自动定位到校验不通过的项
     */
    autoPos?: boolean
    /**
     * 当校验不通过时在对应项显示错误提示
     */
    showErrorMessage?: boolean
    /**
     * 当校验不通过时在对应项显示错误项背景色
     */
    showErrorBackground?: boolean
    /**
     * 当校验不通过时在对应项显示错误图标
     */
    showErrorIcon?: boolean
    /**
     * 自定义错误图标
     */
    errorIcon?: boolean
    /**
     * 主题色，支持普通样式和高亮样式
     */
    theme?: 'normal' | 'beautify' | ''

    /**
     * 已废弃，被 showErrorMessage 替换
     */
    showMessage?: boolean
  }

  /**
   * 提示信息配置项
   */
  export interface TooltipConfig {
    theme?: 'dark' | 'light'
    enterable?: boolean
    leaveDelay?: number
    leaveMethod?: (params: { $event: Event }) => boolean
  }

  /**
   * 可折叠配置项
   */
  export interface CollapseConfig {
    /**
     * 展开图标
     */
    foldIcon?: string
    /**
     * 收起图标
     */
    unfoldIcon?: string
    /**
     * 展开文字
     */
    foldButtonText?: string
    /**
     * 收起文字
     */
    unfoldButtonText?: string
  }

  /**
   * 是否使用自定义布局
   */
  export type CustomLayout = boolean

  /**
   * 额外的参数（可以用来存放一些私有参数）
   */
  export type Params = any
}

export interface VxeFormProps<D = any> {
  /**
   * 尺寸
   */
  size?: VxeFormPropTypes.Size
  /**
   * v-model 绑定值，折叠状态
   */
  collapseStatus?: VxeFormPropTypes.CollapseStatus
  /**
   * 是否加载中
   */
  loading?: VxeFormPropTypes.Loading
  /**
   * 表单数据
   */
  data?: D
  /**
   * 所有项的栅格占据的列数（共 24 分栏）
   */
  span?: VxeFormPropTypes.Span
  /**
   * 所有项的内容对齐方式
   */
  align?: VxeFormPropTypes.Align
  /**
   * 所有项垂直的对齐方式
   */
  verticalAlign?: VxeFormPropTypes.VerticalAlign
  /**
   * 显示边框
   */
  border?: VxeFormPropTypes.Border
  /**
   * 所有项显示标题背景
   */
  titleBackground?: VxeFormPropTypes.TitleBackground
  /**
   * 所有项的标题是否加粗
   */
  titleBold?: VxeFormPropTypes.TitleBold
  /**
   * 所有项的标题对齐方式
   */
  titleAlign?: VxeFormPropTypes.TitleAlign
  /**
   * 所有项的标题宽度
   */
  titleWidth?: VxeFormPropTypes.TitleWidth
  /**
   * 是否显示标题冒号
   */
  titleColon?: VxeFormPropTypes.TitleColon
  /**
   * 是否显示必填字段的红色星号
   */
  titleAsterisk?: VxeFormPropTypes.TitleAsterisk
  /**
   * 所有设置标题内容过长时显示为省略号
   */
  titleOverflow?: VxeFormPropTypes.TitleOverflow
  /**
   * 所有项使用垂直布局
   */
  vertical?: VxeFormPropTypes.Vertical
  /**
   * 显示边距
   */
  padding?: VxeFormPropTypes.Padding
  /**
   * 给表单附加 className
   */
  className?: VxeFormPropTypes.ClassName
  /**
   * 设置表单为只读状态，所有被支持的控件会默认继承该属性，在只读模式中，校验功能是无效的
   */
  readonly?: VxeFormPropTypes.Readonly
  /**
   * 设置表单为禁用状态，所有被支持的控件会默认继承该属性，在禁用模式中，校验功能是有效的
   */
  disabled?: VxeFormPropTypes.Disabled
  /**
   * 项列表
   */
  items?: VxeFormPropTypes.Items
  /**
   * 校验规则配置项
   */
  rules?: VxeFormPropTypes.Rules<D>
  /**
   * 是否禁用默认的回车提交方式，禁用后配合 validate() 方法可以更加自由的控制提交逻辑
   */
  preventSubmit?: VxeFormPropTypes.PreventSubmit
  /**
   * 检验配置项
   */
  validConfig?: VxeFormPropTypes.ValidConfig
  tooltipConfig?: VxeFormPropTypes.TooltipConfig
  /**
   * 可折叠配置项
   */
  collapseConfig?: VxeFormPropTypes.CollapseConfig
  /**
   * 是否使用自定义布局
   */
  customLayout?: VxeFormPropTypes.CustomLayout

  /**
   * 额外的参数（可以用来存放一些私有参数）
   */
  params?: VxeFormPropTypes.Params
}

export interface FormPrivateComputed {
  computeSize: ComputedRef<VxeFormPropTypes.Size>
  computeValidOpts: ComputedRef<VxeFormPropTypes.ValidConfig>
  computeTooltipOpts: ComputedRef<VxeFormPropTypes.TooltipConfig>
  computeCollapseOpts: ComputedRef<VxeFormPropTypes.CollapseConfig>
  computeAutoItemWidthList: ComputedRef<VxeFormDefines.ItemInfo[]>
}
export interface VxeFormPrivateComputed extends FormPrivateComputed {}

export interface FormReactData {
  collapseAll: boolean
  staticItems: any[]
  formItems: VxeFormDefines.ItemInfo[]
  itemWidth: number
}

export interface FormInternalData {
  meTimeout: undefined | number
  stTimeout: undefined | number
  tooltipStore: {
    item: VxeFormDefines.ItemInfo | null
    visible: boolean
  }
  itemFormatCache: Record<
    string,
    {
      field: string
      formatData?: {
        value?: any
        label?: any
      }
    }
  >
  fullItemList: VxeFormDefines.ItemInfo[]
  fullItemIdData: Record<string, VxeFormDefines.ItemCacheItem>
  fullItemFieldData: Record<string, VxeFormDefines.ItemCacheItem>
}

export interface FormMethods<D = any> {
  dispatchEvent(type: ValueOf<VxeFormEmits>, params: Record<string, any>, evnt: Event | null): void
  /**
   * 重置表单
   */
  reset(): Promise<any>
  /**
   * 对表单进行校验，参数为一个回调函数。该回调函数会在校验结束后被调用 callback(errMap)。若不传入回调函数，则会返回一个 promise
   * @param callback 回调函数
   */
  validate(callback?: (errMap?: VxeFormDefines.ValidateErrorMapParams) => void): Promise<VxeFormDefines.ValidateErrorMapParams | void>
  /**
   * 对表单指定项进行校验，参数为一个回调函数。该回调函数会在校验结束后被调用 callback(errMap)。若不传入回调函数，则会返回一个 promise
   * @param field 字段名
   * @param callback 回调函数
   */
  validateField(field: VxeFormItemPropTypes.Field | VxeFormItemPropTypes.Field[] | VxeFormDefines.ItemInfo | VxeFormDefines.ItemInfo[] | null, callback?: (errMap?: VxeFormDefines.ValidateErrorMapParams) => void): Promise<VxeFormDefines.ValidateErrorMapParams | void>
  /**
   * 手动清除校验状态，如果指定 field 则清除指定的项，否则清除整个表单
   * @param field 字段名
   */
  clearValidate(field?: VxeFormItemPropTypes.Field | VxeFormItemPropTypes.Field[] | VxeFormDefines.ItemInfo | VxeFormDefines.ItemInfo[] | null): Promise<any>
  /**
   * 更新项状态
   * 当使用自定义渲染时可能会用到
   */
  updateStatus(
    params: {
      field: VxeFormItemPropTypes.Field
    },
    itemValue?: any
  ): void
  /**
   * 已废弃，被 getFlatItems 替换
   * @deprecated
   */
  getItems(): VxeFormDefines.ItemInfo[]
  /**
   * 获取扁平化的项列表
   */
  getFlatItems(): VxeFormDefines.ItemInfo[]
  /**
   * 获取配置项，与 items 一致
   */
  getNestedItems(): VxeFormDefines.ItemInfo[]
  /**
   * 加载表单项
   */
  loadItems(items: VxeFormPropTypes.Items | VxeFormDefines.ItemInfo[]): Promise<any>
  /**
   * 隐藏指定项
   */
  hideItem(fieldOrItems?: VxeFormItemPropTypes.Field | VxeFormItemPropTypes.Field[] | VxeFormDefines.ItemInfo | VxeFormDefines.ItemInfo[] | null): Promise<void>
  /**
   * 显示指定项
   */
  showItem(fieldOrItems?: VxeFormItemPropTypes.Field | VxeFormItemPropTypes.Field[] | VxeFormDefines.ItemInfo | VxeFormDefines.ItemInfo[] | null): Promise<void>
  /**
   * 根据项的字段名获取表单项
   */
  getItemByField(field: VxeFormItemPropTypes.Field): VxeFormDefines.ItemInfo | null
  /**
   * 手动关闭 tooltip 提示
   */
  closeTooltip(): Promise<any>
  /**
   * 手动切换折叠状态
   */
  toggleCollapse(): Promise<any>
  /**
   * 重新计算表单
   */
  recalculate(): Promise<void>
}
export interface VxeFormMethods<D = any> extends FormMethods<D> {}

export interface FormPrivateMethods {
    /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  callSlot<T = any>(slotFunc: ((params: T) => VxeComponentSlotType | VxeComponentSlotType[]) | string | null, params: T): VxeComponentSlotType[]
    /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerItemEvent(evnt: Event | { type: string }, field: string, itemValue?: any): Promise<any>
    /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  toggleCollapseEvent(evnt: Event): void
    /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  triggerTitleTipEvent(
    evnt: MouseEvent,
    params: {
      item: VxeFormDefines.ItemInfo
    }
  ): void
  handleSubmitEvent(evnt: Event): void
    /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleTitleTipLeaveEvent(): void
    /**
   * 内部属性，不能被使用
   * @deprecated
   * @private
   */
  handleValidIconEvent(
    evnt: Event,
    params: {
      item: VxeFormDefines.ItemInfo
    }
  ): void
}
export interface VxeFormPrivateMethods extends FormPrivateMethods {}

export type VxeFormEmits = ['update:collapseStatus', 'collapse', 'toggle-collapse', 'submit', 'submit-invalid', 'reset']

export namespace VxeFormDefines {
  export interface ItemCacheItem {
    item: ItemInfo
    index: number
    items: ItemInfo[]
  }

  export class ItemInfo {
    id: string

    title: VxeFormItemPropTypes.Title
    field: VxeFormItemPropTypes.Field
    span: VxeFormItemPropTypes.Span
    align: VxeFormItemPropTypes.Align
    verticalAlign: VxeFormItemPropTypes.VerticalAlign
    titleBackground: VxeFormItemPropTypes.TitleBold
    titleBold: VxeFormItemPropTypes.TitleBold
    titleAlign: VxeFormItemPropTypes.TitleAlign
    titleWidth: VxeFormItemPropTypes.TitleWidth
    titleColon: VxeFormItemPropTypes.TitleColon
    titleAsterisk: VxeFormItemPropTypes.TitleAsterisk
    titlePrefix: VxeFormItemPropTypes.TitlePrefix
    titleSuffix: VxeFormItemPropTypes.TitleSuffix
    titleOverflow: VxeFormItemPropTypes.TitleOverflow
    showTitle: VxeFormItemPropTypes.ShowTitle
    vertical: VxeFormItemPropTypes.Vertical
    padding: VxeFormItemPropTypes.Padding
    resetValue: VxeFormItemPropTypes.ResetValue
    visibleMethod: VxeFormItemPropTypes.VisibleMethod
    visible: VxeFormItemPropTypes.Visible
    showContent: VxeFormItemPropTypes.ShowContent
    folding: VxeFormItemPropTypes.Folding
    collapseNode: VxeFormItemPropTypes.CollapseNode
    className: VxeFormItemPropTypes.ClassName
    contentClassName: VxeFormItemPropTypes.ContentClassName
    contentStyle: VxeFormItemPropTypes.ContentStyle
    titleClassName: VxeFormItemPropTypes.TitleClassName
    titleStyle: VxeFormItemPropTypes.TitleStyle
    readonly: VxeFormItemPropTypes.Readonly
    itemRender: VxeFormItemPropTypes.ItemRender
    rules: VxeFormItemPropTypes.Rules
    formatter: VxeFormItemPropTypes.Formatter
    permissionCode: VxeFormItemPropTypes.PermissionCode
    params: any
    // 渲染属性
    showError: boolean
    showIconMsg: boolean
    errRule: any
    slots: VxeFormItemPropTypes.Slots
    children: ItemInfo[]
  }

  export interface FormRule<D = any> {
    /**
     * 是否必填
     */
    required?: boolean
    /**
     * 最小长度/值
     */
    min?: number
    /**
     * 最大长度/值
     */
    max?: number
    /**
     * 指定字段
     */
    field?: string
    /**
     * 数据类型
     */
    type?: 'number' | 'string' | 'array' | '' | null
    /**
     * 使用正则表达式校验
     */
    pattern?: string | RegExp
    /**
     * 使用自定义校验函数，接收一个 Promise
     * @param params 参数
     */
    validator?: string | ((params: RuleValidatorParams<D>) => void | Error | Promise<void>)
    /**
     * 提示消息
     */
    content?: string
    trigger?: 'change' | '' | null
    maxWidth?: number
    /**
     * @deprecated 已废弃，请使用 content
     */
    message?: string
  }

  export interface RuleValidatorParams<D = any> {
    $form: VxeFormConstructor
    itemValue: any
    rule: VxeFormDefines.FormRule<D>
    rules: VxeFormDefines.FormRule<D>[]
    data: D
    field: string
  }
  export interface ValidateErrorParams<D = any> {
    $form: VxeFormConstructor
    rule: VxeFormDefines.FormRule<D>
    data: any
    field: string
    /**
     * @deprecated
     */
    property: string
  }

  export interface ProvideItemInfo {
    itemConfig: ItemInfo
  }

  export interface ValidateErrorMapParams {
    [field: string]: ValidateErrorParams[]
  }

  interface FormEventParams<D = any> extends VxeComponentEventParams {
    $form: VxeFormConstructor
  }

  interface FormBaseParams<D = any> {
    data: D
  }

  export interface CollapseParams<D = any> extends FormBaseParams<D> {}
  export interface CollapseEventParams<D = any> extends FormEventParams<D>, CollapseParams<D> {}

  export interface SubmitParams<D = any> extends FormBaseParams<D> {}
  export interface SubmitEventParams<D = any> extends FormEventParams<D>, SubmitParams<D> {}

  export interface SubmitInvalidParams<D = any> extends FormBaseParams<D> {}
  export interface SubmitInvalidEventParams<D = any> extends FormEventParams<D>, SubmitInvalidParams<D> {}

  export interface ResetParams<D = any> extends FormBaseParams<D> {}
  export interface ResetEventParams<D = any> extends FormEventParams<D>, ResetParams<D> {}
}

export type VxeFormEventProps = {
  /**
   * 当折叠按钮被手动点击时会触发该事件
   */
  onCollapse?: VxeFormEvents.Collapse
  /**
   * 只对 prevent-submit=false 有效，表单提交时会触发该事件
   */
  onSubmit?: VxeFormEvents.Submit
  /**
   * 只对 prevent-submit=false 有效，表单提交时如果校验不通过会触发该事件
   */
  onSubmitInvalid?: VxeFormEvents.SubmitInvalid
  /**
   * 表单重置时会触发该事件
   */
  onReset?: VxeFormEvents.Reset
}

export interface VxeFormListeners<D = any> {
  /**
   * 当折叠按钮被手动点击时会触发该事件
   */
  collapse?: VxeFormEvents.Collapse<D>
  /**
   * 只对 prevent-submit=false 有效，表单提交时会触发该事件
   */
  submit?: VxeFormEvents.Submit<D>
  /**
   * 只对 prevent-submit=false 有效，表单提交时如果校验不通过会触发该事件
   */
  submitInvalid?: VxeFormEvents.SubmitInvalid<D>
  /**
   * 表单重置时会触发该事件
   */
  reset?: VxeFormEvents.Reset<D>
}

export namespace VxeFormEvents {
  export type Collapse<D = any> = (params: VxeFormDefines.CollapseEventParams<D>) => void
  export type Submit<D = any> = (params: VxeFormDefines.SubmitEventParams<D>) => void
  export type SubmitInvalid<D = any> = (params: VxeFormDefines.SubmitInvalidEventParams<D>) => void
  export type Reset<D = any> = (params: VxeFormDefines.ResetEventParams<D>) => void
}

export namespace VxeFormSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeFormSlots {
  /**
   * 自定义插槽模板
   */
  [key: string]:
    | ((params: {
        $form: VxeFormConstructor

        [key: string]: any
      }) => any)
    | undefined

  default: (params: VxeFormSlotTypes.DefaultSlotParams) => any
}

export const Form: typeof VxeForm
export default VxeForm
