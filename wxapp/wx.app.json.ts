/**
 * ============================================================================
 * 微信小程序全局配置类型定义
 * ============================================================================
 * 本文件包含微信小程序全局配置文件 app.json 的完整类型定义
 * 小程序根目录下的 app.json 文件用来对微信小程序进行全局配置
 * @see https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/app.html
 * @example
 * ```json
 * {
 *   "pages": ["pages/index/index", "pages/logs/logs"],
 *   "window": {
 *     "navigationBarTitleText": "Demo"
 *   },
 *   "tabBar": {
 *     "list": [
 *       { "pagePath": "pages/index/index", "text": "首页" },
 *       { "pagePath": "pages/logs/logs", "text": "日志" }
 *     ]
 *   },
 *   "networkTimeout": {
 *     "request": 10000,
 *     "downloadFile": 10000
 *   },
 *   "debug": true
 * }
 * ```
 */

/**
 * 全局配置接口
 * 小程序根目录下的 app.json 文件用来对微信小程序进行全局配置
 */
export interface AppConfig {
    /**
     * 小程序默认启动首页
     * 指定小程序的默认启动路径（首页），常见情景是从微信聊天列表页下拉启动、小程序列表启动等
     * 如果不填，将默认为 pages 列表的第一项
     * 不支持带页面路径参数
     * @example "pages/index/index"
     */
    entryPagePath?: string

    /**
     * 页面路径列表
     * 用于指定小程序由哪些页面组成，每一项都对应一个页面的路径（含文件名）信息
     * 文件名不需要写文件后缀，框架会自动去寻找对应位置的 .json, .js, .wxml, .wxss 四个文件进行处理
     * 未指定 entryPagePath 时，数组的第一项代表小程序的初始页面（首页）
     * @example ["pages/index/index", "pages/logs/logs"]
     */
    pages: string[]

    /**
     * 全局的默认窗口表现
     * 用于设置小程序的状态栏、导航条、标题、窗口背景色
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/app.html#window
     */
    window?: WindowConfig

    /**
     * 底部 tab 栏的表现
     * 如果小程序是一个多 tab 应用（客户端窗口的底部或顶部有 tab 栏可以切换页面），可以通过 tabBar 配置项指定 tab 栏的表现
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/app.html#tabBar
     */
    tabBar?: TabBarConfig

    /**
     * 网络超时时间
     * 各类网络请求的超时时间，单位均为毫秒
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/app.html#networkTimeout
     */
    networkTimeout?: {
        /** wx.request 的超时时间，单位：毫秒，默认值：60000 */
        request?: number
        /** wx.connectSocket 的超时时间，单位：毫秒，默认值：60000 */
        connectSocket?: number
        /** wx.uploadFile 的超时时间，单位：毫秒，默认值：60000 */
        uploadFile?: number
        /** wx.downloadFile 的超时时间，单位：毫秒，默认值：60000 */
        downloadFile?: number
    }

    /**
     * 是否开启 debug 模式
     * 可以在开发者工具中开启 debug 模式，在开发者工具的控制台面板，调试信息以 info 的形式给出
     * 默认值：false
     */
    debug?: boolean

    /**
     * 是否启用插件功能页
     * 插件所有者小程序需要设置这一项来启用插件功能页
     * 默认值：false
     * 最低版本：2.1.0
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/plugin/functional-pages.html
     */
    functionalPages?: boolean

    /**
     * 分包结构配置
     * 启用分包加载时，声明项目分包结构
     * 写成 subPackages 也支持
     * 最低版本：1.7.3
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/subpackages.html
     */
    subpackages?: {
        /** 分包根目录 */
        root: string
        /** 分包别名，分包预下载时可以使用 */
        name?: string
        /** 分包页面路径，相对于分包根目录 */
        pages: string[]
        /** 分包是否是独立分包 */
        independent?: boolean
        /** 分包入口文件 */
        entry: string
    }[]


    /**
     * Worker 代码放置的目录
     * 使用 Worker 处理多线程任务时，设置 Worker 代码放置的目录
     * 最低版本：1.9.90
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/workers.html
     */
    workers?: string

    /**
     * 需要在后台使用的能力
     * 申明需要后台运行的能力，类型为数组
     * 目前支持以下项目：
     * - `audio` 后台音乐播放
     * - `location` 后台定位
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/ability/background.html
     */
    requiredBackgroundModes?: ('audio' | 'location')[]

    /**
     * 调用的地理位置相关隐私接口
     * 自 2022 年 7 月 14 日后发布的小程序，使用地理位置相关接口时，需要声明该字段
     * 若使用以上接口，均需在小程序管理后台，「开发」-「开发管理」-「接口设置」中自助开通该接口权限
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/app.html#requiredPrivateInfos
     */
    requiredPrivateInfos?: (
        | 'getFuzzyLocation'           // 获取模糊地理位置
        | 'getLocation'                // 获取精确地理位置
        | 'onLocationChange'           // 监听实时地理位置变化事件
        | 'startLocationUpdate'        // 接收位置消息（前台）
        | 'startLocationUpdateBackground'  // 接收位置消息（前后台）
        | 'chooseLocation'             // 打开地图选择位置
        | 'choosePoi'                  // 打开POI列表选择位置
        | 'chooseAddress'              // 获取用户地址信息
    )[]

    /**
     * 使用到的插件
     * 声明小程序需要使用的插件
     * 最低版本：1.9.6
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/plugin/using.html
     */
    plugins?: Record<string, {
        /** 插件的版本号 */
        version: string
        /** 插件的 appid */
        provider: string
    }>

    /**
     * 分包预下载规则
     * 声明分包预下载的规则
     * 最低版本：2.3.0
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/subpackages/preload.html
     */
    preloadRule?: Record<string, {
        /** 进入页面后预下载分包的 root 或 name，__APP__ 表示主包 */
        packages: string[]
        /** 在指定网络下预下载，可选值：all / wifi，默认值：wifi */
        network?: 'all' | 'wifi'
    }>

    /**
     * PC 小程序是否支持用户任意改变窗口大小（包括最大化窗口）；iPad 小程序是否支持屏幕旋转
     * 默认值：false
     * 最低版本：2.3.0
     */
    resizable?: boolean

    /**
     * 全局自定义组件配置
     * 在 app.json 中声明的自定义组件视为全局自定义组件，在小程序内的页面或自定义组件中可以直接使用而无需再声明
     * 最低版本：开发者工具 1.02.1810190
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/custom-component/
     */
    usingComponents?: Record<string, string>

    /**
     * 小程序接口权限相关设置
     * 最低版本：微信客户端 7.0.0
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/app.html#permission
     */
    permission?: {
        /** 位置相关权限声明 */
        'scope.userLocation'?: {
            /** 小程序获取权限时展示的接口用途说明，最长 30 个字符 */
            desc: string
        }
    }

    /**
     * 指明 sitemap.json 的位置
     * 默认值：'sitemap.json'
     */
    sitemapLocation: string

    /**
     * 指定使用升级后的 weui 样式
     * 最低版本：2.8.0
     * 微信客户端 7.0 开始，UI 界面进行了大改版。小程序也进行了基础组件的样式升级。app.json 中配置 "style": "v2"可表明启用新版的组件样式。
     * 本次改动涉及的组件有 button icon radio checkbox switch slider。可前往小程序示例进行体验。
     */
    style?: string

    /**
     * 指定需要引用的扩展库
     * 最低版本：2.2.1
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/app.html#useExtendedLib
     */
    useExtendedLib?: {
        /** 多端开发框架 */
        kbone?: boolean
        /** WeUI 组件库 */
        weui?: boolean
    }

    /**
     * 微信消息用小程序打开
     * 最低版本：微信客户端 7.0.9
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/app.html#entranceDeclare
     */
    entranceDeclare?: {
        locationMessage?: {
            path: string
            query?: string
        }
    }

    /**
     * 小程序支持 DarkMode
     * 最低版本：2.11.0
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/ability/darkmode.html
     */
    darkmode?: boolean

    /**
     * 指明 theme.json 的位置
     * 当配置 darkmode: true 时，当前配置文件为必填项
     */
    themeLocation?: string

    /**
     * 配置自定义组件代码按需注入
     * 目前仅支持值 requiredComponents，代表开启小程序「按需注入」特性
     * 最低版本：2.11.1
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/ability/lazyload.html
     */
    lazyCodeLoading?: 'requiredComponents'

    /**
     * 单页模式相关配置
     * 最低版本：2.12.0
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/app.html#singlePage
     */
    singlePage?: {
        /** 导航栏与页面的相交状态
         * 可选值：'float' | 'squeezed'
         * 默认值：自动调整，若原页面是自定义导航栏，则为 float，否则为 squeezed
         */
        navigationBarFit?: 'float' | 'squeezed'
    }

    /**
     * 聊天素材小程序打开相关配置
     * 最低版本：2.14.3
     */
    supportedMaterials?: {
        /** 聊天素材小程序打开的页面路径 */
        path?: string
    }

    /**
     * 定制化型服务商票据
     */
    serviceProviderTicket?: string

    /**
     * 半屏小程序 appId
     * 指定小程序可通过 wx.openEmbeddedMiniProgram 打开的小程序名单
     * 最低版本：2.20.1
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/app.html#embeddedAppIdList
     */
    embeddedAppIdList?: string[]

    /**
     * 视频号直播半屏场景设置
     * 最低版本：2.18.0
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/app.html#halfPage
     */
    halfPage?: {
        /** 视频号直播打开的第一个页面的全屏状态使用自定义顶部
         * 可选值：'default' | 'custom'
         */
        firstPageNavigationStyle?: 'default' | 'custom'
    }

    /**
     * 调试相关配置
     * 最低版本：2.22.1
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/app.html#debugOptions
     */
    debugOptions?: {
        /** 是否开启 FPS 面板
         * 默认值：false
         */
        enableFPSPanel?: boolean
    }

    /**
     * touch 事件监听是否为 passive
     * 最低版本：2.24.1
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/app.html#enablePassiveEvent
     */
    enablePassiveEvent?:
        | boolean
        | {
              /** 是否设置 touchstart 事件为 passive */
              touchstart?: boolean
              /** 是否设置 touchmove 事件为 passive */
              touchmove?: boolean
              /** 是否设置 wheel 事件为 passive */
              wheel?: boolean
          }

    /**
     * 自定义模块映射规则
     * 用来自定义模块路径的映射规则
     * 配置后，会对 require 里的模块路径进行规则匹配并映射成配置的路径
     * 如果命中多条映射规则，则取最长的命中规则
     * 注意：resolveAlias 进行的是路径匹配，其中的 key 和 value 须以 /* 结尾
     * 如果在 project.config.json 中指定了 miniprogramRoot，则 /* 指代的根目录是 miniprogramRoot 对应的路径
     * @example
     * {
     *   "resolveAlias": {
     *     "~/*": "/*",                    // ~/mod.js -> mod.js
     *     "~/origin/*": "origin/*",       // ~/origin/mod.js -> origin/mod.js
     *     "@utils/*": "utils/*",          // @utils/mod.js -> utils/mod.js
     *     "subBUtils/*": "subpackageB/utils/*"  // subBUtils/mod.js -> subpackageB/utils/mod.js
     *   }
     * }
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/app.html#resolveAlias
     */
    resolveAlias?: Record<string, string>

    /**
     * 全局默认的渲染后端
     * 可选值：'webview' | 'skyline'
     * 默认值：'webview'
     * 最低版本：2.30.4
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/runtime/skyline/introduction.html
     */
    renderer?: 'webview' | 'skyline'

    /**
     * 渲染后端选项
     * 最低版本：2.31.1
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/app.html#rendererOptions
     */
    rendererOptions?: {
        /** Skyline 渲染引擎的相关配置项 */
        skyline?: {
            /** 开启默认 Block 布局，默认值：false */
            defaultDisplayBlock?: boolean
            /** 开启默认 ContentBox 盒模型，默认值：false */
            defaultContentBox?: boolean
            /** 开启 tag 选择器全局匹配，默认值：'isolated' */
            tagNameStyleIsolation?: 'isolated' | 'legacy'
            /** 开启 scroll-view 自动撑开，默认值：false */
            enableScrollViewAutoSize?: boolean
            /** 关闭 Skyline AB 实验，默认值：false */
            disableABTest?: boolean
        }
    }

    /**
     * 组件框架
     * 可选值：'exparser' | 'glass-easel'
     * 默认值：'exparser'
     * 最低版本：2.30.4
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/custom-component/glass-easel/migration.html
     */
    componentFramework?: 'exparser' | 'glass-easel'

    /**
     * 多端模式场景接入身份管理服务时开启小程序授权页相关配置
     * @see https://developers.weixin.qq.com/miniprogram/dev/platform-capabilities/miniapp/quickstart/auth.html
     */
    miniApp?: Record<string, any>

    /**
     * 静态资源发布平台配置
     * 正常情况下默认所有资源文件都被打包发布到所有平台，可以通过 static 字段配置特定每个目录/文件只能发布到特定的平台
     * @see https://developers.weixin.qq.com/miniprogram/dev/platform-capabilities/miniapp/pre-read/condition-compile.html
     */
    static?: Record<string, any>

    /**
     * 配置是否将 rpx 单位转换为 vw 单位
     * 开启后能修复某些 rpx 下的精度问题
     * 最低版本：3.3.0
     */
    convertRpxToVw?: boolean

    /**
     * 聊天工具分包配置
     * 指定聊天工具对应的独立分包
     * 最低版本：3.7.8
     * @example
     * {
     *   "chatTools": [
     *     {
     *       "root": "packageChatTool",
     *       "entryPagePath": "pages/activity_create/index",
     *       "desc": "群签到工具",
     *       "scopes": ["scope.userLocation"]
     *     }
     *   ]
     * }
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/app.html#chatTools
     */
    chatTools?: {
        /** 分包根目录 */
        root: string
        /** 聊天工具启动路径 */
        entryPagePath: string
        /** 聊天工具描述 */
        desc: string
        /** 分包中会使用的 scope 权限 */
        scopes?: string[]
    }[]
}

/**
 * 窗口配置
 * 用于设置小程序的状态栏、导航条、标题、窗口背景色
 */
export interface WindowConfig {
    /** 导航栏背景颜色，如 #000000，默认值：#000000 */
    navigationBarBackgroundColor?: string
    /** 导航栏标题、状态栏颜色，仅支持 black / white，默认值：white */
    navigationBarTextStyle?: 'black' | 'white'
    /** 导航栏标题文字内容 */
    navigationBarTitleText?: string
    /**
     * 导航栏样式
     * 可选值：'default' | 'custom'
     * 默认值：'default'
     * 最低版本：iOS/Android 微信客户端 6.6.0，Windows/Mac 微信基础库 3.6.1
     */
    navigationStyle?: 'default' | 'custom'
    /**
     * 在非首页、非页面栈最底层页面或非tabbar内页面中的导航栏展示home键
     * 默认值：false
     * 最低版本：微信客户端 8.0.24
     */
    homeButton?: boolean
    /** 窗口的背景色，默认值：#ffffff */
    backgroundColor?: string
    /** 下拉 loading 的样式，仅支持 dark / light，默认值：dark */
    backgroundTextStyle?: 'dark' | 'light'
    /** 顶部窗口的背景色，仅 iOS 支持，默认值：#ffffff，最低版本：微信客户端 6.5.16 */
    backgroundColorTop?: string
    /** 底部窗口的背景色，仅 iOS 支持，默认值：#ffffff，最低版本：微信客户端 6.5.16 */
    backgroundColorBottom?: string
    /** 是否开启全局的下拉刷新，默认值：false */
    enablePullDownRefresh?: boolean
    /** 页面上拉触底事件触发时距页面底部距离，单位为 px，默认值：50 */
    onReachBottomDistance?: number
    /**
     * 屏幕旋转设置
     * 支持 auto / portrait / landscape
     * 默认值：portrait
     * 最低版本：2.4.0 (auto) / 2.5.0 (landscape)
     */
    pageOrientation?: 'auto' | 'portrait' | 'landscape'
    /**
     * 重新启动策略配置
     * 最低版本：2.8.0
     * 可选值：
     * - `homePage`（默认值）：如果从这个页面退出小程序，下次将从首页冷启动
     * - `homePageAndLatestPage`：如果从这个页面退出小程序，下次冷启动后立刻加载这个页面，页面的参数保持不变（不可用于 tab 页）
     */
    restartStrategy?: 'homePage' | 'homePageAndLatestPage'
    /**
     * 页面初始渲染缓存配置
     * 支持 static / dynamic
     * 最低版本：2.11.1
     */
    initialRenderingCache?: 'static' | 'dynamic'
    /**
     * 切入系统后台时，隐藏页面内容，保护用户隐私
     * 支持 hidden / none
     * 默认值：none
     * 最低版本：2.15.0
     */
    visualEffectInBackground?: 'hidden' | 'none'
    /**
     * 控制预加载下个页面的时机
     * 支持 static / manual / auto
     * 默认值：static
     * 最低版本：2.15.0
     */
    handleWebviewPreload?: 'static' | 'manual' | 'auto'
}

/**
 * TabBar 配置
 * 如果小程序是一个多 tab 应用，可以通过 tabBar 配置项指定 tab 栏的表现
 */
export interface TabBarConfig {
    /** tab 上的文字默认颜色，仅支持十六进制颜色 */
    color: string
    /** tab 上的文字选中时的颜色，仅支持十六进制颜色 */
    selectedColor: string
    /** tab 的背景色，仅支持十六进制颜色 */
    backgroundColor: string
    /** tabbar 上边框的颜色，仅支持 black / white，默认值：black */
    borderStyle?: 'black' | 'white'
    /** tab 的列表，最少 2 个、最多 5 个 tab */
    list: {
        /** 页面路径，必须在 pages 中先定义 */
        pagePath: string
        /** tab 上按钮文字 */
        text: string
        /** 图片路径，icon 大小限制为 40kb，建议尺寸为 81px * 81px，不支持网络图片 */
        iconPath?: string
        /** 选中时的图片路径，icon 大小限制为 40kb，建议尺寸为 81px * 81px，不支持网络图片 */
        selectedIconPath?: string
    }[]
    /** tabBar 的位置，仅支持 bottom / top，默认值：bottom */
    position?: 'bottom' | 'top'
    /**
     * 自定义 tabBar
     * 默认值：false
     * 最低版本：2.5.0
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/ability/custom-tabbar.html
     */
    custom?: boolean
}

/** 默认导出全局配置类型 */
export default AppConfig
