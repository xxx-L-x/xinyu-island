# 心屿 · 像素心情小岛

[在线体验](https://xinyu-island.ultra-laundry.workers.dev/) · [进入演示模式](https://xinyu-island.ultra-laundry.workers.dev/?demo=1)

心屿是一款面向日常生活的像素风心情日记。写下心情，看岛上的天气变化，轻触云朵回顾今天的记录。你还可以在小屋里和 AI 好友聊天，把烦恼投入壁炉，或在海边投递漂流瓶。花圃和回忆页记录长期变化。

## 本地体验

直接用浏览器打开 public/index.html 即可体验静态功能。演示模式使用示例数据和模拟回复。日记保存在浏览器本地，换设备前请导出备份。

## 开发

前端源码和美术资源位于 src 目录。在项目根目录使用 Node.js 运行 `node build.cjs`，生成 public/index.html。构建无需安装第三方依赖。

worker.mjs 提供 AI 请求转发，wrangler.json 配置 Cloudflare Workers。可使用 `npx wrangler dev` 在本地启动完整服务。真实聊天需用户自行提供 API Key，请求会经服务端转发给所选模型服务。请勿将密钥写入源码或上传到仓库。
