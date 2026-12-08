const byId = id => document.getElementById(id);
const scope = byId("scope");
const percent = v => (100 * Number(v)).toFixed(2) + "%";
const primary = echarts.init(byId("chart"));
const charts = [primary];
window.addEventListener("resize", () => charts.forEach(chart => chart.resize()));

function plot(chart, labels, series, line = false) {
  chart.setOption({
    color: ["#126c63", "#ce642e"],
    tooltip: {trigger: "axis"},
    legend: {top: 5},
    grid: {left: 12, right: 18, top: 60, bottom: 10, containLabel: true},
    xAxis: {type: "category", data: labels, axisLabel: {interval: 0, rotate: innerWidth < 700 ? 35 : 0}},
    yAxis: {type: "value", scale: line},
    series: Object.entries(series).map(([name, data]) => ({
      name, data, type: line ? "line" : "bar", barMaxWidth: 68
    }))
  }, true);
}

function table(id, headings, rows, highlight) {
  const grid = document.createElement("table");
  for (const row of [headings, ...rows]) {
    const tr = grid.insertRow();
    if (row[0] === highlight) tr.className = "primary";
    for (const text of row) {
      const cell = document.createElement(row === headings ? "th" : "td");
      cell.textContent = text ?? "—";
      tr.append(cell);
    }
  }
  byId(id).replaceChildren(grid);
}

const names = {histgb: "HistGB", autogluon: "AutoGluon", lgb_baseline: "LightGBM"};
function render() {
  const rows = results.cross.filter(row => row.top_pct === scope.value);
  plot(primary, rows.map(row => names[row.estimator]), {
    "平均净收益率 (%)": rows.map(row => +row.solid_mean_net_pct),
    "中位净收益率 (%)": rows.map(row => +row.solid_median_net_pct)
  });
  table("summary", ["模型", "样本数", "胜率", "平均净收益率", "中位净收益率", "2026 折均值"],
    rows.map(r => [names[r.estimator], r.n_solid, r.solid_win+"%", r.solid_mean_net_pct+"%",
      r.solid_median_net_pct+"%", r.fold_2026_mean+"%"]), "HistGB");
}
const target = byId("target");
const yearly = echarts.init(byId("years"));
charts.push(yearly);
for (const key of new Set(results.auc.histgb.map(row => row.target))) target.add(new Option(key, key));
function showYears() {
  const rows = results.auc.histgb.filter(r => r.target === target.value);
  const comparison = rows.map(row => results.auc.autogluon.find(r =>
    r.target === target.value && r.fold_year === row.fold_year)?.oos_auc);
  plot(yearly, rows.map(r => r.fold_year), {
    HistGB: rows.map(r => +r.oos_auc), AutoGluon: comparison.map(v => v ? +v : null)
  }, true);
  table("yearTable", ["年份", "样本数", "HistGB", "AutoGluon"],
    rows.map((r, i) => [r.fold_year, r.n, r.oos_auc, comparison[i]]));
}
scope.onchange = render;
target.onchange = showYears;
render();
showYears();
