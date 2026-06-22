\# 高雄市電動車 (EV) 公共充電站智慧分析面板



本專案為多媒體系統程式課程之期末成果。利用純前端技術（HTML5 / CSS3 / JavaScript）結合 `Chart.js`，打造現代化、具科技感的深色磨砂玻璃（Glassmorphism）資料視覺化介面。



\## ⚡ 系統核心功能



\- 📊 \*\*多維度圖表分析\*\*：支援動態切換「依站點數量」與「依總充電樁數」之數據統計。

\- 🔮 \*\*科幻流體視覺\*\*：採用 Electric Blue 與 Deep Purple 自適應漸層光斑與毛玻璃特效。

\- 🐍 \*\*數據自動模擬\*\*：內建 Python 腳本，可自動產生擬真各行政區充電配置資訊。



\## 🚀 執行說明



\### 1. 產生資料集

請於專案資料夾下執行：

```powershell

python generate\_ev\_data.py

\### 2. 開啟本機伺服器

PowerShell

python -m http.server 8000

瀏覽器前往 👉 http://localhost:8000/ev_demo.html

