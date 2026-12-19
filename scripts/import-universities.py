"""Convert the downloaded Ministry of Education 2026 XLS into a local search index.

Run: uv run --no-project --with xlrd python scripts/import-universities.py
The original XLS is saved in output/moe-universities-2026.xls.
"""
import json
from pathlib import Path
import xlrd

root = Path(__file__).resolve().parents[1]
sheet = xlrd.open_workbook(root / "output/moe-universities-2026.xls").sheet_by_index(0)
rows = []
for number in range(sheet.nrows):
    values = [str(v).strip() for v in sheet.row_values(number)]
    if number < 8:
        print(number, values)
    # Ten-digit school identifiers distinguish real rows from region headings.
    code = next((v.removesuffix(".0") for v in values if v.removesuffix(".0").isdigit() and len(v.removesuffix(".0")) == 10), None)
    if not code:
        continue
    index = values.index(code) if code in values else next(i for i, v in enumerate(values) if v.removesuffix(".0") == code)
    rows.append({"id": "moe-" + code, "code": code, "name": values[index-1], "owner": values[index+1], "city": values[index+2], "level": values[index+3], "note": values[index+4] if len(values)>index+4 else ""})

province_names = {"11":"北京","12":"天津","13":"河北","14":"山西","15":"内蒙古","21":"辽宁","22":"吉林","23":"黑龙江","31":"上海","32":"江苏","33":"浙江","34":"安徽","35":"福建","36":"江西","37":"山东","41":"河南","42":"湖北","43":"湖南","44":"广东","45":"广西","46":"海南","50":"重庆","51":"四川","52":"贵州","53":"云南","54":"西藏","61":"陕西","62":"甘肃","63":"青海","64":"宁夏","65":"新疆"}
for row in rows:
    row["province"] = province_names[row["code"][2:4]]
assert len(rows) == 2952, f"Expected 2952 ordinary institutions, got {len(rows)}"
assert len({r["code"] for r in rows}) == len(rows)
assert sum(r["level"] == "本科" for r in rows) == 1412
data = {"title":"教育部全国普通高等学校名单", "asOf":"2026-06-17", "retrievedAt":"2026-11-11", "source":"https://www.moe.gov.cn/jyb_xxgk/s5743/s5744/A03/202606/t20260618_1441074.html", "fileSource":"https://www.moe.gov.cn/jyb_xxgk/s5743/s5744/A03/202606/W020260618416094865984.xls", "scope":"普通高等学校，不含成人高校及港澳台高校。学校出现在本名单中不代表具有研究生招生资格。", "items":rows}
(root / "dist/university-catalog.json").write_text(json.dumps(data,ensure_ascii=False,separators=(",", ":")),encoding="utf-8")
print("Validated",len(rows),"schools; undergraduate:",sum(r["level"] == "本科" for r in rows))
