---
description: 把本机绑到 AgentBoard 的 cc-remote relay
allowed-tools:
  - "Bash(node:*)"
---

请运行：

```bash
node "${CLAUDE_PLUGIN_ROOT}/bin/cc-remote-cli" link
```

会以交互方式提示用户输入：
1. AgentBoard base URL（例 `https://agentboard.example.com`）
2. AgentBoard 上「cc-remote」页面 Generate 出的 token（`ccr_…`）

绑完之后用户还要在飞书机器人私聊里发 `/bind <token>` 才完成 chat 绑定。

不要替用户填写 token，只负责执行该命令并把输出原样展示。
