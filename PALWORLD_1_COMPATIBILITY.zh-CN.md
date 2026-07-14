# Palworld 1.0 专用服务器兼容说明

适配基准：Palworld 专用服务器 `v1.0.0.100427`。

官方资料：

- 配置参数：https://docs.palworldgame.com/settings-and-operation/configuration/
- 启动参数：https://docs.palworldgame.com/settings-and-operation/arguments/
- 管理命令：https://docs.palworldgame.com/settings-and-operation/commands/
- REST API：https://docs.palworldgame.com/category/rest-api/

## 已适配

- 每次读取实例设置时，以实例目录中的 `DefaultPalWorldSettings.ini` 补齐新版默认参数，保留用户已经修改的值。
- INI 转换器支持嵌套括号、逗号、引号、负数和空值，不再破坏 `CrossplayPlatforms`、`DenyTechnologyList` 等结构化参数。
- 世界设置界面覆盖 104 个参数；服务器管理页另外覆盖名称、密码、端口、RCON 和 REST API 等 10 个参数。
- `Difficulty`、`bActiveUNKO`、`Region`、`bUseAuth`、`BanListURL` 属于保留、内部或不建议普通用户修改的参数，不在图形界面中暴露。
- 踢出、封禁和解除封禁使用官方 REST API。
- 新建实例默认关闭 UE4SS、PalDefender 和依赖 PalDefender 的日志功能。
- 独立进程模式下，关闭 GUI 不再带走服务器；重开 GUI 会从实例运行标记恢复服务器状态，并阻止重复启动同一实例。
- 每次 RCON 查询结束后主动关闭连接，避免监控轮询长期占用本地 TCP 连接。

## 第三方插件功能

“给予帕鲁”“给予物品”“给予经验”“设置管理员”“按 IP 封禁”和旧日志页面依赖 PalDefender，并非 Palworld 官方 RCON 功能。仓库捆绑的旧 PalDefender/UE4SS 未兼容 Palworld 1.0；在插件作者发布兼容版并完成验证前，不应默认加载。

## 跨界帕鲁终端

目标实例的 REST `/settings` 已确认：

- `bAllowGlobalPalboxExport=true`
- `bAllowGlobalPalboxImport=true`
- `CrossplayPlatforms=(Steam,Xbox,PS5,Mac)`

存档目录中没有 `WorldOption.sav` 覆盖 INI，但游戏仍提示世界设置禁止复原。当前更像 Palworld 1.0 服务端/客户端自身问题，而不是 GUI 没有写入参数。继续排查时应保留存档备份，并优先验证 Pocketpair 后续服务端补丁。

## 修改配置的安全要求

不要在专用服务器运行时直接重写 `PalWorldSettings.ini`。服务器退出时可能回写旧配置，应先保存世界并完整停服，再迁移或修改配置。
