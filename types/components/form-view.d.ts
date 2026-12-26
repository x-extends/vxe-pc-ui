import { RenderFunction, SetupContext, Ref, ComputedRef } from 'vue'
import { DefineVxeComponentApp, DefineVxeComponentOptions, DefineVxeComponentInstance, VxeComponentBaseOptions, VxeComponentEventParams, ValueOf, VxeComponentSizeType } from '@vxe-ui/core'
import { VxeFormDesignDefines } from './form-design'
import { VxeFormProps, VxeFormPropTypes, VxeFormDefines } from './form'

/* eslint-disable no-use-before-define,@typescript-eslint/ban-types */

export declare const VxeFormView: DefineVxeComponentApp<VxeFormViewProps, VxeFormViewEventProps, VxeFormViewSlots, VxeFormViewMethods>
export type VxeFormViewComponent = DefineVxeComponentOptions<VxeFormViewProps, VxeFormViewEventProps>

export type VxeFormViewInstance = DefineVxeComponentInstance<VxeFormViewProps, VxeFormViewConstructor>

export interface VxeFormViewConstructor extends VxeComponentBaseOptions, VxeFormViewMethods {
  props: VxeFormViewProps
  context: SetupContext<VxeFormViewEmits>
  reactData: FormViewReactData
  getRefMaps(): FormViewPrivateRef
  getComputeMaps(): FormViewPrivateComputed
  renderVN: RenderFunction
}

export interface FormViewPrivateRef {
  refElem: Ref<HTMLDivElement | undefined>
}
export interface VxeFormViewPrivateRef extends FormViewPrivateRef {}

export namespace VxeFormViewPropTypes {
  /**
   * v-model 绑定值
   */
  export type ModelValue = VxeFormPropTypes.Data
  /**
   * 设计器配置
   */
  export type Config = null | VxeFormDesignDefines.FormDesignConfig
  /**
   * 设置表单为只读状态，所有被支持的控件会默认继承该属性，在只读模式中，校验功能将被不会生效
   */
  export type Readonly = boolean
  /**
   * 设置表单为禁用状态，所有被支持的控件会默认继承该属性，在禁用模式中，校验功能是有效的
   */
  export type Disabled = boolean
  /**
   * 视图渲染
   */
  export type ViewRender = {
    /**
     * 名称
     */
    name?: string
  }
  /**
   * 表单配置项
   */
  export type FormOptions<D = any> = Omit<VxeFormProps<D>, 'data' | 'items'>
  /**
   * 自定义创建表单数据
   */
  export type CreateFormConfig = (params: VxeFormViewDefines.CreateFormConfigParams) => VxeFormProps
  /**
   * 尺寸
   */
  export type Size = VxeComponentSizeType
}

export type VxeFormViewProps = {
  /**
   * v-model 绑定值
   */
  modelValue?: VxeFormViewPropTypes.ModelValue
  /**
   * 设计器配置
   */
  config?: VxeFormViewPropTypes.Config
  /**
   * 设置表单为只读状态，所有被支持的控件会默认继承该属性，在只读模式中，校验功能将被不会生效
   */
  readonly?: VxeFormViewPropTypes.Readonly
  /**
   * 设置表单为禁用状态，所有被支持的控件会默认继承该属性，在禁用模式中，校验功能是有效的
   */
  disabled?: VxeFormViewPropTypes.Disabled
  /**
   * 视图渲染
   */
  viewRender?: VxeFormViewPropTypes.ViewRender
  /**
   * 表单配置项
   */
  formOptions?: VxeFormViewPropTypes.FormOptions
  /**
   * 自定义创建表单数据
   */
  createFormConfig?: VxeFormViewPropTypes.CreateFormConfig
  /**
   * 尺寸
   */
  size?: VxeFormViewPropTypes.Size
}

export interface FormViewPrivateComputed {
  computeSize: ComputedRef<VxeFormViewPropTypes.Size>
}
export interface VxeFormViewPrivateComputed extends FormViewPrivateComputed {}

export interface FormViewReactData {
  formConfig: VxeFormProps
  formRules: VxeFormPropTypes.Rules
  widgetObjList: VxeFormDesignDefines.WidgetObjItem[]
}

export interface FormViewMethods {
  dispatchEvent(type: ValueOf<VxeFormViewEmits>, params: any, evnt: Event): void
  /**
   * 清除所有配置
   */
  clearConfig(): Promise<any>
  /**
   * 加载配置
   */
  loadConfig(config: VxeFormDesignDefines.FormDesignConfig): Promise<any>
  /**
   * 解析配置
   */
  parseConfig(config: VxeFormDesignDefines.FormDesignConfig): {
    formConfig: VxeFormProps
    formRules: VxeFormPropTypes.Rules
    formData: VxeFormPropTypes.Data
    widgetData: VxeFormDesignDefines.WidgetObjItem[]
  }
  /**
   * 加载表单配置
   */
  loadFormConfig(formConfig: VxeFormProps): Promise<any>
  /**
   * 加载控件配置
   */
  loadWidgetData(widgetData: VxeFormDesignDefines.WidgetObjItem[]): Promise<any>
  /**
   * 更新控件状态
   */
  updateWidgetStatus(widget: VxeFormDesignDefines.WidgetObjItem, value: any): Promise<any>
  /**
   * 设置指定控件值
   */
  setItemValue(widget: VxeFormDesignDefines.WidgetObjItem, value: any): Promise<any>
  /**
   * 获取指定控件值
   */
  getItemValue(widget: VxeFormDesignDefines.WidgetObjItem): any
  /**
   * 对表单进行校验，返回一个包含校验不通过字段的 promise
   */
  validate(): Promise<VxeFormDefines.ValidateErrorMapParams | void>
  /**
   * 重置表单
   */
  reset(): Promise<any>
  /**
   * 对表单指定控件进行校验，返回一个包含校验不通过字段的 promise
   * @param widget 单个或多个控件
   */
  validateWidget(widget: VxeFormDesignDefines.WidgetObjItem | VxeFormDesignDefines.WidgetObjItem[]): Promise<VxeFormDefines.ValidateErrorMapParams | void>
  /**
   * 手动清除校验状态，如果指定 field 则清除指定的项，否则清除整个表单
   * @param widget 单个或多个控件
   */
  clearValidate(widget?: VxeFormDesignDefines.WidgetObjItem | VxeFormDesignDefines.WidgetObjItem[]): Promise<any>

  /**
   * 已废弃，请使用 updateWidgetStatus
   * @deprecated
   */
  updateItemStatus(widget: VxeFormDesignDefines.WidgetObjItem, value: any): Promise<any>
}
export interface VxeFormViewMethods extends FormViewMethods {}

export interface FormViewPrivateMethods {}
export interface VxeFormViewPrivateMethods extends FormViewPrivateMethods {}

export type VxeFormViewEmits = ['update:modelValue', 'submit', 'reset']

export namespace VxeFormViewDefines {
  export interface FormViewEventParams extends VxeComponentEventParams {
    $formView: VxeFormViewConstructor
  }

  export interface CreateFormConfigParams<D = any> {
    viewRender: undefined | VxeFormViewPropTypes.ViewRender
    formConfig: D
  }

  export interface SubmitParams<D = any> {
    data: D
  }
  export interface SubmitEventParams<D = any> extends FormViewEventParams, SubmitParams<D> {}

  export interface ResetEventParams<D = any> extends FormViewEventParams {
    data: D
  }
}

export interface VxeFormViewEventProps<D = any> {
  onSubmit?: VxeFormViewEvents.Submit<D>
  onReset?: VxeFormViewEvents.Reset<D>
}

export interface VxeFormViewListeners<D = any> {
  submit?: VxeFormViewEvents.Submit<D>
  reset?: VxeFormViewEvents.Reset<D>
}

export namespace VxeFormViewEvents {
  export type Submit<D = any> = (params: VxeFormViewDefines.SubmitEventParams<D>) => void
  export type Reset<D = any> = (params: VxeFormViewDefines.ResetEventParams<D>) => void
}

export namespace VxeFormViewSlotTypes {
  export interface DefaultSlotParams {}
}

export interface VxeFormViewSlots {
  default: (params: VxeFormViewSlotTypes.DefaultSlotParams) => any
  header: (params: VxeFormViewSlotTypes.DefaultSlotParams) => any
  footer: (params: VxeFormViewSlotTypes.DefaultSlotParams) => any
}

export const FormView: typeof VxeFormView
export default VxeFormView
