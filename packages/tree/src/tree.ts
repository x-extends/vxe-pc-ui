import { PropType, CreateElement, VNode } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'
import { getTreeNodeLines, getItemCacheObj } from './util'
import { createComponentLog } from '../../ui/src/log'
import { getSlotVNs } from '../../ui/src/vn'
import { crossTreeDragNodeGlobal, getCrossTreeDragNodeInfo } from './store'
import { toCssUnit, isScale, getPaddingTopBottomSize, addClass, removeClass, getTpImg, hasControlKey, getEventTargetNode, hasClass } from '../../ui/src/dom'
import { isEnableConf, enModelValue, deModelValue, getText, hasEnableConf } from '../../ui/src/utils'
import { moveRowAnimateToTb, clearRowAnimate } from '../../ui/src/anime'
import VxeLoadingComponent from '../../loading'
import VxeTooltipComponent from '../../tooltip'

import type { TreeReactData, VxeTreeEmits, VxeTreeConstructor, VxeTreePropTypes, TreeInternalData, VxeTreeDefines, VxeTreePrivateMethods, ValueOf, VxeTooltipInstance, VxeComponentStyleType, VxeScrollbarPropTypes, VxeUseSizeComputed, VxeUseVScrollbarComputed, VxeUseInitVScrollbarComputed } from '../../../types'

const { warnLog, errLog } = createComponentLog('tree')

const { menus, getConfig, getI18n, getIcon, baseUtils, domUtils, createEvent, globalEvents, globalResize, renderEmptyElement, globalMixins } = VxeUI
const { getDefVal } = baseUtils

let crossTreeDragNodeObj: {
  $oldTree: VxeTreeConstructor & VxeTreePrivateMethods
  $newTree: (VxeTreeConstructor & VxeTreePrivateMethods) | null
} | null = null

/**
 * 生成节点的唯一主键
 */
function getNodeUniqueId() {
  return XEUtils.uniqueId('node_')
}

function handleSetExpand(nodeid: string, expanded: boolean, expandedMaps: Set<string | number>) {
  if (expanded) {
    expandedMaps.add(nodeid)
  } else {
    expandedMaps.delete(nodeid)
  }
}

function handleScrollTo($xeTree: VxeTreeConstructor, scrollLeft: { top?: number | null; left?: number | null } | number | null | undefined, scrollTop?: number | null) {
  const reactData = $xeTree.reactData

  const scrollBodyElem = $xeTree.$refs.refVirtualWrapper as HTMLDivElement
  if (scrollLeft) {
    if (!XEUtils.isNumber(scrollLeft)) {
      scrollTop = scrollLeft.top
      scrollLeft = scrollLeft.left
    }
  }
  if (scrollBodyElem) {
    if (XEUtils.isNumber(scrollLeft)) {
      scrollBodyElem.scrollLeft = scrollLeft
    }
    if (XEUtils.isNumber(scrollTop)) {
      scrollBodyElem.scrollTop = scrollTop
    }
  }
  if (reactData.scrollYLoad) {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        $xeTree.$nextTick(() => {
          resolve()
        })
      }, 50)
    })
  }
  return $xeTree.$nextTick()
}

function handleNodeDragEndClearStatus($xeTree: VxeTreeConstructor) {
  clearNodeDragData($xeTree)
  clearCrossTreeDragStatus($xeTree)
  $xeTree.recalculate()
}

function clearNodeDropOrigin($xeTree: VxeTreeConstructor) {
  const el = $xeTree.$refs.refElem as HTMLDivElement
  if (el) {
    const clss = 'node--drag-origin'
    XEUtils.arrayEach(el.querySelectorAll(`.${clss}`), (elem) => {
      ;(elem as HTMLTableCellElement).draggable = false
      removeClass(elem, clss)
    })
  }
}

function updateNodeDropOrigin($xeTree: VxeTreeConstructor, node: any) {
  const el = $xeTree.$refs.refElem as HTMLDivElement
  if (el) {
    const clss = 'node--drag-origin'
    const nodeid = $xeTree.getNodeId(node)
    XEUtils.arrayEach(el.querySelectorAll<HTMLDivElement>(`.vxe-tree--node-wrapper[nodeid="${nodeid}"]`), (elem) => {
      addClass(elem, clss)
    })
  }
}

function updateNodeDropTipContent($xeTree: VxeTreeConstructor, itemEl: HTMLElement) {
  const reactData = $xeTree.reactData

  const { dragNode } = reactData
  const dragOpts = $xeTree.computeDragOpts
  const { tooltipMethod } = dragOpts
  const rTooltipMethod = tooltipMethod
  let tipContent = ''
  if (rTooltipMethod) {
    const rtParams = {
      $tree: $xeTree,
      node: dragNode
    }
    tipContent = `${rTooltipMethod(rtParams) || ''}`
  } else {
    tipContent = getI18n('vxe.tree.dragTip', [itemEl.textContent || ''])
  }
  reactData.dragTipText = tipContent
}

function hideDropTip($xeTree: VxeTreeConstructor) {
  const rdTipEl = $xeTree.$refs.refDragTipElem as HTMLDivElement
  const rdLineEl = $xeTree.$refs.refDragNodeLineElem as HTMLDivElement
  if (rdTipEl) {
    rdTipEl.style.display = ''
  }
  if (rdLineEl) {
    rdLineEl.style.display = ''
  }
}

function clearCrossTreeDragStatus($xeTree: VxeTreeConstructor) {
  const crossTreeDragNodeInfo = getCrossTreeDragNodeInfo($xeTree as VxeTreeConstructor & VxeTreePrivateMethods)

  crossTreeDragNodeObj = null
  crossTreeDragNodeInfo.node = null
}

function clearDragStatus($xeTree: VxeTreeConstructor) {
  const reactData = $xeTree.reactData

  const { dragNode } = reactData
  if (dragNode) {
    hideDropTip($xeTree)
    clearNodeDropOrigin($xeTree)
    clearCrossTreeDragStatus($xeTree)
    reactData.dragNode = null
  }
}

function showDropTip($xeTree: VxeTreeConstructor, evnt: DragEvent | MouseEvent, itemEl: HTMLElement | null, showLine: boolean, dragPos: string) {
  const internalData = $xeTree.internalData

  const wrapperEl = $xeTree.$refs.refElem as HTMLDivElement
  if (!wrapperEl) {
    return
  }
  const { prevDragToChild } = internalData
  const wrapperRect = wrapperEl.getBoundingClientRect()
  const wrapperHeight = wrapperEl.clientHeight
  if (itemEl) {
    const rdLineEl = $xeTree.$refs.refDragNodeLineElem as HTMLDivElement
    if (rdLineEl) {
      if (showLine) {
        const trRect = itemEl.getBoundingClientRect()
        let itemHeight = itemEl.clientHeight
        const offsetTop = Math.max(1, trRect.y - wrapperRect.y)
        if (offsetTop + itemHeight > wrapperHeight) {
          itemHeight = wrapperHeight - offsetTop
        }
        rdLineEl.style.display = 'block'
        rdLineEl.style.top = `${offsetTop}px`
        rdLineEl.style.height = `${itemHeight}px`
        rdLineEl.setAttribute('drag-pos', dragPos)
        rdLineEl.setAttribute('drag-to-child', prevDragToChild ? 'y' : 'n')
      } else {
        rdLineEl.style.display = ''
      }
    }
  }
  const rdTipEl = $xeTree.$refs.refDragTipElem as HTMLDivElement
  if (rdTipEl) {
    rdTipEl.style.display = 'block'
    rdTipEl.style.top = `${Math.min(wrapperEl.clientHeight - wrapperEl.scrollTop - rdTipEl.clientHeight, evnt.clientY - wrapperRect.y)}px`
    rdTipEl.style.left = `${Math.min(wrapperEl.clientWidth - wrapperEl.scrollLeft - rdTipEl.clientWidth - 1, evnt.clientX - wrapperRect.x)}px`
    rdTipEl.setAttribute('drag-status', showLine ? (prevDragToChild ? 'sub' : 'normal') : 'disabled')
  }
}

function clearNodeDragData($xeTree: VxeTreeConstructor) {
  const reactData = $xeTree.reactData
  const internalData = $xeTree.internalData

  const wrapperEl = $xeTree.$refs.refElem as HTMLDivElement
  const dtClss = ['.vxe-tree--node-wrapper']
  hideDropTip($xeTree)
  clearNodeDropOrigin($xeTree)
  clearRowAnimate(wrapperEl, dtClss)
  internalData.prevDragToChild = false
  reactData.dragNode = null
}

function handleNodeDragSwapEvent($xeTree: VxeTreeConstructor & VxeTreePrivateMethods, evnt: DragEvent | null, dragNode: any, prevDragNode: any, prevDragPos: '' | 'top' | 'bottom' | undefined, prevDragToChild: boolean | undefined) {
  const props = $xeTree
  const reactData = $xeTree.reactData
  const internalData = $xeTree.internalData

  const { transform } = props
  const { nodeMaps, treeFullData, afterVisibleList } = internalData
  const dragConfig = $xeTree.computeDragOpts
  const { animation, isCrossDrag, isPeerDrag, isSelfToChildDrag, dragEndMethod, dragToChildMethod } = dragConfig
  const dEndMethod = dragEndMethod || (dragConfig ? dragConfig.dragEndMethod : null)
  const keyField = $xeTree.computeKeyField
  const parentField = $xeTree.computeParentField
  const childrenField = $xeTree.computeChildrenField
  const mapChildrenField = $xeTree.computeMapChildrenField
  const dragOffsetIndex = prevDragPos === 'bottom' ? 1 : 0
  const el = $xeTree.$refs.refElem as HTMLDivElement
  const errRest = {
    status: false
  }
  if (!(el && prevDragNode && dragNode)) {
    handleNodeDragEndClearStatus($xeTree)
    return Promise.resolve(errRest)
  }
  // 判断是否有拖动
  if (prevDragNode !== dragNode) {
    const dragParams = {
      oldNode: dragNode,
      newNode: prevDragNode,
      dragNode,
      dragPos: prevDragPos as 'top' | 'bottom',
      dragToChild: !!prevDragToChild,
      offsetIndex: dragOffsetIndex as 0 | 1
    }

    const dragNodeid = $xeTree.getNodeId(dragNode)
    const dragNodeRest = nodeMaps.get(dragNodeid) || ({} as VxeTreeDefines.NodeCacheItem)
    const _dragNodeIndex = dragNodeRest._index
    const newNodeid = $xeTree.getNodeId(prevDragNode)
    let dragNodeHeight = 0
    let dragOffsetTop = -1
    if (animation) {
      const prevItemEl = el.querySelector<HTMLElement>(`.vxe-tree--node-wrapper[nodeid="${newNodeid}"]`)
      const oldItemEl = el.querySelector<HTMLElement>(`.vxe-tree--node-wrapper[nodeid="${dragNodeid}"]`)
      const targetItemEl = prevItemEl || oldItemEl
      if (targetItemEl) {
        dragNodeHeight = targetItemEl.offsetHeight
      }
      if (oldItemEl) {
        dragOffsetTop = oldItemEl.offsetTop
      }
    }

    let oafIndex = -1
    let nafIndex = -1
    const oldAllMaps: Record<string, any> = {}
    let isSelfToChildStatus = false

    const oldRest = dragNodeRest
    const newRest = nodeMaps.get(newNodeid)
    if (transform) {
      if (oldRest && newRest) {
        const { level: oldLevel } = oldRest
        const { level: newLevel } = newRest

        XEUtils.eachTree(
          [dragNode],
          (item) => {
            oldAllMaps[$xeTree.getNodeId(item)] = item
          },
          { children: mapChildrenField }
        )

        if (oldLevel && newLevel) {
          // 子到子

          if (isPeerDrag && !isCrossDrag) {
            if (oldRest.item[parentField] !== newRest.item[parentField]) {
              // 非同级
              handleNodeDragEndClearStatus($xeTree)
              return Promise.resolve(errRest)
            }
          } else {
            if (!isCrossDrag) {
              handleNodeDragEndClearStatus($xeTree)
              return Promise.resolve(errRest)
            }
            if (oldAllMaps[newNodeid]) {
              isSelfToChildStatus = true
              if (!(isCrossDrag && isSelfToChildDrag)) {
                if (VxeUI.modal) {
                  VxeUI.modal.message({
                    status: 'error',
                    content: getI18n('vxe.error.treeDragChild')
                  })
                }
                handleNodeDragEndClearStatus($xeTree)
                return Promise.resolve(errRest)
              }
            }
          }
        } else if (oldLevel) {
          // 子到根

          if (!isCrossDrag) {
            handleNodeDragEndClearStatus($xeTree)
            return Promise.resolve(errRest)
          }
        } else if (newLevel) {
          // 根到子

          if (!isCrossDrag) {
            handleNodeDragEndClearStatus($xeTree)
            return Promise.resolve(errRest)
          }
          if (oldAllMaps[newNodeid]) {
            isSelfToChildStatus = true
            if (!(isCrossDrag && isSelfToChildDrag)) {
              if (VxeUI.modal) {
                VxeUI.modal.message({
                  status: 'error',
                  content: getI18n('vxe.error.treeDragChild')
                })
              }
              handleNodeDragEndClearStatus($xeTree)
              return Promise.resolve(errRest)
            }
          }
        } else {
          // 根到根
        }
      }
    }
    const isDragToChildFlag = isSelfToChildDrag && dragToChildMethod ? dragToChildMethod(dragParams) : prevDragToChild
    return Promise.resolve(dEndMethod ? dEndMethod(dragParams) : true)
      .then((status) => {
        if (!status) {
          return errRest
        }

        if (transform) {
          // 移出源位置
          if (oldRest && newRest) {
            const fullList = XEUtils.toTreeArray(internalData.afterTreeList, {
              updated: false,
              key: keyField,
              parentKey: parentField,
              children: mapChildrenField
            })

            // 移出
            const otfIndex = $xeTree.findNodeIndexOf(fullList, dragNode)
            fullList.splice(otfIndex, 1)

            // 插入
            const ptfIndex = $xeTree.findNodeIndexOf(fullList, prevDragNode)
            const ntfIndex = ptfIndex + dragOffsetIndex
            fullList.splice(ntfIndex, 0, dragNode)

            // 改变层级
            if (isSelfToChildStatus && isCrossDrag && isSelfToChildDrag) {
              XEUtils.each(dragNode[childrenField], (childNode) => {
                childNode[parentField] = dragNode[parentField]
              })
            }
            dragNode[parentField] = isDragToChildFlag ? prevDragNode[keyField] : prevDragNode[parentField]

            internalData.treeFullData = XEUtils.toArrayTree(fullList, {
              key: keyField,
              parentKey: parentField,
              children: childrenField,
              mapChildren: mapChildrenField
            })
          }
        } else {
          // 移出
          oafIndex = $xeTree.findNodeIndexOf(afterVisibleList, dragNode)
          const otfIndex = $xeTree.findNodeIndexOf(treeFullData, dragNode)
          afterVisibleList.splice(oafIndex, 1)
          treeFullData.splice(otfIndex, 1)
          // 插入
          const pafIndex = $xeTree.findNodeIndexOf(afterVisibleList, prevDragNode)
          const ptfIndex = $xeTree.findNodeIndexOf(treeFullData, prevDragNode)
          nafIndex = pafIndex + dragOffsetIndex
          const ntfIndex = ptfIndex + dragOffsetIndex
          afterVisibleList.splice(nafIndex, 0, dragNode)
          treeFullData.splice(ntfIndex, 0, dragNode)
        }

        $xeTree.cacheNodeMap(false, false)
        $xeTree.handleData(transform)
        if (!transform) {
          $xeTree.updateAfterDataIndex()
        }
        $xeTree.updateCheckboxStatus()
        if (reactData.scrollYLoad) {
          $xeTree.updateYSpace()
        }

        if (evnt) {
          $xeTree.dispatchEvent(
            'node-dragend',
            {
              oldNode: dragNode,
              newNode: prevDragNode,
              dragNode,
              dragPos: prevDragPos as any,
              dragToChild: isDragToChildFlag,
              offsetIndex: dragOffsetIndex,
              _index: {
                newIndex: nafIndex,
                oldIndex: oafIndex
              }
            },
            evnt
          )
        }

        return $xeTree
          .$nextTick()
          .then(() => {
            if (animation) {
              const { treeList } = reactData
              const { nodeMaps } = internalData
              const dragNodeRest = nodeMaps.get(dragNodeid) || ({} as VxeTreeDefines.NodeCacheItem)
              const _newNodeIndex = dragNodeRest._index
              const firstNode = treeList[0]
              const firstNodeid = $xeTree.getNodeId(firstNode)
              const firstNodeRest = nodeMaps.get(firstNodeid)
              const wrapperEl = el
              if (firstNodeRest) {
                const _firstNodeIndex = firstNodeRest._index
                const _lastNodeIndex = _firstNodeIndex + treeList.length

                let rsIndex = -1
                let reIndex = -1
                let offsetRate = 1
                if (_dragNodeIndex < _firstNodeIndex) {
                  // 从上往下虚拟拖拽
                  rsIndex = 0
                  reIndex = _newNodeIndex - _firstNodeIndex
                } else if (_dragNodeIndex > _lastNodeIndex) {
                  // 从下往上虚拟拖拽
                  const $newNodeIndex = dragNodeRest.$index
                  rsIndex = $newNodeIndex + 1
                  reIndex = treeList.length
                  offsetRate = -1
                } else {
                  if (_newNodeIndex > _dragNodeIndex) {
                    // 从上往下拖拽
                    rsIndex = _dragNodeIndex - _firstNodeIndex
                    reIndex = rsIndex + _newNodeIndex - _dragNodeIndex
                  } else {
                    // 从下往上拖拽
                    rsIndex = _newNodeIndex - _firstNodeIndex
                    reIndex = rsIndex + _dragNodeIndex - _newNodeIndex + 1
                    offsetRate = -1
                  }
                }

                const dragRangeList = treeList.slice(rsIndex, reIndex)
                if (dragRangeList.length) {
                  const dtClss: string[] = []
                  dragRangeList.forEach((item) => {
                    const nodeid = $xeTree.getNodeId(item)
                    dtClss.push(`.vxe-tree--node-wrapper[nodeid="${nodeid}"]`)
                  })
                  const dtTrList = wrapperEl.querySelectorAll<HTMLElement>(dtClss.join(','))
                  moveRowAnimateToTb(dtTrList, offsetRate * dragNodeHeight)
                }
              }

              const drClss = [`.vxe-tree--node-wrapper[nodeid="${dragNodeid}"]`]
              const newDtTrList = wrapperEl.querySelectorAll<HTMLElement>(drClss.join(','))
              const newTrEl = newDtTrList[0]
              if (dragOffsetTop > -1 && newTrEl) {
                moveRowAnimateToTb(newDtTrList, dragOffsetTop - newTrEl.offsetTop)
              }
            }

            $xeTree.recalculate()
          })
          .then(() => {
            return {
              status: true
            }
          })
      })
      .catch(() => {
        return errRest
      })
      .then((rest) => {
        handleNodeDragEndClearStatus($xeTree)
        return rest
      })
  }
  handleNodeDragEndClearStatus($xeTree)
  return Promise.resolve(errRest)
}

function handleVisibleOrCheckMode(mode: '' | 'all' | 'first' | 'last' | null | undefined, isExistChild: boolean, nLevel: number) {
  if (mode) {
    if (mode === 'first') {
      return !nLevel
    }
    if (mode === 'last') {
      return !isExistChild
    }
  }
  return true
}

function insertTreeNode($xeTree: VxeTreeConstructor, newRecords: any[], isAppend: boolean) {
  const internalData = $xeTree.internalData

  const { treeFullData, nodeMaps } = internalData
  const keyField = $xeTree.computeKeyField
  const parentField = $xeTree.computeParentField
  const childrenField = $xeTree.computeChildrenField
  const mapChildrenField = $xeTree.computeMapChildrenField
  const funcName = isAppend ? 'push' : 'unshift'
  newRecords.forEach((item) => {
    const parentNodeId = item[parentField]
    const nodeid = $xeTree.getNodeId(item)
    const matchObj = parentNodeId ? XEUtils.findTree(treeFullData, (item) => parentNodeId === item[keyField], { children: mapChildrenField }) : null
    const itemRest = getItemCacheObj(item)
    if (matchObj) {
      const { item: parentItem } = matchObj
      const parentNodeid = $xeTree.getNodeId(parentItem)
      const parentRest = nodeMaps.get(parentNodeid)
      const parentLevel = parentRest ? parentRest.level : 0
      let pChilds = parentItem[childrenField]
      let pMapChilds = parentItem[mapChildrenField]
      if (!XEUtils.isArray(pChilds)) {
        pChilds = parentItem[childrenField] = []
      }
      if (!XEUtils.isArray(pMapChilds)) {
        pMapChilds = parentItem[mapChildrenField] = []
      }
      itemRest.parent = parentItem
      itemRest.items = pChilds
      itemRest.level = parentLevel
      pChilds[funcName](item)
      pMapChilds[funcName](item)
    } else {
      if (parentNodeId) {
        warnLog('vxe.error.unableInsert')
      }
      treeFullData[funcName](item)
    }
    nodeMaps.set(nodeid, itemRest)
  })
}

function createReactData(): TreeReactData {
  return {
    parentHeight: 0,
    customHeight: 0,
    customMinHeight: 0,
    customMaxHeight: 0,
    currentNode: null,
    scrollYLoad: false,
    bodyHeight: 0,
    topSpaceHeight: 0,
    selectRadioKey: null,
    treeList: [],
    updateExpandedFlag: 1,
    updateCheckboxFlag: 1,
    updateLazyLoadFlag: 1,

    // 滚动条
    yThumbHeight: 0,
    xThumbWidth: 0,

    insertNodeFlag: 1,
    removeNodeFlag: 1,
    dragNode: null,
    dragTipText: '',
    isCrossDragNode: false,
    tooltipStore: {
      visible: false,
      node: null
    }
  }
}

function createInternalData(): TreeInternalData {
  return {
    // initialized: false,
    // lastFilterValue: '',
    treeFullData: [],
    afterTreeList: [],
    afterVisibleList: [],
    nodeMaps: new Map(),
    selectCheckboxMaps: new Map(),
    indeterminateNodeMaps: new Map(),
    treeExpandedMaps: new Set(),
    treeExpandLazyLoadedMaps: new Set(),

    // resizeObserver: undefined,

    // 滚动条
    // scrollObserver: undefined,
    // isThumbDrag: false,
    thumbDragOffset: 0,
    yThumbTop: 0,
    xThumbLeft: 0,
    lastScrollTop: 0,
    lastScrollLeft: 0,

    scrollYStore: {
      startIndex: 0,
      endIndex: 0,
      visibleSize: 0,
      offsetSize: 0,
      rowHeight: 0
    },

    removeNodeMaps: new Map(),
    insertNodeMaps: new Map(),

    // prevDragNode: null,
    // prevDragToChild: false,
    // prevDragPos: ''

    lastScrollTime: 0
    // hpTimeout: undefined
  }
}

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxeTree',
  mixins: [globalMixins.sizeMixin, globalMixins.vScrollbarMixin, globalMixins.initVScrollbarMixin],
  props: {
    data: Array as PropType<VxeTreePropTypes.Data>,
    autoResize: {
      type: Boolean as PropType<VxeTreePropTypes.AutoResize>,
      default: () => getConfig().tree.autoResize
    },
    height: [String, Number] as PropType<VxeTreePropTypes.Height>,
    maxHeight: {
      type: [String, Number] as PropType<VxeTreePropTypes.MaxHeight>,
      default: () => getConfig().tree.maxHeight
    },
    minHeight: {
      type: [String, Number] as PropType<VxeTreePropTypes.MinHeight>,
      default: () => getConfig().tree.minHeight
    },
    emptyText: {
      type: [String, Number] as PropType<VxeTreePropTypes.EmptyText>,
      default: () => getConfig().tree.emptyText
    },
    loading: Boolean as PropType<VxeTreePropTypes.Loading>,
    loadingConfig: Object as PropType<VxeTreePropTypes.LoadingConfig>,
    accordion: {
      type: Boolean as PropType<VxeTreePropTypes.Accordion>,
      default: () => getConfig().tree.accordion
    },
    childrenField: {
      type: String as PropType<VxeTreePropTypes.ChildrenField>,
      default: () => getConfig().tree.childrenField
    },
    valueField: {
      type: String as PropType<VxeTreePropTypes.ValueField>,
      default: () => getConfig().tree.valueField
    },
    keyField: {
      type: String as PropType<VxeTreePropTypes.KeyField>,
      default: () => getConfig().tree.keyField
    },
    parentField: {
      type: String as PropType<VxeTreePropTypes.ParentField>,
      default: () => getConfig().tree.parentField
    },
    titleField: {
      type: String as PropType<VxeTreePropTypes.TitleField>,
      default: () => getConfig().tree.titleField
    },
    hasChildField: {
      type: String as PropType<VxeTreePropTypes.HasChildField>,
      default: () => getConfig().tree.hasChildField
    },
    mapChildrenField: {
      type: String as PropType<VxeTreePropTypes.MapChildrenField>,
      default: () => getConfig().tree.mapChildrenField
    },
    transform: Boolean as PropType<VxeTreePropTypes.Transform>,
    /**
     * 已废弃，请使用 node-config.isCurrent
     * @deprecated
     */
    isCurrent: Boolean as PropType<VxeTreePropTypes.IsCurrent>,
    /**
     * 已废弃，请使用 node-config.isHover
     * @deprecated
     */
    isHover: Boolean as PropType<VxeTreePropTypes.IsHover>,
    expandAll: Boolean as PropType<VxeTreePropTypes.ExpandAll>,
    expandNodeKeys: Array as PropType<VxeTreePropTypes.ExpandNodeKeys>,
    showLine: {
      type: Boolean as PropType<VxeTreePropTypes.ShowLine>,
      default: () => getConfig().tree.showLine
    },
    lineConfig: Object as PropType<VxeTreePropTypes.LineConfig>,
    trigger: String as PropType<VxeTreePropTypes.Trigger>,
    indent: {
      type: Number as PropType<VxeTreePropTypes.Indent>,
      default: () => getConfig().tree.indent
    },
    showRadio: {
      type: Boolean as PropType<VxeTreePropTypes.ShowRadio>,
      default: () => getConfig().tree.showRadio
    },
    checkNodeKey: [String, Number] as PropType<VxeTreePropTypes.CheckNodeKey>,
    radioConfig: Object as PropType<VxeTreePropTypes.RadioConfig>,
    showCheckbox: {
      type: Boolean as PropType<VxeTreePropTypes.ShowCheckbox>,
      default: () => getConfig().tree.showCheckbox
    },
    checkNodeKeys: Array as PropType<VxeTreePropTypes.CheckNodeKeys>,
    checkboxConfig: Object as PropType<VxeTreePropTypes.CheckboxConfig>,
    nodeConfig: Object as PropType<VxeTreePropTypes.NodeConfig>,
    lazy: Boolean as PropType<VxeTreePropTypes.Lazy>,
    visibleMethod: Function as PropType<VxeTreePropTypes.VisibleMethod>,
    toggleMethod: Function as PropType<VxeTreePropTypes.ToggleMethod>,
    loadMethod: Function as PropType<VxeTreePropTypes.LoadMethod>,
    showOverflow: {
      type: Boolean as PropType<VxeTreePropTypes.ShowOverflow>,
      default: () => getConfig().tree.showOverflow
    },
    tooltipConfig: Object as PropType<VxeTreePropTypes.TooltipConfig>,
    sortConfig: Object as PropType<VxeTreePropTypes.SortConfig>,
    drag: {
      type: Boolean as PropType<VxeTreePropTypes.Drag>,
      default: () => getConfig().tree.drag
    },
    dragConfig: Object as PropType<VxeTreePropTypes.DragConfig>,
    menuConfig: Object as PropType<VxeTreePropTypes.MenuConfig>,
    showIcon: {
      type: Boolean as PropType<VxeTreePropTypes.ShowIcon>,
      default: true
    },
    iconOpen: {
      type: String as PropType<VxeTreePropTypes.IconOpen>,
      default: () => getConfig().tree.iconOpen
    },
    iconClose: {
      type: String as PropType<VxeTreePropTypes.IconClose>,
      default: () => getConfig().tree.iconClose
    },
    iconLoaded: {
      type: String as PropType<VxeTreePropTypes.IconLoaded>,
      default: () => getConfig().tree.iconLoaded
    },
    rootParentValue: {
      type: [String, Number] as PropType<VxeTreePropTypes.RootParentValue>,
      default: () => getConfig().tree.rootParentValue
    },
    rootValues: {
      type: Array as PropType<VxeTreePropTypes.RootValues>,
      default: () => getConfig().tree.rootValues
    },
    filterValue: [String, Number] as PropType<VxeTreePropTypes.FilterValue>,
    filterConfig: Object as PropType<VxeTreePropTypes.FilterConfig>,
    size: {
      type: String as PropType<VxeTreePropTypes.Size>,
      default: () => getConfig().tree.size || getConfig().size
    },
    virtualYConfig: Object as PropType<VxeTreePropTypes.VirtualYConfig>,
    useScrollbar: {
      type: Boolean as PropType<VxeTreePropTypes.UseScrollbar>,
      default: () => getDefVal(getConfig().tree.useScrollbar, getConfig().useScrollbar)
    },
    scrollbarConfig: Object as PropType<VxeTreePropTypes.ScrollbarConfig>
  },
  provide() {
    const $xeTree = this
    return {
      $xeTree
    }
  },
  data() {
    const xID = XEUtils.uniqueId()
    const reactData = createReactData()
    return {
      ...({} as {
        internalData: TreeInternalData
      }),
      xID,
      reactData,
      crossTreeDragNodeInfo: crossTreeDragNodeGlobal,

      reLayoutFlag: 0,
      reScrollFlag: 0,
      dataFlag: 0,
      lineFlag: 0
    }
  },
  computed: {
    ...({} as VxeUseSizeComputed & VxeUseVScrollbarComputed & VxeUseInitVScrollbarComputed),
    computeTitleField() {
      const $xeTree = this
      const props = $xeTree

      return props.titleField || 'title'
    },
    computeKeyField() {
      const $xeTree = this
      const props = $xeTree

      return props.keyField || 'id'
    },
    computeValueField() {
      const $xeTree = this
      const props = $xeTree

      const keyField = $xeTree.computeKeyField as string
      return props.valueField || keyField
    },
    computeParentField() {
      const $xeTree = this
      const props = $xeTree

      return props.parentField || 'parentId'
    },
    computeChildrenField() {
      const $xeTree = this
      const props = $xeTree

      return props.childrenField || 'children'
    },
    computeMapChildrenField() {
      const $xeTree = this
      const props = $xeTree

      return props.mapChildrenField || 'mapChildren'
    },
    computeHasChildField() {
      const $xeTree = this
      const props = $xeTree

      return props.hasChildField || 'hasChild'
    },
    computeVirtualYOpts() {
      const $xeTree = this
      const props = $xeTree

      return Object.assign({} as { gt: number }, getConfig().tree.virtualYConfig, props.virtualYConfig)
    },
    computeIsNodeCurrent() {
      const $xeTree = this
      const props = $xeTree

      const nodeOpts = $xeTree.computeNodeOpts as VxeTreePropTypes.NodeConfig
      const { isCurrent } = nodeOpts
      if (XEUtils.isBoolean(isCurrent)) {
        return isCurrent
      }
      return props.isCurrent
    },
    computeIsNodeHover() {
      const $xeTree = this
      const props = $xeTree

      const nodeOpts = $xeTree.computeNodeOpts as VxeTreePropTypes.NodeConfig
      const { isHover } = nodeOpts
      if (XEUtils.isBoolean(isHover)) {
        return isHover
      }
      return props.isHover
    },
    computeLineOpts() {
      const $xeTree = this
      const props = $xeTree

      return Object.assign({}, getConfig().tree.lineConfig, props.lineConfig)
    },
    computeShowTreeRootLine() {
      const $xeTree = this

      const lineOpts = $xeTree.computeLineOpts as VxeTreePropTypes.LineConfig
      return lineOpts.showRootLine
    },
    computeRadioOpts() {
      const $xeTree = this
      const props = $xeTree

      return Object.assign({ showIcon: true }, getConfig().tree.radioConfig, props.radioConfig)
    },
    computeCheckboxOpts() {
      const $xeTree = this
      const props = $xeTree

      return Object.assign({ showIcon: true }, getConfig().tree.checkboxConfig, props.checkboxConfig)
    },
    computeNodeOpts() {
      const $xeTree = this
      const props = $xeTree

      return Object.assign({}, getConfig().tree.nodeConfig, props.nodeConfig)
    },
    computeLoadingOpts() {
      const $xeTree = this
      const props = $xeTree

      return Object.assign({}, getConfig().tree.loadingConfig, props.loadingConfig)
    },
    computeDragOpts() {
      const $xeTree = this
      const props = $xeTree

      return Object.assign({}, getConfig().tree.dragConfig, props.dragConfig)
    },
    computeTooltipOpts() {
      const $xeTree = this
      const props = $xeTree

      return Object.assign({}, getConfig().tree.tooltipConfig, props.tooltipConfig)
    },
    computeSortOpts() {
      const $xeTree = this
      const props = $xeTree

      return Object.assign({}, getConfig().tree.sortConfig, props.sortConfig)
    },
    computeSortDefaultSort () {
      const $xeTree = this

      const sortOpts = $xeTree.computeSortOpts as VxeTreePropTypes.SortConfig
      return sortOpts.defaultSort || null
    },
    computeMenuOpts() {
      const $xeTree = this
      const props = $xeTree

      return Object.assign({}, getConfig().tree.menuConfig, props.menuConfig)
    },
    computeWrapperStyles() {
      const $xeTree = this

      const barWidth = $xeTree.computeScrollYWidth
      const barHeight = $xeTree.computeScrollXHeight
      const stys: VxeComponentStyleType = {}
      if (barWidth || barHeight) {
        stys['--vxe-ui-scrollbar-y-width'] = toCssUnit(barWidth || barHeight)
        stys['--vxe-ui-scrollbar-x-height'] = toCssUnit(barHeight || barWidth)
      }
      return stys
    },
    computeTreeStyle() {
      const $xeTree = this
      const props = $xeTree
      const reactData = $xeTree.reactData

      const { indent } = props
      const { customHeight, customMinHeight, customMaxHeight } = reactData
      const lineOpts = $xeTree.computeLineOpts
      const { lineWidth, lineColor } = lineOpts
      const checkboxOpts = $xeTree.computeCheckboxOpts
      const { nodeStyle } = checkboxOpts
      const stys: VxeComponentStyleType = {}
      if (customHeight) {
        stys.height = toCssUnit(customHeight)
      }
      if (customMinHeight) {
        stys.minHeight = toCssUnit(customMinHeight)
      }
      if (customMaxHeight) {
        stys.maxHeight = toCssUnit(customMaxHeight)
      }
      if (indent) {
        stys['--vxe-ui-tree-node-indent'] = toCssUnit(indent)
      }
      if (lineWidth) {
        stys['--vxe-ui-tree-node-line-width'] = toCssUnit(lineWidth)
      }
      if (lineColor) {
        stys['--vxe-ui-tree-node-line-color'] = toCssUnit(lineColor)
      }
      if (nodeStyle) {
        const { indeterminateColor, checkedColor } = nodeStyle
        if (indeterminateColor) {
          stys['--vxe-ui-tree-node-checkbox-indeterminate-color'] = indeterminateColor
        }
        if (checkedColor) {
          stys['--vxe-ui-tree-node-checkbox-checked-color'] = checkedColor
        }
      }
      return stys
    },
    computeFilterOpts() {
      const $xeTree = this
      const props = $xeTree

      return Object.assign({}, getConfig().tree.filterConfig, props.filterConfig)
    },
    computeScrollbarOpts() {
      const $xeTree = this
      const props = $xeTree

      return Object.assign({}, getConfig().tree.scrollbarConfig, props.scrollbarConfig)
    },
    computeScrollbarXOpts() {
      const $xeTree = this

      const scrollbarOpts = $xeTree.computeScrollbarOpts as VxeTreePropTypes.ScrollbarConfig
      return Object.assign({}, getConfig().scrollbar.xConfig, scrollbarOpts.xConfig, {
        visible: false
      })
    },
    computeScrollbarYOpts() {
      const $xeTree = this

      const scrollbarOpts = $xeTree.computeScrollbarOpts as VxeTreePropTypes.ScrollbarConfig
      return Object.assign({}, getConfig().scrollbar.yConfig, scrollbarOpts.yConfig)
    },
    computeScrollXHeight() {
      const $xeTree = this

      const scrollbarOpts = $xeTree.computeScrollbarOpts as VxeTreePropTypes.ScrollbarConfig
      const scrollbarXOpts = $xeTree.computeScrollbarXOpts as VxeScrollbarPropTypes.XConfig
      return getDefVal(getDefVal(scrollbarXOpts.height, scrollbarOpts.height), getConfig().scrollbar.height)
    },
    computeScrollYWidth() {
      const $xeTree = this

      const scrollbarOpts = $xeTree.computeScrollbarOpts as VxeTreePropTypes.ScrollbarConfig
      const scrollbarYOpts = $xeTree.computeScrollbarYOpts as VxeScrollbarPropTypes.YConfig
      return getDefVal(getDefVal(scrollbarYOpts.width, scrollbarOpts.width), getConfig().scrollbar.width)
    },
    computeScrollXVisible() {
      const $xeTree = this

      const scrollbarOpts = $xeTree.computeScrollbarOpts as VxeTreePropTypes.ScrollbarConfig
      const scrollbarXOpts = $xeTree.computeScrollbarXOpts as VxeScrollbarPropTypes.XConfig
      return getDefVal(scrollbarXOpts.visible, scrollbarOpts.visible)
    },
    computeScrollYVisible() {
      const $xeTree = this

      const scrollbarOpts = $xeTree.computeScrollbarOpts as VxeTreePropTypes.ScrollbarConfig
      const scrollbarYOpts = $xeTree.computeScrollbarYOpts as VxeScrollbarPropTypes.YConfig
      return getDefVal(scrollbarYOpts.visible, scrollbarOpts.visible)
    },
    computeScrollXAutoHide() {
      const $xeTree = this

      const scrollbarOpts = $xeTree.computeScrollbarOpts as VxeTreePropTypes.ScrollbarConfig
      const scrollbarXOpts = $xeTree.computeScrollbarXOpts as VxeScrollbarPropTypes.XConfig
      return getDefVal(getDefVal(scrollbarXOpts.autoHide, scrollbarOpts.autoHide), getConfig().scrollbar.autoHide)
    },
    computeScrollYAutoHide() {
      const $xeTree = this

      const scrollbarOpts = $xeTree.computeScrollbarOpts as VxeTreePropTypes.ScrollbarConfig
      const scrollbarYOpts = $xeTree.computeScrollbarYOpts as VxeScrollbarPropTypes.YConfig
      return getDefVal(getDefVal(scrollbarYOpts.autoHide, scrollbarOpts.autoHide), getConfig().scrollbar.autoHide)
    },
    computeScrollbarWrapperClss() {
      const $xeTree = this
      const reactData = ($xeTree as any).reactData as TreeReactData

      const { yThumbHeight, xThumbWidth } = reactData
      const scrollbarOpts = $xeTree.computeScrollbarOpts as VxeTreePropTypes.ScrollbarConfig
      const scrollbarXToTop = $xeTree.computeScrollbarXToTop
      const scrollbarYToLeft = $xeTree.computeScrollbarYToLeft
      const scrollXVisible = $xeTree.computeScrollXVisible
      const scrollYVisible = $xeTree.computeScrollYVisible
      return domUtils.buildClass(
        [
          'vxe-scrollbar is--virtual',
          scrollbarOpts.fluentOverlay ? 'is--fluent-overlay' : 'is--default-mode',
          `ov-x--${scrollXVisible === false ? 'hidden' : 'visible'}`,
          `ov-y--${scrollYVisible === false ? 'hidden' : 'visible'}`,
          `sx-pos--${scrollbarXToTop ? 'top' : 'bottom'}`,
          `sy-pos--${scrollbarYToLeft ? 'left' : 'right'}`
        ],
        {
          'overflow-y': yThumbHeight,
          'overflow-x': xThumbWidth
        }
      )
    },
    computeScrollbarXToTop() {
      const $xeTree = this

      const scrollbarXOpts = $xeTree.computeScrollbarXOpts as VxeScrollbarPropTypes.XConfig
      return scrollbarXOpts.position === 'top'
    },
    computeScrollbarYToLeft() {
      const $xeTree = this

      const scrollbarYOpts = $xeTree.computeScrollbarYOpts as VxeScrollbarPropTypes.YConfig
      return scrollbarYOpts.position === 'left'
    }
  },
  methods: {
    //
    // Method
    //
    dispatchEvent(type: ValueOf<VxeTreeEmits>, params: Record<string, any>, evnt: Event | null) {
      const $xeTree = this
      $xeTree.$emit(type, createEvent(evnt, { $tree: $xeTree }, params))
    },
    getScrollViewElem() {
      const $xeTree = this

      const viewEl = $xeTree.$refs.refVirtualWrapper as HTMLDivElement
      return viewEl || null
    },
    getNodeId(node: any) {
      const $xeTree = this

      if (!node) {
        return ''
      }
      const valueField = $xeTree.computeValueField
      const nodeKey = XEUtils.get(node, valueField)
      return enModelValue(nodeKey)
    },
    getNodeById(nodeid: string) {
      const $xeTree = this
      const internalData = $xeTree.internalData

      const { nodeMaps } = internalData
      if (nodeid) {
        const nodeItem = nodeMaps.get(nodeid)
        if (nodeItem) {
          return nodeItem.item
        }
      }
      return null
    },
    isExpandByNode(node: any) {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { updateExpandedFlag } = reactData
      const { treeExpandedMaps } = internalData
      const nodeid = $xeTree.getNodeId(node)
      return !!(updateExpandedFlag && treeExpandedMaps.has(nodeid))
    },
    isCheckedByRadioNodeId(nodeid: any) {
      const $xeTree = this
      const reactData = $xeTree.reactData

      const { selectRadioKey } = reactData
      return selectRadioKey === nodeid
    },
    isCheckedByRadioNode(node: any) {
      const $xeTree = this

      return $xeTree.isCheckedByRadioNodeId($xeTree.getNodeId(node))
    },
    isCheckedByCheckboxNodeId(nodeid: any) {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { updateCheckboxFlag } = reactData
      const { selectCheckboxMaps } = internalData
      return !!(updateCheckboxFlag && selectCheckboxMaps.has(nodeid))
    },
    isCheckedByCheckboxNode(node: any) {
      const $xeTree = this

      return $xeTree.isCheckedByCheckboxNodeId($xeTree.getNodeId(node))
    },
    isIndeterminateByCheckboxNodeid(nodeid: any) {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { updateCheckboxFlag } = reactData
      const { indeterminateNodeMaps } = internalData
      return !!(updateCheckboxFlag && indeterminateNodeMaps.has(nodeid))
    },
    isIndeterminateByCheckboxNode(node: any) {
      const $xeTree = this

      return $xeTree.isIndeterminateByCheckboxNodeid($xeTree.getNodeId(node))
    },
    emitCheckboxMode(value: VxeTreePropTypes.CheckNodeKeys) {
      const $xeTree = this

      $xeTree.$emit('update:checkNodeKeys', value)
    },
    emitRadioMode(value: VxeTreePropTypes.CheckNodeKey) {
      const $xeTree = this

      $xeTree.$emit('update:checkNodeKey', value)
    },
    setRadioNode(node: any) {
      const $xeTree = this
      const reactData = $xeTree.reactData

      if (node) {
        const nodeid = $xeTree.getNodeId(node)
        reactData.selectRadioKey = nodeid
        $xeTree.emitRadioMode(deModelValue(nodeid))
      } else {
        $xeTree.emitRadioMode(null)
      }
      return $xeTree.$nextTick()
    },
    setCheckboxNode(nodeList: any | any[], checked: boolean) {
      const $xeTree = this

      if (nodeList) {
        if (!XEUtils.isArray(nodeList)) {
          nodeList = [nodeList]
        }
        $xeTree.handleCheckedCheckboxNode(nodeList, checked)
      }
      $xeTree.emitCheckboxMode($xeTree.getCheckboxNodeIds())
      return $xeTree.$nextTick()
    },
    setCheckboxByNodeId(nodeKeys: any | any[], checked: boolean) {
      const $xeTree = this

      $xeTree.handleSetCheckboxByNodeId(nodeKeys, checked)
      $xeTree.emitCheckboxMode($xeTree.getCheckboxNodeIds())
      return $xeTree.$nextTick()
    },
    handleSetCheckboxByNodeId(nodeKeys: any | any[], checked: boolean) {
      const $xeTree = this
      const internalData = $xeTree.internalData

      const { nodeMaps } = internalData
      if (nodeKeys) {
        if (!XEUtils.isArray(nodeKeys)) {
          nodeKeys = [nodeKeys]
        }
        const nodeList: any[] = []
        nodeKeys.forEach((nodeKey: string) => {
          const nodeid = enModelValue(nodeKey)
          const nodeItem = nodeMaps.get(nodeid)
          if (nodeItem) {
            nodeList.push(nodeItem.item)
          }
        })
        $xeTree.handleCheckedCheckboxNode(nodeList, checked)
      }
      return $xeTree.$nextTick()
    },
    handleCheckedCheckboxNode(nodeList: any[], checked: boolean) {
      const $xeTree = this
      const props = $xeTree
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { transform } = props
      const { selectCheckboxMaps } = internalData
      const mapChildrenField = $xeTree.computeMapChildrenField
      const childrenField = $xeTree.computeChildrenField
      const checkboxOpts = $xeTree.computeCheckboxOpts
      const { checkStrictly } = checkboxOpts
      const handleSelect = (node: any) => {
        const nodeid = $xeTree.getNodeId(node)
        if (checked) {
          selectCheckboxMaps.set(nodeid, node)
        } else {
          selectCheckboxMaps.delete(nodeid)
        }
      }
      if (checkStrictly) {
        nodeList.forEach(handleSelect)
      } else {
        XEUtils.eachTree(nodeList, handleSelect, { children: transform ? mapChildrenField : childrenField })
      }
      reactData.updateCheckboxFlag++
      $xeTree.updateCheckboxStatus()
    },
    updateCheckboxChecked(nodeKeys: VxeTreePropTypes.CheckNodeKeys) {
      const $xeTree = this
      const internalData = $xeTree.internalData

      const { selectCheckboxMaps } = internalData
      selectCheckboxMaps.clear()
      $xeTree.handleSetCheckboxByNodeId(nodeKeys, true)
    },
    handleSetExpand(nodeid: string, expanded: boolean, expandedMaps: Record<string, boolean>) {
      if (expanded) {
        if (!expandedMaps[nodeid]) {
          expandedMaps[nodeid] = true
        }
      } else {
        if (expandedMaps[nodeid]) {
          delete expandedMaps[nodeid]
        }
      }
    },
    getParentElem() {
      const $xeTree = this

      const el = $xeTree.$refs.refElem as HTMLDivElement
      return el ? el.parentElement : null
    },
    calcTreeHeight(key: 'height' | 'minHeight' | 'maxHeight') {
      const $xeTree = this
      const props = $xeTree
      const reactData = $xeTree.reactData

      const { parentHeight } = reactData
      const val = props[key]
      let num = 0
      if (val) {
        if (val === '100%' || val === 'auto') {
          num = parentHeight
        } else {
          if (isScale(val)) {
            num = Math.floor(((XEUtils.toInteger(val) || 1) / 100) * parentHeight)
          } else {
            num = XEUtils.toNumber(val)
          }
          num = Math.max(40, num)
        }
      }
      return num
    },
    updateHeight() {
      const $xeTree = this
      const reactData = $xeTree.reactData

      reactData.customHeight = $xeTree.calcTreeHeight('height')
      reactData.customMinHeight = $xeTree.calcTreeHeight('minHeight')
      reactData.customMaxHeight = $xeTree.calcTreeHeight('maxHeight')

      // 如果启用虚拟滚动，默认高度
      if (reactData.scrollYLoad && !(reactData.customHeight || reactData.customMinHeight)) {
        reactData.customHeight = 300
      }
    },
    createNode(records: any[]) {
      const $xeTree = this

      const valueField = $xeTree.computeValueField
      return Promise.resolve(
        records.map((obj) => {
          const item = { ...obj }
          let nodeid = $xeTree.getNodeId(item)
          if (!nodeid) {
            nodeid = getNodeUniqueId()
            XEUtils.set(item, valueField, nodeid)
          }
          return item
        })
      )
    },
    cacheNodeMap(isReset: boolean, isReLoaded: boolean) {
      const $xeTree = this
      const internalData = $xeTree.internalData

      const { nodeMaps, treeFullData } = internalData
      const valueField = $xeTree.computeValueField
      const childrenField = $xeTree.computeChildrenField
      const currNodeMaps = new Map<string | number, VxeTreeDefines.NodeCacheItem>()
      XEUtils.eachTree(treeFullData, (item, index, items, path, parenItem, nodes) => {
        let nodeid = $xeTree.getNodeId(item)
        if (!nodeid) {
          nodeid = getNodeUniqueId()
          XEUtils.set(item, valueField, nodeid)
        }
        let nodeRest = nodeMaps.get(nodeid)
        if (!nodeRest) {
          nodeRest = {
            item,
            index,
            $index: -1,
            _index: -1,
            items,
            parent: parenItem,
            nodes,
            level: nodes.length - 1,
            treeIndex: index,
            lineCount: 0,
            treeLoaded: false,
            linesMask: 0
          }
        }
        if (isReset || isReLoaded) {
          nodeRest.treeLoaded = false
        }
        nodeRest.item = item
        nodeRest.items = items
        nodeRest.parent = parenItem
        nodeRest.level = nodes.length - 1
        nodeRest.index = index
        nodeRest.treeIndex = index
        currNodeMaps.set(nodeid, nodeRest)
      }, { children: childrenField })
      internalData.nodeMaps = currNodeMaps
    },
    updateAfterDataIndex() {
      const $xeTree = this
      const props = $xeTree
      const internalData = $xeTree.internalData

      const { lazy, showLine, transform } = props
      const { afterTreeList, nodeMaps } = internalData
      const childrenField = $xeTree.computeChildrenField
      const mapChildrenField = $xeTree.computeMapChildrenField
      const hasChildField = $xeTree.computeHasChildField
      const showTreeRootLine = $xeTree.computeShowTreeRootLine
      const treeFullSize = afterTreeList.length
      let vtIndex = 0

      function handleTreeDFS(item: any, index: number, items: any[], parenItem: any, depth: number, isFirstRow: boolean, isLastRow: boolean, isLastChild: boolean, stackMask: number, seq: string) {
        const nodeid = $xeTree.getNodeId(item)
        let nodeItem = nodeMaps.get(nodeid)
        const nodeChilds = item[transform ? mapChildrenField : childrenField]
        const childList: any[] = XEUtils.get(item, childrenField)
        const isExistChild = childList && childList.length > 0

        if (nodeItem) {
          nodeItem.items = items
          nodeItem.treeIndex = index
          nodeItem._index = vtIndex
        } else {
          nodeItem = {
            item,
            index,
            $index: -1,
            _index: vtIndex,
            items,
            parent: parenItem,
            nodes: [],
            level: 0,
            treeIndex: index,
            lineCount: 0,
            treeLoaded: false,
            linesMask: 0
          }
          nodeMaps.set(nodeid, nodeItem)
        }

        // 计算当前节点的线条标记
        let linesMask = (stackMask >> 1)
        if (!isLastChild) {
          linesMask |= (1 << (depth - 1))
        }

        nodeItem.level = depth - 1
        nodeItem.linesMask = linesMask

        let hasLazyChilds = false
        let isLazyLoaded = false
        if (lazy) {
          hasLazyChilds = item[hasChildField]
          isLazyLoaded = !!nodeItem.treeLoaded
        }
        const isExpandable = lazy ? (isLazyLoaded ? isExistChild : hasLazyChilds) : isExistChild

        nodeItem.treeLines = showLine ? getTreeNodeLines(isExpandable, depth, linesMask, isFirstRow, isLastRow, showTreeRootLine) : []

        // 计算传给子节点的状态
        let nextStackMask = stackMask
        if (!isLastChild) {
          nextStackMask |= (1 << depth)
        }

        vtIndex++

        // 递归子节点
        if (nodeChilds) {
          for (let i = 0; i < nodeChilds.length; i++) {
            handleTreeDFS(nodeChilds[i], i, nodeChilds, item, depth + 1, false, false, i === nodeChilds.length - 1, nextStackMask, `${seq}.${i + 1}`)
          }
        }
      }

      // 根节点 depth 从 1 开始
      for (let i = 0; i < treeFullSize; i++) {
        handleTreeDFS(afterTreeList[i], i, afterTreeList, null, 1, !i, i === treeFullSize - 1, i === treeFullSize - 1, 0, '' + i)
      }
    },
    updateAfterFullData() {
      const $xeTree = this
      const props = $xeTree
      const internalData = $xeTree.internalData

      const { transform, filterValue } = props
      const { treeFullData, lastFilterValue } = internalData
      const titleField = $xeTree.computeTitleField
      const childrenField = $xeTree.computeChildrenField
      const mapChildrenField = $xeTree.computeMapChildrenField
      const filterOpts = $xeTree.computeFilterOpts
      const { autoExpandAll, beforeFilterMethod, filterMethod, afterFilterMethod } = filterOpts
      let fullList = treeFullData
      let treeList = fullList
      let filterStr = ''
      if (filterValue || filterValue === 0) {
        filterStr = `${filterValue}`
        const handleSearch = filterMethod
          ? (item: any) => {
              return filterMethod({
                $tree: $xeTree,
                node: item,
                filterValue: filterStr
              })
            }
          : (item: any) => {
              return String(item[titleField]).toLowerCase().indexOf(filterStr.toLowerCase()) > -1
            }
        const bafParams = { $tree: $xeTree, filterValue: filterStr }
        if (beforeFilterMethod) {
          beforeFilterMethod(bafParams)
        }
        if (transform) {
          treeList = XEUtils.searchTree(treeFullData, handleSearch, {
            original: true,
            isEvery: true,
            children: childrenField,
            mapChildren: mapChildrenField
          })
          fullList = treeList
        } else {
          fullList = treeFullData.filter(handleSearch)
        }
        internalData.lastFilterValue = filterStr
        $xeTree.$nextTick(() => {
          // 筛选时自动展开
          if (autoExpandAll) {
            $xeTree.setAllExpandNode(true).then(() => {
              if (afterFilterMethod) {
                afterFilterMethod(bafParams)
              }
            })
          } else {
            if (afterFilterMethod) {
              afterFilterMethod(bafParams)
            }
          }
        })
      } else {
        if (transform) {
          treeList = XEUtils.searchTree(treeFullData, () => true, {
            original: true,
            isEvery: true,
            children: childrenField,
            mapChildren: mapChildrenField
          })
          fullList = treeList
          if (lastFilterValue) {
            const bafParams = { $tree: $xeTree, filterValue: filterStr }
            if (beforeFilterMethod) {
              beforeFilterMethod(bafParams)
            }
            // 取消筛选时自动收起
            $xeTree.$nextTick(() => {
              if (autoExpandAll) {
                $xeTree.clearAllExpandNode().then(() => {
                  if (afterFilterMethod) {
                    afterFilterMethod(bafParams)
                  }
                })
              } else {
                if (afterFilterMethod) {
                  afterFilterMethod(bafParams)
                }
              }
            })
          }
        }
        internalData.lastFilterValue = ''
      }
      internalData.afterVisibleList = fullList
      internalData.afterTreeList = treeList
      $xeTree.updateAfterDataIndex()
    },
    /**
     * 如果为虚拟树、则将树结构拍平
     */
    handleTreeToList() {
      const $xeTree = this
      const props = $xeTree
      const internalData = $xeTree.internalData

      const { transform } = props
      const { afterTreeList, treeExpandedMaps } = internalData
      const mapChildrenField = $xeTree.computeMapChildrenField
      const expandMaps: {
        [key: string]: number
      } = {}
      if (transform) {
        const fullData: any[] = []
        XEUtils.eachTree(
          afterTreeList,
          (item, index, items, path, parentNode) => {
            const nodeid = $xeTree.getNodeId(item)
            const parentNodeid = $xeTree.getNodeId(parentNode)
            if (!parentNode || (expandMaps[parentNodeid] && treeExpandedMaps.has(parentNodeid))) {
              expandMaps[nodeid] = 1
              fullData.push(item)
            }
          },
          { children: mapChildrenField }
        )
        $xeTree.updateScrollYStatus(fullData)
        internalData.afterVisibleList = fullData
        return fullData
      }
      return internalData.afterVisibleList
    },
    handleData(force?: boolean) {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { scrollYLoad } = reactData
      const { scrollYStore, nodeMaps } = internalData
      let fullList: any[] = internalData.afterVisibleList
      if (force) {
        // 更新数据，处理筛选和排序
        $xeTree.updateAfterFullData()
        // 如果为虚拟树，将树结构拍平
        fullList = $xeTree.handleTreeToList()
      }
      const treeList = scrollYLoad ? fullList.slice(scrollYStore.startIndex, scrollYStore.endIndex) : fullList.slice(0)
      treeList.forEach((item, $index) => {
        const nodeid = $xeTree.getNodeId(item)
        const itemRest = nodeMaps.get(nodeid)
        if (itemRest) {
          itemRest.$index = $index
        }
      })
      reactData.treeList = treeList
    },
    triggerSearchEvent: XEUtils.debounce(
      function (this: any) {
        const $xeSelect = this

        $xeSelect.handleData(true)
      },
      350,
      { trailing: true }
    ),
    loadData(list: any[]) {
      const $xeTree = this
      const props = $xeTree
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { expandAll, expandNodeKeys, transform, rootParentValue, rootValues, sortConfig } = props
      const { initialized, scrollYStore, insertNodeMaps, removeNodeMaps } = internalData
      const keyField = $xeTree.computeKeyField
      const parentField = $xeTree.computeParentField
      const childrenField = $xeTree.computeChildrenField
      const sortOpts = $xeTree.computeSortOpts
      let fullData = list.slice(0)
      if (transform) {
        if (hasEnableConf(sortConfig, sortOpts)) {
          const { defaultSort, sortMethod } = sortOpts
          if (sortMethod) {
            fullData = sortMethod({ $tree: $xeTree, data: fullData }) || []
          } else if (defaultSort) {
            fullData = XEUtils.orderBy(fullData, defaultSort)
          }
        }
        fullData = XEUtils.toArrayTree(fullData, {
          key: keyField,
          parentKey: parentField,
          mapChildren: childrenField,
          rootParentValue,
          rootValues
        })
      }
      insertNodeMaps.clear()
      removeNodeMaps.clear()
      internalData.treeFullData = fullData
      reactData.insertNodeFlag++
      reactData.removeNodeFlag++
      reactData.removeNodeFlag++
      Object.assign(scrollYStore, {
        startIndex: 0,
        endIndex: 1,
        visibleSize: 0
      })
      const sYLoad = $xeTree.updateScrollYStatus(fullData)
      $xeTree.cacheNodeMap(true, true)
      $xeTree.handleData(true)
      if (sYLoad) {
        if (!(props.height || props.maxHeight)) {
          errLog('vxe.error.reqProp', ['height | max-height | virtual-y-config.enabled=false'])
        }
      }
      return $xeTree.computeScrollLoad().then(() => {
        if (!initialized) {
          if (list && list.length) {
            internalData.initialized = true
            if (expandAll) {
              $xeTree.setAllExpandNode(true)
            } else if (expandNodeKeys && expandNodeKeys.length) {
              $xeTree.setExpandByNodeId(expandNodeKeys, true)
            }
            $xeTree.handleSetCheckboxByNodeId(props.checkNodeKeys || [], true)
          }
        }
        $xeTree.updateHeight()
        $xeTree.refreshScroll()
      })
    },
    updateScrollYStatus(fullData?: any[]) {
      const $xeTree = this
      const props = $xeTree
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { transform } = props
      const virtualYOpts = $xeTree.computeVirtualYOpts
      const allList = fullData || internalData.treeFullData
      // 如果gt为0，则总是启用
      const scrollYLoad = !!transform && !!virtualYOpts.enabled && virtualYOpts.gt > -1 && (virtualYOpts.gt === 0 || virtualYOpts.gt < allList.length)
      reactData.scrollYLoad = scrollYLoad
      return scrollYLoad
    },
    updateYSpace() {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { scrollYLoad } = reactData
      const { scrollYStore, afterVisibleList } = internalData
      reactData.bodyHeight = scrollYLoad ? afterVisibleList.length * scrollYStore.rowHeight : 0
      reactData.topSpaceHeight = scrollYLoad ? Math.max(scrollYStore.startIndex * scrollYStore.rowHeight, 0) : 0
    },
    updateYData() {
      const $xeTree = this

      $xeTree.handleData()
      $xeTree.updateYSpace()
    },
    computeScrollLoad() {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      return $xeTree.$nextTick().then(() => {
        const { scrollYLoad } = reactData
        const { scrollYStore } = internalData
        const virtualBodyElem = $xeTree.$refs.refVirtualBody as HTMLDivElement
        const virtualYOpts = $xeTree.computeVirtualYOpts
        let rowHeight = 0
        let firstItemElem: HTMLElement | undefined
        if (virtualBodyElem) {
          if (!firstItemElem) {
            firstItemElem = virtualBodyElem.children[0] as HTMLElement
          }
        }
        if (firstItemElem) {
          rowHeight = firstItemElem.offsetHeight
        }
        rowHeight = Math.max(20, rowHeight)
        scrollYStore.rowHeight = rowHeight
        // 计算 Y 逻辑
        if (scrollYLoad) {
          const scrollBodyElem = $xeTree.$refs.refVirtualWrapper as HTMLDivElement
          const visibleYSize = Math.max(8, scrollBodyElem ? Math.ceil(scrollBodyElem.clientHeight / rowHeight) : 0)
          const offsetYSize = Math.max(0, Math.min(2, XEUtils.toNumber(virtualYOpts.oSize)))
          scrollYStore.offsetSize = offsetYSize
          scrollYStore.visibleSize = visibleYSize
          scrollYStore.endIndex = Math.max(scrollYStore.startIndex, visibleYSize + offsetYSize, scrollYStore.endIndex)
          $xeTree.updateYData()
        } else {
          $xeTree.updateYSpace()
        }
      })
    },
    /**
     * 如果有滚动条，则滚动到对应的位置
     */
    scrollTo(scrollLeft: { top?: number | null; left?: number | null } | number | null | undefined, scrollTop?: number | null) {
      const $xeTree = this

      return handleScrollTo($xeTree, scrollLeft, scrollTop)
    },
    scrollToNode(node: any) {
      const $xeTree = this

      return $xeTree.scrollToNodeId($xeTree.getNodeId(node))
    },
    scrollToNodeId(nodeid: string | number | null) {
      const $xeTree = this
      const props = $xeTree
      const internalData = $xeTree.internalData

      const { transform } = props
      const { scrollYStore, afterTreeList } = internalData
      const childrenField = $xeTree.computeChildrenField
      const mapChildrenField = $xeTree.computeMapChildrenField
      const scrollBodyElem = $xeTree.$refs.refVirtualWrapper as HTMLDivElement
      if (nodeid && scrollBodyElem) {
        if (transform) {
          const matchObj = XEUtils.findTree(afterTreeList, (item) => $xeTree.getNodeId(item) === nodeid, { children: transform ? mapChildrenField : childrenField })
          if (matchObj) {
            return $xeTree.setExpandNode(matchObj.nodes, true).then(() => {
              const itemIndex = XEUtils.findIndexOf(internalData.afterVisibleList, (item) => $xeTree.getNodeId(item) === nodeid)
              if (itemIndex > -1) {
                const targetTop = Math.max(0, (itemIndex - 1) * scrollYStore.rowHeight)
                return handleScrollTo($xeTree, scrollBodyElem.scrollLeft, targetTop)
              }
            })
          }
        } else {
          const itemEl = scrollBodyElem.querySelector<HTMLDivElement>(`.vxe-tree--node-wrapper[nodeid="${nodeid}"]`)
          if (itemEl) {
            return handleScrollTo($xeTree, scrollBodyElem.scrollLeft, itemEl.offsetTop)
          }
        }
      }
      return $xeTree.recalculate()
    },
    /**
     * 刷新滚动条
     */
    refreshScroll() {
      const $xeTree = this
      const internalData = $xeTree.internalData

      const { lastScrollLeft, lastScrollTop } = internalData
      return $xeTree.clearScroll().then(() => {
        if (lastScrollLeft || lastScrollTop) {
          internalData.lastScrollLeft = 0
          internalData.lastScrollTop = 0
          return scrollTo(lastScrollLeft, lastScrollTop)
        }
      })
    },
    updateScrollbar() {
      const $xeTree = this

      const isVScrollbar = $xeTree.computeIsVScrollbar
      if (isVScrollbar) {
        return $xeTree.$nextTick().then(() => {
          $xeTree.updateThumbSize()
          $xeTree.updateThumbOffset()
        })
      }
      return Promise.resolve()
    },
    /**
     * 重新计算列表
     */
    recalculate() {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { scrollYStore } = internalData
      const { rowHeight } = scrollYStore
      const el = $xeTree.$refs.refElem as HTMLDivElement
      if (el && el.clientWidth && el.clientHeight) {
        let parentEl = $xeTree.getParentElem()
        const headerWrapperEl = $xeTree.$refs.refHeaderWrapperElem as HTMLDivElement
        const footerWrapperEl = $xeTree.$refs.refFooterWrapperElem as HTMLDivElement
        const headHeight = headerWrapperEl ? headerWrapperEl.clientHeight : 0
        const footHeight = footerWrapperEl ? footerWrapperEl.clientHeight : 0
        // 如果是虚拟滚动条
        if (parentEl && hasClass(parentEl, 'vxe-scrollbar--view-inner')) {
          parentEl = parentEl.parentElement
        }
        if (parentEl) {
          const parentPaddingSize = getPaddingTopBottomSize(parentEl)
          reactData.parentHeight = Math.max(headHeight + footHeight + rowHeight, parentEl.clientHeight - parentPaddingSize - headHeight - footHeight)
        }
        $xeTree.updateHeight()
        return $xeTree.computeScrollLoad().then(() => {
          $xeTree.updateHeight()
          $xeTree.updateYSpace()
          $xeTree.updateScrollbar()
        })
      }
      return $xeTree.$nextTick()
    },
    getFullData() {
      const $xeTree = this
      const internalData = $xeTree.internalData

      const { treeFullData } = internalData
      return treeFullData.slice(0)
    },
    loadYData() {
      const $xeTree = this
      const internalData = $xeTree.internalData

      const { scrollYStore } = internalData
      const { startIndex, endIndex, visibleSize, offsetSize, rowHeight } = scrollYStore
      const scrollBodyElem = $xeTree.$refs.refVirtualWrapper as HTMLDivElement
      if (!scrollBodyElem) {
        return
      }
      const scrollTop = scrollBodyElem.scrollTop
      const toVisibleIndex = Math.floor(scrollTop / rowHeight)
      const offsetStartIndex = Math.max(0, toVisibleIndex - 1 - offsetSize)
      const offsetEndIndex = toVisibleIndex + visibleSize + offsetSize
      if (toVisibleIndex <= startIndex || toVisibleIndex >= endIndex - visibleSize - 1) {
        if (startIndex !== offsetStartIndex || endIndex !== offsetEndIndex) {
          scrollYStore.startIndex = offsetStartIndex
          scrollYStore.endIndex = offsetEndIndex
          $xeTree.updateYData()
        }
      }
    },
    scrollEvent(evnt: Event) {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const scrollBodyElem = evnt.currentTarget as HTMLDivElement
      const scrollTop = scrollBodyElem.scrollTop
      const scrollLeft = scrollBodyElem.scrollLeft
      const isX = scrollLeft !== internalData.lastScrollLeft
      const isY = scrollTop !== internalData.lastScrollTop
      const isVScrollbar = $xeTree.computeIsVScrollbar
      if (isVScrollbar) {
        $xeTree.updateThumbOffset()
      }
      internalData.lastScrollTop = scrollTop
      internalData.lastScrollLeft = scrollLeft
      if (reactData.scrollYLoad) {
        $xeTree.loadYData()
      }
      internalData.lastScrollTime = Date.now()
      $xeTree.dispatchEvent('scroll', { scrollLeft, scrollTop, isX, isY }, evnt)
    },
    clearScroll() {
      const $xeTree = this
      const internalData = $xeTree.internalData

      const scrollBodyElem = $xeTree.$refs.refVirtualWrapper as HTMLDivElement
      if (scrollBodyElem) {
        scrollBodyElem.scrollTop = 0
        scrollBodyElem.scrollLeft = 0
      }
      internalData.lastScrollTop = 0
      internalData.lastScrollLeft = 0
      return $xeTree.$nextTick()
    },
    handleInsertNodeAt(records: any[], targetNodeOrNodeid: any, isInsertNextNode?: any) {
      const $xeTree = this
      const props = $xeTree
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { transform } = props
      const { treeFullData, nodeMaps, removeNodeMaps, insertNodeMaps } = internalData
      const keyField = $xeTree.computeKeyField
      const parentField = $xeTree.computeParentField
      const childrenField = $xeTree.computeChildrenField
      const mapChildrenField = $xeTree.computeMapChildrenField
      if (!transform) {
        errLog('vxe.error.reqSupportProp', ['insert() | insertAt() | insertNextAt()', 'transform'])
        return Promise.resolve({ node: null, nodes: [] })
      }
      if (!XEUtils.isArray(records)) {
        records = [records]
      }
      let targetNode = targetNodeOrNodeid
      if (XEUtils.isString(targetNodeOrNodeid) || XEUtils.isNumber(targetNodeOrNodeid)) {
        const nodeRest = nodeMaps.get(targetNodeOrNodeid)
        if (nodeRest) {
          targetNode = nodeRest.item
        }
      }
      if (!records.length) {
        return Promise.resolve({ node: null, nodes: [] })
      }
      const newRecords = records.map((record) => XEUtils.assign({ [mapChildrenField]: [], [childrenField]: [] }, record))
      const treeRecords = XEUtils.toArrayTree(newRecords, { key: keyField, parentKey: parentField, children: childrenField })

      if (XEUtils.eqNull(targetNode)) {
        insertTreeNode($xeTree, newRecords, false)
      } else {
        if (targetNode === -1) {
          insertTreeNode($xeTree, newRecords, true)
        } else {
          const matchMapObj = XEUtils.findTree(treeFullData, (item) => targetNode[keyField] === item[keyField], { children: mapChildrenField })
          if (matchMapObj) {
            const { parent: parentNode } = matchMapObj
            const parentMapChilds = parentNode ? parentNode[mapChildrenField] : treeFullData
            const parentNodeid = $xeTree.getNodeId(parentNode)
            const parentRest = nodeMaps.get(parentNodeid)
            const parentLevel = parentRest ? parentRest.level : 0
            treeRecords.forEach((item, i) => {
              if (parentNode) {
                if (item[parentField] !== parentNode[keyField]) {
                  errLog('vxe.error.errProp', [`${parentField}=${item[parentField]}`, `${parentField}=${parentNode[keyField]}`])
                  item[parentField] = parentNode[keyField]
                }
              } else {
                if (item[parentField] !== null) {
                  if (!XEUtils.eqNull(item[parentField])) {
                    errLog('vxe.error.errProp', [`${parentField}=${item[parentField]}`, 'null'])
                  }
                  item[parentField] = null
                }
              }
              let targetIndex = matchMapObj.index + i
              if (isInsertNextNode) {
                targetIndex = targetIndex + 1
              }
              parentMapChilds.splice(targetIndex, 0, item)
            })
            XEUtils.eachTree(
              treeRecords,
              (item) => {
                const nodeid = $xeTree.getNodeId(item)
                const nodeRest = getItemCacheObj(item)
                nodeRest.level = parentLevel
                if (item[childrenField]) {
                  item[mapChildrenField] = item[childrenField]
                }
                nodeMaps.set(nodeid, nodeRest)
              },
              { children: childrenField }
            )
            // 源
            if (parentNode) {
              const matchObj = XEUtils.findTree(treeFullData, (item) => targetNode[keyField] === item[keyField], { children: childrenField })
              if (matchObj) {
                const parentChilds = matchObj.items
                let targetIndex = matchObj.index
                if (isInsertNextNode) {
                  targetIndex = targetIndex + 1
                }
                parentChilds.splice(targetIndex, 0, ...treeRecords)
              }
            }
          } else {
            warnLog('vxe.error.unableInsert')
            insertTreeNode($xeTree, newRecords, true)
          }
        }
      }

      const handleStatus = (newItem: any) => {
        const nodeid = $xeTree.getNodeId(newItem)

        // 如果是被删除的数据，则还原状态：移出删除标记，并确保不在新增集合中
        if (removeNodeMaps.delete(nodeid)) {
          insertNodeMaps.delete(nodeid)
        } else {
          insertNodeMaps.set(nodeid, newItem)
        }
      }
      XEUtils.eachTree(treeRecords, handleStatus, { children: mapChildrenField })

      reactData.removeNodeFlag++
      reactData.insertNodeFlag++
      $xeTree.cacheNodeMap(false, false)
      $xeTree.handleData(true)
      $xeTree.updateAfterDataIndex()
      $xeTree.updateCheckboxStatus()
      if (reactData.scrollYLoad) {
        $xeTree.updateYSpace()
      }
      return $xeTree.$nextTick().then(() => {
        return {
          node: newRecords.length ? newRecords[newRecords.length - 1] : null,
          nodes: newRecords
        }
      })
    },
    insert(records: any) {
      const $xeTree = this

      return $xeTree.handleInsertNodeAt(records, null)
    },
    insertAt(records: any, targetNodeOrNodeid?: any) {
      const $xeTree = this

      return $xeTree.handleInsertNodeAt(records, targetNodeOrNodeid)
    },
    insertNextAt(records: any, targetNodeOrNodeid?: any) {
      const $xeTree = this

      return $xeTree.handleInsertNodeAt(records, targetNodeOrNodeid, true)
    },
    handleInsertChildNodeAt(records: any, parentNodeOrParentId: any, targetNodeOrNodeid: any, isInsertNextNode?: boolean) {
      const $xeTree = this
      const props = $xeTree
      const internalData = $xeTree.internalData

      const { transform } = props
      const { nodeMaps } = internalData
      const keyField = $xeTree.computeKeyField
      const parentField = $xeTree.computeParentField
      if (!transform) {
        errLog('vxe.error.reqSupportProp', ['insertChild() | insertChildAt() | insertChildNextAt()', 'transform'])
        return Promise.resolve({ node: null, nodes: [] })
      }
      if (!XEUtils.isArray(records)) {
        records = [records]
      }
      let parentNode = parentNodeOrParentId
      if (XEUtils.isString(parentNodeOrParentId) || XEUtils.isNumber(parentNodeOrParentId)) {
        const nodeRest = nodeMaps.get(parentNodeOrParentId)
        if (nodeRest) {
          parentNode = nodeRest.item
        }
      }
      return $xeTree.handleInsertNodeAt(
        records.map((item: any) => Object.assign({}, item, { [parentField]: parentNode[keyField] })),
        targetNodeOrNodeid,
        isInsertNextNode
      )
    },
    insertChild(records: any, parentNodeOrParentId: any) {
      const $xeTree = this

      return $xeTree.handleInsertChildNodeAt(records, parentNodeOrParentId, null)
    },
    insertChildAt(records: any, parentNodeOrParentId: any, targetNode: any) {
      const $xeTree = this

      return $xeTree.handleInsertChildNodeAt(records, parentNodeOrParentId, targetNode)
    },
    insertChildNextAt(records: any, parentNodeOrParentId: any, targetNode: any) {
      const $xeTree = this

      return $xeTree.handleInsertChildNodeAt(records, parentNodeOrParentId, targetNode, true)
    },
    getInsertRecords() {
      const $xeTree = this
      const internalData = $xeTree.internalData

      const { insertNodeMaps } = internalData
      const insertRecords: any[] = []
      XEUtils.each(insertNodeMaps, (item) => {
        insertRecords.push(item)
      })
      return insertRecords
    },
    isInsertByNode(node: any) {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { insertNodeMaps } = internalData
      const nodeid = $xeTree.getNodeId(node)
      return !!reactData.insertNodeFlag && !!insertNodeMaps.has(nodeid)
    },
    remove(nodes?: any) {
      const $xeTree = this
      const props = $xeTree
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { transform } = props
      const { treeFullData, insertNodeMaps, removeNodeMaps } = internalData
      const childrenField = $xeTree.computeChildrenField
      const mapChildrenField = $xeTree.computeMapChildrenField
      if (!transform) {
        errLog('vxe.error.reqSupportProp', ['remove()', 'transform'])
        return Promise.resolve({ node: null, nodes: [] })
      }
      let delList: any[] = []
      if (!nodes) {
        nodes = treeFullData
      } else if (!XEUtils.isArray(nodes)) {
        nodes = [nodes]
      }
      if (!nodes.length) {
        return Promise.resolve({ node: null, nodes: [] })
      }

      // 如果是新增，则保存记录
      nodes.forEach((item: any) => {
        if (!$xeTree.isInsertByNode(item)) {
          const nodeid = $xeTree.getNodeId(item)
          removeNodeMaps.set(nodeid, item)
        }
      })

      // 从数据源中移除
      if (treeFullData === nodes) {
        nodes = delList = treeFullData.slice(0)
        internalData.treeFullData = []
      } else {
        nodes.forEach((item: any) => {
          const nodeid = $xeTree.getNodeId(item)
          const matchMapObj = XEUtils.findTree(treeFullData, (item) => nodeid === $xeTree.getNodeId(item), { children: mapChildrenField })
          if (matchMapObj) {
            const rItems = matchMapObj.items.splice(matchMapObj.index, 1)
            delList.push(rItems[0])
          }
          const matchObj = XEUtils.findTree(treeFullData, (item) => nodeid === $xeTree.getNodeId(item), { children: childrenField })
          if (matchObj) {
            const rItems = matchObj.items.splice(matchObj.index, 1)
            delList.push(rItems[0])
          }
        })
      }

      // 从新增中移除已删除的数据
      nodes.forEach((item: any) => {
        const nodeid = $xeTree.getNodeId(item)
        insertNodeMaps.delete(nodeid)
      })

      reactData.removeNodeFlag++
      reactData.insertNodeFlag++
      $xeTree.cacheNodeMap(false, false)
      $xeTree.handleData(true)
      $xeTree.updateAfterDataIndex()
      $xeTree.updateCheckboxStatus()
      if (reactData.scrollYLoad) {
        $xeTree.updateYSpace()
      }
      return $xeTree
        .$nextTick()
        .then(() => {
          return $xeTree.recalculate()
        })
        .then(() => {
          return { node: delList.length ? delList[delList.length - 1] : null, nodes: delList }
        })
    },
    getRemoveRecords() {
      const $xeTree = this
      const internalData = $xeTree.internalData

      const { removeNodeMaps } = internalData
      const removeRecords: any[] = []
      XEUtils.each(removeNodeMaps, (item) => {
        removeRecords.push(item)
      })
      return removeRecords
    },
    isRemoveByNode(node: any) {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { removeNodeMaps } = internalData
      const nodeid = $xeTree.getNodeId(node)
      return !!reactData.removeNodeFlag && !!removeNodeMaps.has(nodeid)
    },
    handleNodeMousedownEvent(evnt: MouseEvent, node: any) {
      const $xeTree = this
      const props = $xeTree
      const internalData = $xeTree.internalData

      const { drag } = props
      const { nodeMaps } = internalData
      const targetEl = evnt.currentTarget
      const dragConfig = $xeTree.computeDragOpts
      const { trigger, isCrossDrag, isPeerDrag, disabledMethod } = dragConfig
      const nodeid = $xeTree.getNodeId(node)
      const triggerTreeNode = getEventTargetNode(evnt, targetEl, 'vxe-tree--node-item-switcher').flag
      let isNodeDrag = false
      if (drag) {
        isNodeDrag = trigger === 'node'
      }
      if (!triggerTreeNode) {
        const params = { node, $tree: $xeTree }
        const itemRest = nodeMaps.get(nodeid)
        if (isNodeDrag && (isCrossDrag || isPeerDrag || (itemRest && !itemRest.level)) && !(disabledMethod && disabledMethod(params))) {
          $xeTree.handleNodeDragMousedownEvent(evnt, { node })
        }
      }
    },
    handleNodeClickEvent(evnt: MouseEvent, node: any) {
      const $xeTree = this
      const props = $xeTree
      const reactData = $xeTree.reactData

      const { showRadio, showCheckbox, trigger } = props
      const radioOpts = $xeTree.computeRadioOpts
      const checkboxOpts = $xeTree.computeCheckboxOpts
      const isNodeCurrent = $xeTree.computeIsNodeCurrent
      let triggerCurrent = false
      let triggerRadio = false
      let triggerCheckbox = false
      let triggerExpand = false
      if (isNodeCurrent) {
        triggerCurrent = true
        $xeTree.changeCurrentEvent(evnt, node)
      } else if (reactData.currentNode) {
        reactData.currentNode = null
      }
      if (trigger === 'node') {
        triggerExpand = true
        $xeTree.toggleExpandEvent(evnt, node)
      }
      if (showRadio && radioOpts.trigger === 'node') {
        triggerRadio = true
        $xeTree.changeRadioEvent(evnt, node)
      }
      if (showCheckbox && checkboxOpts.trigger === 'node') {
        triggerCheckbox = true
        $xeTree.changeCheckboxEvent(evnt, node)
      }
      $xeTree.dispatchEvent('node-click', { node, triggerCurrent, triggerRadio, triggerCheckbox, triggerExpand }, evnt)
    },
    handleNodeDblclickEvent(evnt: MouseEvent, node: any) {
      const $xeTree = this

      $xeTree.dispatchEvent('node-dblclick', { node }, evnt)
    },
    handleNodeMouseenterEvent(evnt: MouseEvent, node: any) {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const $tooltip = $xeTree.$refs.refTooltip as VxeTooltipInstance
      if (!$tooltip) {
        return
      }
      const { tooltipStore } = reactData
      const { tipTimeout } = internalData
      const nodeEl = evnt.currentTarget as HTMLDivElement
      const tooltipOpts = $xeTree.computeTooltipOpts
      const { showAll, contentMethod } = tooltipOpts
      if (tipTimeout) {
        clearTimeout(tipTimeout)
        internalData.tipTimeout = undefined
      }
      const titleEl = nodeEl.querySelector('.vxe-tree--node-item-title')
      const tipOverEl = nodeEl.querySelector('.vxe-tree--node-item-wrapper')
      if (!tipOverEl) {
        return
      }
      const cellText = XEUtils.toString(tipOverEl.textContent).trim()
      const isOver = tipOverEl.scrollWidth > tipOverEl.clientWidth
      let isShow = false
      let customContent: any = null
      let content = ''
      if (contentMethod) {
        customContent = contentMethod({ node, $event: evnt, $tree: $xeTree })
      }
      // 是否全部展示
      if (showAll) {
        // 如果为 null 默认显示
        if (XEUtils.eqNull(customContent)) {
          isShow = true
          content = cellText
        } else if (customContent !== '' && customContent !== false) {
          // 如果为 '' | false 则不显示
          isShow = true
          content = '' + customContent
        }
      } else {
        // 如果为 null 使用默认逻辑
        if (XEUtils.eqNull(customContent)) {
          isShow = isOver
          content = cellText
        } else if (customContent !== '' && customContent !== false) {
          // 如果为 '' | false 则不显示
          isShow = true
          content = '' + customContent
        } else {
          content = cellText
        }
      }
      if (isShow && content) {
        const tipContent = getText(content)
        tooltipStore.visible = true
        tooltipStore.node = node
        if ($tooltip.open) {
          $tooltip.open((isOver ? tipOverEl : titleEl) || tipOverEl, tipContent)
        }
      }
    },
    handleNodeMouseleaveEvent() {
      const $xeTree = this
      const internalData = $xeTree.internalData

      let $tooltip = $xeTree.$refs.refTooltip as VxeTooltipInstance
      const tooltipOpts = $xeTree.computeTooltipOpts
      if ($tooltip && $tooltip.setActived) {
        $tooltip.setActived(false)
      }
      if (tooltipOpts.enterable) {
        internalData.tipTimeout = setTimeout(() => {
          $tooltip = $xeTree.$refs.refTooltip as VxeTooltipInstance
          if ($tooltip && $tooltip.isActived && !$tooltip.isActived()) {
            $xeTree.closeTooltip()
          }
          internalData.tipTimeout = undefined
        }, tooltipOpts.leaveDelay)
      } else {
        $xeTree.closeTooltip()
      }
    },
    closeTooltip() {
      const $xeTree = this
      const reactData = $xeTree.reactData

      const { tooltipStore } = reactData
      if (tooltipStore.visible) {
        tooltipStore.visible = false
        tooltipStore.node = null
        const $tooltip = $xeTree.$refs.refTooltip as VxeTooltipInstance
        if ($tooltip) {
          $tooltip.close()
        }
      }
      return $xeTree.$nextTick()
    },
    getRecordset() {
      const $xeTree = this

      return {
        insertRecords: $xeTree.getInsertRecords(),
        removeRecords: $xeTree.getRemoveRecords()
      }
    },
    handleContextmenuEvent(evnt: MouseEvent, node: any) {
      const $xeTree = this
      const props = $xeTree
      const reactData = $xeTree.reactData

      const { menuConfig } = props
      const isNodeCurrent = $xeTree.computeIsNodeCurrent
      const menuOpts = $xeTree.computeMenuOpts
      if (menuConfig ? isEnableConf(menuOpts) : menuOpts.enabled) {
        const { options, visibleMethod } = menuOpts
        if (!visibleMethod || visibleMethod({ $tree: $xeTree, options, node })) {
          if (isNodeCurrent) {
            $xeTree.changeCurrentEvent(evnt, node)
          } else if (reactData.currentNode) {
            reactData.currentNode = null
          }
          if (VxeUI.contextMenu) {
            VxeUI.contextMenu.openByEvent(evnt, {
              options,
              events: {
                optionClick(eventParams) {
                  const { option } = eventParams
                  const gMenuOpts = menus.get(option.code)
                  const tmMethod = gMenuOpts ? gMenuOpts.treeMenuMethod : null
                  const params = {
                    menu: option,
                    node,
                    $event: evnt,
                    $tree: $xeTree,

                    /**
                     * @@deprecated
                     */
                    option
                  }
                  if (tmMethod) {
                    tmMethod(params, evnt)
                  }
                  $xeTree.dispatchEvent('menu-click', params, eventParams.$event)
                }
              }
            })
          }
        }
      }
      $xeTree.dispatchEvent('node-menu', { node }, evnt)
    },
    handleAsyncTreeExpandChilds(node: any, autoExpand: boolean) {
      const $xeTree = this
      const props = $xeTree
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const checkboxOpts = $xeTree.computeCheckboxOpts
      const { loadMethod } = props
      const { checkStrictly } = checkboxOpts
      return new Promise<void>((resolve) => {
        const { nodeMaps, treeExpandLazyLoadedMaps } = internalData
        const nodeid = $xeTree.getNodeId(node)
        const nodeItem = nodeMaps.get(nodeid)
        if (loadMethod) {
          treeExpandLazyLoadedMaps.add(nodeid)
          reactData.updateLazyLoadFlag++
          Promise.resolve(loadMethod({ $tree: $xeTree, node }))
            .then((childRecords: any) => {
              if (nodeItem) {
                nodeItem.treeLoaded = true
              }
              treeExpandLazyLoadedMaps.delete(nodeid)
              reactData.updateLazyLoadFlag++
              if (!XEUtils.isArray(childRecords)) {
                childRecords = []
              }
              if (childRecords) {
                return $xeTree.loadChildrenNode(node, childRecords).then((childNodes) => {
                  const { treeExpandedMaps } = internalData
                  if (autoExpand && childNodes.length) {
                    treeExpandedMaps.add(nodeid)
                  }
                  reactData.updateExpandedFlag++
                  // 如果当前节点已选中，则展开后子节点也被选中
                  if (!checkStrictly && $xeTree.isCheckedByCheckboxNodeId(nodeid)) {
                    $xeTree.handleCheckedCheckboxNode(childNodes, true)
                  }
                  $xeTree.dispatchEvent('load-success', { node, data: childRecords }, new Event('load-success'))
                  return $xeTree.$nextTick()
                })
              } else {
                $xeTree.dispatchEvent('load-success', { node, data: childRecords }, new Event('load-success'))
              }
            })
            .catch((e) => {
              if (nodeItem) {
                nodeItem.treeLoaded = false
              }
              treeExpandLazyLoadedMaps.delete(nodeid)
              reactData.updateLazyLoadFlag++
              $xeTree.dispatchEvent('load-error', { node, data: e }, new Event('load-error'))
            })
            .finally(() => {
              $xeTree.handleTreeToList()
              $xeTree.handleData()
              return resolve($xeTree.recalculate())
            })
        } else {
          if (nodeItem) {
            nodeItem.treeLoaded = true
          }
          resolve()
        }
      })
    },
    /**
     * 展开与收起树节点
     * @param nodeList
     * @param expanded
     * @returns
     */
    handleBaseTreeExpand(nodeList: any[], expanded: boolean) {
      const $xeTree = this
      const props = $xeTree
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { lazy, accordion, toggleMethod } = props
      const { treeExpandLazyLoadedMaps, treeExpandedMaps } = internalData
      const { nodeMaps } = internalData
      const childrenField = $xeTree.computeChildrenField
      const hasChildField = $xeTree.computeHasChildField
      const result: any[] = []
      let validNodes = toggleMethod ? nodeList.filter((node: any) => toggleMethod({ $tree: $xeTree, expanded, node })) : nodeList
      if (accordion) {
        validNodes = validNodes.length ? [validNodes[validNodes.length - 1]] : []
        // 同一级只能展开一个
        const nodeid = $xeTree.getNodeId(validNodes[0])
        const nodeItem = nodeMaps.get(nodeid)
        if (nodeItem) {
          nodeItem.items.forEach((item) => {
            const itemNodeId = $xeTree.getNodeId(item)
            treeExpandedMaps.delete(itemNodeId)
          })
        }
      }
      const expandNodes: any[] = []
      if (expanded) {
        validNodes.forEach((item) => {
          const itemNodeId = $xeTree.getNodeId(item)
          if (!treeExpandedMaps.has(itemNodeId)) {
            const nodeItem = nodeMaps.get(itemNodeId)
            const isLoad = lazy && nodeItem && item[hasChildField] && !nodeItem.treeLoaded && !treeExpandLazyLoadedMaps.has(itemNodeId)
            // 是否使用懒加载
            if (isLoad) {
              result.push($xeTree.handleAsyncTreeExpandChilds(item, true))
            } else {
              if (item[childrenField] && item[childrenField].length) {
                treeExpandedMaps.add(itemNodeId)
                expandNodes.push(item)
              }
            }
          }
        })
      } else {
        validNodes.forEach((item) => {
          const itemNodeId = $xeTree.getNodeId(item)
          if (treeExpandedMaps.delete(itemNodeId)) {
            expandNodes.push(item)
          }
        })
      }
      reactData.updateExpandedFlag++
      $xeTree.handleTreeToList()
      $xeTree.handleData()
      return Promise.all(result).then(() => $xeTree.recalculate())
    },
    /**
     * 虚拟树的展开与收起
     * @param nodes
     * @param expanded
     * @returns
     */
    handleVirtualTreeExpand(nodes: any[], expanded: boolean) {
      const $xeTree = this
      const reactData = $xeTree.reactData

      return $xeTree.handleBaseTreeExpand(nodes, expanded)
        .then(() => {
          $xeTree.handleTreeToList()
          $xeTree.handleData()
          reactData.updateExpandedFlag++
          $xeTree.updateAfterDataIndex()
          return $xeTree.$nextTick()
        })
        .then(() => {
          return $xeTree.recalculate()
        })
    },
    toggleExpandEvent(evnt: MouseEvent, node: any) {
      const $xeTree = this
      const props = $xeTree
      const internalData = $xeTree.internalData

      const { lazy } = props
      const { treeExpandedMaps, treeExpandLazyLoadedMaps } = internalData
      const nodeid = $xeTree.getNodeId(node)
      const expanded = !treeExpandedMaps.has(nodeid)
      evnt.stopPropagation()
      if (!lazy || !treeExpandLazyLoadedMaps.has(nodeid)) {
        $xeTree.setExpandNode(node, expanded)
      }
      $xeTree.dispatchEvent('node-expand', { node, expanded }, evnt)
    },
    updateCheckboxStatus() {
      const $xeTree = this
      const props = $xeTree
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { transform } = props
      const { selectCheckboxMaps, indeterminateNodeMaps, afterTreeList } = internalData
      const childrenField = $xeTree.computeChildrenField
      const mapChildrenField = $xeTree.computeMapChildrenField
      const checkboxOpts = $xeTree.computeCheckboxOpts
      const { checkStrictly, checkMethod } = checkboxOpts
      if (!checkStrictly) {
        const childNodeMaps: Record<string, number> = {}
        const childNodeList: any[][] = []
        XEUtils.eachTree(
          afterTreeList,
          (node) => {
            const nodeid = $xeTree.getNodeId(node)
            const childList = node[childrenField]
            if (childList && childList.length && !childNodeMaps[nodeid]) {
              childNodeMaps[nodeid] = 1
              childNodeList.unshift([node, nodeid, childList])
            }
          },
          { children: transform ? mapChildrenField : childrenField }
        )

        childNodeList.forEach((vals) => {
          const node: string = vals[0]
          const nodeid: string = vals[1]
          const childList: any[] = vals[2]
          let sLen = 0 // 已选
          let hLen = 0 // 半选
          let vLen = 0 // 有效子行
          const cLen = childList.length // 子行
          childList.forEach(
            checkMethod
              ? (item) => {
                  const childNodeid = $xeTree.getNodeId(item)
                  const isSelect = selectCheckboxMaps.has(childNodeid)
                  if (checkMethod({ $tree: $xeTree, node: item })) {
                    if (isSelect) {
                      sLen++
                    } else if (indeterminateNodeMaps.has(childNodeid)) {
                      hLen++
                    }
                    vLen++
                  } else {
                    if (isSelect) {
                      sLen++
                    } else if (indeterminateNodeMaps.has(childNodeid)) {
                      hLen++
                    }
                  }
                }
              : (item) => {
                  const childNodeid = $xeTree.getNodeId(item)
                  const isSelect = selectCheckboxMaps.get(childNodeid)
                  if (isSelect) {
                    sLen++
                  } else if (indeterminateNodeMaps.has(childNodeid)) {
                    hLen++
                  }
                  vLen++
                }
          )

          let isSelected = false
          if (cLen > 0) {
            if (vLen > 0) {
              isSelected = (sLen > 0 || hLen > 0) && sLen >= vLen
            } else {
              // 如果存在子项禁用
              if (sLen > 0 && sLen >= vLen) {
                isSelected = true
              } else if (selectCheckboxMaps.has(nodeid)) {
                isSelected = true
              } else {
                isSelected = false
              }
            }
          } else {
            // 如果无子项
            isSelected = selectCheckboxMaps.has(nodeid)
          }
          const halfSelect = !isSelected && (sLen > 0 || hLen > 0)

          if (isSelected) {
            selectCheckboxMaps.set(nodeid, node)
            indeterminateNodeMaps.delete(nodeid)
          } else {
            selectCheckboxMaps.delete(nodeid)
            if (halfSelect) {
              indeterminateNodeMaps.set(nodeid, node)
            } else {
              indeterminateNodeMaps.delete(nodeid)
            }
          }
        })
        reactData.updateCheckboxFlag++
      }
    },
    changeCheckboxEvent(evnt: MouseEvent, node: any) {
      const $xeTree = this
      const props = $xeTree
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      evnt.preventDefault()
      evnt.stopPropagation()
      const { transform } = props
      const { selectCheckboxMaps, nodeMaps } = internalData
      const childrenField = $xeTree.computeChildrenField
      const mapChildrenField = $xeTree.computeMapChildrenField
      const checkboxOpts = $xeTree.computeCheckboxOpts
      const { checkStrictly, checkMode, checkMethod } = checkboxOpts
      const nodeid = $xeTree.getNodeId(node)
      const childList: any[] = XEUtils.get(node, childrenField)
      const isExistChild = childList && childList.length > 0
      const nodeItem = nodeMaps.get(nodeid) || ({} as VxeTreeDefines.NodeCacheItem)
      const nLevel = nodeItem.level
      const isDisabled = checkMethod ? !checkMethod({ $tree: $xeTree, node }) : !handleVisibleOrCheckMode(checkMode, isExistChild, nLevel)
      if (isDisabled) {
        return
      }
      const isChecked = !selectCheckboxMaps.delete(nodeid)
      if (isChecked) {
        selectCheckboxMaps.set(nodeid, node)
      }
      if (!checkStrictly) {
        XEUtils.eachTree(
          XEUtils.get(node, transform ? mapChildrenField : childrenField),
          (childNode) => {
            const childNodeid = $xeTree.getNodeId(childNode)
            if (isChecked) {
              selectCheckboxMaps.set(childNodeid, childNode)
            } else {
              selectCheckboxMaps.delete(childNodeid)
            }
          },
          { children: transform ? mapChildrenField : childrenField }
        )
      }
      reactData.updateCheckboxFlag++
      $xeTree.updateCheckboxStatus()
      const vals: (string | number)[] = []
      selectCheckboxMaps.forEach((val, key) => {
        vals.push(deModelValue(key) as string)
      })
      const value = vals
      $xeTree.emitCheckboxMode(value)
      $xeTree.dispatchEvent('checkbox-change', { node, value, checked: isChecked }, evnt)
    },
    changeCurrentEvent(evnt: MouseEvent, node: any) {
      const $xeTree = this
      const reactData = $xeTree.reactData

      evnt.preventDefault()
      const nodeOpts = $xeTree.computeNodeOpts
      const { currentMethod, trigger } = nodeOpts
      const childrenField = $xeTree.computeChildrenField
      const childList: any[] = XEUtils.get(node, childrenField)
      const hasChild = childList && childList.length
      let isDisabled = !!currentMethod
      if (trigger === 'child') {
        if (hasChild) {
          return
        }
      } else if (trigger === 'parent') {
        if (!hasChild) {
          return
        }
      }
      if (currentMethod) {
        isDisabled = !currentMethod({ node })
      }
      if (isDisabled) {
        return
      }
      const isChecked = true
      reactData.currentNode = node
      $xeTree.dispatchEvent('current-change', { node, checked: isChecked }, evnt)
    },
    changeRadioEvent(evnt: MouseEvent, node: any) {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      evnt.preventDefault()
      evnt.stopPropagation()
      const { nodeMaps } = internalData
      const radioOpts = $xeTree.computeRadioOpts
      const childrenField = $xeTree.computeChildrenField
      const { checkMode, checkMethod } = radioOpts
      const nodeid = $xeTree.getNodeId(node)
      const childList: any[] = XEUtils.get(node, childrenField)
      const isExistChild = childList && childList.length > 0
      const nodeItem = nodeMaps.get(nodeid) || ({} as VxeTreeDefines.NodeCacheItem)
      const nLevel = nodeItem.level
      const isDisabled = checkMethod ? !checkMethod({ $tree: $xeTree, node }) : !handleVisibleOrCheckMode(checkMode, isExistChild, nLevel)
      if (isDisabled) {
        return
      }
      const isChecked = true
      const value = deModelValue(nodeid)
      reactData.selectRadioKey = nodeid
      $xeTree.emitRadioMode(value)
      $xeTree.dispatchEvent('radio-change', { node, value, checked: isChecked }, evnt)
    },
    reloadData(data: any[]) {
      const $xeTree = this

      return $xeTree.loadData(data || [])
    },
    clearCurrentNode() {
      const $xeTree = this
      const reactData = $xeTree.reactData

      reactData.currentNode = null
      return $xeTree.$nextTick()
    },
    getCurrentNodeId() {
      const $xeTree = this
      const reactData = $xeTree.reactData

      const { currentNode } = reactData
      if (currentNode) {
        return deModelValue($xeTree.getNodeId(currentNode))
      }
      return null
    },
    getCurrentNode() {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { currentNode } = reactData
      const { nodeMaps } = internalData
      if (currentNode) {
        const nodeid = $xeTree.getNodeId(currentNode)
        const nodeItem = nodeMaps.get(nodeid)
        if (nodeItem) {
          return nodeItem.item
        }
      }
      return null
    },
    setCurrentNodeId(nodeKey: string | number | null) {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { nodeMaps } = internalData
      const nodeid = enModelValue(nodeKey)
      const nodeItem = nodeMaps.get(nodeid)
      reactData.currentNode = nodeItem ? nodeItem.item : null
      return $xeTree.$nextTick()
    },
    setCurrentNode(node: any) {
      const $xeTree = this
      const reactData = $xeTree.reactData

      reactData.currentNode = node
      return $xeTree.$nextTick()
    },
    clearRadioNode() {
      const $xeTree = this
      const reactData = $xeTree.reactData

      reactData.selectRadioKey = null
      $xeTree.emitRadioMode(null)
      return $xeTree.$nextTick()
    },
    getRadioNodeId() {
      const $xeTree = this
      const reactData = $xeTree.reactData

      return reactData.selectRadioKey || null
    },
    getRadioNode() {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { selectRadioKey } = reactData
      const { nodeMaps } = internalData
      if (selectRadioKey) {
        const nodeItem = nodeMaps.get(selectRadioKey)
        if (nodeItem) {
          return nodeItem.item
        }
      }
      return null
    },
    setRadioNodeId(nodeKey: string | number | null) {
      const $xeTree = this
      const reactData = $xeTree.reactData

      reactData.selectRadioKey = enModelValue(nodeKey)
      $xeTree.emitRadioMode(nodeKey)
      return $xeTree.$nextTick()
    },
    getCheckboxNodeIds() {
      const $xeTree = this
      const internalData = $xeTree.internalData

      const { selectCheckboxMaps } = internalData
      const nodeKeys: any[] = []
      XEUtils.each(selectCheckboxMaps, (item, nodeId) => {
        nodeKeys.push(deModelValue(nodeId))
      })
      return nodeKeys
    },
    getCheckboxNodes() {
      const $xeTree = this

      return $xeTree.getCheckboxRecords()
    },
    getCheckboxRecords() {
      const $xeTree = this
      const internalData = $xeTree.internalData

      const { nodeMaps, selectCheckboxMaps } = internalData
      const list: any[] = []
      XEUtils.each(selectCheckboxMaps, (item, nodeid) => {
        const nodeItem = nodeMaps.get(nodeid)
        if (nodeItem) {
          list.push(nodeItem.item)
        }
      })
      return list
    },
    clearCheckboxNode() {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { indeterminateNodeMaps, selectCheckboxMaps } = internalData
      indeterminateNodeMaps.clear()
      selectCheckboxMaps.clear()
      reactData.updateCheckboxFlag++
      $xeTree.updateCheckboxStatus()
      $xeTree.emitCheckboxMode([])
      return $xeTree.$nextTick().then(() => {
        return { checkNodeKeys: [], checkNodes: [] }
      })
    },
    setAllCheckboxNode(checked: boolean) {
      const $xeTree = this
      const props = $xeTree
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { transform } = props
      const { afterTreeList, afterVisibleList, indeterminateNodeMaps, selectCheckboxMaps } = internalData
      const childrenField = $xeTree.computeChildrenField
      const mapChildrenField = $xeTree.computeMapChildrenField
      const checkKeys: string[] = []
      const checkNodes: any[] = []
      indeterminateNodeMaps.clear()
      selectCheckboxMaps.clear()
      if (checked) {
        XEUtils.eachTree(
          transform ? afterTreeList : afterVisibleList,
          (node) => {
            const nodeid = $xeTree.getNodeId(node)
            checkKeys.push(nodeid)
            checkNodes.push(node)
            selectCheckboxMaps.set(nodeid, true)
          },
          { children: transform ? mapChildrenField : childrenField }
        )
      }
      reactData.updateCheckboxFlag++
      $xeTree.updateCheckboxStatus()
      return $xeTree.$nextTick().then(() => {
        return { checkNodeKeys: checkKeys, checkNodes }
      })
    },
    clearExpandNode() {
      const $xeTree = this

      return $xeTree.clearAllExpandNode()
    },
    clearAllExpandNode() {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { scrollYLoad } = reactData
      const { nodeMaps, scrollYStore, treeExpandedMaps } = internalData
      XEUtils.each(nodeMaps, (nodeItem: VxeTreeDefines.NodeCacheItem) => {
        nodeItem.treeLoaded = false
      })
      treeExpandedMaps.clear()
      reactData.updateExpandedFlag++
      reactData.topSpaceHeight = 0
      scrollYStore.startIndex = 0
      scrollYStore.endIndex = 1
      $xeTree.handleTreeToList()
      $xeTree.handleData()
      return $xeTree.recalculate().then(() => {
        if (scrollYLoad) {
          $xeTree.loadYData()
        }
        return $xeTree.recalculate()
      })
    },
    setExpandByNodeId(nodeKeys: string | number | (string | number | null)[] | null, expanded: boolean) {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { nodeMaps } = internalData
      const nodes: any[] = []
      if (nodeKeys) {
        if (!XEUtils.isArray(nodeKeys)) {
          nodeKeys = [nodeKeys]
        }
        nodeKeys.forEach((nodeKey) => {
          const nodeid = enModelValue(nodeKey)
          const nodeItem = nodeMaps.get(nodeid)
          if (nodeItem) {
            nodes.push(nodeItem.item)
          }
        })
        reactData.updateExpandedFlag++
      }
      return $xeTree.setExpandNode(nodes, expanded)
    },
    getExpandNodeIds() {
      const $xeTree = this
      const internalData = $xeTree.internalData

      const { treeExpandedMaps } = internalData
      const nodeKeys: any[] = []
      XEUtils.each(treeExpandedMaps, (item, nodeId) => {
        nodeKeys.push(deModelValue(nodeId))
      })
      return nodeKeys
    },
    getExpandNodes() {
      const $xeTree = this
      const internalData = $xeTree.internalData

      const { nodeMaps, treeExpandedMaps } = internalData
      const list: any[] = []
      XEUtils.each(treeExpandedMaps, (item, nodeid) => {
        const nodeItem = nodeMaps.get(nodeid)
        if (nodeItem) {
          list.push(nodeItem.item)
        }
      })
      return list
    },
    setExpandNode(nodes: any, expanded: boolean) {
      const $xeTree = this
      const props = $xeTree

      const { transform } = props
      if (nodes) {
        if (!XEUtils.isArray(nodes)) {
          nodes = [nodes]
        }
        if (nodes.length) {
          // 如果为虚拟树
          if (transform) {
            return $xeTree.handleVirtualTreeExpand(nodes, expanded)
          } else {
            return $xeTree.handleBaseTreeExpand(nodes, expanded)
          }
        }
      }
      return $xeTree.recalculate()
    },
    toggleExpandByNodeId(nodeKeys: string | number | null | (string | number | null)[]) {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { treeExpandedMaps } = internalData
      if (nodeKeys) {
        if (!XEUtils.isArray(nodeKeys)) {
          nodeKeys = [nodeKeys]
        }
        nodeKeys.forEach((nodeKey) => {
          const nodeid = enModelValue(nodeKey)
          handleSetExpand(nodeid, !treeExpandedMaps.has(nodeid), treeExpandedMaps)
        })
        reactData.updateExpandedFlag++
      }
      $xeTree.handleTreeToList()
      $xeTree.handleData()
      return $xeTree.recalculate()
    },
    toggleExpandNode(nodes: any) {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { treeExpandedMaps } = internalData
      if (nodes) {
        if (!XEUtils.isArray(nodes)) {
          nodes = [nodes]
        }
        nodes.forEach((node: any) => {
          const nodeid = $xeTree.getNodeId(node)
          handleSetExpand(nodeid, !treeExpandedMaps.has(nodeid), treeExpandedMaps)
        })
        reactData.updateExpandedFlag++
      }
      $xeTree.handleTreeToList()
      $xeTree.handleData()
      return $xeTree.recalculate()
    },
    setAllExpandNode(expanded: boolean) {
      const $xeTree = this
      const props = $xeTree
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { transform } = props
      const { scrollYLoad } = reactData
      const { scrollYStore, treeExpandedMaps } = internalData
      const childrenField = $xeTree.computeChildrenField
      const mapChildrenField = $xeTree.computeMapChildrenField
      if (expanded) {
        XEUtils.eachTree(
          internalData.afterTreeList,
          (node) => {
            const childList: any[] = XEUtils.get(node, childrenField)
            const hasChild = childList && childList.length
            if (hasChild) {
              const nodeid = $xeTree.getNodeId(node)
              treeExpandedMaps.add(nodeid)
            }
          },
          { children: transform ? mapChildrenField : childrenField }
        )
      } else {
        treeExpandedMaps.clear()
      }
      reactData.updateExpandedFlag++
      reactData.topSpaceHeight = 0
      scrollYStore.startIndex = 0
      scrollYStore.endIndex = 1
      $xeTree.handleTreeToList()
      $xeTree.handleData()
      return $xeTree.recalculate().then(() => {
        if (scrollYLoad) {
          $xeTree.loadYData()
        }
        return $xeTree.recalculate()
      })
    },
    reloadExpandNode(node: any, autoExpand = true) {
      const $xeTree = this
      const props = $xeTree

      const { lazy } = props
      if (lazy) {
        $xeTree.clearExpandLoaded(node)
        return $xeTree.handleAsyncTreeExpandChilds(node, autoExpand).then(() => {
          return $xeTree.recalculate()
        })
      }
      return $xeTree.$nextTick()
    },
    clearExpandLoaded(node: any) {
      const $xeTree = this
      const props = $xeTree
      const internalData = $xeTree.internalData

      const { lazy } = props
      const { nodeMaps } = internalData
      if (lazy) {
        const nodeid = $xeTree.getNodeId(node)
        const nodeItem = nodeMaps.get(nodeid)
        if (nodeItem) {
          nodeItem.treeLoaded = false
        }
      }
      return $xeTree.recalculate()
    },
    /**
     * 用于树结构，给行数据加载子节点
     */
    loadChildrenNode(node: any, childRecords: any[]) {
      const $xeTree = this
      const props = $xeTree
      const internalData = $xeTree.internalData

      const { lazy, transform } = props
      const { nodeMaps } = internalData
      if (!lazy) {
        return Promise.resolve([])
      }
      const keyField = $xeTree.computeKeyField
      const parentField = $xeTree.computeParentField
      const childrenField = $xeTree.computeChildrenField
      const mapChildrenField = $xeTree.computeMapChildrenField
      const nodeid = $xeTree.getNodeId(node)
      const parentNodeItem = nodeMaps.get(nodeid)
      const parentLevel = parentNodeItem ? parentNodeItem.level : 0
      const parentNodes = parentNodeItem ? parentNodeItem.nodes : []
      return $xeTree.createNode(childRecords).then((nodeList) => {
        XEUtils.eachTree(nodeList, (childNode, index, items, path, parentItem, nodes) => {
          const itemNodeId = $xeTree.getNodeId(childNode)
          if (transform && !childNode[parentField]) {
            childNode[parentField] = node[keyField]
          }
          nodeMaps.set(itemNodeId, {
            item: childNode,
            index: -1,
            $index: -1,
            _index: -1,
            items,
            parent: parentItem || (parentNodeItem ? parentNodeItem.item : null),
            nodes: parentNodes.concat(nodes),
            level: parentLevel + nodes.length,
            treeIndex: -1,
            lineCount: 0,
            treeLoaded: false,
            linesMask: 0
          })
        },
        { children: childrenField }
        )
        node[childrenField] = nodeList
        if (transform) {
          node[mapChildrenField] = nodeList
        }
        $xeTree.updateAfterDataIndex()
        return nodeList
      })
    },
    findNodeIndexOf(list: any, node: any) {
      const $xeTree = this

      return node ? XEUtils.findIndexOf(list, (item) => $xeTree.eqNode(item, node)) : -1
    },
    eqNode(node1: any, node2: any) {
      const $xeTree = this

      if (node1 && node2) {
        if (node1 === node2) {
          return true
        }
        return $xeTree.getNodeId(node1) === $xeTree.getNodeId(node2)
      }
      return false
    },
    handleCrossTreeNodeDragCancelEvent() {
      const $xeTree = this

      clearNodeDragData($xeTree)
      clearCrossTreeDragStatus($xeTree)
    },
    /**
     * 处理跨树拖拽完成
     */
    handleCrossTreeNodeDragFinishEvent(evnt: DragEvent) {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData
      const crossTreeDragNodeInfo = getCrossTreeDragNodeInfo($xeTree)

      const { treeList } = reactData
      const { nodeMaps } = internalData
      const dragOpts = $xeTree.computeDragOpts
      const { animation, isCrossTreeDrag } = dragOpts
      const mapChildrenField = $xeTree.computeMapChildrenField
      const el = $xeTree.$refs.refElem as HTMLDivElement
      if (!el) {
        return
      }
      if (isCrossTreeDrag && crossTreeDragNodeObj && crossTreeDragNodeInfo) {
        const { node: dragNode } = crossTreeDragNodeInfo
        if (dragNode) {
          const dragNodeid = $xeTree.getNodeId(dragNode)
          const dragNodeRest = nodeMaps.get(dragNodeid)
          let dragNodeHeight = 0
          let rsIndex = -1
          if (dragNodeRest) {
            if (animation) {
              const oldItemEl = el.querySelector<HTMLElement>(`.vxe-tree--node-wrapper[nodeid="${dragNodeid}"]`)
              const targetItemEl = oldItemEl
              if (targetItemEl) {
                dragNodeHeight = targetItemEl.offsetHeight
              }
            }
            rsIndex = dragNodeRest.$index
          }
          const dragRangeList = rsIndex > -1 && rsIndex < treeList.length - 1 ? treeList.slice(rsIndex + 1) : []
          const dragList = XEUtils.toTreeArray([dragNode], {
            updated: true,
            children: mapChildrenField
          })
          $xeTree.remove(dragList).then(() => {
            if (animation && dragNodeHeight && dragRangeList.length) {
              const wrapperEl = el
              const dtClss: string[] = []
              dragRangeList.forEach((item) => {
                const nodeid = $xeTree.getNodeId(item)
                dtClss.push(`.vxe-tree--node-wrapper[nodeid="${nodeid}"]`)
              })
              const dtTrList = wrapperEl.querySelectorAll<HTMLElement>(dtClss.join(','))
              moveRowAnimateToTb(dtTrList, dragNodeHeight)
            }
          })
          $xeTree.dispatchEvent(
            'node-remove-dragend',
            {
              node: dragNode
            },
            evnt
          )
          handleNodeDragEndClearStatus($xeTree)
        }
      }
    },
    /**
     * 处理跨树拖至新的空树
     */
    handleCrossTreeNodeDragoverEmptyEvent(evnt: DragEvent) {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { treeList } = reactData
      const dragOpts = $xeTree.computeDragOpts
      const { isCrossTreeDrag } = dragOpts
      if (isCrossTreeDrag && crossTreeDragNodeObj && !treeList.length) {
        const { $oldTree, $newTree } = crossTreeDragNodeObj
        if ($oldTree) {
          const oldTreeReactData = $oldTree as unknown as TreeReactData
          if ($oldTree.xID !== $xeTree.xID) {
            if ($newTree && $newTree.xID !== $xeTree.xID) {
              $newTree.hideCrossTreeNodeDropClearStatus()
            }
            evnt.preventDefault()
            $oldTree.hideCrossTreeNodeDropClearStatus()
            crossTreeDragNodeObj.$newTree = $xeTree
            internalData.prevDragNode = null
            reactData.dragTipText = oldTreeReactData.dragTipText
            showDropTip($xeTree, evnt, evnt.currentTarget as HTMLDivElement, true, '')
          }
        }
      }
    },
    /**
     * 处理跨树拖插入
     */
    handleCrossTreeNodeDragInsertEvent(evnt: DragEvent) {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData
      const crossTreeDragNodeInfo = getCrossTreeDragNodeInfo($xeTree)

      const { prevDragNode, prevDragPos, prevDragToChild } = internalData
      const dragOpts = $xeTree.computeDragOpts
      const { animation, isSelfToChildDrag, isCrossTreeDrag, dragEndMethod, dragToChildMethod } = dragOpts
      const parentField = $xeTree.computeParentField
      const mapChildrenField = $xeTree.computeMapChildrenField
      const childrenField = $xeTree.computeChildrenField
      // 跨表拖拽
      if (isCrossTreeDrag && crossTreeDragNodeObj && crossTreeDragNodeInfo) {
        const { node: oldNode } = crossTreeDragNodeInfo
        const { $oldTree } = crossTreeDragNodeObj
        const el = $xeTree.$refs.refElem as HTMLDivElement
        if (!el) {
          return
        }
        if ($oldTree && oldNode) {
          const dragNode = oldNode
          let dragOffsetIndex = -1
          if (prevDragNode) {
            dragOffsetIndex = prevDragPos === 'bottom' ? 1 : 0
          }
          const dragParams = {
            oldNode: dragNode,
            newNode: prevDragNode,
            dragNode,
            dragPos: prevDragPos as 'top' | 'bottom',
            dragToChild: !!prevDragToChild,
            offsetIndex: dragOffsetIndex as 0 | 1
          }
          const isDragToChildFlag = isSelfToChildDrag && dragToChildMethod ? dragToChildMethod(dragParams) : prevDragToChild
          const errRest = {
            status: false
          }
          Promise.resolve(dragEndMethod ? dragEndMethod(dragParams) : true).then((status) => {
            if (!status) {
              if ($oldTree) {
                if ($oldTree.xID !== $xeTree.xID) {
                  $oldTree.handleCrossTreeNodeDragCancelEvent(evnt)
                }
              }
              handleNodeDragEndClearStatus($xeTree)
              return errRest
            }
            let insertRest: Promise<any> = Promise.resolve()
            const dragList = XEUtils.toTreeArray([dragNode], {
              updated: true,
              children: mapChildrenField
            })
            $oldTree.handleCrossTreeNodeDragFinishEvent(evnt)
            if (prevDragNode) {
              dragNode[parentField] = prevDragNode[parentField]
            } else {
              dragNode[parentField] = null
            }
            dragList.forEach((item) => {
              item[childrenField] = undefined
              item[mapChildrenField] = undefined
            })
            if (prevDragNode) {
              if (prevDragPos === 'bottom') {
                insertRest = $xeTree.insertNextAt(dragList, prevDragNode)
              } else {
                insertRest = $xeTree.insertAt(dragList, prevDragNode)
              }
            } else {
              insertRest = $xeTree.insert(dragList)
            }
            $xeTree.dispatchEvent(
              'node-insert-dragend',
              {
                oldNode,
                newNode: prevDragNode,
                dragNode,
                dragPos: prevDragPos as any,
                dragToChild: isDragToChildFlag,
                offsetIndex: dragOffsetIndex
              },
              evnt
            )
            clearNodeDragData($xeTree)

            insertRest.then(() => {
              const { treeList } = reactData
              const { nodeMaps } = internalData
              const oldNodeid = $xeTree.getNodeId(dragNode)
              const oldNodeRest = nodeMaps.get(oldNodeid)
              let dragNodeHeight = 0
              let rsIndex = -1
              if (oldNodeRest) {
                if (animation) {
                  const oldItemEl = el.querySelector<HTMLElement>(`.vxe-tree--node-wrapper[nodeid="${oldNodeid}"]`)
                  const targetItemEl = oldItemEl
                  if (targetItemEl) {
                    dragNodeHeight = targetItemEl.offsetHeight
                  }
                }
                rsIndex = oldNodeRest.$index
              }
              const dragRangeList = rsIndex > -1 ? treeList.slice(rsIndex) : []
              if (animation && dragNodeHeight && dragRangeList.length) {
                const wrapperEl = el
                const dtClss: string[] = []
                dragRangeList.forEach((item) => {
                  const nodeid = $xeTree.getNodeId(item)
                  dtClss.push(`.vxe-tree--node-wrapper[nodeid="${nodeid}"]`)
                })
                const dtTrList = wrapperEl.querySelectorAll<HTMLElement>(dtClss.join(','))
                moveRowAnimateToTb(dtTrList, -dragNodeHeight)
              }
            })
          })
        }
      }
    },
    hideCrossTreeNodeDropClearStatus() {
      const $xeTree = this

      hideDropTip($xeTree)
    },
    getCheckboxIndeterminateNodes() {
      const $xeTree = this
      const internalData = $xeTree.internalData

      const { nodeMaps, indeterminateNodeMaps } = internalData
      const list: any[] = []
      XEUtils.each(indeterminateNodeMaps, (item, nodeid) => {
        const nodeItem = nodeMaps.get(nodeid)
        if (nodeItem) {
          list.push(nodeItem.item)
        }
      })
      return list
    },
    handleNodeDragMousedownEvent(evnt: MouseEvent, params: { node: any }) {
      const $xeTree = this
      const reactData = $xeTree.reactData
      const crossTreeDragNodeInfo = getCrossTreeDragNodeInfo($xeTree)

      evnt.stopPropagation()
      const { node } = params
      const dragConfig = $xeTree.computeDragOpts
      const { isCrossTreeDrag, trigger, dragStartMethod } = dragConfig
      const dragEl = evnt.currentTarget as HTMLElement
      const itemEl = trigger === 'node' ? dragEl : ((dragEl.parentElement as HTMLElement).parentElement as HTMLElement)
      clearNodeDropOrigin($xeTree)
      if (dragStartMethod && !dragStartMethod(params)) {
        itemEl.draggable = false
        reactData.dragNode = null
        hideDropTip($xeTree)
        return
      }
      if (isCrossTreeDrag) {
        crossTreeDragNodeInfo.node = node
        crossTreeDragNodeObj = { $oldTree: $xeTree, $newTree: null }
      }
      reactData.dragNode = node
      reactData.isCrossDragNode = false
      itemEl.draggable = true
      updateNodeDropOrigin($xeTree, node)
      updateNodeDropTipContent($xeTree, itemEl)
      $xeTree.dispatchEvent('node-dragstart', params, evnt)
    },
    handleNodeDragMouseupEvent() {
      const $xeTree = this

      clearDragStatus($xeTree)
    },
    handleNodeDragDragstartEvent(evnt: DragEvent) {
      if (evnt.dataTransfer) {
        evnt.dataTransfer.setDragImage(getTpImg(), 0, 0)
      }
    },
    handleNodeDragDragendEvent(evnt: DragEvent) {
      const $xeTree = this
      const props = $xeTree
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { lazy } = props
      const { dragNode } = reactData
      const { nodeMaps, prevDragNode, prevDragPos, prevDragToChild } = internalData
      const childrenField = $xeTree.computeChildrenField
      const hasChildField = $xeTree.computeHasChildField
      const dragConfig = $xeTree.computeDragOpts
      const { isCrossDrag, isCrossTreeDrag, isAutoExpandToChild, isAutoLazyLoadToChild } = dragConfig
      // 跨树拖拽
      if (isCrossTreeDrag && crossTreeDragNodeObj) {
        const { $newTree } = crossTreeDragNodeObj
        if ($newTree && $newTree.xID !== $xeTree.xID) {
          if (isCrossDrag) {
            $newTree.handleCrossTreeNodeDragInsertEvent(evnt)
          }
          return
        }
      }

      if (prevDragToChild) {
        // 懒加载
        const newNodeid = $xeTree.getNodeId(prevDragNode)
        const nodeRest = nodeMaps.get(newNodeid)
        if (!nodeRest) {
          handleNodeDragEndClearStatus($xeTree)
          return
        }
        const hasLazyChilds = prevDragNode[hasChildField]
        const rowChilds = prevDragNode[childrenField]
        // 如果懒加载节点未被加载
        if (isAutoExpandToChild) {
          // 判断目标节点是否有树子级
          if ((lazy && hasLazyChilds) || (rowChilds && rowChilds.length)) {
            hideDropTip($xeTree)
            $xeTree.setExpandNode(prevDragNode, true).then(() => {
              handleNodeDragSwapEvent($xeTree, evnt, dragNode, prevDragNode, prevDragPos, prevDragToChild)
            })
            return
          }
          handleNodeDragSwapEvent($xeTree, evnt, dragNode, prevDragNode, prevDragPos, prevDragToChild).then(() => {
            if (!$xeTree.isExpandByNode(prevDragNode)) {
              $xeTree.setExpandNode(prevDragNode, true)
            }
          })
          return
        }
        // 如果是懒加载节点。只加载不自动展开
        if (lazy && hasLazyChilds && isAutoLazyLoadToChild) {
          if (rowChilds && rowChilds.length) {
            handleNodeDragSwapEvent($xeTree, evnt, dragNode, prevDragNode, prevDragPos, prevDragToChild)
            return
          }
          hideDropTip($xeTree)
          $xeTree.reloadExpandNode(prevDragNode, false).then(() => {
            handleNodeDragSwapEvent($xeTree, evnt, dragNode, prevDragNode, prevDragPos, prevDragToChild)
          })
          return
        }
        // 懒加载的行默认需要先展开过后才允许拖拽，除非启用 isAutoExpandToChild | isAutoLazyLoadToChild
        if (hasLazyChilds && !nodeRest.treeLoaded) {
          handleNodeDragEndClearStatus($xeTree)
          return
        }
      }
      handleNodeDragSwapEvent($xeTree, evnt, dragNode, prevDragNode, prevDragPos, prevDragToChild)
    },
    handleNodeDragDragoverEvent(evnt: DragEvent) {
      const $xeTree = this
      const props = $xeTree
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { lazy, transform } = props
      const { dragNode } = reactData
      const { nodeMaps } = internalData
      const dragConfig = $xeTree.computeDragOpts
      const parentField = $xeTree.computeParentField
      const hasChildField = $xeTree.computeHasChildField
      const { isCrossTreeDrag, isCrossDrag, isPeerDrag, isToChildDrag, isAutoExpandToChild, isAutoLazyLoadToChild } = dragConfig
      if (!dragNode && !isCrossDrag) {
        evnt.preventDefault()
      }
      const isControlKey = hasControlKey(evnt)
      const itemEl = evnt.currentTarget as HTMLElement
      const nodeid = itemEl.getAttribute('nodeid') || ''
      const nodeItem = nodeMaps.get(nodeid)
      if (nodeItem) {
        evnt.preventDefault()
        const node = nodeItem.item
        const offsetY = evnt.clientY - itemEl.getBoundingClientRect().y
        const dragPos = offsetY < itemEl.clientHeight / 2 ? 'top' : 'bottom'
        internalData.prevDragToChild = !!(transform && isCrossDrag && isToChildDrag && isControlKey)
        internalData.prevDragNode = node
        internalData.prevDragPos = dragPos
        // 跨树拖拽
        if (isCrossTreeDrag && isCrossDrag && crossTreeDragNodeObj) {
          const { $oldTree, $newTree } = crossTreeDragNodeObj
          if ($oldTree) {
            const oldTreeReactData = $oldTree.reactData
            if ($oldTree.xID === $xeTree.xID) {
              if ($newTree) {
                $newTree.hideCrossTreeNodeDropClearStatus()
              }
              reactData.isCrossDragNode = false
              oldTreeReactData.isCrossDragNode = false
              crossTreeDragNodeObj.$newTree = null
            } else if (isCrossDrag) {
              if ($newTree && $newTree.xID !== $xeTree.xID) {
                $newTree.hideCrossTreeNodeDropClearStatus()
              }
              $oldTree.hideCrossTreeNodeDropClearStatus()
              oldTreeReactData.isCrossDragNode = true
              reactData.dragTipText = oldTreeReactData.dragTipText
              crossTreeDragNodeObj.$newTree = $xeTree
              showDropTip($xeTree, evnt, itemEl, true, dragPos)
              return
            }
          }
        }
        if ((dragNode && $xeTree.getNodeId(dragNode) === nodeid) || (isControlKey && lazy && node[hasChildField] && nodeItem && !nodeItem.treeLoaded && !isAutoLazyLoadToChild && !isAutoExpandToChild) || (!isCrossDrag && transform && (isPeerDrag ? dragNode[parentField] !== node[parentField] : nodeItem.level))) {
          showDropTip($xeTree, evnt, itemEl, false, dragPos)
          return
        }
        showDropTip($xeTree, evnt, itemEl, true, dragPos)
        $xeTree.dispatchEvent(
          'node-dragover',
          {
            oldRNode: dragNode,
            targetNode: node,
            dragPos
          },
          evnt
        )
      }
    },
    // 滚动条
    bindScrollbarResize() {
      const $xeTree = this
      const internalData = $xeTree.internalData

      const isVScrollbar = $xeTree.computeIsVScrollbar
      const { scrollObserver } = internalData
      if (isVScrollbar) {
        if (!scrollObserver) {
          const el = $xeTree.$refs.refElem as HTMLDivElement
          const viewSpaceEl = $xeTree.$refs.refVirtualSpaceElem as HTMLDivElement
          const viewInnerEl = $xeTree.$refs.refVirtualBody as HTMLDivElement
          const scrollObserver = globalResize.create(() => {
            $xeTree.reScrollFlag++
          })
          if (el) {
            scrollObserver.observe(el)
          }
          if (viewSpaceEl) {
            scrollObserver.observe(viewSpaceEl)
          }
          if (viewInnerEl) {
            scrollObserver.observe(viewInnerEl)
          }
          internalData.scrollObserver = scrollObserver
        }
      }
    },

    //
    // Render
    //
    renderDragIcon(h: CreateElement, node: any, nodeid: string) {
      const $xeTree = this
      const props = $xeTree
      const internalData = $xeTree.internalData

      const { drag, transform } = props
      const { nodeMaps } = internalData
      const dragOpts = $xeTree.computeDragOpts
      const { showIcon, isPeerDrag, isCrossDrag, visibleMethod } = dragOpts
      const params = { node, $tree: $xeTree }
      if (drag && showIcon && transform && (!visibleMethod || visibleMethod(params))) {
        const nodeItem = nodeMaps.get(nodeid)
        if (nodeItem && (isPeerDrag || isCrossDrag || !nodeItem.level)) {
          const dragConfig = $xeTree.computeDragOpts
          const { icon, trigger, disabledMethod } = dragConfig
          const isDisabled = disabledMethod && disabledMethod(params)
          const ons: {
            mousedown?: any
            mouseup?: any
          } = {}
          if (trigger !== 'node') {
            ons.mousedown = (evnt: MouseEvent) => {
              if (!isDisabled) {
                $xeTree.handleNodeDragMousedownEvent(evnt, params)
              }
            }
            ons.mouseup = $xeTree.handleNodeDragMouseupEvent
          }
          return h(
            'div',
            {
              class: [
                'vxe-tree--drag-handle',
                {
                  'is--disabled': isDisabled
                }
              ],
              on: ons
            },
            [
              h('i', {
                class: icon || getIcon().TREE_DRAG
              })
            ]
          )
        }
      }
      return renderEmptyElement($xeTree)
    },
    renderRadio(h: CreateElement, node: any, nodeid: string, isExistChild: boolean, nLevel: number, isDisabled: boolean, isChecked: boolean) {
      const $xeTree = this
      const props = $xeTree

      const { showRadio } = props
      const radioOpts = $xeTree.computeRadioOpts
      const { showIcon, visibleMode, visibleMethod } = radioOpts
      const isVisible = visibleMethod ? visibleMethod({ $tree: $xeTree, node }) : handleVisibleOrCheckMode(visibleMode, isExistChild, nLevel)
      if (showRadio && showIcon && isVisible) {
        return h(
          'div',
          {
            class: [
              'vxe-tree--radio-option',
              {
                'is--checked': isChecked,
                'is--disabled': isDisabled
              }
            ],
            on: {
              click: (evnt: MouseEvent) => {
                if (!isDisabled) {
                  $xeTree.changeRadioEvent(evnt, node)
                }
              }
            }
          },
          [
            h('span', {
              class: ['vxe-radio--icon', isChecked ? getIcon().RADIO_CHECKED : isDisabled ? getIcon().RADIO_DISABLED_UNCHECKED : getIcon().RADIO_UNCHECKED]
            })
          ]
        )
      }
      return renderEmptyElement($xeTree)
    },
    renderCheckbox(h: CreateElement, node: any, nodeid: string, isExistChild: boolean, nLevel: number, isDisabled: boolean, isChecked: boolean, isIndeterminate: boolean) {
      const $xeTree = this
      const props = $xeTree

      const { showCheckbox } = props
      const checkboxOpts = $xeTree.computeCheckboxOpts
      const { showIcon, visibleMode, visibleMethod } = checkboxOpts
      const isVisible = visibleMethod ? visibleMethod({ $tree: $xeTree, node }) : handleVisibleOrCheckMode(visibleMode, isExistChild, nLevel)
      if (showCheckbox && showIcon && isVisible) {
        return h(
          'div',
          {
            class: [
              'vxe-tree--checkbox-option',
              {
                'is--checked': isChecked,
                'is--indeterminate': isIndeterminate,
                'is--disabled': isDisabled
              }
            ],
            on: {
              click: (evnt: MouseEvent) => {
                if (!isDisabled) {
                  $xeTree.changeCheckboxEvent(evnt, node)
                }
              }
            }
          },
          [
            h('span', {
              class: ['vxe-checkbox--icon', isIndeterminate ? getIcon().CHECKBOX_INDETERMINATE : isChecked ? getIcon().CHECKBOX_CHECKED : isDisabled ? getIcon().CHECKBOX_DISABLED_UNCHECKED : getIcon().CHECKBOX_UNCHECKED]
            })
          ]
        )
      }
      return renderEmptyElement($xeTree)
    },
    renderLine(h: CreateElement, nodeItem: VxeTreeDefines.NodeCacheItem) {
      const $xeTree = this

      const treeLines = nodeItem.treeLines
      const lineVNs: VNode[] = []
      if (treeLines) {
        const lineOpts = $xeTree.computeLineOpts
        const { lineType } = lineOpts
        treeLines.forEach((item, i) => {
          lineVNs.push(
            h('span', {
              key: 'le' + i,
              class: ['vxe-tree--node-line', `type--${lineType || 'solid'}`, item.type],
              style: item.style
            })
          )
        })
      }
      return lineVNs
    },
    renderNode(h: CreateElement, node: any, nodeid: string) {
      const $xeTree = this
      const props = $xeTree
      const slots = $xeTree.$scopedSlots
      const reactData = $xeTree.reactData
      const internalData = $xeTree.internalData

      const { lazy, drag, transform, showRadio, showCheckbox, showLine, visibleMethod, iconOpen, iconClose, iconLoaded, showIcon } = props
      const { currentNode, selectRadioKey, updateExpandedFlag, updateLazyLoadFlag } = reactData
      const { nodeMaps, treeExpandedMaps, treeExpandLazyLoadedMaps } = internalData
      const tooltipOpts = $xeTree.computeTooltipOpts
      const { mode: tipMode } = tooltipOpts
      const radioOpts = $xeTree.computeRadioOpts
      const checkboxOpts = $xeTree.computeCheckboxOpts
      const childrenField = $xeTree.computeChildrenField
      const titleField = $xeTree.computeTitleField
      const hasChildField = $xeTree.computeHasChildField
      const childList: any[] = XEUtils.get(node, childrenField)
      const isExistChild = childList && childList.length > 0
      const iconSlot = slots.icon
      const titleSlot = slots.title
      const extraSlot = slots.extra
      const isExpand = updateExpandedFlag && treeExpandedMaps.has(nodeid)
      const nodeItem = nodeMaps.get(nodeid) || ({} as VxeTreeDefines.NodeCacheItem)
      const nodeTitle = getText(XEUtils.get(node, titleField))
      const nLevel = nodeItem.level

      let isRadioChecked = false
      let isRadioDisabled = false
      if (showRadio) {
        isRadioChecked = nodeid === String(selectRadioKey)
        isRadioDisabled = radioOpts.checkMethod ? !radioOpts.checkMethod({ $tree: $xeTree, node }) : !handleVisibleOrCheckMode(radioOpts.checkMode, isExistChild, nLevel)
      }

      let isCheckboxChecked = false
      let isCheckboxIndeterminate = false
      let isCheckboxDisabled = false
      if (showCheckbox) {
        isCheckboxChecked = $xeTree.isCheckedByCheckboxNodeId(nodeid)
        isCheckboxIndeterminate = $xeTree.isIndeterminateByCheckboxNodeid(nodeid)
        isCheckboxDisabled = checkboxOpts.checkMethod ? !checkboxOpts.checkMethod({ $tree: $xeTree, node }) : !handleVisibleOrCheckMode(checkboxOpts.checkMode, isExistChild, nLevel)
      }

      let hasLazyChilds = false
      let isLazyLoading = false
      let isLazyLoaded = false
      if (lazy) {
        isLazyLoading = !!(updateLazyLoadFlag && treeExpandLazyLoadedMaps.has(nodeid))
        hasLazyChilds = node[hasChildField]
        isLazyLoaded = !!nodeItem.treeLoaded
      }
      const nParams = { node, isExpand, $tree: $xeTree }

      const itemOns: {
        mousedown: (evnt: MouseEvent) => void
        mouseup: (evnt: MouseEvent) => void
        click: (evnt: MouseEvent) => void
        dblclick: (evnt: MouseEvent) => void
        mouseenter?: (evnt: MouseEvent) => void
        mouseleave?: (evnt: MouseEvent) => void
        dragstart?: (evnt: DragEvent) => void
        dragend?: (evnt: DragEvent) => void
        dragover?: (evnt: DragEvent) => void
        contextmenu?: (evnt: MouseEvent) => void
      } = {
        mousedown(evnt) {
          $xeTree.handleNodeMousedownEvent(evnt, node)
        },
        mouseup: $xeTree.handleNodeDragMouseupEvent,
        click(evnt) {
          $xeTree.handleNodeClickEvent(evnt, node)
        },
        dblclick(evnt) {
          $xeTree.handleNodeDblclickEvent(evnt, node)
        },
        contextmenu(evnt) {
          $xeTree.handleContextmenuEvent(evnt, node)
        }
      }
      if (tipMode === 'tooltip') {
        itemOns.mouseenter = (evnt) => {
          $xeTree.handleNodeMouseenterEvent(evnt, node)
        }
        itemOns.mouseleave = $xeTree.handleNodeMouseleaveEvent
      }
      // 拖拽行事件
      if (drag && transform) {
        itemOns.dragstart = $xeTree.handleNodeDragDragstartEvent
        itemOns.dragend = $xeTree.handleNodeDragDragendEvent
        itemOns.dragover = $xeTree.handleNodeDragDragoverEvent
      }
      return h(
        'div',
        {
          key: nodeid,
          class: ['vxe-tree--node-wrapper', `node--level-${nLevel}`],
          attrs: {
            nodeid,
            title: tipMode === 'title' ? nodeTitle : ''
          },
          on: itemOns
        },
        [
          h(
            'div',
            {
              class: [
                'vxe-tree--node-item',
                {
                  'is--current': currentNode && nodeid === $xeTree.getNodeId(currentNode),
                  'is-radio--disabled': isRadioDisabled,
                  'is-radio--checked': isRadioChecked,
                  'is-checkbox--disabled': isCheckboxDisabled,
                  'is-checkbox--checked': isCheckboxChecked,
                  'is-checkbox--indeterminate': isCheckboxIndeterminate
                }
              ]
            },
            [
              showLine
                ? h('div', {
                  class: 'vxe-tree--node-line-wrapper'
                }, $xeTree.renderLine(h, nodeItem))
                : renderEmptyElement($xeTree),
              h(
                'div',
                {
                  class: 'vxe-tree--node-item-switcher'
                },
                showIcon && (lazy ? (isLazyLoaded ? isExistChild : isExistChild || hasLazyChilds) : isExistChild) && (!visibleMethod || visibleMethod(nParams))
                  ? [
                      h(
                        'div',
                        {
                          class: 'vxe-tree--node-item-icon',
                          on: {
                            click(evnt: MouseEvent) {
                              $xeTree.toggleExpandEvent(evnt, node)
                            }
                          }
                        },
                        iconSlot
                          ? getSlotVNs(iconSlot(nParams))
                          : [
                              h('i', {
                                class: isLazyLoading ? iconLoaded || getIcon().TREE_NODE_LOADED : isExpand ? iconOpen || getIcon().TREE_NODE_OPEN : iconClose || getIcon().TREE_NODE_CLOSE
                              })
                            ]
                      )
                    ]
                  : []
              ),
              $xeTree.renderRadio(h, node, nodeid, isExistChild, nLevel, isRadioDisabled, isRadioChecked),
              $xeTree.renderCheckbox(h, node, nodeid, isExistChild, nLevel, isCheckboxDisabled, isCheckboxChecked, isCheckboxIndeterminate),
              $xeTree.renderDragIcon(h, node, nodeid),
              h(
                'div',
                {
                  class: 'vxe-tree--node-item-inner'
                },
                [
                  h(
                    'div',
                    {
                      class: 'vxe-tree--node-item-wrapper'
                    },
                    [
                      h(
                        'span',
                        {
                          class: 'vxe-tree--node-item-title'
                        },
                        titleSlot ? getSlotVNs(titleSlot(nParams)) : nodeTitle
                      )
                    ]
                  ),
                  extraSlot
                    ? h(
                      'div',
                      {
                        class: 'vxe-tree--node-item-extra'
                      },
                      getSlotVNs(extraSlot(nParams))
                    )
                    : renderEmptyElement($xeTree)
                ]
              )
            ]
          )
        ]
      )
    },
    renderList(h: CreateElement, treeList: any[]) {
      const $xeTree = this
      const props = $xeTree
      const slots = $xeTree.$scopedSlots
      const internalData = $xeTree.internalData

      const { loading, transform, emptyText } = props
      const { treeExpandedMaps } = internalData
      const childrenField = $xeTree.computeChildrenField
      const emptySlot = slots.empty
      if (!loading && !treeList.length) {
        return [
          h(
            'div',
            {
              class: 'vxe-tree--empty-placeholder'
            },
            emptySlot
              ? emptySlot({})
              : [
                  h(
                    'div',
                    {
                      class: 'vxe-tree--empty-placeholder-content'
                    },
                    getText(emptyText || getI18n('vxe.tree.searchEmpty'))
                  )
                ]
          )
        ]
      }
      const nodeVNs: VNode[] = []
      treeList.forEach(
        transform
          ? (node) => {
              const nodeid = $xeTree.getNodeId(node)
              nodeVNs.push($xeTree.renderNode(h, node, nodeid))
            }
          : (node) => {
              const nodeid = $xeTree.getNodeId(node)
              nodeVNs.push($xeTree.renderNode(h, node, nodeid))
              const childList: any[] = XEUtils.get(node, childrenField)
              const hasChild = childList && childList.length
              if (hasChild && treeExpandedMaps.has(nodeid)) {
                nodeVNs.push(...$xeTree.renderList(h, childList))
              }
            }
      )
      return nodeVNs
    },
    renderDragTip(h: CreateElement) {
      const $xeTree = this
      const props = $xeTree
      const reactData = $xeTree.reactData
      const slots = $xeTree.$scopedSlots

      const { drag } = props
      const { dragNode, dragTipText } = reactData
      const dragOpts = $xeTree.computeDragOpts
      const dNode = dragNode
      const dragTipSlot = slots.dragTip || slots['drag-tip']
      if (drag) {
        return h('div', {
          class: 'vxe-tree--drag-wrapper'
        }, [
          h('div', {
            ref: 'refDragNodeLineElem',
            class: [
              'vxe-tree--drag-node-line',
              {
                'is--guides': dragOpts.showGuidesStatus
              }
            ]
          }),
          dNode && dragOpts.showDragTip
            ? h('div', {
              ref: 'refDragTipElem',
              class: 'vxe-tree--drag-sort-tip'
            },
            [
              h('div', {
                class: 'vxe-tree--drag-sort-tip-wrapper'
              }, dragTipSlot
                ? dragTipSlot({ node: dragNode, tipContent: dragTipText })
                : [
                    h('div', {
                      class: 'vxe-tree--drag-sort-tip-status'
                    }, [
                      h('span', {
                        class: ['vxe-tree--drag-sort-tip-normal-status', getIcon().TREE_DRAG_STATUS_NODE]
                      }),
                      h('span', {
                        class: ['vxe-tree--drag-sort-tip-sub-status', getIcon().TREE_DRAG_STATUS_SUB_NODE]
                      }),
                      h('span', {
                        class: ['vxe-tree--drag-sort-tip-disabled-status', getIcon().TREE_DRAG_DISABLED]
                      })
                    ]),
                    h('div', {
                      class: 'vxe-tree--drag-sort-tip-content'
                    }, dragTipText)
                  ])
            ])
            : renderEmptyElement($xeTree)
        ])
      }
      return renderEmptyElement($xeTree)
    },
    renderVN(h: CreateElement): VNode {
      const $xeTree = this
      const props = $xeTree
      const slots = $xeTree.$scopedSlots
      const reactData = $xeTree.reactData

      const { loading, trigger, showLine } = props
      const { bodyHeight, topSpaceHeight, treeList, tooltipStore, xThumbWidth, yThumbHeight } = reactData
      const vSize = $xeTree.computeSize
      const isVScrollbar = $xeTree.computeIsVScrollbar
      const radioOpts = $xeTree.computeRadioOpts
      const checkboxOpts = $xeTree.computeCheckboxOpts
      const loadingOpts = $xeTree.computeLoadingOpts
      const isNodeHover = $xeTree.computeIsNodeHover
      const wrapperStyles = $xeTree.computeWrapperStyles
      const treeStyle = $xeTree.computeTreeStyle
      const dragOpts = $xeTree.computeDragOpts
      const tooltipOpts = $xeTree.computeTooltipOpts
      const loadingSlot = slots.loading
      const headerSlot = slots.header
      const footerSlot = slots.footer
      const tooltipSlot = slots.tooltip
      const scrollbarOpts = $xeTree.computeScrollbarOpts
      const scrollXVisible = $xeTree.computeScrollXVisible
      const scrollYVisible = $xeTree.computeScrollYVisible
      const scrollbarXToTop = $xeTree.computeScrollbarXToTop
      const scrollbarYToLeft = $xeTree.computeScrollbarYToLeft
      const scrollXAutoHide = $xeTree.computeScrollXAutoHide
      const scrollYAutoHide = $xeTree.computeScrollYAutoHide
      const scrollbarWrapperClss = $xeTree.computeScrollbarWrapperClss

      const teOns: {
        dragover?: (...args: any[]) => void
      } = {}
      if (dragOpts.isCrossTreeDrag && !treeList.length) {
        teOns.dragover = $xeTree.handleCrossTreeNodeDragoverEmptyEvent
      }

      return h(
        'div',
        {
          ref: 'refElem',
          class: [
            'vxe-tree',
            isVScrollbar ? `ov-x--${scrollXVisible === false ? 'hidden' : 'visible'}` : '',
            isVScrollbar ? `ov-y--${scrollYVisible === false ? 'hidden' : 'visible'}` : '',
            isVScrollbar ? `sx-pos--${scrollbarXToTop ? 'top' : 'bottom'}` : '',
            isVScrollbar ? `sy-pos--${scrollbarYToLeft ? 'left' : 'right'}` : '',
            {
              [`size--${vSize}`]: vSize,
              'show--line': showLine,
              'is--virtual-scrollbar': isVScrollbar,
              'ov-padding': isVScrollbar && scrollbarOpts.padding,
              'ov-x--auto-hide': isVScrollbar && scrollXAutoHide,
              'ov-y--auto-hide': isVScrollbar && scrollYAutoHide,
              'overflow-y': yThumbHeight,
              'overflow-x': xThumbWidth,
              'checkbox--highlight': checkboxOpts.highlight,
              'radio--highlight': radioOpts.highlight,
              'node--hover': isNodeHover,
              'node--trigger': trigger === 'node',
              'is--loading': loading
            }
          ],
          style: wrapperStyles,
          on: teOns
        },
        [
          headerSlot
            ? h(
              'div',
              {
                ref: 'refHeaderWrapperElem',
                class: 'vxe-tree--header-wrapper'
              },
              headerSlot({ $tree: $xeTree })
            )
            : renderEmptyElement($xeTree),
          h(
            'div',
            {
              ref: 'refVirtualWrapper',
              class: 'vxe-tree--node-list-wrapper',
              style: treeStyle,
              on: {
                scroll: $xeTree.scrollEvent
              }
            },
            [
              h('div', {
                ref: 'refVirtualSpaceElem',
                class: 'vxe-tree--y-space',
                style: {
                  height: bodyHeight ? `${bodyHeight}px` : ''
                }
              }),
              h(
                'div',
                {
                  ref: 'refVirtualBody',
                  class: 'vxe-tree--node-list-body',
                  style: {
                    transform: `translateY(${topSpaceHeight}px)`
                  }
                },
                $xeTree.renderList(h, treeList)
              )
            ]
          ),
          footerSlot
            ? h(
              'div',
              {
                ref: 'refFooterWrapperElem',
                class: 'vxe-tree--footer-wrapper'
              },
              footerSlot({ $tree: $xeTree })
            )
            : renderEmptyElement($xeTree),
          /**
           * 滚动条
           */
          isVScrollbar
            ? h(
              'div',
              {
                class: scrollbarWrapperClss
              },
              [
                scrollXVisible === false
                  ? renderEmptyElement($xeTree)
                  : h(
                    'div',
                    {
                      ref: 'refTrackXElem',
                      class: 'vxe-scrollbar--track-x',
                      on: {
                        click: $xeTree.clickTrackXEvent
                      }
                    },
                    [
                      h('div', {
                        ref: 'refThumbXElem',
                        class: 'vxe-scrollbar--thumb-x',
                        on: {
                          pointerdown: $xeTree.pointerdownThumbXEvent,
                          pointermove: $xeTree.pointermoveThumbXEvent,
                          pointerup: $xeTree.cleatPointerThumbEvent,
                          pointercancel: $xeTree.cleatPointerThumbEvent,
                          lostpointercapture: $xeTree.cleatPointerThumbEvent
                        }
                      })
                    ]
                  ),
                scrollYVisible === false
                  ? renderEmptyElement($xeTree)
                  : h(
                    'div',
                    {
                      ref: 'refTrackYElem',
                      class: 'vxe-scrollbar--track-y',
                      on: {
                        click: $xeTree.clickTrackYEvent
                      }
                    },
                    [
                      h('div', {
                        ref: 'refThumbYElem',
                        class: 'vxe-scrollbar--thumb-y',
                        on: {
                          pointerdown: $xeTree.pointerdownThumbYEvent,
                          pointermove: $xeTree.pointermoveThumbYEvent,
                          pointerup: $xeTree.cleatPointerThumbEvent,
                          pointercancel: $xeTree.cleatPointerThumbEvent,
                          lostpointercapture: $xeTree.cleatPointerThumbEvent
                        }
                      })
                    ]
                  )
              ]
            )
            : renderEmptyElement($xeTree),
          /**
           * 拖拽提示
           */
          $xeTree.renderDragTip(h),
          /**
           * 工具提示
           */
          tooltipOpts.mode === 'tooltip'
            ? h(VxeTooltipComponent, {
              ref: 'refTooltip',
              props: {
                theme: tooltipOpts.theme,
                enterable: tooltipOpts.enterable,
                enterDelay: tooltipOpts.enterDelay,
                leaveDelay: tooltipOpts.leaveDelay,
                useHtml: tooltipOpts.useHtml,
                width: tooltipOpts.width,
                height: tooltipOpts.height,
                minWidth: tooltipOpts.minWidth,
                minHeight: tooltipOpts.minHeight,
                maxWidth: tooltipOpts.maxWidth,
                maxHeight: tooltipOpts.maxHeight,
                placement: tooltipOpts.placement,
                defaultPlacement: tooltipOpts.defaultPlacement,
                popupClassName: tooltipOpts.popupClassName
              },
              scopedSlots: tooltipSlot
                ? {
                    content: () => {
                      const { node } = tooltipStore
                      return tooltipSlot({ node, $tree: $xeTree })
                    }
                  }
                : undefined
            })
            : renderEmptyElement($xeTree),
          /**
           * 加载中
           */
          h(VxeLoadingComponent, {
            class: 'vxe-tree--loading',
            props: {
              value: loading,
              icon: loadingOpts.icon,
              text: loadingOpts.text
            },
            scopedSlots: loadingSlot
              ? {
                  default: () => loadingSlot({ $tree: $xeTree })
                }
              : undefined
          })
        ]
      )
    }
  },
  watch: {
    data() {
      const $xeTree = this

      $xeTree.dataFlag++
    },
    rootParentValue() {
      const $xeTree = this

      $xeTree.dataFlag++
    },
    rootValues() {
      const $xeTree = this

      $xeTree.dataFlag++
    },
    computeSortDefaultSort() {
      const $xeTree = this

      $xeTree.dataFlag++
    },
    dataFlag() {
      const $xeTree = this
      const props = $xeTree

      $xeTree.loadData(props.data || [])
    },
    checkNodeKey(nodeKey) {
      const $xeTree = this
      const reactData = $xeTree.reactData

      reactData.selectRadioKey = enModelValue(nodeKey)
    },
    checkNodeKeys() {
      const $xeTree = this
      const props = $xeTree

      $xeTree.updateCheckboxChecked(props.checkNodeKeys || [])
    },
    filterValue() {
      const $xeTree = this

      $xeTree.triggerSearchEvent(new Event('filter'))
    },

    height() {
      const $xeTree = this

      $xeTree.reLayoutFlag++
    },
    minHeight() {
      const $xeTree = this

      $xeTree.reLayoutFlag++
    },
    maxHeight() {
      const $xeTree = this

      $xeTree.reLayoutFlag++
    },
    computeIsVScrollbar() {
      const $xeTree = this

      $xeTree.$nextTick(() => {
        $xeTree.bindScrollbarResize()
        $xeTree.$nextTick(() => {
          $xeTree.reLayoutFlag++
        })
      })
    },
    computeScrollYWidth() {
      const $xeTree = this

      $xeTree.reLayoutFlag++
    },
    computeScrollXHeight() {
      const $xeTree = this

      $xeTree.reLayoutFlag++
    },
    computeScrollXVisible() {
      const $xeTree = this

      $xeTree.$nextTick(() => {
        $xeTree.reLayoutFlag++
      })
    },
    computeScrollYVisible() {
      const $xeTree = this

      $xeTree.$nextTick(() => {
        $xeTree.reLayoutFlag++
      })
    },
    reLayoutFlag() {
      const $xeTree = this

      $xeTree.recalculate().then(() => {
        $xeTree.recalculate()
      })
    },
    showLine() {
      const $xeTree = this

      $xeTree.lineFlag++
    },
    computeShowTreeRootLine() {
      const $xeTree = this

      $xeTree.lineFlag++
    },
    lineFlag() {
      const $xeTree = this

      $xeTree.updateAfterDataIndex()
    },
    reScrollFlag() {
      const $xeTree = this

      $xeTree.updateScrollbar().then(() => {
        $xeTree.updateScrollbar()
      })
    }
  },
  created() {
    const $xeTree = this
    const props = $xeTree
    const reactData = $xeTree.reactData

    $xeTree.internalData = createInternalData()

    reactData.selectRadioKey = enModelValue(props.checkNodeKey)
    $xeTree.loadData(props.data || [])
  },
  mounted() {
    const $xeTree = this
    const props = $xeTree
    const internalData = $xeTree.internalData

    const { transform, drag, menuConfig, showOverflow, lazy, loadMethod, autoResize } = props
    const dragOpts = $xeTree.computeDragOpts
    if (!showOverflow) {
      errLog('vxe.error.errProp', ['show-overflow=false', 'show-overflow=true'])
    }
    if (drag && !transform) {
      errLog('vxe.error.notSupportProp', ['drag', 'transform=false', 'transform=true'])
    }
    if (dragOpts.isCrossTreeDrag && !dragOpts.isCrossDrag) {
      errLog('vxe.error.reqSupportProp', ['drag-config.isCrossTreeDrag', 'drag-config.isCrossDrag'])
    }
    if (lazy && !loadMethod) {
      warnLog('vxe.error.reqSupportProp', ['lazy', 'load-method'])
    }
    // if (valueField) {
    //   errLog('vxe.error.delProp', ['value-field', 'value-field'])
    // }
    const VxeUIContextMenu = VxeUI.getComponent('VxeContextMenu')
    if (menuConfig && !VxeUIContextMenu) {
      errLog('vxe.error.reqComp', ['vxe-context-menu'])
    }
    if (autoResize) {
      const el = $xeTree.$refs.refElem as HTMLDivElement
      const parentEl = $xeTree.getParentElem()
      const resizeObserver = globalResize.create(() => {
        if (props.autoResize) {
          $xeTree.reLayoutFlag++
        }
      })
      if (el) {
        resizeObserver.observe(el)
      }
      if (parentEl) {
        resizeObserver.observe(parentEl)
      }
      internalData.resizeObserver = resizeObserver
    }

    $xeTree.reLayoutFlag++
    $xeTree.bindScrollbarResize()
    globalEvents.on($xeTree, 'resize', () => {
      $xeTree.reLayoutFlag++
    })
  },
  beforeDestroy() {
    const $xeTree = this
    const reactData = $xeTree.reactData
    const internalData = $xeTree.internalData

    const { scrollObserver, resizeObserver } = internalData
    if (resizeObserver) {
      resizeObserver.disconnect()
    }
    if (scrollObserver) {
      scrollObserver.disconnect()
    }
    globalEvents.off($xeTree, 'resize')
    XEUtils.assign(reactData, createReactData())
    XEUtils.assign(internalData, createInternalData())
  },
  render(this: any, h) {
    return this.renderVN(h)
  }
}) /* define-vxe-component end */
