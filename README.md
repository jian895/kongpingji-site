# 重庆空瓶记化妆品有限公司官网

静态单页网站，使用 HTML、CSS 和原生 JavaScript。图片、品牌标识和中文标题字体均由本站提供，无需安装依赖或构建。

## 本地预览

在仓库根目录运行以下命令，打开 [本地首页](http://localhost:3000/)。

```sh
python3 -m http.server 3000
```

也可以直接打开 `index.html` 浏览。复制微信号功能优先使用剪贴板 API，建议通过 localhost 或 HTTPS 测试。

## 维护

- `index.html` 包含首页轮播、公司介绍、品牌名录、渠道、团队与联系方式。新增品牌时同步更新品牌数、首屏文案和 `data-type` 分类。联系电话与微信同号，复制功能直接读取 `tel:` 链接。
- `style.css` 定义排版、色彩、动画和响应式布局。`site.js` 负责菜单、轮播、筛选与复制。轮播支持按钮、左右方向键与触摸滑动。
- `assets/images/` 中的美妆、门店与重庆城市画面均为 AI 生成的视觉示意。轮播按屏幕比例选用横图或 `-portrait.webp` 竖图。
- `assets/brands-black/` 沿用原站合作品牌标识。`assets/mark.svg` 基于原站图形标志。`assets/og.png` 是分享卡片。
- `assets/fonts/` 包含 Noto Serif CJK SC Regular 的中文子集和 SIL OFL 许可证。修改标题时，字库未收录的字符会使用系统字体。
- 保留了原有锚点 `#main`、`#hero`、`#c1` 至 `#c4`、`#instant` 和 `#contact`。

## 部署

兼容 GitHub Pages 从 `main` 分支根目录发布。保留 `.nojekyll` 和指定域名 `kongpingji.cn` 的 `CNAME` 文件。

发布前核对合作品牌的公开展示许可、品类和联系信息。如有 ICP 备案号，请在页脚预留位置填写。
