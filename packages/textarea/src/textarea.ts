import { PropType, CreateElement, VNode } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'
import { getFuncText } from '../../ui/src/utils'
import { createComponentLog } from '../../ui/src/log'
import { handleEmitModelVal } from '../../ui/src/vn'

import type { VxeComponentPermissionInfo, VxeTextareaPropTypes, TextareaReactData, VxeComponentSizeType, VxeTextareaEmits, VxeFormConstructor, VxeFormPrivateMethods, VxeFormDefines, ValueOf } from '../../../types'

const { getConfig, getIcon, getI18n, createEvent, globalMixins, renderEmptyElement } = VxeUI

const { warnLog } = createComponentLog('textarea')

let autoTxtElem: HTMLDivElement

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxeTextarea',
  model: {
    prop: 'value',
    event: 'modelValue'
  },
  mixins: [globalMixins.sizeMixin, globalMixins.permissionMixin],
  props: {
    value: [String, Number] as PropType<VxeTextareaPropTypes.ModelValue>,
    className: String as PropType<VxeTextareaPropTypes.ClassName>,
    inputClassName: {
      type: String as PropType<VxeTextareaPropTypes.InputClassName>,
      default: () => getConfig().textarea.inputClassName
    },
    immediate: {
      type: Boolean as PropType<VxeTextareaPropTypes.Immediate>,
      default: true
    },
    name: String as PropType<VxeTextareaPropTypes.Name>,
    readonly: {
      type: Boolean as PropType<VxeTextareaPropTypes.Readonly>,
      default: null
    },
    editable: {
      type: Boolean as PropType<VxeTextareaPropTypes.Readonly>,
      default: true
    },
    disabled: {
      type: Boolean as PropType<VxeTextareaPropTypes.Disabled>,
      default: null
    },
    /**
     * 权限码
     */
    permissionCode: [String, Number] as PropType<VxeTextareaPropTypes.PermissionCode>,
    /**
     * 自定义权限判断方法
     */
    permissionMethod: Function as PropType<VxeTextareaPropTypes.PermissionMethod>,
    clearable: {
      type: Boolean as PropType<VxeTextareaPropTypes.Clearable>,
      default: () => getConfig().textarea.clearable
    },
    placeholder: String as PropType<VxeTextareaPropTypes.Placeholder>,
    maxLength: [String, Number] as PropType<VxeTextareaPropTypes.MaxLength>,
    trim: {
      type: Boolean as PropType<VxeTextareaPropTypes.Trim>,
      default: () => getConfig().textarea.trim
    },
    rows: {
      type: [String, Number] as PropType<VxeTextareaPropTypes.Rows>,
      default: null
    },
    cols: {
      type: [String, Number] as PropType<VxeTextareaPropTypes.Cols>,
      default: null
    },
    showWordCount: {
      type: Boolean as PropType<VxeTextareaPropTypes.ShowWordCount>,
      default: () => getConfig().textarea.showWordCount
    },
    countPosition: {
      type: String as PropType<VxeTextareaPropTypes.CountPosition>,
      default: () => getConfig().textarea.countPosition
    },
    countMethod: Function as PropType<VxeTextareaPropTypes.CountMethod>,
    autoFocus: {
      type: Boolean as PropType<VxeTextareaPropTypes.AutoFocus>,
      default: null
    },
    /**
     * 已废弃，被 auto-size 替换
     * @deprecated
     */
    autosize: {
      type: [Boolean, Object] as PropType<VxeTextareaPropTypes.Autosize>,
      default: null
    },
    autoSize: {
      type: [Boolean, Object] as PropType<VxeTextareaPropTypes.AutoSize>,
      default: null
    },
    form: String as PropType<VxeTextareaPropTypes.Form>,
    resize: {
      type: String as PropType<VxeTextareaPropTypes.Resize>,
      default: () => getConfig().textarea.resize
    },
    size: {
      type: String as PropType<VxeTextareaPropTypes.Size>,
      default: () => getConfig().textarea.size || getConfig().size
    },
    // 已废弃
    maxlength: [String, Number] as PropType<VxeTextareaPropTypes.Maxlength>
  },
  inject: {
    $xeForm: {
      default: null
    },
    formItemInfo: {
      from: 'xeFormItemInfo',
      default: null
    }
  },
  data() {
    const reactData: TextareaReactData = {
      inputValue: ''
    }
    return {
      xID: XEUtils.uniqueId(),
      reactData,

      reFlag: 0
    }
  },
  computed: {
    ...({} as {
      computePermissionInfo(): VxeComponentPermissionInfo
      computeSize(): VxeComponentSizeType
      $xeForm(): (VxeFormConstructor & VxeFormPrivateMethods) | null
      formItemInfo(): VxeFormDefines.ProvideItemInfo | null
    }),
    computeFormReadonly() {
      const $xeTextarea = this
      const props = $xeTextarea
      const $xeForm = $xeTextarea.$xeForm

      const { readonly } = props
      if (readonly === null) {
        if ($xeForm) {
          return $xeForm.readonly
        }
        return false
      }
      return readonly
    },
    computeIsDisabled() {
      const $xeTextarea = this
      const props = $xeTextarea
      const $xeForm = $xeTextarea.$xeForm

      const { disabled } = props
      const permissionInfo = $xeTextarea.computePermissionInfo
      if (disabled === null) {
        if ($xeForm) {
          return $xeForm.disabled || permissionInfo.disabled
        }
        return permissionInfo.disabled
      }
      return disabled || permissionInfo.disabled
    },
    computeInputReadonly() {
      const $xeTextarea = this
      const props = $xeTextarea

      const { editable, readonly } = props
      return readonly || !editable
    },
    computeInpPlaceholder() {
      const $xeTextarea = this
      const props = $xeTextarea

      const { placeholder } = props
      if (placeholder) {
        return getFuncText(placeholder)
      }
      const globalPlaceholder = getConfig().textarea.placeholder
      if (globalPlaceholder) {
        return getFuncText(globalPlaceholder)
      }
      return getI18n('vxe.base.pleaseInput')
    },
    computeInpMaxLength() {
      const $xeTextarea = this
      const props = $xeTextarea

      const { maxLength, maxlength } = props
      return maxLength || maxlength
    },
    computeInputCount() {
      const $xeTextarea = this
      const reactData = $xeTextarea.reactData as TextareaReactData

      return XEUtils.getSize(reactData.inputValue)
    },
    computeIsCountError() {
      const $xeTextarea = this

      const inputCount = $xeTextarea.computeInputCount as number
      const inpMaxLength = $xeTextarea.computeInpMaxLength
      return inpMaxLength && inputCount > XEUtils.toNumber(inpMaxLength)
    },
    computeSizeOpts() {
      const $xeTextarea = this
      const props = $xeTextarea

      const { autosize, autoSize } = props
      if (autosize || getConfig().textarea.autosize) {
        return Object.assign({ minRows: 1, maxRows: 10 }, getConfig().textarea.autosize, autosize)
      }
      return Object.assign({ minRows: 1, maxRows: 10 }, getConfig().textarea.autoSize, autoSize)
    }
  },
  methods: {
    //
    // Method
    //
    dispatchEvent(type: ValueOf<VxeTextareaEmits>, params: Record<string, any>, evnt: Event | null) {
      const $xeTextarea = this
      $xeTextarea.$emit(type, createEvent(evnt, { $textarea: $xeTextarea }, params))
    },
    emitModel(value: any) {
      const $xeTextarea = this

      handleEmitModelVal($xeTextarea, value)
    },
    focus() {
      const $xeTextarea = this

      const textElem = $xeTextarea.$refs.refTextarea as HTMLTextAreaElement
      textElem.focus()
      return $xeTextarea.$nextTick()
    },
    blur() {
      const $xeTextarea = this

      const textElem = $xeTextarea.$refs.refTextarea as HTMLTextAreaElement
      textElem.blur()
      return $xeTextarea.$nextTick()
    },
    updateAutoTxt() {
      const $xeTextarea = this
      const props = $xeTextarea
      const reactData = $xeTextarea.reactData

      const { size, autosize, autoSize } = props
      const { inputValue } = reactData
      if (autosize || autoSize) {
        const formReadonly = $xeTextarea.computeFormReadonly
        if (!autoTxtElem) {
          autoTxtElem = document.createElement('div')
        }
        if (!autoTxtElem.parentNode) {
          document.body.appendChild(autoTxtElem)
        }
        const taElem = $xeTextarea.$refs.refTextarea as HTMLTextAreaElement
        const ctElem = $xeTextarea.$refs.refContent as HTMLDivElement
        const textElem = formReadonly ? ctElem : taElem
        if (!textElem) {
          return
        }
        if (!textElem) {
          return
        }
        const textStyle = getComputedStyle(textElem)
        autoTxtElem.className = ['vxe-textarea--autosize', size ? `size--${size}` : ''].join(' ')
        autoTxtElem.style.width = `${textElem.clientWidth}px`
        autoTxtElem.style.padding = textStyle.padding
        autoTxtElem.innerText = ('' + (inputValue || '　')).replace(/\n$/, '\n　')
      }
    },
    handleResize() {
      const $xeTextarea = this
      const props = $xeTextarea

      const { autosize, autoSize } = props
      if (autosize || autoSize) {
        $xeTextarea.$nextTick(() => {
          const sizeOpts = $xeTextarea.computeSizeOpts
          const formReadonly = $xeTextarea.computeFormReadonly
          const { minRows, maxRows } = sizeOpts
          const taElem = $xeTextarea.$refs.refTextarea as HTMLTextAreaElement
          const ctElem = $xeTextarea.$refs.refContent as HTMLDivElement
          const textElem = formReadonly ? ctElem : taElem
          if (!textElem) {
            return
          }
          const sizeHeight = autoTxtElem.clientHeight
          const textStyle = getComputedStyle(textElem)
          const lineHeight = XEUtils.toNumber(textStyle.lineHeight)
          const paddingTop = XEUtils.toNumber(textStyle.paddingTop)
          const paddingBottom = XEUtils.toNumber(textStyle.paddingBottom)
          const borderTopWidth = XEUtils.toNumber(textStyle.borderTopWidth)
          const borderBottomWidth = XEUtils.toNumber(textStyle.borderBottomWidth)
          const intervalHeight = paddingTop + paddingBottom + borderTopWidth + borderBottomWidth
          const rowNum = (sizeHeight - intervalHeight) / lineHeight
          const textRows = rowNum && /[0-9]/.test('' + rowNum) ? rowNum : Math.floor(rowNum) + 1
          let vaildRows = textRows
          if (textRows < minRows) {
            vaildRows = minRows
          } else if (textRows > maxRows) {
            vaildRows = maxRows
          }
          textElem.style.height = `${vaildRows * lineHeight + intervalHeight}px`
        })
      }
    },
    triggerEvent(evnt: Event & { type: 'focus' | 'blur' | 'change' }) {
      const $xeTextarea = this
      const reactData = $xeTextarea.reactData

      const value = reactData.inputValue
      $xeTextarea.dispatchEvent(evnt.type, { value }, evnt)
    },
    handleChange(value: string, evnt: Event) {
      const $xeTextarea = this
      const props = $xeTextarea
      const reactData = $xeTextarea.reactData
      const $xeForm = $xeTextarea.$xeForm
      const formItemInfo = $xeTextarea.formItemInfo

      if (props.trim) {
        value = `${value || ''}`.trim()
      }
      reactData.inputValue = value
      $xeTextarea.emitModel(value)
      if (XEUtils.toValueString(props.value) !== value) {
        $xeTextarea.dispatchEvent('change', { value }, evnt)
        // 自动更新校验状态
        if ($xeForm && formItemInfo) {
          $xeForm.triggerItemEvent(evnt, formItemInfo.itemConfig.field, value)
        }
      }
    },
    clearValueEvent(evnt: Event, value: VxeTextareaPropTypes.ModelValue) {
      const $xeTextarea = this
      const props = $xeTextarea

      const { autoFocus } = props
      if (autoFocus || autoFocus === null) {
        focus()
      }
      $xeTextarea.handleChange('', evnt)
      $xeTextarea.dispatchEvent('clear', { value }, evnt)
    },
    inputEvent(evnt: InputEvent) {
      const $xeTextarea = this
      const props = $xeTextarea
      const reactData = $xeTextarea.reactData
      const $xeForm = $xeTextarea.$xeForm
      const formItemInfo = $xeTextarea.formItemInfo

      const { immediate } = props
      const textElem = evnt.target as HTMLTextAreaElement
      const value = textElem.value
      reactData.inputValue = value
      if (immediate) {
        $xeTextarea.handleChange(value, evnt)
      } else {
        // 自动更新校验状态
        if ($xeForm && formItemInfo) {
          $xeForm.triggerItemEvent(evnt, formItemInfo.itemConfig.field, value)
        }
      }
      $xeTextarea.dispatchEvent('input', { value }, evnt)
      $xeTextarea.handleResize()
    },
    changeEvent(evnt: Event & { type: 'change' }) {
      const $xeTextarea = this
      const props = $xeTextarea
      const reactData = $xeTextarea.reactData

      const { immediate } = props
      if (immediate) {
        $xeTextarea.triggerEvent(evnt)
      } else {
        $xeTextarea.handleChange(reactData.inputValue, evnt)
      }
      $xeTextarea.dispatchEvent('lazy-change', { value: reactData.inputValue }, evnt)
    },
    blurEvent(evnt: Event & { type: 'blur' }) {
      const $xeTextarea = this
      const props = $xeTextarea
      const reactData = $xeTextarea.reactData

      const { immediate } = props
      const { inputValue } = reactData
      if (!immediate) {
        $xeTextarea.handleChange(inputValue, evnt)
      }
      $xeTextarea.dispatchEvent('blur', { value: inputValue }, evnt)
    },

    //
    // Render
    //
    renderWordCount (h: CreateElement) {
      const $xeTextarea = this
      const props = $xeTextarea
      const reactData = $xeTextarea.reactData

      const { countMethod } = props
      const { inputValue } = reactData
      const isCountError = $xeTextarea.computeIsCountError
      const inputCount = $xeTextarea.computeInputCount
      const inpMaxLength = $xeTextarea.computeInpMaxLength
      return h('span', {
        class: ['vxe-textarea--count', {
          'is--error': isCountError
        }]
      }, countMethod ? `${countMethod({ value: inputValue })}` : `${inputCount}${inpMaxLength ? `/${inpMaxLength}` : ''}`)
    },
    renderVN(h: CreateElement): VNode {
      const $xeTextarea = this
      const permissionInfo = $xeTextarea.computePermissionInfo
      if (!permissionInfo.visible) {
        return renderEmptyElement($xeTextarea)
      }
      const props = $xeTextarea
      const reactData = $xeTextarea.reactData

      const { className, inputClassName, resize, autosize, autoSize, showWordCount, countPosition, rows, cols, clearable } = props
      const { inputValue } = reactData
      const vSize = $xeTextarea.computeSize
      const isDisabled = $xeTextarea.computeIsDisabled
      const inputReadonly = $xeTextarea.computeInputReadonly
      const formReadonly = $xeTextarea.computeFormReadonly
      const inpPlaceholder = $xeTextarea.computeInpPlaceholder
      const inpMaxLength = $xeTextarea.computeInpMaxLength
      if (formReadonly) {
        return h('div', {
          ref: 'refElem',
          class: ['vxe-textarea--readonly', className]
        }, [
          h('div', {
            ref: 'refContent',
            class: 'vxe-textarea--content'
          }, inputValue)
        ])
      }
      const isWcOutTop = countPosition === 'outside-top'
      const isWcOutBottom = countPosition === 'outside-bottom'
      const isWcOutside = isWcOutTop || isWcOutBottom

      const contVNs: VNode[] = []
      if (showWordCount && isWcOutside && isWcOutTop) {
        contVNs.push(
          h('div', {
            key: 'ot',
            class: 'vxe-textarea--count-wrapper'
          }, [
            $xeTextarea.renderWordCount(h)
          ])
        )
      }

      contVNs.push(
        h('div', {
          key: 'tt',
          class: 'vxe-textarea--wrapper'
        }, [
          h('textarea', {
            ref: 'refTextarea',
            class: ['vxe-textarea--inner', inputClassName || ''],
            domProps: {
              value: inputValue
            },
            attrs: {
              name: props.name,
              placeholder: inpPlaceholder,
              maxlength: inpMaxLength,
              readonly: inputReadonly,
              disabled: isDisabled,
              rows,
              cols
            },
            style: resize
              ? {
                  resize
                }
              : {},
            on: {
              input: $xeTextarea.inputEvent,
              change: $xeTextarea.changeEvent,
              keydown: $xeTextarea.triggerEvent,
              keyup: $xeTextarea.triggerEvent,
              click: $xeTextarea.triggerEvent,
              focus: $xeTextarea.triggerEvent,
              blur: $xeTextarea.blurEvent
            }
          }),
          clearable || showWordCount
            ? h('div', {
              class: 'vxe-textarea--suffix'
            }, [
              clearable
                ? h('div', {
                  class: 'vxe-textarea--clear-icon',
                  on: {
                    click: $xeTextarea.clearValueEvent
                  }
                }, [
                  h('i', {
                    class: getIcon().TEXTAREA_CLEAR
                  })
                ])
                : renderEmptyElement($xeTextarea),
              (showWordCount && !isWcOutside) ? $xeTextarea.renderWordCount(h) : renderEmptyElement($xeTextarea)
            ])
            : renderEmptyElement($xeTextarea)
        ])
      )

      if (showWordCount && isWcOutside && isWcOutBottom) {
        contVNs.push(
          h('div', {
            key: 'ob',
            class: 'vxe-textarea--count-wrapper'
          }, [
            $xeTextarea.renderWordCount(h)
          ])
        )
      }

      return h('div', {
        ref: 'refElem',
        class: ['vxe-textarea', className, showWordCount ? `is--${countPosition || 'inside-bottom'}` : '', {
          [`size--${vSize}`]: vSize,
          'is--autosize': autosize || autoSize,
          'is--count': showWordCount,
          'is--disabled': isDisabled,
          'is--clear': clearable,
          'is--rows': !XEUtils.eqNull(rows),
          'is--cols': !XEUtils.eqNull(cols),
          'show--clear': clearable && !isDisabled && !(inputValue === '' || XEUtils.eqNull(inputValue))
        }],
        attrs: {
          spellcheck: false
        }
      }, contVNs)
    }
  },
  watch: {
    value(val) {
      const $xeTextarea = this
      const reactData = $xeTextarea.reactData

      reactData.inputValue = val
      $xeTextarea.updateAutoTxt()
    },
    computeFormReadonly() {
      const $xeTextarea = this

      $xeTextarea.reFlag++
    },
    computeSizeOpts() {
      const $xeTextarea = this

      $xeTextarea.reFlag++
    },
    autoSize() {
      const $xeTextarea = this

      $xeTextarea.reFlag++
    },
    autosize() {
      const $xeTextarea = this

      $xeTextarea.reFlag++
    },
    reFlag() {
      const $xeTextarea = this

      $xeTextarea.updateAutoTxt()
      $xeTextarea.handleResize()
    }
  },
  created() {
    const $xeTextarea = this
    const props = $xeTextarea
    const reactData = $xeTextarea.reactData

    reactData.inputValue = props.value
    $xeTextarea.$nextTick(() => {
      const { autosize, autoSize } = props
      if (autosize) {
        warnLog('vxe.error.delProp', ['autosize', 'auto-size'])
      }
      if (autosize || autoSize) {
        $xeTextarea.updateAutoTxt()
        $xeTextarea.handleResize()
      }
    })
  },
  render(this: any, h) {
    return this.renderVN(h)
  }
}) /* define-vxe-component end */
