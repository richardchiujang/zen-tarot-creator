 # 專案規格：易經占卜與禪塔羅生成器

 ## 1. 專案概述
 本專案是一個結合古老智慧與現代生成式 AI 的神祕風格網站應用，將 **易經（Book of Changes）** 的占卜系統與 **Google Gemini AI** 的生成能力結合。提供兩種主要體驗：
 1. **易經占卜（I Ching Divination）**：使用者可輸入問題，系統隨機抽取一個卦象，並由 AI 提供個人化解讀。
 2. **禪塔羅 / 卦象生圖（Zen Tarot / I Ching Generator）**：使用者可為 64 個卦象中的任一卦產生具藝術風格的禪塔羅式影像。

 ## 2. 技術棧
 - **框架**： [Next.js 15+](https://nextjs.org/)（App Router）
 - **語言**： [TypeScript](https://www.typescriptlang.org/)
 - **樣式**： [Tailwind CSS v4](https://tailwindcss.com/)
 - **AI 整合**： [Google Gemini API](https://ai.google.dev/)（`@google/genai` SDK）
     - **文字生成**：`gemini-3-flash-preview`（用於占卜解讀）
     - **影像生成**：`gemini-2.5-flash-image`（用於生成卦象視覺圖像）
 - **動畫**： [Motion](https://motion.dev/)（`motion/react`）
 - **圖示**： [Lucide React](https://lucide.dev/)

 ## 3. 核心功能

 ### 3.1 易經占卜（I Ching Divination）
 - **使用者輸入**：使用者輸入問題或專注於某個情況。
 - **卦象選取**：系統隨機選取 64 卦之一。
 - **AI 解讀**：
     - 應用會建立一個 prompt，包含使用者的問題與所選卦象的細節（名稱、符號、結構、彖辭 / 卦辭、主旨，以及**意象描述**）。
     - 以 **Gemini 3 Flash** 擔任易經導師角色給予指引。
     - 解讀將以現代、易於理解的語言，回覆為 **繁體中文（台灣）**，說明象徵意義並提供實用建議。
 - **視覺呈現**：顯示卦象符號，並嘗試從 `/public/hexagrams/` 載入預先生成的圖片。

 ### 3.2 卦象影像生成（I Ching Image Generator / 卦象生圖）
 - **卦象畫廊**：使用者可瀏覽 64 個卦象。
 - **AI 影像生成**：
     - 使用 **Gemini 2.5 Flash Image** 為當前卦象生成「禪塔羅」風格的插畫。
     - **Prompt 工程**：將主要風格提示（例如 Osho Zen Tarot 風格、抽象、靈性）與該卦象的具體「主題」描述結合成完整 prompt。
 - **編輯模式**：使用者可透過額外文字提示（例如「加入復古濾鏡」）對生成影像進行微調。
 - **下載**：使用者可以將生成的影像下載保存至本地。

 ## 4. 資料結構
 應用程式依賴一份包含 64 個易經卦象的結構化資料，存放於 `app/data/hexagrams.ts`。

 ### Hexagram 介面
 ```typescript
 export interface Hexagram {
   id: number;       // 例如：1
   name: string;     // 例如："乾為天"
   symbol: string;   // 例如："䷀"
   structure: string;// 例如："乾上乾下"
   judgment: string; // 原始易經彖辭或卦辭文本
   nature: string;   // 該卦的本質／特性
   subject: string;  // 用於影像生成的意象描述
 }
 ```

 ## 5. 環境變數
 應用程式需設定下列環境變數以存取 Google Gemini API：

 ```env
 GEMINI_API_KEY=your_gemini_api_key_here
 ```

 金鑰只在伺服器端使用（`app/api/gemini/route.ts`），前端元件透過 `/api/gemini` 呼叫。請勿加上 `NEXT_PUBLIC_` 前綴，否則金鑰會被打包進瀏覽器程式碼。

 ## 6. 目錄結構
 ```
 /
 ├── app/
 │   ├── api/
 │   │   └── gemini/
 │   │       └── route.ts         # 伺服器端 Gemini 代理（持有 API 金鑰）
 │   ├── components/
 │   │   ├── Divination.tsx       # 易經占卜主功能元件
 │   │   ├── Generator.tsx        # （選用）通用影像生成元件
 │   │   ├── IChingGenerator.tsx  # 卦象影像生成主元件
 │   │   └── TarotCard.tsx        # 顯示生成塔羅卡片的元件
 │   ├── data/
 │   │   └── hexagrams.ts         # 包含 64 個卦象的資料檔
 │   ├── globals.css              # 全域樣式（Tailwind 匯入）
 │   ├── layout.tsx               # Root layout，包含字體與 metadata
 │   └── page.tsx                 # 首頁與模式切換
 ├── public/
 │   └── hexagrams/               # 存放靜態卦象圖片的目錄
 ├── .env.example                 # 範例環境變數檔
 ├── next.config.ts               # Next.js 設定
 ├── package.json                 # 相依套件與執行腳本
 └── project_spec.md              # 本規格檔
 ```

 ## 7. 未來擴充（路線圖）
 - **儲存占卜紀錄**：允許使用者將占卜歷史儲存在 localStorage 或資料庫中。
 - **分享功能**：支援在社群媒體上分享占卜結果與生成影像。
 - **進階占卜**：實作擲銅板（3 枚硬幣擲 6 次）來產生更真實的卦象生成流程，包含變爻處理。
 - **音效氛圍**：加入環境背景音或音效，以提升冥想氛圍。
