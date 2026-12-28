import { h, ref, Ref, computed, nextTick, watch, PropType, reactive, inject, onMounted, VNode } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'
import { getFuncText } from '../../ui/src/utils'
import { createComponentLog } from '../../ui/src/log'

import type { VxeTextareaPropTypes, TextareaReactData, TextareaMethods, VxeTextareaConstructor, VxeTextareaEmits, TextareaPrivateRef, VxeFormConstructor, VxeFormPrivateMethods, VxeFormDefines, ValueOf } from '../../../types'

const { getConfig, getIcon, getI18n, createEvent, useFns, renderEmptyElement } = VxeUI

const { warnLog } = createComponentLog('textarea')

let autoTxtElem: HTMLDivElement

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxeTextarea',
  props: {
    modelValue: [String, Number] as PropType<VxeTextareaPropTypes.ModelValue>,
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
  emits: ['update:modelValue', 'input', 'keydown', 'keyup', 'click', 'change', 'focus', 'blur', 'clear', 'lazy-change'] as VxeTextareaEmits,
  setup(props, context) {
    const { emit } = context
    const $xeForm = inject<(VxeFormConstructor & VxeFormPrivateMethods) | null>('$xeForm', null)
    const formItemInfo = inject<VxeFormDefines.ProvideItemInfo | null>('xeFormItemInfo', null)

    const xID = XEUtils.uniqueId()

    const { computeSize } = useFns.useSize(props)

    const { computePermissionInfo } = useFns.usePermission(props)

    const reactData = reactive<TextareaReactData>({
      inputValue: props.modelValue
    })

    const refElem = ref() as Ref<HTMLDivElement>
    const refTextarea = ref() as Ref<HTMLTextAreaElement>
    const refContent = ref() as Ref<HTMLDivElement>

    const refMaps: TextareaPrivateRef = {
      refElem,
      refTextarea
    }

    const $xeTextarea = {
      xID,
      props,
      context,
      reactData,
      getRefMaps: () => refMaps
    } as unknown as VxeTextareaConstructor

    const computeFormReadonly = computed(() => {
      const { readonly } = props
      if (readonly === null) {
        if ($xeForm) {
          return $xeForm.props.readonly
        }
        return false
      }
      return readonly
    })

    const computeIsDisabled = computed(() => {
      const { disabled } = props
      const permissionInfo = computePermissionInfo.value
      if (disabled === null) {
        if ($xeForm) {
          return $xeForm.props.disabled || permissionInfo.disabled
        }
        return permissionInfo.disabled
      }
      return disabled || permissionInfo.disabled
    })

    const computeInputReadonly = computed(() => {
      const { editable, readonly } = props
      return readonly || !editable
    })

    const computeInpPlaceholder = computed(() => {
      const { placeholder } = props
      if (placeholder) {
        return getFuncText(placeholder)
      }
      const globalPlaceholder = getConfig().textarea.placeholder
      if (globalPlaceholder) {
        return getFuncText(globalPlaceholder)
      }
      return getI18n('vxe.base.pleaseInput')
    })

    const computeInpMaxLength = computed(() => {
      const { maxLength, maxlength } = props
      return maxLength || maxlength
    })

    const computeInputCount = computed(() => {
      return XEUtils.getSize(reactData.inputValue)
    })

    const computeIsCountError = computed(() => {
      const inputCount = computeInputCount.value
      const inpMaxLength = computeInpMaxLength.value
      return inpMaxLength && inputCount > XEUtils.toNumber(inpMaxLength)
    })

    const computeSizeOpts = computed(() => {
      const { autosize, autoSize } = props
      if (autosize || getConfig().textarea.autosize) {
        return Object.assign({ minRows: 1, maxRows: 10 }, getConfig().textarea.autosize, autosize)
      }
      return Object.assign({ minRows: 1, maxRows: 10 }, getConfig().textarea.autoSize, autoSize)
    })

    const computeDomValue = computed(() => {
      const { inputValue } = reactData
      return inputValue
    })

    const dispatchEvent = (type: ValueOf<VxeTextareaEmits>, params: Record<string, any>, evnt: Event | null) => {
      emit(type, createEvent(evnt, { $textarea: $xeTextarea }, params))
    }

    const updateDomValue = () => {
      const domValue = computeDomValue.value
      const taElem = refTextarea.value
      if (taElem) {
        taElem.value = XEUtils.eqNull(domValue) ? '' : '' + domValue
      }
    }

    const updateAutoTxt = () => {
      const { size, autosize, autoSize } = props
      const { inputValue } = reactData
      if (autosize || autoSize) {
        const formReadonly = computeFormReadonly.value
        if (!autoTxtElem) {
          autoTxtElem = document.createElement('div')
        }
        if (!autoTxtElem.parentNode) {
          document.body.appendChild(autoTxtElem)
        }
        const taElem = refTextarea.value
        const ctElem = refContent.value
        const textElem = formReadonly ? ctElem : taElem
        if (!textElem) {
          return
        }
        const textStyle = getComputedStyle(textElem)
        autoTxtElem.className = ['vxe-textarea--autosize', size ? `size--${size}` : ''].join(' ')
        autoTxtElem.style.width = `${textElem.clientWidth}px`
        autoTxtElem.style.padding = textStyle.padding
        autoTxtElem.innerText = ('' + (inputValue || '　')).replace(/\n$/, '\n　')
      }
    }

    const handleResize = () => {
      const { autosize, autoSize } = props
      if (autosize || autoSize) {
        nextTick(() => {
          const sizeOpts = computeSizeOpts.value
          const formReadonly = computeFormReadonly.value
          const { minRows, maxRows } = sizeOpts
          const taElem = refTextarea.value
          const ctElem = refContent.value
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
    }

    const triggerEvent = (evnt: Event & { type: 'focus' | 'blur' | 'change' }) => {
      const value = reactData.inputValue
      dispatchEvent(evnt.type, { value }, evnt)
    }

    const handleChange = (value: string, evnt: Event) => {
      if (props.trim) {
        value = `${value || ''}`.trim()
      }
      reactData.inputValue = value
      emit('update:modelValue', value)
      if (XEUtils.toValueString(props.modelValue) !== value) {
        dispatchEvent('change', { value }, evnt)
        // 自动更新校验状态
        if ($xeForm && formItemInfo) {
          $xeForm.triggerItemEvent(evnt, formItemInfo.itemConfig.field, value)
        }
      }
    }

    const clearValueEvent = (evnt: Event, value: VxeTextareaPropTypes.ModelValue) => {
      const { autoFocus } = props
      if (autoFocus || autoFocus === null) {
        focus()
      }
      handleChange('', evnt)
      dispatchEvent('clear', { value }, evnt)
    }

    const inputEvent = (evnt: InputEvent) => {
      const { immediate } = props
      const textElem = evnt.target as HTMLTextAreaElement
      const value = textElem.value
      reactData.inputValue = value
      if (immediate) {
        handleChange(value, evnt)
      } else {
        // 自动更新校验状态
        if ($xeForm && formItemInfo) {
          $xeForm.triggerItemEvent(evnt, formItemInfo.itemConfig.field, value)
        }
      }
      dispatchEvent('input', { value }, evnt)
      handleResize()
    }

    const changeEvent = (evnt: Event & { type: 'change' }) => {
      const { immediate } = props
      if (immediate) {
        triggerEvent(evnt)
      } else {
        handleChange(reactData.inputValue, evnt)
      }
      dispatchEvent('lazy-change', { value: reactData.inputValue }, evnt)
    }

    const blurEvent = (evnt: Event & { type: 'blur' }) => {
      const { immediate } = props
      const { inputValue } = reactData
      if (!immediate) {
        handleChange(inputValue, evnt)
      } else {
        updateDomValue()
      }
      dispatchEvent('blur', { value: inputValue }, evnt)
    }

    const textareaMethods: TextareaMethods = {
      dispatchEvent,
      focus() {
        const textElem = refTextarea.value
        textElem.focus()
        return nextTick()
      },
      blur() {
        const textElem = refTextarea.value
        textElem.blur()
        return nextTick()
      }
    }

    Object.assign($xeTextarea, textareaMethods)

    const renderWordCount = () => {
      const { countMethod } = props
      const { inputValue } = reactData
      const isCountError = computeIsCountError.value
      const inputCount = computeInputCount.value
      const inpMaxLength = computeInpMaxLength.value
      return h('span', {
        class: ['vxe-textarea--count', {
          'is--error': isCountError
        }]
      }, countMethod ? `${countMethod({ value: inputValue })}` : `${inputCount}${inpMaxLength ? ` / ${inpMaxLength}` : ''}`)
    }

    const renderVN = () => {
      const permissionInfo = computePermissionInfo.value
      if (!permissionInfo.visible) {
        return renderEmptyElement($xeTextarea)
      }
      const { className, inputClassName, resize, autosize, autoSize, showWordCount, countPosition, rows, cols, clearable } = props
      const { inputValue } = reactData
      const vSize = computeSize.value
      const isDisabled = computeIsDisabled.value
      const inputReadonly = computeInputReadonly.value
      const formReadonly = computeFormReadonly.value
      const inpPlaceholder = computeInpPlaceholder.value
      const inpMaxLength = computeInpMaxLength.value
      if (formReadonly) {
        return h('div', {
          ref: refElem,
          class: ['vxe-textarea--readonly', className]
        }, [
          h('div', {
            ref: refContent,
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
            renderWordCount()
          ])
        )
      }

      contVNs.push(
        h('div', {
          key: 'tt',
          class: 'vxe-textarea--wrapper'
        }, [
          h('textarea', {
            ref: refTextarea,
            class: ['vxe-textarea--inner', inputClassName || ''],
            name: props.name,
            placeholder: inpPlaceholder,
            maxlength: inpMaxLength,
            readonly: inputReadonly,
            disabled: isDisabled,
            rows,
            cols,
            style: resize
              ? {
                  resize
                }
              : null,
            onInput: inputEvent,
            onChange: changeEvent,
            onKeydown: triggerEvent,
            onKeyup: triggerEvent,
            onClick: triggerEvent,
            onFocus: triggerEvent,
            onBlur: blurEvent
          }),
          clearable || (showWordCount && !isWcOutside)
            ? h('div', {
              class: 'vxe-textarea--suffix'
            }, [
              clearable
                ? h('div', {
                  class: 'vxe-textarea--clear-icon',
                  onClick: clearValueEvent
                }, [
                  h('i', {
                    class: getIcon().TEXTAREA_CLEAR
                  })
                ])
                : renderEmptyElement($xeTextarea),
              (showWordCount && !isWcOutside) ? renderWordCount() : renderEmptyElement($xeTextarea)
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
            renderWordCount()
          ])
        )
      }

      return h('div', {
        ref: refElem,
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
        spellcheck: false
      }, contVNs)
    }

    watch(
      () => props.modelValue,
      (val) => {
        reactData.inputValue = val
        updateAutoTxt()
      }
    )

    const reFlag = ref(0)
    watch(computeFormReadonly, () => {
      reFlag.value++
    })
    watch(computeSizeOpts, () => {
      reFlag.value++
    })
    watch(
      () => props.autoSize,
      () => {
        reFlag.value++
      }
    )
    watch(
      () => props.autosize,
      () => {
        reFlag.value++
      }
    )
    watch(reFlag, () => {
      updateAutoTxt()
      handleResize()
    })

    const rDvFlag = ref(0)
    watch(computeFormReadonly, () => {
      rDvFlag.value++
    })
    watch(computeDomValue, () => {
      rDvFlag.value++
    })
    watch(rDvFlag, () => {
      updateDomValue()
    })

    onMounted(() => {
      updateDomValue()
      nextTick(() => {
        updateDomValue()
      })
    })

    nextTick(() => {
      const { autosize, autoSize } = props
      if (autosize) {
        warnLog('vxe.error.delProp', ['autosize', 'auto-size'])
      }
      if (autosize || autoSize) {
        updateAutoTxt()
        handleResize()
      }
    })

    $xeTextarea.renderVN = renderVN

    return $xeTextarea
  },
  render() {
    return this.renderVN()
  }
}) /* define-vxe-component end */
