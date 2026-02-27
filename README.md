<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# 執行並部署您的 AI Studio 應用程式

本檔案包含在本機執行應用程式所需的一切。

在 AI Studio 檢視您的應用程式： https://ai.studio/apps/c8654ac4-afce-4411-b17b-a3fa8c0c606c

## 本機執行

**先決條件：** Node.js

1.（Windows）若您的工具鏈需要 Python，請在執行 `npm` 之前啟用正確的 Python/Conda 環境。本專案使用位於 `D:\conda_envs\nodejs` 的環境。

- 命令提示字元（Command Prompt）：
  `conda activate D:\conda_envs\nodejs`

- PowerShell：
  `conda activate D:\conda_envs\nodejs`

- 如果系統無法辨識 `conda`，請開啟 Anaconda/Miniconda Prompt，或為您的 shell 初始化 Conda。

2. 安裝相依套件：
   `npm install`



3. 在 [.env.local](.env.local) 中設定 `GEMINI_API_KEY` 為您的 Gemini API 金鑰
4. 執行應用程式：
   `npm run dev`
