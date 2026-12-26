import XEUtils from 'xe-utils'
import { VxeUI, getI18n } from '@vxe-ui/core'

import type { VxeUploadDefines } from '../../../types'

// 导入
let fileForm: HTMLFormElement | null = null
let fileInput: HTMLInputElement | null = null

export function parseFile(file: File) {
  const name = file.name
  const tIndex = XEUtils.lastIndexOf(name, '.')
  // 无后缀时（含 .gitignore 这类隐藏文件）不解析类型，避免把整个文件名当作后缀
  if (tIndex > 0) {
    return { filename: name.substring(0, tIndex), type: name.substring(tIndex + 1).toLowerCase() }
  }
  return { filename: name, type: '' }
}

/**
 * 读取本地文件
 */
export const readLocalFile: VxeUploadDefines.ReadFileFunction = (options) => {
  const opts = Object.assign({}, options)
  return new Promise((resolve, reject) => {
    if (!fileInput) {
      fileInput = document.createElement('input')
      fileInput.name = 'file'
      fileInput.type = 'file'
    }
    if (!fileForm) {
      fileForm = document.createElement('form')
      fileForm.style.display = 'none'
      fileForm.appendChild(fileInput)
      document.body.appendChild(fileForm)
    }

    const types = opts.types || []
    const isAllType = !types.length || types.some((type) => type === '*')
    fileInput.multiple = !!opts.multiple || !!opts.directory
    fileInput.webkitdirectory = !!opts.directory
    fileInput.accept = isAllType ? '' : `.${types.join(', .')}`
    fileInput.onchange = (evnt) => {
      const eventTarget = evnt.target as EventTarget & { files: FileList }
      const files = Array.from(eventTarget.files || [])
      const file = files[0]
      let errType = ''
      let hasErrType = false
      // 校验类型
      if (!isAllType) {
        for (let fIndex = 0; fIndex < files.length; fIndex++) {
          const { type } = parseFile(files[fIndex])
          if (!XEUtils.includes(types, type)) {
            hasErrType = true
            errType = type || files[fIndex].name
            break
          }
        }
      }
      if (!hasErrType) {
        resolve({ status: true, files, file })
      } else {
        if (opts.message !== false) {
          if (VxeUI.modal) {
            VxeUI.modal.message({
              content: getI18n('vxe.error.notType', [errType]),
              status: 'error'
            })
          }
        }
        const params = { status: false, files, file }
        reject(params)
      }
    }
    fileForm.reset()
    fileInput.click()
  })
}

/**
 * 递归读取拖拽的文件/文件夹条目
 */
export function readEntryFiles(entries: FileSystemEntry[]): Promise<File[]> {
  const readEntry = (entry: FileSystemEntry, parentPath: string): Promise<File[]> => {
    if (entry.isFile) {
      return new Promise((resolve) => {
        (entry as FileSystemFileEntry).file(
          (file) => {
            if (parentPath) {
              // 与 input[webkitdirectory] 行为一致，保留相对路径
              Object.defineProperty(file, 'webkitRelativePath', { value: `${parentPath}${file.name}`, configurable: true })
            }
            resolve([file])
          },
          () => resolve([])
        )
      })
    }
    if (entry.isDirectory) {
      const reader = (entry as FileSystemDirectoryEntry).createReader()
      const dirPath = `${parentPath}${entry.name}/`
      const readBatch = (): Promise<File[]> => {
        return new Promise((resolve) => {
          reader.readEntries(
            (subEntries) => {
              if (subEntries.length) {
                // readEntries 每次最多返回100条，必须继续读取直到返回空
                Promise.all(subEntries.map((subEntry) => readEntry(subEntry, dirPath))).then((rests) => {
                  readBatch().then((moreFiles) => {
                    resolve(([] as File[]).concat(...rests).concat(moreFiles))
                  })
                })
              } else {
                resolve([])
              }
            },
            () => resolve([])
          )
        })
      }
      return readBatch()
    }
    return Promise.resolve([])
  }
  return Promise.all(entries.map((entry) => readEntry(entry, ''))).then((rests) => ([] as File[]).concat(...rests))
}

export function getExportBlobByContent(content: string, options: { type: string }) {
  return new Blob([content], { type: `text/${options.type};charset=utf-8;` })
}

/**
 * 保存文件到本地
 */
export const saveLocalFile: VxeUploadDefines.SaveFileFunction = (options) => {
  const opts = Object.assign({ type: '' }, options)
  const { filename, type, content } = opts
  const name = type ? `${filename}.${type}` : `${filename}`
  if (window.Blob) {
    const blob = content instanceof Blob ? content : getExportBlobByContent(XEUtils.toValueString(content), opts)
    const winNavigator = window.navigator as Navigator & { msSaveBlob(blob: Blob, name: string): any }
    if (winNavigator.msSaveBlob) {
      winNavigator.msSaveBlob(blob, name)
    } else {
      const url = URL.createObjectURL(blob)
      const linkElem = document.createElement('a')
      linkElem.target = '_blank'
      linkElem.download = name
      linkElem.href = url
      document.body.appendChild(linkElem)
      linkElem.click()
      requestAnimationFrame(() => {
        if (linkElem.parentNode) {
          linkElem.parentNode.removeChild(linkElem)
        }
        URL.revokeObjectURL(url)
      })
    }
    return Promise.resolve()
  }
  return Promise.reject(new Error(getI18n('vxe.error.notExp')))
}
