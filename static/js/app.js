const actualData = [{"x": 0, "y": 0.8}, {"x": 1, "y": 1.06}, {"x": 2, "y": 1.535}, {"x": 3, "y": 1.702}, {"x": 4, "y": 1.992}, {"x": 5, "y": 2.886}, {"x": 6, "y": 3.519}, {"x": 7, "y": 3.969}, {"x": 8, "y": 4.904}, {"x": 9, "y": 6.326}, {"x": 10, "y": 7.169}, {"x": 11, "y": 8.311}, {"x": 12, "y": 9.28}, {"x": 13, "y": 10.477}, {"x": 14, "y": 10.837}, {"x": 15, "y": 11.925}, {"x": 16, "y": 12.411}, {"x": 17, "y": 13.157}, {"x": 18, "y": 13.341}, {"x": 19, "y": 13.841}, {"x": 20, "y": 13.763}, {"x": 21, "y": 14.112}, {"x": 22, "y": 14.828}, {"x": 23, "y": 14.622}, {"x": 24, "y": 14.587}, {"x": 25, "y": 14.908}, {"x": 26, "y": 14.599}, {"x": 27, "y": 15.025}, {"x": 28, "y": 15.443}, {"x": 29, "y": 15.148}, {"x": 30, "y": 15.089}];
const exactRef = [{"x": 0, "y": 0.8}, {"x": 1, "y": 1.041}, {"x": 2, "y": 1.347}, {"x": 3, "y": 1.732}, {"x": 4, "y": 2.209}, {"x": 5, "y": 2.79}, {"x": 6, "y": 3.482}, {"x": 7, "y": 4.285}, {"x": 8, "y": 5.191}, {"x": 9, "y": 6.178}, {"x": 10, "y": 7.214}, {"x": 11, "y": 8.261}, {"x": 12, "y": 9.279}, {"x": 13, "y": 10.232}, {"x": 14, "y": 11.093}, {"x": 15, "y": 11.847}, {"x": 16, "y": 12.488}, {"x": 17, "y": 13.02}, {"x": 18, "y": 13.454}, {"x": 19, "y": 13.801}, {"x": 20, "y": 14.076}, {"x": 21, "y": 14.291}, {"x": 22, "y": 14.458}, {"x": 23, "y": 14.587}, {"x": 24, "y": 14.685}, {"x": 25, "y": 14.761}, {"x": 26, "y": 14.819}, {"x": 27, "y": 14.863}, {"x": 28, "y": 14.896}, {"x": 29, "y": 14.921}, {"x": 30, "y": 14.94}];
const tEnd = 30;

function modelLogistik(V, r, K) {
  return r * V * (1 - V / K);
}

function runEuler(V0, r, K, h) {
  const points = [];
  let t = 0;
  let V = V0;
  points.push({ x: t, y: V, slope: modelLogistik(V, r, K) });
  while (t < tEnd - 1e-9) {
    const step = Math.min(h, tEnd - t);
    const slope = modelLogistik(V, r, K);
    V = V + step * slope;
    t = Number((t + step).toFixed(4));
    points.push({ x: t, y: V, slope: modelLogistik(V, r, K) });
  }
  return points;
}

function interpolateEuler(points, targetX) {
  for (let i = 0; i < points.length - 1; i++) {
    if (targetX >= points[i].x && targetX <= points[i + 1].x) {
      const ratio = (targetX - points[i].x) / (points[i + 1].x - points[i].x || 1);
      return points[i].y + ratio * (points[i + 1].y - points[i].y);
    }
  }
  return points[points.length - 1].y;
}

const mainCtx = document.getElementById('mainChart').getContext('2d');
const errorCtx = document.getElementById('errorChart').getContext('2d');

const mainChart = new Chart(mainCtx, {
  type: 'line',
  data: {
    datasets: [
      { label: 'Data Aktual (Kaggle)', data: actualData, borderColor: '#22d3ee', backgroundColor: '#22d3ee', pointRadius: 3.5, showLine: false },
      { label: 'Solusi Eksak (Analitik)', data: exactRef, borderColor: 'rgba(16, 185, 129, 0.85)', borderWidth: 2, borderDash: [5, 5], pointRadius: 0, tension: 0.35 },
      { label: 'Simulasi Metode Euler', data: [], borderColor: '#a855f7', backgroundColor: 'rgba(168, 85, 247, 0.12)', borderWidth: 3, pointRadius: 2.5, pointBackgroundColor: '#a855f7', fill: true, tension: 0.1 }
    ]
  },
  options: {
    responsive: true, maintainAspectRatio: false,
    scales: {
      x: { type: 'linear', min: 0, max: 30, title: { display: true, text: 'Waktu (Hari)', color: '#94a3b8' }, grid: { color: 'rgba(148,163,184,0.08)' }, ticks: { color: '#94a3b8' } },
      y: { title: { display: true, text: 'Views (Juta)', color: '#94a3b8' }, grid: { color: 'rgba(148,163,184,0.08)' }, ticks: { color: '#94a3b8' } }
    },
    plugins: { legend: { labels: { color: '#e2e8f0', font: { family: 'JetBrains Mono', size: 11 } } } }
  }
});

const errorChart = new Chart(errorCtx, {
  type: 'line',
  data: {
    labels: actualData.map(d => 'H-' + d.x),
    datasets: [{ label: 'Error Absolut (Juta Views)', data: [], borderColor: '#f43f5e', backgroundColor: 'rgba(244, 63, 94, 0.16)', borderWidth: 2, fill: true, tension: 0.25, pointRadius: 2.5 }]
  },
  options: {
    responsive: true, maintainAspectRatio: false,
    scales: {
      x: { grid: { color: 'rgba(148,163,184,0.06)' }, ticks: { color: '#94a3b8', maxTicksLimit: 10 } },
      y: { beginAtZero: true, title: { display: true, text: '|Aktual − Euler|', color: '#94a3b8' }, grid: { color: 'rgba(148,163,184,0.08)' }, ticks: { color: '#94a3b8' } }
    },
    plugins: { legend: { labels: { color: '#e2e8f0', font: { family: 'JetBrains Mono', size: 11 } } } }
  }
});

function updateSimulation() {
  const r = parseFloat(document.getElementById('sliderR').value);
  const K = parseFloat(document.getElementById('sliderK').value);
  const h = parseFloat(document.getElementById('sliderH').value);
  const V0 = parseFloat(document.getElementById('sliderV0').value);

  document.getElementById('valR').textContent = r.toFixed(2);
  document.getElementById('valK').textContent = K.toFixed(1);
  document.getElementById('valH').textContent = h.toFixed(1) + ' hari';
  document.getElementById('valV0').textContent = V0.toFixed(2);

  const eulerPts = runEuler(V0, r, K, h);
  mainChart.data.datasets[2].data = eulerPts.map(p => ({ x: p.x, y: p.y }));
  mainChart.update();

  let sqSum = 0, absSum = 0;
  const errArr = actualData.map(d => {
    const pred = interpolateEuler(eulerPts, d.x);
    const diff = Math.abs(d.y - pred);
    sqSum += diff * diff;
    absSum += diff;
    return Number(diff.toFixed(4));
  });

  errorChart.data.datasets[0].data = errArr;
  errorChart.update();

  document.getElementById('kpiMse').textContent = (sqSum / actualData.length).toFixed(4);
  document.getElementById('kpiMae').textContent = (absSum / actualData.length).toFixed(4);
  document.getElementById('kpiSteps').textContent = eulerPts.length - 1;
  document.getElementById('kpiFinal').textContent = eulerPts[eulerPts.length - 1].y.toFixed(2) + 'M';

  const tbody = document.getElementById('eulerTableBody');
  tbody.innerHTML = '';
  const previewCount = Math.min(8, eulerPts.length - 1);
  for (let i = 0; i < previewCount; i++) {
    const p = eulerPts[i];
    const nextP = eulerPts[i + 1];
    const tr = document.createElement('tr');
    tr.className = 'hover:bg-slate-800/40 transition';
    tr.innerHTML = `<td class="py-2.5 px-4 text-cyan-400">${i}</td><td class="py-2.5 px-4">${p.x.toFixed(2)}</td><td class="py-2.5 px-4">${p.y.toFixed(4)}</td><td class="py-2.5 px-4 text-purple-300">${p.slope.toFixed(4)}</td><td class="py-2.5 px-4 text-emerald-300">${nextP.y.toFixed(4)}</td>`;
    tbody.appendChild(tr);
  }
}

['sliderR', 'sliderK', 'sliderH', 'sliderV0'].forEach(id => document.getElementById(id).addEventListener('input', updateSimulation));
document.getElementById('resetBtn').addEventListener('click', () => {
  document.getElementById('sliderR').value = 0.28;
  document.getElementById('sliderK').value = 15.0;
  document.getElementById('sliderH').value = 1.0;
  document.getElementById('sliderV0').value = 0.8;
  updateSimulation();
});
updateSimulation();
