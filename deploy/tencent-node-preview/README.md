# 腾讯网站入口

正式入口：<https://yangwangxingkong.cyou/>，2026-11-20 已绑定。阿里云 DNS 的根记录 `@` 为 CNAME，指向腾讯分配的 `yangwangxingkong.cyou.pages.dnsoe6.com`；保留 `edgeonereclaim` TXT 归属验证记录。腾讯免费证书已部署，自动续期，强制 HTTPS 已开启。加速区域仍为全球可用区（不含中国大陆）。

项目：`yangwang-xingkong`（`makers-moztjezfe4et`）。备用默认域名为 `yangwang-xingkong-bfccnebz.edgeone.dev`；该默认域名在大陆访问仍需腾讯控制台生成的三小时预览链接。自定义域名不使用预览签名。

静态页面由腾讯提供，Node 云函数将请求转发到既有 Cloudflare Worker。账号、学习记录和 DeepSeek 配置共用原服务，不在腾讯另建数据库或复制大模型密钥。

先在仓库根目录执行 `npm run build`；如果修改了后端代码，还需先按 `wrangler.public.jsonc` 发布 Worker。然后在本目录执行以下 PowerShell 命令，仅复制公开静态文件：

```powershell
node --input-type=module -e 'import{cp}from"node:fs/promises";import{resolve,relative,sep}from"node:path";const src=resolve("../../dist");await cp(src,"public",{recursive:true,filter:p=>!relative(src,p).split(sep).some(x=>x.startsWith(".")||x==="server")});'
if ($LASTEXITCODE -ne 0) { throw '静态文件准备失败。' }
node proxy.test.mjs
if ($LASTEXITCODE -ne 0) { throw '转发检查失败。' }
npx edgeone@1.6.47 makers deploy --site china --area overseas --name yangwang-xingkong --skip-ai-gateway-sync --json
```

`public/`、`.edgeone/`、`.env` 和部署包不应提交或作为源码上传。腾讯构建只发布 `public/` 与已编译的云函数。

入口固定校验 `proxy.mjs` 中的 `allowedOrigins`，包含正式域名与备用默认域名；更换域名时需同时更新白名单、`publicOrigin` 和回归测试。腾讯运行时会解析 `request.body`，转发使用 `request.arrayBuffer()` 保留原始正文。转发保留登录 Cookie，拒绝跨站写入，并将上游跳转改回当前公开入口。

当前试用流量共用上游注册 IP 限额；组织大批学生集中注册前需补充可信客户端 IP 传递和负载验证。
