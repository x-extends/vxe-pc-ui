import { App } from 'vue'
import { VxeGlobalConfig, VxeComponentKebabCaseKeys } from './ui'

import VxeAlert from './components/alert'
import VxeAnchor from './components/anchor'
import VxeAnchorLink from './components/anchor-link'
import VxeAvatar from './components/avatar'
import VxeBacktop from './components/backtop'
import VxeBadge from './components/badge'
import VxeBreadcrumb from './components/breadcrumb'
import VxeBreadcrumbItem from './components/breadcrumb-item'
import VxeButton from './components/button'
import VxeButtonGroup from './components/button-group'
import VxeCalendar from './components/calendar'
import VxeCard from './components/card'
import VxeCarousel from './components/carousel'
import VxeCarouselItem from './components/carousel-item'
import VxeCascader from './components/cascader'
import VxeCheckbox from './components/checkbox'
import VxeCheckboxButton from './components/checkbox-button'
import VxeCheckboxGroup from './components/checkbox-group'
import VxeCol from './components/col'
import VxeCollapse from './components/collapse'
import VxeCollapsePane from './components/collapse-pane'
import VxeColorPicker from './components/color-picker'
import VxeContextMenu from './components/context-menu'
import VxeCountdown from './components/countdown'
import VxeDatePanel from './components/date-panel'
import VxeDatePicker from './components/date-picker'
import VxeDateRangePicker from './components/date-range-picker'
import VxeDivider from './components/divider'
import VxeDrawer from './components/drawer'
import VxeEmpty from './components/empty'
import VxeForm from './components/form'
import VxeFormGather from './components/form-gather'
import VxeFormGroup from './components/form-group'
import VxeFormItem from './components/form-item'
import VxeIcon from './components/icon'
import VxeIconPicker from './components/icon-picker'
import VxeImage from './components/image'
import VxeImageGroup from './components/image-group'
import VxeImagePreview from './components/image-preview'
import VxeInput from './components/input'
import VxeLayoutAside from './components/layout-aside'
import VxeLayoutBody from './components/layout-body'
import VxeLayoutContainer from './components/layout-container'
import VxeLayoutFooter from './components/layout-footer'
import VxeLayoutHeader from './components/layout-header'
import VxeLink from './components/link'
import VxeList from './components/list'
import VxeLoading from './components/loading'
import VxeMention from './components/mention'
import VxeMenu from './components/menu'
import VxeModal from './components/modal'
import VxeNoticeBar from './components/notice-bar'
import VxeNumberInput from './components/number-input'
import VxeOptgroup from './components/optgroup'
import VxeOption from './components/option'
import VxePager from './components/pager'
import VxePasswordInput from './components/password-input'
import VxePrintPageBreak from './components/print-page-break'
import VxePrint from './components/print'
import VxeProgress from './components/progress'
import VxePulldown from './components/pulldown'
import VxeRadio from './components/radio'
import VxeRadioButton from './components/radio-button'
import VxeRadioGroup from './components/radio-group'
import VxeResult from './components/result'
import VxeRow from './components/row'
import VxeScrollbar from './components/scrollbar'
import VxeSegmented from './components/segmented'
import VxeSelect from './components/select'
import VxeSplitter from './components/splitter'
import VxeSplitterPanel from './components/splitter-panel'
import VxeSplit from './components/split'
import VxeSplitPane from './components/split-pane'
import VxeSlider from './components/slider'
import VxeSpace from './components/space'
import VxeRate from './components/rate'
import VxeSteps from './components/steps'
import VxeStepItem from './components/step-item'
import VxeSwitch from './components/switch'
import VxeTabPane from './components/tab-pane'
import VxeTableSelect from './components/table-select'
import VxeTableTransfer from './components/table-transfer'
import VxeTabs from './components/tabs'
import VxeTag from './components/tag'
import VxeTextEllipsis from './components/text-ellipsis'
import VxeText from './components/text'
import VxeTextarea from './components/textarea'
import VxeTimeline from './components/timeline'
import VxeTimelineItem from './components/timeline-item'
import VxeTip from './components/tip'
import VxeTooltip from './components/tooltip'
import VxeTour from './components/tour'
import VxeTree from './components/tree'
import VxeTreeSelect from './components/tree-select'
import VxeTransfer from './components/transfer'
import VxeUpload from './components/upload'
import VxeWatermark from './components/watermark'

// Vxe Table
import VxeColumn from './components/column'
import VxeColgroup from './components/colgroup'
import VxeTable from './components/table'
import VxeGrid from './components/grid'
import VxeToolbar from './components/toolbar'

// Vxe Design
import VxeFlowDesign from './components/flow-design'
import VxeFlowView from './components/flow-view'
import VxeFormDesign from './components/form-design'
import VxeFormView from './components/form-view'
import VxeListDesign from './components/list-design'
import VxeListView from './components/list-view'

// Vxe Gantt
import VxeGantt from './components/gantt'

export function install(app: App, options?: VxeGlobalConfig): void

interface UIComponents {
  /**
   * Alert 警告提示
   */
  VxeAlert: typeof VxeAlert
  /**
   * Anchor 锚点
   */
  VxeAnchor: typeof VxeAnchor
  /**
   * AnchorLink 锚点 - 链接
   */
  VxeAnchorLink: typeof VxeAnchorLink
  /**
   * Avatar 头像
   */
  VxeAvatar: typeof VxeAvatar
  /**
   * Backtop 回到顶部
   */
  VxeBacktop: typeof VxeBacktop
  /**
   * Badge 微标
   */
  VxeBadge: typeof VxeBadge
  /**
   * Breadcrumb 面包屑
   */
  VxeBreadcrumb: typeof VxeBreadcrumb
  /**
   * BreadcrumbItem 面包屑 - 项
   */
  VxeBreadcrumbItem: typeof VxeBreadcrumbItem
  /**
   * Button 按钮
   */
  VxeButton: typeof VxeButton
  /**
   * Button 按钮组
   */
  VxeButtonGroup: typeof VxeButtonGroup
  /**
   * Calendar 日历
   */
  VxeCalendar: typeof VxeCalendar
  /**
   * Card 卡片
   */
  VxeCard: typeof VxeCard
  /**
   * Carousel 轮播图
   */
  VxeCarousel: typeof VxeCarousel
  /**
   * Carousel 轮播图 - 项
   */
  VxeCarouselItem: typeof VxeCarouselItem
  /**
   * Cascader 级联选择
   */
  VxeCascader: typeof VxeCascader
  /**
   * Checkbox 复选框
   */
  VxeCheckbox: typeof VxeCheckbox
  /**
   * CheckboxButton 复选框按钮
   */
  VxeCheckboxButton: typeof VxeCheckboxButton
  /**
   * CheckboxGroup 复选框组
   */
  VxeCheckboxGroup: typeof VxeCheckboxGroup
  /**
   * Col 列
   */
  VxeCol: typeof VxeCol
  /**
   * Collapse 折叠面板
   */
  VxeCollapse: typeof VxeCollapse
  /**
   * CollapsePane 折叠面板 - 面板
   */
  VxeCollapsePane: typeof VxeCollapsePane
  /**
   * ColorPicker 颜色选择
   */
  VxeColorPicker: typeof VxeColorPicker
  /**
   * ContextMenu 右键菜单
   */
  VxeContextMenu: typeof VxeContextMenu
  /**
   * Countdown 倒计时
   */
  VxeCountdown: typeof VxeCountdown
  /**
   * DatePanel 日期面板
   */
  VxeDatePanel: typeof VxeDatePanel
  /**
   * DatePicker 日期选择
   */
  VxeDatePicker: typeof VxeDatePicker
  /**
   * DateRangePicker 日期范围选择
   */
  VxeDateRangePicker: typeof VxeDateRangePicker
  /**
   * Divider 分割线
   */
  VxeDivider: typeof VxeDivider
  /**
   * Drawer 抽屉
   */
  VxeDrawer: typeof VxeDrawer
  /**
   * Empty 空状态
   */
  VxeEmpty: typeof VxeEmpty
  /**
   * Form 表单
   */
  VxeForm: typeof VxeForm
  /**
   * 已废弃，请使用 FormGroup
   * @deprecated
   */
  VxeFormGather: typeof VxeFormGather
  /**
   * FormGroup 表单 - 组
   */
  VxeFormGroup: typeof VxeFormGroup
  /**
   * FormGroup 表单 - 项
   */
  VxeFormItem: typeof VxeFormItem
  /**
   * Icon 图标
   */
  VxeIcon: typeof VxeIcon
  /**
   * IconPicker 图标选择
   */
  VxeIconPicker: typeof VxeIconPicker
  /**
   * Image 图片
   */
  VxeImage: typeof VxeImage
  /**
   * ImageGroup 图片组
   */
  VxeImageGroup: typeof VxeImageGroup
  /**
   * ImagePreview 图片预览
   */
  VxeImagePreview: typeof VxeImagePreview
  /**
   * Input 单行输入框
   */
  VxeInput: typeof VxeInput
  /**
   * LayoutAside 页面布局 - 侧边栏
   */
  VxeLayoutAside: typeof VxeLayoutAside
  /**
   * LayoutBody 页面布局 - 主体
   */
  VxeLayoutBody: typeof VxeLayoutBody
  /**
   * LayoutContainer 页面布局 - 容器
   */
  VxeLayoutContainer: typeof VxeLayoutContainer
  /**
   * LayoutFooter 页面布局 - 底部
   */
  VxeLayoutFooter: typeof VxeLayoutFooter
  /**
   * LayoutHeader 页面布局 - 头部
   */
  VxeLayoutHeader: typeof VxeLayoutHeader
  /**
   * Link 链接
   */
  VxeLink: typeof VxeLink
  /**
   * List 列表
   */
  VxeList: typeof VxeList
  /**
   * Loading 加载中
   */
  VxeLoading: typeof VxeLoading
  VxeMention: typeof VxeMention
  /**
   * Menu 菜单
   */
  VxeMenu: typeof VxeMenu
  /**
   * Modal 弹窗
   */
  VxeModal: typeof VxeModal
  /**
   * NoticeBar 通知栏
   */
  VxeNoticeBar: typeof VxeNoticeBar
  /**
   * NumberInput 数值输入
   */
  VxeNumberInput: typeof VxeNumberInput
  VxeOptgroup: typeof VxeOptgroup
  VxeOption: typeof VxeOption
  /**
   * Pager 分页
   */
  VxePager: typeof VxePager
  VxePasswordInput: typeof VxePasswordInput
  VxePrintPageBreak: typeof VxePrintPageBreak
  VxePrint: typeof VxePrint
  VxeProgress: typeof VxeProgress
  VxePulldown: typeof VxePulldown
  VxeRadio: typeof VxeRadio
  VxeRadioButton: typeof VxeRadioButton
  VxeRadioGroup: typeof VxeRadioGroup
  VxeRate: typeof VxeRate
  VxeResult: typeof VxeResult
  VxeRow: typeof VxeRow
  VxeScrollbar: typeof VxeScrollbar
  VxeSegmented: typeof VxeSegmented
  VxeSelect: typeof VxeSelect
  VxeSplitter: typeof VxeSplitter
  VxeSplitterPanel: typeof VxeSplitterPanel
  VxeSplit: typeof VxeSplit
  VxeSplitPane: typeof VxeSplitPane
  VxeSlider: typeof VxeSlider
  VxeSpace: typeof VxeSpace
  VxeSteps: typeof VxeSteps
  VxeStepItem: typeof VxeStepItem
  VxeSwitch: typeof VxeSwitch
  VxeTabPane: typeof VxeTabPane
  VxeTableSelect: typeof VxeTableSelect
  VxeTableTransfer: typeof VxeTableTransfer
  VxeTabs: typeof VxeTabs
  VxeTag: typeof VxeTag
  VxeTextEllipsis: typeof VxeTextEllipsis
  VxeText: typeof VxeText
  VxeTextarea: typeof VxeTextarea
  VxeTimeline: typeof VxeTimeline
  VxeTimelineItem: typeof VxeTimelineItem
  VxeTip: typeof VxeTip
  VxeTooltip: typeof VxeTooltip
  VxeTour: typeof VxeTour
  /**
   * Tree 树
   */
  VxeTree: typeof VxeTree
  /**
   * TreeSelect 下拉树选择
   */
  VxeTreeSelect: typeof VxeTreeSelect
  VxeTransfer: typeof VxeTransfer
  /**
   * Upload 上传
   */
  VxeUpload: typeof VxeUpload
  /**
   * Watermark 水印
   */
  VxeWatermark: typeof VxeWatermark
}

interface AllComponents extends UIComponents {
  // Vxe Table
  /**
   * Column 基础表格 - 列
   */
  VxeColumn: typeof VxeColumn
  /**
   * Colgroup 基础表格 - 分组列
   */
  VxeColgroup: typeof VxeColgroup
  /**
   * Table 基础表格
   */
  VxeTable: typeof VxeTable
  /**
   * Grid 高级表格
   */
  VxeGrid: typeof VxeGrid
  /**
   * Toolbar 基础表格 - 工具栏
   */
  VxeToolbar: typeof VxeToolbar

  // Vxe Design
  /**
   * FlowDesign 流程设计器
   */
  VxeFlowDesign: typeof VxeFlowDesign
  /**
   * FlowView 流程设计器 - 视图
   */
  VxeFlowView: typeof VxeFlowView
  /**
   * FormDesign 表单设计器
   */
  VxeFormDesign: typeof VxeFormDesign
  /**
   * FormView 表单设计器 - 视图
   */
  VxeFormView: typeof VxeFormView
  /**
   * ListDesign 列表设计器
   */
  VxeListDesign: typeof VxeListDesign
  /**
   * ListView 列表设计器 - 视图
   */
  VxeListView: typeof VxeListView

  // VxeGantt
  /**
   * Gantt 甘特图
   */
  VxeGantt: typeof VxeGantt
}

declare module '@vue/runtime-core' {
  export interface GlobalComponents extends UIComponents {}
}

declare module '@vxe-ui/core' {
  export interface VxeGlobalComponents extends AllComponents, VxeComponentKebabCaseKeys<AllComponents> {}
}

export * from './ui'

// Components
export * from './components/alert'
export * from './components/anchor'
export * from './components/anchor-link'
export * from './components/avatar'
export * from './components/backtop'
export * from './components/badge'
export * from './components/breadcrumb'
export * from './components/breadcrumb-item'
export * from './components/button'
export * from './components/button-group'
export * from './components/calendar'
export * from './components/card'
export * from './components/carousel'
export * from './components/carousel-item'
export * from './components/cascader'
export * from './components/checkbox'
export * from './components/checkbox-button'
export * from './components/checkbox-group'
export * from './components/col'
export * from './components/collapse'
export * from './components/collapse-pane'
export * from './components/color-picker'
export * from './components/context-menu'
export * from './components/countdown'
export * from './components/date-panel'
export * from './components/date-picker'
export * from './components/date-range-picker'
export * from './components/divider'
export * from './components/drawer'
export * from './components/empty'
export * from './components/form'
export * from './components/form-gather'
export * from './components/form-group'
export * from './components/form-item'
export * from './components/gantt'
export * from './components/icon'
export * from './components/icon-picker'
export * from './components/image'
export * from './components/image-group'
export * from './components/image-preview'
export * from './components/input'
export * from './components/layout-aside'
export * from './components/layout-body'
export * from './components/layout-container'
export * from './components/layout-footer'
export * from './components/layout-header'
export * from './components/link'
export * from './components/list'
export * from './components/loading'
export * from './components/mention'
export * from './components/menu'
export * from './components/modal'
export * from './components/notice-bar'
export * from './components/number-input'
export * from './components/optgroup'
export * from './components/option'
export * from './components/pager'
export * from './components/password-input'
export * from './components/print-page-break'
export * from './components/print'
export * from './components/progress'
export * from './components/pulldown'
export * from './components/radio'
export * from './components/radio-button'
export * from './components/radio-group'
export * from './components/rate'
export * from './components/result'
export * from './components/row'
export * from './components/scrollbar'
export * from './components/segmented'
export * from './components/select'
export * from './components/splitter'
export * from './components/splitter-panel'
export * from './components/split'
export * from './components/split-pane'
export * from './components/slider'
export * from './components/space'
export * from './components/steps'
export * from './components/step-item'
export * from './components/switch'
export * from './components/tab-pane'
export * from './components/table-select'
export * from './components/table-transfer'
export * from './components/tabs'
export * from './components/tag'
export * from './components/text-ellipsis'
export * from './components/text'
export * from './components/textarea'
export * from './components/timeline'
export * from './components/timeline-item'
export * from './components/tip'
export * from './components/tooltip'
export * from './components/tour'
export * from './components/transfer'
export * from './components/tree'
export * from './components/tree-select'
export * from './components/upload'
export * from './components/watermark'
