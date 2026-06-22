import json
import random

def generate_ev_data():
    districts = [
        "三民區", "左營區", "鳳山區", "鼓山區", "苓雅區", 
        "前鎮區", "楠梓區", "新興區", "前金區", "小港區",
        "鹽埕區", "仁武區", "大寮區", "鳥松區", "橋頭區"
    ]
    
    # 充電站營運商
    operators = ["EValue", "U-POWER", "TAIL特爾電力", "iCharging", "EVOASIS"]
    
    data = []
    
    for idx, district in enumerate(districts):
        # 依行政區繁榮度給予不同權重
        base_count = max(5, 25 - idx * 2)
        station_count = random.randint(base_count, base_count + 8)
        
        for i in range(station_count):
            operator = random.choice(operators)
            # 總充電樁車位數
            total_piles = random.randint(4, 24)
            available_piles = random.randint(0, total_piles)
            
            station = {
                "station_id": f"EV-KCG-{random.randint(1000, 9999)}",
                "station_name": f"{district}{operator}超級充電站（站點{i+1}）",
                "district": district,
                "operator": operator,
                "total_piles": total_piles,
                "available_piles": available_piles,
                "charging_fee": f"每度電 {random.choice([7.5, 8.5, 9.0, 10.5])} 元"
            }
            data.append(station)
            
    output_filename = "ev_data.json"
    with open(output_filename, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=4)

    print(f"成功生成期末測試數據：{output_filename} (共 {len(data)} 個充電站)")

if __name__ == "__main__":
    generate_ev_data()