/**
 * ============================================================================
 * 微信小程序 App API 类型定义
 * ============================================================================
 * 本文件包含微信小程序 App() 构造器和相关接口的完整类型定义
 * @see https://developers.weixin.qq.com/miniprogram/dev/reference/api/App.html
 */

/**
 * ============================================================================
 * 使用示例
 * ============================================================================
 */

/**
 * 示例 1: App() 注册小程序
 */
App({
    // 小程序初始化时触发（全局仅一次）
    onLaunch(options: LaunchShowOption) {
        console.log('启动参数:', options)
        console.log('场景值:', options.scene)
        console.log('启动路径:', options.path)
    },

    // 小程序显示时触发
    onShow() {
        console.log('小程序显示')
    },

    // 小程序隐藏时触发
    onHide() {
        console.log('小程序隐藏')
    },

    // 错误处理
    onError(error: string) {
        console.error('错误:', error)
    },

    // 页面不存在处理
    onPageNotFound(res) {
        console.warn('页面不存在:', res.path)
        // 重定向到首页
        // wx.redirectTo({ url: '/pages/index/index' })
    },

    // 自定义全局数据
    globalData: {
        userInfo: null
    }
} as AppInstance)

/**
 * 示例 2: getApp() 获取全局 App 实例
 */

// 基本用法 - 获取全局 App 实例
const app = getApp()
console.log('全局数据:', app.globalData)
console.log('用户信息:', app.globalData.userInfo)

// 修改全局数据
const app2 = getApp()
app2.globalData.userInfo = {
    nickName: '张三',
    avatarUrl: 'https://example.com/avatar.png'
}

// 在页面中使用
// Page({
//     onLoad() {
//         const app = getApp()
//         // 读取全局数据
//         if (app.globalData.userInfo) {
//             console.log('已登录用户:', app.globalData.userInfo.nickName)
//         } else {
//             console.log('用户未登录')
//         }
//     }
// })

// 独立分包中使用 allowDefault
// 独立分包中可能 App 还未初始化，使用 allowDefault 避免报错
const app3 = getApp({ allowDefault: true })
if (app3) {
    console.log('App 实例存在')
}


/**
 * ============================================================================
 * 类型定义
 * ============================================================================
 */

/**
 * ========================================================================
 * 场景值类型定义
 * ========================================================================
 * 场景值用于描述用户进入小程序的方式，共 140+ 种场景
 * 常用场景值：
 * - 1001: 发现栏小程序主入口
 * - 1005: 微信首页顶部搜索框
 * - 1007/1008: 单人/群聊消息卡片
 * - 1011: 扫描二维码
 * - 1047: 扫描小程序码
 * - 1089: 微信聊天主界面下拉
 * @see 完整场景值说明见 LaunchShowOption.scene 字段注释
 * @see https://developers.weixin.qq.com/miniprogram/dev/reference/scene-list.html
 */
type SceneValues =
    // 基础场景 (1000-1099)
    | 1000  // 其他
    | 1001  // 发现栏小程序主入口
    | 1005  // 微信首页顶部搜索框
    | 1006  // 发现栏小程序主入口搜索框
    | 1007  // 单人聊天会话中的小程序消息卡片
    | 1008  // 群聊会话中的小程序消息卡片
    | 1010  // 收藏夹
    | 1011  // 扫描二维码
    | 1012  // 长按图片识别二维码
    | 1013  // 扫描手机相册中选取的二维码
    | 1014  // 小程序订阅消息
    | 1017  // 前往小程序体验版的入口页
    | 1019  // 微信钱包
    | 1020  // 公众号 profile 页相关小程序列表（已废弃）
    | 1022  // 聊天顶部置顶小程序入口（已废弃）
    | 1023  // 安卓系统桌面图标
    | 1024  // 小程序 profile 页
    | 1025  // 扫描一维码
    | 1026  // 发现栏小程序主入口，「附近的小程序」列表
    | 1027  // 微信首页顶部搜索框搜索结果页
    | 1028  // 我的卡包
    | 1029  // 小程序中的卡券详情页
    | 1030  // 自动化测试下打开小程序
    | 1031  // 长按图片识别一维码
    | 1032  // 扫描手机相册中选取的一维码
    | 1034  // 微信支付完成页
    | 1035  // 公众号自定义菜单
    | 1036  // App 分享消息卡片
    | 1037  // 小程序打开小程序
    | 1038  // 从另一个小程序返回
    | 1039  // 摇电视
    | 1042  // 添加好友搜索框的搜索结果页
    | 1043  // 公众号模板消息
    | 1044  // 带 shareTicket 的小程序消息卡片
    | 1045  // 朋友圈广告
    | 1046  // 朋友圈广告详情页
    | 1047  // 扫描小程序码
    | 1048  // 长按图片识别小程序码
    | 1049  // 扫描手机相册中选取的小程序码
    | 1052  // 卡券的适用门店列表
    | 1053  // 搜一搜的结果页
    | 1054  // 顶部搜索框小程序快捷入口（已废弃）
    | 1056  // 聊天顶部音乐播放器右上角菜单
    | 1057  // 钱包中的银行卡详情页
    | 1058  // 公众号文章
    | 1059  // 体验版小程序绑定邀请页
    | 1060  // 微信支付完成页
    | 1064  // 微信首页连 Wi-Fi 状态栏
    | 1065  // URL scheme
    | 1067  // 公众号文章广告
    | 1068  // 附近小程序列表广告（已废弃）
    | 1069  // 移动应用通过 openSDK 进入微信
    | 1071  // 钱包中的银行卡列表页
    | 1072  // 二维码收款页面
    | 1073  // 客服消息列表下发的小程序消息卡片
    | 1074  // 公众号会话下发的小程序消息卡片
    | 1077  // 摇周边
    | 1078  // 微信连 Wi-Fi 成功提示页
    | 1079  // 微信游戏中心
    | 1081  // 客服消息下发的文字链
    | 1082  // 公众号会话下发的文字链
    | 1084  // 朋友圈广告原生页
    | 1088  // 会话中查看系统消息
    | 1089  // 微信聊天主界面下拉
    | 1090  // 长按小程序右上角菜单唤出最近使用历史
    | 1091  // 公众号文章商品卡片
    | 1092  // 城市服务入口
    | 1095  // 小程序广告组件
    | 1096  // 聊天记录
    | 1097  // 微信支付签约原生页
    | 1099  // 页面内嵌插件

    // 扩展场景 (1100-1231)
    | 1100  // 红包封面详情页
    | 1101  // 远程调试热更新
    | 1102  // 公众号 profile 页服务预览
    | 1103  // 发现栏小程序主入口（已废弃）
    | 1104  // 微信聊天主界面下拉（已废弃）
    | 1106  // 聊天主界面下拉，从顶部搜索结果页
    | 1107  // 订阅消息
    | 1113  // 安卓手机负一屏（三星）
    | 1114  // 安卓手机侧边栏（三星）
    | 1119  // 企业微信工作台
    | 1120  // 企业微信个人资料页
    | 1121  // 企业微信聊天加号附件框
    | 1124  // 扫"一物一码"
    | 1125  // 长按图片识别"一物一码"
    | 1126  // 扫描手机相册中选取的"一物一码"
    | 1129  // 微信爬虫访问
    | 1131  // 浮窗（8.0 版本起仅包含被动浮窗）
    | 1133  // 硬件设备打开小程序
    | 1135  // 小程序 profile 页相关小程序列表
    | 1144  // 公众号文章 - 视频贴片
    | 1145  // 发现栏 - 发现小程序
    | 1146  // 地理位置信息打开出行类小程序
    | 1148  // 卡包-交通卡
    | 1150  // 扫一扫商品条码结果页
    | 1151  // 发现栏 - 我的订单
    | 1152  // 订阅号视频
    | 1153  // "识物"结果页
    | 1154  // 朋友圈内打开"单页模式"
    | 1155  // "单页模式"打开小程序
    | 1157  // 服务号会话页
    | 1158  // 群工具
    | 1160  // 群待办
    | 1167  // H5 通过开放标签打开小程序
    | 1168  // 移动应用直接运行小程序
    | 1169  // 发现栏小程序主入口，各个生活服务入口
    | 1171  // 微信运动记录（仅安卓）
    | 1173  // 聊天素材用小程序打开
    | 1175  // 视频号主页商店入口
    | 1176  // 视频号直播间主播打开小程序
    | 1177  // 视频号直播商品
    | 1178  // 在电脑打开手机上打开的小程序
    | 1179  // #话题页打开小程序
    | 1181  // 网站应用打开 PC 小程序
    | 1183  // PC 微信 - 小程序面板 - 发现小程序 - 搜索
    | 1184  // 视频号链接打开小程序
    | 1185  // 群公告
    | 1186  // 收藏 - 笔记
    | 1187  // 浮窗（8.0 版本起）
    | 1189  // 表情雨广告
    | 1191  // 视频号活动
    | 1192  // 企业微信联系人 profile 页
    | 1193  // 视频号主页服务菜单
    | 1194  // URL Link
    | 1195  // 视频号主页商品 tab
    | 1196  // 个人状态打开小程序
    | 1197  // 视频号主播从直播间返回小游戏
    | 1198  // 视频号开播界面打开小游戏
    | 1200  // 视频号广告
    | 1201  // 视频号广告详情页
    | 1202  // 企微客服号会话打开小程序卡片
    | 1203  // 微信小程序压测工具的请求
    | 1206  // 视频号小游戏直播间
    | 1207  // 企微客服号会话打开小程序文字链
    | 1208  // 聊天打开商品卡片
    | 1212  // 青少年模式申请页
    | 1215  // 广告预约
    | 1216  // 视频号订单中心
    | 1223  // 安卓桌面 Widget
    | 1228  // 视频号原生广告组件
    | 1231  // 动态消息提醒入口

/**
 * ========================================================================
 * LaunchShowOption 接口
 * ========================================================================
 * 小程序启动和显示时的参数对象
 * 用于 onLaunch 和 onShow 生命周期回调
 * @example
 * ```typescript
 * onLaunch(options: LaunchShowOption) {
 *   console.log('启动路径:', options.path)        // 如: 'pages/index/index'
 *   console.log('启动参数:', options.query)       // 如: { id: '123' }
 *   console.log('场景值:', options.scene)         // 如: 1001
 *   console.log('分享票据:', options.shareTicket) // 群分享时存在
 *   // 判断来源
 *   if (options.referrerInfo) {
 *     console.log('来源 AppId:', options.referrerInfo.appId)
 *   }
 * }
 * ```
 */
interface LaunchShowOption {
    /** 打开小程序的路径 @example 'pages/index/index' */
    path: string
    /** 打开小程序的 query 参数 @example { id: '123', type: 'detail' } */
    query: any
    /**
     * 打开小程序的场景值
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/scene-list.html
     */
    scene: SceneValues
    /**
     * shareTicket，详见获取更多转发信息
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/open-ability/share.html#获取更多转发信息
     */
    shareTicket: string
    /**
     * 当场景为由从另一个小程序或公众号或App打开时，返回此字段
     * 返回有效 referrerInfo 的场景：
     * - 1020: 公众号 profile 页相关小程序列表（来源公众号）
     * - 1035: 公众号自定义菜单（来源公众号）
     * - 1036: App 分享消息卡片（来源App）
     * - 1037: 小程序打开小程序（来源小程序）
     * - 1038: 从另一个小程序返回（来源小程序）
     * - 1043: 公众号模板消息（来源公众号）
     * - 1069: 移动应用（来源App）
     * @example { appId: 'wxabcdef123456', extraData: {} }
     */
    referrerInfo?: {
        appId: string  // 来源小程序、公众号或 App 的 appId
        extraData?: any  // 来源小程序传过来的数据
    }
    /**
     * 打开的文件信息数组，只有从聊天素材场景打开（scene为1173）才会携带该参数
     * @example [{ path: 'https://...', name: 'file.pdf', size: 1024 }]
     */
    forwardMaterials?: Array<{
        type: 'image' | 'video' | 'file'  // 文件类型
        name: string  // 文件名
        path: string  // 文件路径
        size: number  // 文件大小（字节）
    }>
    /** 聊天类型。从微信群聊/单聊打开小程序时，chatType 表示具体微信群聊/单聊类型 */
    chatType?:
        | 1  // 微信联系人单聊
        | 2  // 企业微信联系人单聊
        | 3  // 普通微信群聊
        | 4  // 企业微信互通群聊

    /**
     * API 类别
     * 需要基础库版本：2.20.0
     * 不同类别下的 API 限制（X 表示被限制，✓ 表示可用，未列出的 API 不限制）：
     * | API                              | default | nativeFunctionalized | browseOnly | embedded |
     * |----------------------------------|---------|----------------------|------------|----------|
     * | navigateToMiniProgram            |         | X                    | X          |          |
     * | openSetting                      |         |                      | X          |          |
     * | <button open-type="share">       |         | X                    | X          | X        |
     * | <button open-type="feedback">    |         |                      | X          |          |
     * | <button open-type="open-setting">|         |                      | X          |          |
     * | openEmbeddedMiniProgram          |         | X                    | X          | X        |
     */
    apiCategory:
        | 'default'  // 默认类别
        | 'nativeFunctionalized'  // 原生功能化，视频号直播商品、商品橱窗等场景打开的小程序
        | 'browseOnly'  // 仅浏览，朋友圈快照页等场景打开的小程序
        | 'embedded'  // 内嵌，通过打开半屏小程序能力打开的小程序
        | 'chatTool'  // 聊天工具，通过打开聊天工具能力打开的小程序
}

/**
 * ========================================================================
 * App 实例接口
 * ========================================================================
 * App() 构造器的参数对象
 * 包含小程序的生命周期回调和全局数据
 */
interface AppInstance {
    /**
     * 生命周期回调—监听小程序初始化
     * 小程序初始化完成时触发，全局只触发一次
     * @param options 启动参数
     * @example
     * ```typescript
     * onLaunch(options) {
     *   console.log('小程序初始化', options)
     *   // 初始化全局数据
     *   this.globalData.userInfo = null
     * }
     * ```
     */
    onLaunch(options: LaunchShowOption): void

    /**
     * 生命周期回调—监听小程序显示
     * 小程序启动，或从后台进入前台显示时触发
     * @param options 显示参数
     * @example
     * ```typescript
     * onShow(options) {
     *   console.log('小程序显示', options)
     *   // 刷新数据
     * }
     * ```
     */
    onShow(options: LaunchShowOption): void

    /**
     * 生命周期回调—监听小程序隐藏
     * 小程序从前台进入后台时触发
     * @example
     * ```typescript
     * onHide() {
     *   console.log('小程序隐藏')
     *   // 保存数据
     * }
     * ```
     */
    onHide(): void

    /**
     * 错误监听函数
     * 小程序发生脚本错误或 API 调用失败时触发
     * @param error 错误信息，包含堆栈
     * @example
     * ```typescript
     * onError(error) {
     *   console.error('小程序错误:', error)
     *   // 上报错误
     * }
     * ```
     */
    onError(error: string): void

    /**
     * 页面不存在监听函数
     * 小程序要打开的页面不存在时触发，会带上页面信息回调该函数
     * **注意事项：**
     * 1. 如果开发者没有添加 `onPageNotFound` 监听，当跳转页面不存在时，将推入微信客户端原生的页面不存在提示页面
     * 2. 如果 `onPageNotFound` 回调中又重定向到另一个不存在的页面，将推入微信客户端原生的页面不存在提示页面，并且不再回调 `onPageNotFound`
     * **最低基础库版本：** 1.9.90
     * @param options 页面不存在参数
     * @example
     * ```typescript
     * onPageNotFound(options) {
     *   wx.redirectTo({
     *     url: '/pages/index/index'
     *   })
     * }
     * ```
     */
    onPageNotFound(res: {
        path: string  // 不存在页面的路径
        query: any  // 打开不存在页面的 query 参数
        isEntryPage: boolean  // 是否本次启动的首个页面（例如从分享等入口进来，首个页面是开发者配置的分享页面）
    }): void

    /**
     * 未处理的 Promise 拒绝监听函数
     * 小程序有未处理的 Promise 拒绝时触发
     * 也可以使用 wx.onUnhandledRejection 绑定监听
     * **最低基础库版本：** 2.10.0
     * @see https://developers.weixin.qq.com/miniprogram/dev/api/base/app/app-event/wx.onUnhandledRejection.html
     */
    onUnhandledRejection?: (res: {
        reason: string  // 拒绝原因，一般是 Error 对象
        promise: Promise<any>  // 被拒绝的 Promise 对象
    }) => void
    /**
     * 主题变更监听函数
     * 系统切换主题时触发
     * 也可以使用 wx.onThemeChange 绑定监听
     * **最低基础库版本：** 2.11.0
     */
    onThemeChange?: (res: {
        theme: 'dark' | 'light'  // 主题类型：'dark' 或 'light'
    }) => void

    [key: string]: any
}

/**
 * ============================================================================
 * 全局声明
 * ============================================================================
 */

/**
 * App 构造器
 * 用于注册小程序实例
 * @see https://developers.weixin.qq.com/miniprogram/dev/reference/api/App.html
 */
declare let App: (options: Partial<AppInstance>) => void

/**
 * getApp 方法
 * 获取小程序全局唯一的 App 实例
 * @see https://developers.weixin.qq.com/miniprogram/dev/reference/api/getApp.html
 * @example
 * ```typescript
 * const app = getApp()
 * console.log(app.globalData)
 * ```
 */
declare let getApp: (options?: {
    /**
     * 在 `App` 未定义时返回默认实现
     * 当App被调用时，默认实现中定义的属性会被覆盖合并到App中
     * 一般用于独立分包
     * **最低基础库版本：** 2.2.4
     * @example const app = getApp({ allowDefault: true })
     */
    allowDefault?: boolean
}) => AppInstance