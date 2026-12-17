# iKey 官方介紹網站｜全站視覺盤點

## 範圍與方法

- 盤點時間：2026-12-17 01:56 UTC；目標為 https://ikeysever.github.io/ikey.com/ ，部署提交 `0d09218fe0a6941a6e80c492635a2416e6e9c49a`。
- 使用 Chromium／Playwright 實際載入公開網站；每頁等待字體及圖片、逐段捲動觸發進場動畫後回到頁首，擷取完整長截圖。設備比例 1；桌面瀏覽器模擬指定視窗，並非實機。
- 原始檔為 27 張頁面 PNG 與 15 張互動 PNG。首頁動畫階段為實際播放時截取；互動僅使用展示網站虛擬資料。未操作正式系統及真實 API。
- 手機固定頂欄／底欄在完整長截圖中只會呈現在當時 viewport 的固定位置，可能蓋住其下方文字；這是截圖呈現方式，需配合實際捲動畫面判斷，不直接判作永久裁切。
- 嚴重程度：高＝缺少核心內容或規格；中＝影響理解、完整性或畫面品質；低＝優化或尚需進一步確認。

## 全站觀察

- 九頁有統一的深藍 Hero、導覽及卡片；但除首頁和模擬頁外，內容幾乎都採相同的 Hero＋三卡結構，與各頁需要的架構圖、技術文件、圖文混合版型相比變化不足（中）。
- 768 px 時側欄仍佔約 180 px，三欄卡片在剩餘寬度內偏窄，文字換行頻繁；可檢討平板收合及卡片欄數（中）。
- 手機固定導覽在捲動時占用畫面上下空間，且頁尾下方有淺色留白；建議在真機核對遮擋與底部安全區（中）。
- 自動量測三種指定尺寸的文件 scrollWidth 均未超過 viewport；這不等於所有元素、方向及裝置均無裁切。
- 首頁沒有可核實的實體產品照片；鎖頭動畫來自 3.0 視覺，但獨立正式 Logo 的完整一致性仍需品牌資料核對。

## 逐頁截圖索引與問題

| 頁面 | 尺寸 | 截圖 | 問題位置 | 嚴重度 | 觀察與改善建議 |
|---|---|---|---|---|---|
| 首頁 | 390 × 844 | [mobile/index.png](audits/visual/mobile/index.png) | 首頁／系統核心與下方理念區 | 中 | 實體產品圖缺席；下方大色塊僅一行文字，視覺密度偏低。 手機長截圖的固定底欄覆蓋當時 viewport 位置。 補入經確認的產品素材，重新安排圖文與留白。 |
| 創作理念 | 390 × 844 | [mobile/concept.png](audits/visual/mobile/concept.png) | 創作理念／三張概念卡 | 中 | 只有簡短概念，缺少現況問題與升級成本的具體說明。 手機長截圖的固定底欄覆蓋當時 viewport 位置。 以經核實的情境與比較補強敘事。 |
| 系統介紹 | 390 × 844 | [mobile/system.png](audits/visual/mobile/system.png) | 系統介紹／系統架構 | 高 | 僅有三張卡片，缺少雲端、資料流與連線架構圖。 手機長截圖的固定底欄覆蓋當時 viewport 位置。 依正式資料補足架構圖與各元件關係。 |
| 硬體設計 | 390 × 844 | [mobile/hardware.png](audits/visual/mobile/hardware.png) | 硬體設計／模組與設備 | 高 | 僅列三個元件，無實體照片、安裝圖、控制原理及可核實規格。 手機長截圖的固定底欄覆蓋當時 viewport 位置。 取得可公開的現行 iBOX 素材與規格後補充。 |
| 軟體設計 | 390 × 844 | [mobile/software.png](audits/visual/mobile/software.png) | 軟體設計／軟體架構 | 中 | 只有三張摘要卡，前後端、權限、安全與 LINE 整合細節不足。 手機長截圖的固定底欄覆蓋當時 viewport 位置。 依已確認資料繪製架構與說明權限流程。 |
| 操作流程 | 390 × 844 | [mobile/workflow.png](audits/visual/mobile/workflow.png) | 操作流程／流程卡 | 高 | 僅三個概念步驟；缺少登入、快速開鎖、排程、審核與管理的完整圖解。 手機長截圖的固定底欄覆蓋當時 viewport 位置。 以可核實流程製作逐步圖解，區分正式與模擬。 |
| 成果展示 | 390 × 844 | [mobile/showcase.png](audits/visual/mobile/showcase.png) | 成果展示／展示內容 | 高 | 頁面文字明示照片、影片與競賽紀錄待補；目前只有文字卡。 手機長截圖的固定底欄覆蓋當時 viewport 位置。 取得授權且可核實的素材後補上，勿推測成果。 |
| 開發歷程 | 390 × 844 | [mobile/history.png](audits/visual/mobile/history.png) | 開發歷程／版本卡 | 高 | V1.0／V2.0 文字明示里程碑待補，缺少完整時序。 手機長截圖的固定底欄覆蓋當時 viewport 位置。 查證版本歷程後加入有來源的時間線。 |
| 模擬操作 | 390 × 844 | [mobile/demo.png](audits/visual/mobile/demo.png) | 模擬操作／Web、LINE、iBOX 面板 | 高 | 虛擬流程可進行，但只有固定示例裝置；iBOX 明示為示意，與實物外觀尚未核對。 手機長截圖的固定底欄覆蓋當時 viewport 位置。 取得實體照片與正式 LINE 介面後比對，補足可選裝置及狀態分支。 |
| 首頁 | 768 × 1024 | [tablet/index.png](audits/visual/tablet/index.png) | 首頁／系統核心與下方理念區 | 中 | 實體產品圖缺席；下方大色塊僅一行文字，視覺密度偏低。 768 px 側欄及三欄卡片使內容偏窄。 補入經確認的產品素材，重新安排圖文與留白。 |
| 創作理念 | 768 × 1024 | [tablet/concept.png](audits/visual/tablet/concept.png) | 創作理念／三張概念卡 | 中 | 只有簡短概念，缺少現況問題與升級成本的具體說明。 768 px 側欄及三欄卡片使內容偏窄。 以經核實的情境與比較補強敘事。 |
| 系統介紹 | 768 × 1024 | [tablet/system.png](audits/visual/tablet/system.png) | 系統介紹／系統架構 | 高 | 僅有三張卡片，缺少雲端、資料流與連線架構圖。 768 px 側欄及三欄卡片使內容偏窄。 依正式資料補足架構圖與各元件關係。 |
| 硬體設計 | 768 × 1024 | [tablet/hardware.png](audits/visual/tablet/hardware.png) | 硬體設計／模組與設備 | 高 | 僅列三個元件，無實體照片、安裝圖、控制原理及可核實規格。 768 px 側欄及三欄卡片使內容偏窄。 取得可公開的現行 iBOX 素材與規格後補充。 |
| 軟體設計 | 768 × 1024 | [tablet/software.png](audits/visual/tablet/software.png) | 軟體設計／軟體架構 | 中 | 只有三張摘要卡，前後端、權限、安全與 LINE 整合細節不足。 768 px 側欄及三欄卡片使內容偏窄。 依已確認資料繪製架構與說明權限流程。 |
| 操作流程 | 768 × 1024 | [tablet/workflow.png](audits/visual/tablet/workflow.png) | 操作流程／流程卡 | 高 | 僅三個概念步驟；缺少登入、快速開鎖、排程、審核與管理的完整圖解。 768 px 側欄及三欄卡片使內容偏窄。 以可核實流程製作逐步圖解，區分正式與模擬。 |
| 成果展示 | 768 × 1024 | [tablet/showcase.png](audits/visual/tablet/showcase.png) | 成果展示／展示內容 | 高 | 頁面文字明示照片、影片與競賽紀錄待補；目前只有文字卡。 768 px 側欄及三欄卡片使內容偏窄。 取得授權且可核實的素材後補上，勿推測成果。 |
| 開發歷程 | 768 × 1024 | [tablet/history.png](audits/visual/tablet/history.png) | 開發歷程／版本卡 | 高 | V1.0／V2.0 文字明示里程碑待補，缺少完整時序。 768 px 側欄及三欄卡片使內容偏窄。 查證版本歷程後加入有來源的時間線。 |
| 模擬操作 | 768 × 1024 | [tablet/demo.png](audits/visual/tablet/demo.png) | 模擬操作／Web、LINE、iBOX 面板 | 高 | 虛擬流程可進行，但只有固定示例裝置；iBOX 明示為示意，與實物外觀尚未核對。 768 px 側欄及三欄卡片使內容偏窄。 取得實體照片與正式 LINE 介面後比對，補足可選裝置及狀態分支。 |
| 首頁 | 1440 × 900 | [desktop/index.png](audits/visual/desktop/index.png) | 首頁／系統核心與下方理念區 | 中 | 實體產品圖缺席；下方大色塊僅一行文字，視覺密度偏低。 補入經確認的產品素材，重新安排圖文與留白。 |
| 創作理念 | 1440 × 900 | [desktop/concept.png](audits/visual/desktop/concept.png) | 創作理念／三張概念卡 | 中 | 只有簡短概念，缺少現況問題與升級成本的具體說明。 以經核實的情境與比較補強敘事。 |
| 系統介紹 | 1440 × 900 | [desktop/system.png](audits/visual/desktop/system.png) | 系統介紹／系統架構 | 高 | 僅有三張卡片，缺少雲端、資料流與連線架構圖。 依正式資料補足架構圖與各元件關係。 |
| 硬體設計 | 1440 × 900 | [desktop/hardware.png](audits/visual/desktop/hardware.png) | 硬體設計／模組與設備 | 高 | 僅列三個元件，無實體照片、安裝圖、控制原理及可核實規格。 取得可公開的現行 iBOX 素材與規格後補充。 |
| 軟體設計 | 1440 × 900 | [desktop/software.png](audits/visual/desktop/software.png) | 軟體設計／軟體架構 | 中 | 只有三張摘要卡，前後端、權限、安全與 LINE 整合細節不足。 依已確認資料繪製架構與說明權限流程。 |
| 操作流程 | 1440 × 900 | [desktop/workflow.png](audits/visual/desktop/workflow.png) | 操作流程／流程卡 | 高 | 僅三個概念步驟；缺少登入、快速開鎖、排程、審核與管理的完整圖解。 以可核實流程製作逐步圖解，區分正式與模擬。 |
| 成果展示 | 1440 × 900 | [desktop/showcase.png](audits/visual/desktop/showcase.png) | 成果展示／展示內容 | 高 | 頁面文字明示照片、影片與競賽紀錄待補；目前只有文字卡。 取得授權且可核實的素材後補上，勿推測成果。 |
| 開發歷程 | 1440 × 900 | [desktop/history.png](audits/visual/desktop/history.png) | 開發歷程／版本卡 | 高 | V1.0／V2.0 文字明示里程碑待補，缺少完整時序。 查證版本歷程後加入有來源的時間線。 |
| 模擬操作 | 1440 × 900 | [desktop/demo.png](audits/visual/desktop/demo.png) | 模擬操作／Web、LINE、iBOX 面板 | 高 | 虛擬流程可進行，但只有固定示例裝置；iBOX 明示為示意，與實物外觀尚未核對。 取得實體照片與正式 LINE 介面後比對，補足可選裝置及狀態分支。 |

## 互動截圖

所有互動畫面視窗為 390 × 844。下列均為公開展示頁的虛擬操作；音效實際可聽程度與真實設備不在本次視覺截圖驗證範圍。

| 截圖 | 狀態／位置 | 嚴重度 | 觀察與建議 |
|---|---|---|---|
| [mobile-menu.png](audits/visual/interaction/mobile-menu.png) | 手機側欄與背景遮罩 | 低 | 左側展開、目前頁標示可見；請再做鍵盤與螢幕閱讀器檢查。 |
| [home-animation-01.png](audits/visual/interaction/home-animation-01.png) | 首頁動畫初期 | 低 | 鑰匙科技動畫可見；畫面為單一時間點。 |
| [home-animation-02.png](audits/visual/interaction/home-animation-02.png) | 首頁動畫中期 | 低 | 鑰匙與鎖的變化可見；無法單靠靜態圖判斷全程流暢度。 |
| [home-animation-03.png](audits/visual/interaction/home-animation-03.png) | 首頁動畫結尾 | 低 | 動畫停留鎖頭及鑰匙畫面；需對照正式品牌識別確認。 |
| [web-login.png](audits/visual/interaction/web-login.png) | Web 虛擬登入 | 中 | 帳密為示意文字區塊，並非可編輯表單，應避免讓人誤解為真實登入。 |
| [web-welcome.png](audits/visual/interaction/web-welcome.png) | Web 虛擬歡迎動畫 | 中 | 動畫置於有圓角的深色 iframe 區塊，與周圍淺色面板形成明顯邊界。 |
| [web-home.png](audits/visual/interaction/web-home.png) | Web 模擬首頁 | 中 | 僅有簡短文字與下一步按鈕，離正式操作畫面仍有差距。 |
| [web-device-selection.png](audits/visual/interaction/web-device-selection.png) | Web 裝置選擇 | 中 | 展示櫃 A 是固定示例，未看到可切換的多裝置選擇。 |
| [web-permission.png](audits/visual/interaction/web-permission.png) | Web 模擬驗證 | 中 | 有驗證說明，但未展示拒絕、失敗或過期等狀態。 |
| [web-unlock-result.png](audits/visual/interaction/web-unlock-result.png) | Web 開鎖結果 | 中 | 成功訊息與紀錄可見；手機版櫃體在下方，未與結果同時完整顯示。 |
| [ibox-open.png](audits/visual/interaction/ibox-open.png) | iBOX 開啟狀態 | 高 | 櫃門展開與狀態可見；仍是示意，需核對實際模組與安裝方式。 |
| [ibox-locked.png](audits/visual/interaction/ibox-locked.png) | iBOX 鎖定狀態 | 高 | CSS 示意櫃體可見；未依實體照片驗證外觀。 |
| [line-chat.png](audits/visual/interaction/line-chat.png) | LINE 模擬聊天室 | 中 | 聊天室為示意，尚未以正式介面逐項核對。 |
| [line-device-selection.png](audits/visual/interaction/line-device-selection.png) | LINE 裝置選擇 | 中 | 顯示單一固定示例裝置；尚缺多選、取消或無權限狀態。 |
| [line-unlock-result.png](audits/visual/interaction/line-unlock-result.png) | LINE 模擬結果 | 中 | 成功結果與紀錄可見；實際授權與裝置回報均未接入。 |

## W-01 至 W-10 對照

| 規格 | 盤點結論 |
|---|---|
| W-01 | 部分符合：多頁、分區及深淺背景可見；多數頁面結構與內容單一，素材不足。 |
| W-02 | 部分符合：桌面側欄、手機左側選單及當前頁面標示可見；768 px 側欄未收合。 |
| W-03 | 部分符合：首頁有自動播放鑰匙／鎖頭動畫、名稱、理念及體驗入口；正式 Logo 一致性和實物產品展示尚待核實。 |
| W-04 | 部分符合：深藍、藍色與淺底配置可見；僅憑視覺無法確證全站色碼、字體與正式 Logo 一致。 |
| W-05 | 部分符合：首頁動畫與進場效果可見；架構節點、硬體分解、流程逐步動畫缺少可見展示。低效能及減少動態效果本次未實測。 |
| W-06 | 部分符合：全寬分區和卡片存在；架構、文件、硬體等頁缺少更適合各內容的版型。 |
| W-07 | 部分符合：Web、LINE、iBOX 有可操作示意及紀錄，歡迎動畫有播放；實物外觀、正式 LINE 一致性及更完整的權限分支仍待確認。 |
| W-08 | 部分符合：三尺寸未量測到整頁水平溢出；768 px 卡片偏窄，手機固定列占用空間。直橫向實機及所有裁切未驗證。 |
| W-09 | 未在本次唯讀視覺盤點重測：不能由截圖推定離線、版本更新與完整效能合格。 |
| W-10 | 部分符合：公開網站可開啟、GitHub Pages 已部署；本次未審查全部部署及依賴設定。 |

## 限制

- 本盤點未變更網站功能、設計、正式 iKey 系統、資料庫或真實開鎖 API。
- 音效、鍵盤操作、實機橫向、無障礙、低效能、離線快取更新、正式品牌與實物比對及敏感資料完整掃描均非本次截圖所能證明。
- 建議優先核實硬體與展示素材，再處理架構圖、流程細節及平板版面；在素材核實前勿補造規格或競賽成果。
