# palserver-GUI 二次开发环境

## 推荐运行库

- Windows 10/11 x64
- Node.js 20.20.2、npm 10.8.2（项目内 `.tools` 使用便携版）
- Git
- Microsoft Visual C++ 2015-2022 x64 Runtime
- Python 3.11 和 Visual Studio 2022 Build Tools 仅在原生模块需要本机编译时使用

项目基于 Electron 26、React 18、TypeScript 5、Webpack 5。不要直接使用系统 Node 24 安装依赖；旧版 Electron 构建链和原生模块可能不兼容。

## 本机代理

本机 `.npmrc` 已使用 `http://127.0.0.1:7897`。它被 `.gitignore` 忽略，不会把个人代理配置提交到仓库；`.npmrc.example` 可作为其他开发机的模板。

## engine 资源

源码仓库没有提交 `assets/engine`。开发运行需要该目录中的 SteamCMD、服务器模板、图标和在线地图资源。本机开发环境使用目录联接指向已安装 release 的资源：

```text
assets/engine -> C:\Users\xianka\AppData\Local\Programs\palserver-gui\resources\assets\engine
```

制作可独立分发的安装包前，应把完整 engine 资源放入 `assets/engine`，不要依赖只在本机存在的联接。

## 常用命令

在 PowerShell 中运行：

```powershell
.\scripts\dev.ps1 install
.\scripts\dev.ps1 start
.\scripts\dev.ps1 lint
.\scripts\dev.ps1 build
.\scripts\dev.ps1 test
.\scripts\dev.ps1 check
.\scripts\dev.ps1 package
```

- `install`：严格按照 `package-lock.json` 安装依赖并构建开发 DLL。
- `start`：启动 Webpack 开发服务器；主进程由项目脚本继续启动。
- `build`：生成生产版 main/renderer bundle。
- `check`：依次执行完整类型检查、Jest 测试和生产构建；提交前必须通过。
- `package`：生成 NSIS 安装包，输出到 `release/build`。

## GitHub 提交流程

推荐先 Fork 原仓库，在自己的 Fork 中创建功能分支，再向
`Dalufishe/palserver-GUI` 提交 Pull Request。Fork 用于保存和发布你的长期版本，
Pull Request 用于把通用修复贡献回原项目，两者配合使用。

每项功能或修复使用独立分支，例如：

```powershell
git switch -c feature/palworld-api-1.0
.\scripts\dev.ps1 check
git add <本次修改的文件>
git commit -m "feat: support Palworld 1.0 API"
git push -u origin feature/palworld-api-1.0
```

不要把 `.npmrc`、`.tools`、`assets/engine`、真实服务器存档或密码提交到 Git。

开发服务默认使用 `1212` 端口。Palworld 实例、存档和服务器设置仍位于 `%LOCALAPPDATA%\palserver-gui\instances`，不要将真实存档或密码提交到仓库。
