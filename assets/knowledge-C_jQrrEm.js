const e=[{id:"kb-pitfalls",category:"frontend",title:"踩坑手册 · 28 条实战实录",date:"2026-11-12",tags:["踩坑","排错","实战"],desc:"18 个 demo 做下来真实踩过的坑：大屏 scale 跑偏、无头截图黑屏假象、Cesium shader 失效……每条都是「症状 → 原因 → 解法 → 验证法」。",body:`## 这本手册怎么用
做 18 个 3D demo 的过程中，每踩一个坑就记一条，攒到 28 条。格式固定：**症状 → 原因 → 解法 → 验证法**。这里挑最通用的几条，完整版在本地知识库。

## 大屏 1920 基线 scale：grid 居中 + transform scale 会跑偏
把 1920×1080 的设计稿放进 \`display:grid; place-items:center\` 容器再 \`scale(k)\`，小屏下整屏向右下偏移约 10%，右列被裁、毫无报错。
**解法**：大屏项目的事实标准写法——
\`\`\`css
#screen {
  position: absolute; left: 50%; top: 50%;
  transform: translate(-50%, -50%) scale(k);
}
\`\`\`
鼠标坐标反算照旧：\`(clientX - rect.left) / scale\`。

## 无头 Chrome 截图黑屏，多半是测试假象
\`--virtual-time-budget\` 大值 + SwiftShader 截 3D 页面，canvas 全黑但 DOM 数据流正常更新。
**判断金标准**：黑屏时 UI 还在动 = 代码没死，换 3~5s 短快进重截即可。别急着改代码。

## Cesium CustomShader：uniforms 与 varyings 共存会失效
Cesium 1.119 的 Model 上，shader 同时声明 uniforms 和 varyings 时 uniforms 不上传（纯 uniform ✓、纯 varying ✓、共存 ✗）。
**解法**：把参数烘进 shader 源码、变动时重建（120ms 防抖）。另外 fragment 里没有 \`normalMC\`，要在 \`vertexMain\` 存进自定义 varying。

## three 模块在 file:// 下动态 import 被拦
ES module 的 CORS 策略对 \`file://\` 一律拒绝。
**解法**：本地验证一律起 \`python -m http.server\`，别跟 file 协议较劲。

## 固定步长物理引擎：别把帧率和步频混在一根计时器上
渲染帧率波动时，用累加器（accumulator）固定步长推进物理，渲染插值输出。实测 61 步/秒稳定；关掉累加器改跟帧率，立刻可见穿模。`},{id:"kb-001",category:"frontend",title:"把 Three.js 塞进 React 项目的正确姿势",date:"2025-08-12",tags:["Three.js","React"],desc:"不引 R3C 也能优雅协作：生命周期、resize、 dispose 的完整清单。",body:`## 为什么要谨慎集成
Three.js 是命令式 API，React 是声明式框架，直接混用最容易踩的坑是 **重复初始化** 和 **内存泄漏**。

## 三条军规
1. 所有 Three 资源在 \`useEffect\` 里创建，return 里 \`dispose()\` —— 一个都不能少
2. 尺寸变化用 \`ResizeObserver\`，不要监听 window.resize
3. 渲染循环用 \`requestAnimationFrame\` 并在卸载时 \`cancelAnimationFrame\`

### 最小可运行骨架

\`\`\`js
useEffect(() => {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 100);
  let raf = requestAnimationFrame(loop);
  return () => {
    cancelAnimationFrame(raf);
    renderer.dispose();
  };
}, []);
\`\`\`

## 什么时候上 react-three-fiber
组件数量多、场景结构频繁变化时，R3C 的声明式模型收益巨大；单一全屏场景（首页背景、大屏）手动集成反而更轻。`},{id:"kb-002",category:"frontend",title:"动效性能预算：60fps 的一毫秒都花在哪",date:"2025-06-30",tags:["性能","动画"],desc:"从渲染管线讲起，给出一套可直接抄的动效性能预算表。",body:`## 帧预算只有 16.7ms
一帧内要完成 **JS 执行 → Style → Layout → Paint → Composite**。动效卡顿的根源九成是触发了 Layout 或长 JS 任务。

## 预算表（可直接抄）
- JS 单任务：< 4ms，超出就切片
- transform/opacity 之外的动画属性：一律禁止
- 并行动画数（重元素）：full 模式 ≤ 3，lite 模式 ≤ 1
- 阴影模糊半径 ≤ 30px，且不作用在滚动容器内

## 工具链
Performance 面板看「Rendering → FPS meter」，再配合 \`will-change\` 诊断层爆炸。记住：\`will-change\` 是手术刀不是维生素。`},{id:"kb-003",category:"gamedev",title:"Web 小游戏的「手感」清单",date:"2025-04-18",tags:["游戏开发","手感"],desc:"画面之外，让玩家觉得「脆」的 11 个技术细节。",body:`## 手感 = 输入响应 + 反馈密度
画面决定第一印象，手感决定留存。

## 清单
1. 输入采样固定在物理帧，渲染插值跟随
2. 所有可交互物体 hover 后 **必须在 100ms 内** 有反馈
3. 相机永远比角色慢半拍（lerp 0.08~0.15）
4. 命中停顿（hit-stop）30~60ms，打击感翻倍
5. 屏幕震动幅度 ≤ 8px、时长 ≤ 200ms
6. 音效预加载，解码放 AudioContext.suspend 之外

## 验证方法
录屏放慢 4 倍逐帧看，任何一次「输入到可见变化」超过 6 帧就是 bug。`},{id:"kb-004",category:"gamedev",title:"用 GLSL 写 noise：从 value noise 到 FBM",date:"2025-02-09",tags:["Shader","程序化生成"],desc:"地形、云、火焰共用的底层技术，一篇讲透实现与调参。",body:`## Value Noise 起步
哈希打点 + 平滑插值，10 行 GLSL 搞定。

## FBM = 分形叠加
把不同频率的 noise 按 **振幅减半、频率翻倍** 叠加 4~6 层，就能得到自然纹理。

\`\`\`glsl
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p *= 2.0;
    a *= 0.5;
  }
  return v;
}
\`\`\`

## 调参经验
- 层数 5 是性价比拐点，再多肉眼难辨
- 用 \`domain warping\`（用 noise 扭曲 noise 的输入）能立刻获得流体感
- 把时间作为第三维输入，就是最便宜的动态云`},{id:"kb-005",category:"frontend",title:"数字孪生前端的三个数据层",date:"2024-12-21",tags:["数字孪生","架构"],desc:"把「实时数据 → 渲染」拆成三层，大屏才不会越写越乱。",body:`## 三层模型
1. **接入层**：WebSocket/MQTT 统一收敛，断线重连与心跳全在这层
2. **状态层**：测点 → 实体 → 场景的映射表，任何 UI 只读这层
3. **渲染层**：只消费状态层的 diff，禁止直接持有 socket 引用

## 好处
换数据源只改接入层；做回放/仿真只是给状态层换一个 driver；渲染层永远不知道「数据从哪来」。

## 踩坑记录
某项目把 socket 写进了 Three 组件，后来接第二路数据源时重构了两周。分层不是教条，是给三个月后的自己留活路。`},{id:"kb-006",category:"gamedev",title:"Cocos 到 Three.js：组件思维 vs 场景图思维",date:"2024-10-02",tags:["游戏开发","Three.js"],desc:"从游戏引擎转 Web 3D 的心智模型迁移笔记。",body:`## 最大差异
Cocos/Unity 是 **组件挂在节点上**，Three.js 是 **场景图 + 手动组装**。没有 Inspector，一切皆代码。

## 迁移建议
- 把「预制体」翻译成工厂函数，返回 Group
- 把「生命周期」翻译成显式的 update(dt) 注册表
- 资源加载统一走 LoadingManager，不然进度条做不了

## 何时反过来
重交互、多 UI 的 2.5D 项目，Cocos 的 UI 体系依然省时省力；纯 3D 沉浸式才值得上 Three 原生。`}],t=[{id:"all",label:"全部",icon:"✦"},{id:"frontend",label:"前端开发",icon:"⌘"},{id:"gamedev",label:"游戏开发",icon:"⚙"},{id:"reading",label:"读书笔记",icon:"📖"},{id:"tech",label:"技术笔记",icon:"🛠"},{id:"product",label:"产品与想法",icon:"💡"}];export{e as A,t as K};
