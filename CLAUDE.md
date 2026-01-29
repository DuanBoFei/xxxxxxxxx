# 项目开发规范

## 技术栈
- 前端：React + TypeScript + Tailwind CSS
- 后端：Python FastAPI
- 数据库：PostgreSQL

## 代码规范
- 使用函数式组件，避免类组件
- 所有 API 调用必须包含错误处理
- 变量命名使用 camelCase，常量使用 UPPER_SNAKE_CASE

## 文件结构
- 组件放在 `/src/components`
- API 逻辑放在 `/src/services`
- 不要修改 `/legacy` 目录下的任何文件

## 工作流
1. 修改代码前必须先写测试
2. 提交前运行 `npm run lint`
3. 使用 Conventional Commits 规范