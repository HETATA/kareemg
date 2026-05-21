const loader = document.getElementById('pageLoader');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const navAnchors = document.querySelectorAll('.nav-links a');
const revealItems = document.querySelectorAll('.reveal');
const sections = document.querySelectorAll('section[id]');

const projectNameInput = document.getElementById('projectName');
const factoryTypeInput = document.getElementById('factoryType');
const layoutTypeInput = document.getElementById('layoutType');
const orderUnitsInput = document.getElementById('orderUnits');
const dailyDemandInput = document.getElementById('dailyDemand');
const shiftHoursInput = document.getElementById('shiftHours');
const clearanceInput = document.getElementById('clearance');
const aislePercentInput = document.getElementById('aislePercent');
const storagePercentInput = document.getElementById('storagePercent');
const machinesBody = document.getElementById('machinesBody');
const addMachineBtn = document.getElementById('addMachine');
const resetPresetBtn = document.getElementById('resetPreset');
const calculateBtn = document.getElementById('calculateBtn');
const printReportBtn = document.getElementById('printReport');

const statFactory = document.getElementById('statFactory');
const statLayout = document.getElementById('statLayout');
const statArea = document.getElementById('statArea');
const statCapacity = document.getElementById('statCapacity');
const totalAreaEl = document.getElementById('totalArea');
const avgCellAreaEl = document.getElementById('avgCellArea');
const lineCapacityEl = document.getElementById('lineCapacity');
const bottleneckEl = document.getElementById('bottleneck');
const projectDurationEl = document.getElementById('projectDuration');
const planStatusEl = document.getElementById('planStatus');
const recommendationBox = document.getElementById('recommendationBox');
const reportTitle = document.getElementById('reportTitle');
const factoryDescription = document.getElementById('factoryDescription');
const resultBody = document.getElementById('resultBody');
const layoutHint = document.getElementById('layoutHint');

const productionCurve = document.getElementById('productionCurve');
const areaCurve = document.getElementById('areaCurve');
const lobCurve = document.getElementById('lobCurve');
const layoutDiagram = document.getElementById('layoutDiagram');
const flowChart = document.getElementById('flowChart');

const colors = ['#0ea5e9', '#f59e0b', '#22c55e', '#7c3aed', '#ef4444', '#14b8a6', '#2563eb', '#f97316', '#84cc16'];

const factories = {
  plastic: {
    label: 'مصنع أكياس بلاستيك',
    desc: 'مثال لمصنع أكياس بلاستيك يبدأ من تجهيز الخامة ثم الفيلم والقص والطباعة والتعبئة.',
    orderUnits: 120,
    dailyDemand: 60,
    shiftHours: 8,
    clearance: 0.8,
    aisle: 20,
    storage: 15,
    machines: [
      { name: 'تجهيز الخامات', length: 2.2, width: 1.4, count: 1, time: 6 },
      { name: 'ماكينة فيلم', length: 4.0, width: 2.0, count: 1, time: 9 },
      { name: 'قص ولحام', length: 3.0, width: 1.8, count: 2, time: 4 },
      { name: 'طباعة', length: 3.2, width: 1.7, count: 1, time: 5 },
      { name: 'تعبئة', length: 2.4, width: 1.5, count: 1, time: 3 }
    ]
  },
  steel: {
    label: 'مصنع تشكيل حديد',
    desc: 'مثال لمصنع حديد يبدأ من القطع ثم الثني واللحام والتجليخ والدهان.',
    orderUnits: 80,
    dailyDemand: 35,
    shiftHours: 8,
    clearance: 1.1,
    aisle: 25,
    storage: 20,
    machines: [
      { name: 'منشار قطع', length: 3.2, width: 1.6, count: 1, time: 8 },
      { name: 'مكبس ثني', length: 3.8, width: 2.0, count: 1, time: 10 },
      { name: 'لحام', length: 2.6, width: 2.0, count: 2, time: 12 },
      { name: 'تجليخ وتشطيب', length: 2.4, width: 1.8, count: 2, time: 7 },
      { name: 'دهان وتجفيف', length: 4.5, width: 2.5, count: 1, time: 14 }
    ]
  },
  ceramic: {
    label: 'مصنع منتج سيراميك',
    desc: 'مثال لخط منتج سيراميك يتضمن الخلط والتشكيل والفرن والتبريد والفحص.',
    orderUnits: 100,
    dailyDemand: 45,
    shiftHours: 8,
    clearance: 1.0,
    aisle: 22,
    storage: 18,
    machines: [
      { name: 'خلط المواد', length: 2.8, width: 2.0, count: 1, time: 9 },
      { name: 'كبس / تشكيل', length: 3.2, width: 2.2, count: 1, time: 8 },
      { name: 'فرن حرق', length: 6.0, width: 3.0, count: 1, time: 18 },
      { name: 'تبريد', length: 4.0, width: 2.4, count: 1, time: 7 },
      { name: 'فحص وتعبئة', length: 2.8, width: 1.8, count: 2, time: 5 }
    ]
  },
  packaging: {
    label: 'مصنع تعبئة وتغليف',
    desc: 'مثال لخط تعبئة وتغليف يبدأ بالوزن ثم التعبئة والغلق والطباعة والكرتنة.',
    orderUnits: 200,
    dailyDemand: 100,
    shiftHours: 8,
    clearance: 0.7,
    aisle: 18,
    storage: 12,
    machines: [
      { name: 'وزن المنتج', length: 1.8, width: 1.2, count: 2, time: 2.5 },
      { name: 'تعبئة', length: 2.6, width: 1.6, count: 2, time: 3.5 },
      { name: 'غلق العبوة', length: 2.2, width: 1.4, count: 2, time: 2.8 },
      { name: 'طباعة تاريخ', length: 1.7, width: 1.1, count: 1, time: 1.5 },
      { name: 'كرتنة', length: 2.5, width: 1.8, count: 1, time: 4 }
    ]
  }
};

const layouts = {
  line: { label: 'Straight Line Layout', factor: 1.00, hint: 'ترتيب خط مستقيم مناسب للمنتج الذي يتحرك في اتجاه واحد بدون رجوع.' },
  l: { label: 'L-Shape Layout', factor: 0.94, hint: 'ترتيب L مناسب عند وجود زاوية أو مساحة طويلة ثم دوران في المصنع.' },
  u: { label: 'U-Shape Layout', factor: 0.90, hint: 'ترتيب U يقلل مسافة الرجوع ويسهل المتابعة لأن البداية والنهاية قريبين.' },
  cell: { label: 'Cellular Layout', factor: 0.96, hint: 'ترتيب الخلايا مناسب لتجميع ماكينات متشابهة أو عائلات منتجات.' }
};

window.addEventListener('load', () => setTimeout(() => loader.classList.add('hide'), 450));

function setMenuState(isOpen) {
  navLinks.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'إغلاق القائمة' : 'فتح القائمة');
}

menuToggle.addEventListener('click', () => setMenuState(!navLinks.classList.contains('open')));
navAnchors.forEach((link) => link.addEventListener('click', () => setMenuState(false)));
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenuState(false);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealItems.forEach((item) => revealObserver.observe(item));

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach((section) => {
    if (scrollY >= section.offsetTop - 140) current = section.getAttribute('id');
  });
  navAnchors.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
});

function formatNumber(value, digits = 2) {
  if (!Number.isFinite(value)) return '--';
  return value.toLocaleString('ar-EG', { maximumFractionDigits: digits });
}

function svgEl(name, attrs = {}) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', name);
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
  return el;
}

function clearSvg(svg) { svg.innerHTML = ''; }

function addText(svg, text, x, y, attrs = {}) {
  const el = svgEl('text', { x, y, fill: attrs.fill || '#142033', 'font-size': attrs.size || 13, 'font-weight': attrs.weight || 700, 'text-anchor': attrs.anchor || 'middle' });
  el.textContent = text;
  svg.appendChild(el);
  return el;
}

function makeMachineRow(machine = { name: '', length: 2, width: 1.5, count: 1, time: 5 }) {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td><input class="machine-name" type="text" value="${machine.name}" aria-label="اسم الماكينة"></td>
    <td><input class="machine-length" type="number" min="0.1" step="0.1" value="${machine.length}" aria-label="الطول"></td>
    <td><input class="machine-width" type="number" min="0.1" step="0.1" value="${machine.width}" aria-label="العرض"></td>
    <td><input class="machine-count" type="number" min="1" step="1" value="${machine.count}" aria-label="العدد"></td>
    <td><input class="machine-time" type="number" min="0.1" step="0.1" value="${machine.time}" aria-label="زمن الوحدة"></td>
    <td><button class="remove-row" type="button" title="حذف">×</button></td>
  `;

  tr.querySelector('.remove-row').addEventListener('click', () => {
    if (machinesBody.children.length > 1) {
      tr.remove();
      calculateAll();
    } else {
      alert('لازم تسيب ماكينة واحدة على الأقل.');
    }
  });
  tr.querySelectorAll('input').forEach((input) => input.addEventListener('input', calculateAll));
  machinesBody.appendChild(tr);
}

function loadFactoryPreset(factoryKey = factoryTypeInput.value) {
  const factory = factories[factoryKey];
  machinesBody.innerHTML = '';
  orderUnitsInput.value = factory.orderUnits;
  dailyDemandInput.value = factory.dailyDemand;
  shiftHoursInput.value = factory.shiftHours;
  clearanceInput.value = factory.clearance;
  aislePercentInput.value = factory.aisle;
  storagePercentInput.value = factory.storage;
  factory.machines.forEach((machine) => makeMachineRow(machine));
  calculateAll();
}

function getMachines() {
  return [...machinesBody.querySelectorAll('tr')].map((row, index) => {
    const name = row.querySelector('.machine-name').value.trim() || `ماكينة ${index + 1}`;
    const length = Math.max(parseFloat(row.querySelector('.machine-length').value) || 0.1, 0.1);
    const width = Math.max(parseFloat(row.querySelector('.machine-width').value) || 0.1, 0.1);
    const count = Math.max(parseInt(row.querySelector('.machine-count').value, 10) || 1, 1);
    const time = Math.max(parseFloat(row.querySelector('.machine-time').value) || 0.1, 0.1);
    return { name, length, width, count, time, index };
  });
}

function analyzeData() {
  const factory = factories[factoryTypeInput.value];
  const layout = layouts[layoutTypeInput.value];
  const orderUnits = Math.max(parseFloat(orderUnitsInput.value) || 1, 1);
  const dailyDemand = Math.max(parseFloat(dailyDemandInput.value) || 1, 1);
  const shiftHours = Math.max(parseFloat(shiftHoursInput.value) || 1, 1);
  const shiftMinutes = shiftHours * 60;
  const clearance = Math.max(parseFloat(clearanceInput.value) || 0, 0);
  const aislePercent = Math.max(parseFloat(aislePercentInput.value) || 0, 0);
  const storagePercent = Math.max(parseFloat(storagePercentInput.value) || 0, 0);
  const machines = getMachines();

  let baseMachineArea = 0;
  let totalCellArea = 0;
  let bottleneck = null;
  let dangerCount = 0;

  const rows = machines.map((machine, index) => {
    const pureArea = machine.length * machine.width * machine.count;
    const cellArea = (machine.length + 2 * clearance) * (machine.width + 2 * clearance) * machine.count;
    const capacity = machine.count * shiftMinutes / machine.time;
    const requiredCount = Math.ceil((dailyDemand * machine.time) / shiftMinutes);
    const safe = capacity >= dailyDemand;

    baseMachineArea += pureArea;
    totalCellArea += cellArea;
    if (!safe) dangerCount += 1;
    if (!bottleneck || capacity < bottleneck.capacity) bottleneck = { ...machine, capacity };

    return { ...machine, index, pureArea, cellArea, capacity, requiredCount, safe };
  });

  const totalArea = totalCellArea * layout.factor * (1 + aislePercent / 100 + storagePercent / 100);
  const avgCellArea = totalCellArea / Math.max(rows.length, 1);
  const lineCapacity = Math.min(...rows.map((row) => row.capacity));
  const actualDuration = orderUnits / Math.max(lineCapacity, 0.01);
  const targetDuration = orderUnits / dailyDemand;
  const totalOperationMinutes = rows.reduce((sum, row) => sum + row.time, 0);
  const travelDistance = estimateTravelDistance(rows, layoutTypeInput.value);

  return {
    factory, layout, orderUnits, dailyDemand, shiftHours, shiftMinutes, clearance, aislePercent, storagePercent,
    rows, baseMachineArea, totalCellArea, totalArea, avgCellArea, lineCapacity, bottleneck,
    actualDuration, targetDuration, totalOperationMinutes, travelDistance, dangerCount
  };
}

function calculateAll() {
  const data = analyzeData();
  updateSummary(data);
  updateResultTable(data);
  drawProductionCurve(data);
  drawAreaCurve(data);
  drawLobCurve(data);
  drawLayoutDiagram(data);
  drawFlowChart(data);
}

function updateSummary(data) {
  const projectName = projectNameInput.value.trim() || 'تصميم مصنع وتحليل Line of Balance';
  reportTitle.textContent = projectName;
  factoryDescription.textContent = data.factory.desc;
  layoutHint.textContent = data.layout.hint;

  statFactory.textContent = data.factory.label;
  statLayout.textContent = data.layout.label;
  statArea.textContent = `${formatNumber(data.totalArea)} م²`;
  statCapacity.textContent = `${formatNumber(data.lineCapacity)} وحدة/يوم`;

  totalAreaEl.textContent = `${formatNumber(data.totalArea)} م²`;
  avgCellAreaEl.textContent = `${formatNumber(data.avgCellArea)} م²`;
  lineCapacityEl.textContent = `${formatNumber(data.lineCapacity)} وحدة/يوم`;
  bottleneckEl.textContent = data.bottleneck ? `${data.bottleneck.name} (${formatNumber(data.bottleneck.capacity)} وحدة/يوم)` : '--';
  projectDurationEl.textContent = `${formatNumber(data.actualDuration)} يوم`;

  const isSafe = data.lineCapacity >= data.dailyDemand && data.dangerCount === 0;
  planStatusEl.textContent = isSafe ? 'الخطة آمنة' : 'يوجد خطر تأخير';
  planStatusEl.style.color = isSafe ? '#166534' : '#991b1b';

  recommendationBox.classList.remove('safe', 'danger');
  recommendationBox.classList.add(isSafe ? 'safe' : 'danger');
  if (isSafe) {
    recommendationBox.textContent = `الخطة آمنة: قدرة الخط ${formatNumber(data.lineCapacity)} وحدة/يوم أكبر من أو تساوي الطلب ${formatNumber(data.dailyDemand)} وحدة/يوم. المسافة التقريبية للحركة = ${formatNumber(data.travelDistance)} متر.`;
  } else {
    const risky = data.rows.filter((row) => !row.safe).map((row) => `${row.name}: المطلوب ${row.requiredCount} ماكينة بدل ${row.count}`).join('، ');
    recommendationBox.textContent = `يوجد خطر تأخير لأن قدرة بعض العمليات أقل من الطلب. التوصية: ${risky || 'زود عدد الماكينات في أبطأ عملية'}، أو قلل زمن تشغيل الوحدة، أو اختار Layout يقلل الحركة مثل U-Shape.`;
  }
}

function updateResultTable(data) {
  resultBody.innerHTML = '';
  data.rows.forEach((row, index) => {
    const tr = document.createElement('tr');
    const statusClass = row.safe ? 'safe' : 'danger';
    const statusText = row.safe ? 'آمن' : 'خطر';

    [
      index + 1,
      row.name,
      `${formatNumber(row.pureArea)} م²`,
      `${formatNumber(row.cellArea)} م²`,
      `${formatNumber(row.capacity)} وحدة/يوم`,
      row.requiredCount
    ].forEach((value) => {
      const td = document.createElement('td');
      td.textContent = value;
      tr.appendChild(td);
    });

    const statusCell = document.createElement('td');
    const statusBadge = document.createElement('span');
    statusBadge.className = statusClass;
    statusBadge.textContent = statusText;
    statusCell.appendChild(statusBadge);
    tr.appendChild(statusCell);
    resultBody.appendChild(tr);
  });
}

function makeScales(width, height, margin, maxX, maxY) {
  const plotW = width - margin.left - margin.right;
  const plotH = height - margin.top - margin.bottom;
  return {
    x: (v) => margin.left + (v / Math.max(maxX, 1)) * plotW,
    y: (v) => margin.top + plotH - (v / Math.max(maxY, 1)) * plotH,
    plotW,
    plotH
  };
}

function drawAxes(svg, width, height, margin, maxX, maxY, xLabel, yLabel) {
  const scale = makeScales(width, height, margin, maxX, maxY);
  svg.appendChild(svgEl('rect', { x: 0, y: 0, width, height, fill: '#ffffff' }));

  for (let i = 0; i <= 5; i++) {
    const value = (maxX / 5) * i;
    const px = scale.x(value);
    svg.appendChild(svgEl('line', { x1: px, y1: margin.top, x2: px, y2: margin.top + scale.plotH, stroke: '#e2e8f0', 'stroke-width': 1 }));
    addText(svg, formatNumber(value, 1), px, height - 28, { fill: '#64748b', size: 12 });
  }

  for (let i = 0; i <= 4; i++) {
    const value = (maxY / 4) * i;
    const py = scale.y(value);
    svg.appendChild(svgEl('line', { x1: margin.left, y1: py, x2: margin.left + scale.plotW, y2: py, stroke: '#eef2f7', 'stroke-width': 1 }));
    addText(svg, formatNumber(value, 1), margin.left - 14, py + 4, { fill: '#64748b', size: 12, anchor: 'end' });
  }

  svg.appendChild(svgEl('line', { x1: margin.left, y1: margin.top, x2: margin.left, y2: margin.top + scale.plotH, stroke: '#142033', 'stroke-width': 2 }));
  svg.appendChild(svgEl('line', { x1: margin.left, y1: margin.top + scale.plotH, x2: margin.left + scale.plotW, y2: margin.top + scale.plotH, stroke: '#142033', 'stroke-width': 2 }));
  addText(svg, xLabel, width / 2, height - 7, { fill: '#142033', size: 14, weight: 900 });
  const yTitle = addText(svg, yLabel, 24, height / 2, { fill: '#142033', size: 14, weight: 900 });
  yTitle.setAttribute('transform', `rotate(-90 24 ${height / 2})`);
  return scale;
}

function pointsToPath(points) {
  return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ');
}

function drawProductionCurve(data) {
  clearSvg(productionCurve);
  const width = 920, height = 430;
  const margin = { top: 34, right: 52, bottom: 62, left: 72 };
  const maxDays = Math.max(data.actualDuration, data.targetDuration) * 1.25;
  const maxUnits = data.orderUnits * 1.1;
  const scale = drawAxes(productionCurve, width, height, margin, maxDays, maxUnits, 'الزمن بالأيام', 'الوحدات المنتجة');

  const required = [];
  const actual = [];
  const steps = 24;
  for (let i = 0; i <= steps; i++) {
    const day = (maxDays / steps) * i;
    required.push([scale.x(day), scale.y(Math.min(data.dailyDemand * day, data.orderUnits))]);
    actual.push([scale.x(day), scale.y(Math.min(data.lineCapacity * day, data.orderUnits))]);
  }

  productionCurve.appendChild(svgEl('path', { d: pointsToPath(required), fill: 'none', stroke: '#ef4444', 'stroke-width': 4, 'stroke-linecap': 'round' }));
  productionCurve.appendChild(svgEl('path', { d: pointsToPath(actual), fill: 'none', stroke: '#0ea5e9', 'stroke-width': 4, 'stroke-linecap': 'round' }));
  addText(productionCurve, 'المطلوب', scale.x(maxDays * .78), scale.y(Math.min(data.dailyDemand * maxDays * .78, data.orderUnits)) - 12, { fill: '#ef4444', weight: 900 });
  addText(productionCurve, 'الفعلي', scale.x(maxDays * .70), scale.y(Math.min(data.lineCapacity * maxDays * .70, data.orderUnits)) + 24, { fill: '#0ea5e9', weight: 900 });
}

function drawAreaCurve(data) {
  clearSvg(areaCurve);
  const width = 920, height = 430;
  const margin = { top: 34, right: 30, bottom: 92, left: 72 };
  const maxArea = Math.max(...data.rows.map((row) => row.cellArea)) * 1.2;
  const scale = drawAxes(areaCurve, width, height, margin, data.rows.length, maxArea, 'الماكينات بالترتيب', 'المساحة م²');
  const barGap = 12;
  const barW = Math.max((scale.plotW / data.rows.length) - barGap, 28);

  data.rows.forEach((row, index) => {
    const x = margin.left + index * (scale.plotW / data.rows.length) + barGap / 2;
    const y = scale.y(row.cellArea);
    const h = margin.top + scale.plotH - y;
    const color = colors[index % colors.length];
    areaCurve.appendChild(svgEl('rect', { x, y, width: barW, height: h, fill: color, rx: 12, opacity: .9 }));
    addText(areaCurve, formatNumber(row.cellArea, 1), x + barW / 2, y - 8, { fill: color, size: 12, weight: 900 });
    const label = addText(areaCurve, row.name.slice(0, 12), x + barW / 2, height - 48, { fill: '#475569', size: 11 });
    label.setAttribute('transform', `rotate(-25 ${x + barW / 2} ${height - 48})`);
  });
}

function drawLobCurve(data) {
  clearSvg(lobCurve);
  const width = 980, height = 470;
  const margin = { top: 40, right: 76, bottom: 70, left: 74 };
  const cycleDays = 1 / Math.max(data.lineCapacity, 0.01);
  const targetCycleDays = 1 / Math.max(data.dailyDemand, 0.01);
  const operationDays = data.rows.map((row) => row.time / data.shiftMinutes);
  const offsets = [];
  operationDays.reduce((acc, days) => { offsets.push(acc); return acc + days; }, 0);
  const maxOffset = offsets[offsets.length - 1] + operationDays[operationDays.length - 1];
  const maxTime = Math.max(maxOffset + (data.orderUnits - 1) * cycleDays, data.targetDuration) * 1.1;
  const maxUnit = data.orderUnits;
  const scale = drawAxes(lobCurve, width, height, margin, maxTime, maxUnit, 'الزمن بالأيام', 'رقم الوحدة');

  lobCurve.appendChild(svgEl('line', {
    x1: scale.x(0), y1: scale.y(1),
    x2: scale.x((data.orderUnits - 1) * targetCycleDays), y2: scale.y(data.orderUnits),
    stroke: '#ef4444', 'stroke-width': 3, 'stroke-dasharray': '8 8', opacity: .8
  }));
  addText(lobCurve, 'معدل مطلوب', scale.x(data.targetDuration * .85), scale.y(data.orderUnits * .9), { fill: '#ef4444', weight: 900 });

  data.rows.forEach((row, index) => {
    const color = colors[index % colors.length];
    const x1 = scale.x(offsets[index]);
    const y1 = scale.y(1);
    const x2 = scale.x(offsets[index] + (data.orderUnits - 1) * cycleDays);
    const y2 = scale.y(data.orderUnits);
    lobCurve.appendChild(svgEl('line', { x1, y1, x2, y2, stroke: color, 'stroke-width': 4, 'stroke-linecap': 'round', opacity: row.safe ? .95 : .7 }));
    lobCurve.appendChild(svgEl('circle', { cx: x1, cy: y1, r: 5, fill: color }));
    lobCurve.appendChild(svgEl('circle', { cx: x2, cy: y2, r: 5, fill: color }));
    addText(lobCurve, row.name, Math.min(x2 + 40, width - 80), y2 + 18 + (index % 2) * 14, { fill: color, size: 12, weight: 900 });
  });
}

function estimateTravelDistance(rows, layoutKey) {
  const positions = getLayoutPositions(rows.length, layoutKey, 900, 420, true);
  let distance = 0;
  for (let i = 0; i < positions.length - 1; i++) {
    const dx = positions[i + 1].x - positions[i].x;
    const dy = positions[i + 1].y - positions[i].y;
    distance += Math.sqrt(dx * dx + dy * dy) / 35;
  }
  const factor = layoutKey === 'u' ? .75 : layoutKey === 'l' ? .88 : layoutKey === 'cell' ? .82 : 1;
  return distance * factor;
}

function getLayoutPositions(count, layoutKey, width, height, compact = false) {
  const marginX = compact ? 60 : 90;
  const marginY = compact ? 50 : 80;
  const positions = [];
  if (layoutKey === 'line') {
    for (let i = 0; i < count; i++) {
      positions.push({ x: marginX + i * ((width - 2 * marginX) / Math.max(count - 1, 1)), y: height / 2 });
    }
  } else if (layoutKey === 'l') {
    const turn = Math.ceil(count * .55);
    for (let i = 0; i < count; i++) {
      if (i < turn) positions.push({ x: marginX + i * ((width * .55 - marginX) / Math.max(turn - 1, 1)), y: marginY + 40 });
      else positions.push({ x: width * .62, y: marginY + 40 + (i - turn + 1) * ((height - 2 * marginY - 40) / Math.max(count - turn, 1)) });
    }
  } else if (layoutKey === 'u') {
    const topCount = Math.ceil(count / 3);
    const sideCount = Math.ceil((count - topCount) / 2);
    for (let i = 0; i < count; i++) {
      if (i < topCount) {
        positions.push({ x: marginX + i * ((width - 2 * marginX) / Math.max(topCount - 1, 1)), y: marginY });
      } else if (i < topCount + sideCount) {
        const j = i - topCount + 1;
        positions.push({ x: width - marginX, y: marginY + j * ((height - 2 * marginY) / Math.max(sideCount + 1, 1)) });
      } else {
        const j = i - topCount - sideCount;
        const bottomCount = count - topCount - sideCount;
        positions.push({ x: width - marginX - j * ((width - 2 * marginX) / Math.max(bottomCount - 1, 1)), y: height - marginY });
      }
    }
  } else {
    const cols = Math.ceil(Math.sqrt(count));
    const rows = Math.ceil(count / cols);
    for (let i = 0; i < count; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      positions.push({ x: marginX + col * ((width - 2 * marginX) / Math.max(cols - 1, 1)), y: marginY + row * ((height - 2 * marginY) / Math.max(rows - 1, 1)) });
    }
  }
  return positions;
}

function drawArrow(svg, x1, y1, x2, y2, color = '#334155', width = 3) {
  const id = `arrow-${Math.random().toString(36).slice(2)}`;
  const defs = svg.querySelector('defs') || svg.appendChild(svgEl('defs'));
  const marker = svgEl('marker', { id, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' });
  marker.appendChild(svgEl('path', { d: 'M 0 0 L 10 5 L 0 10 z', fill: color }));
  defs.appendChild(marker);
  svg.appendChild(svgEl('line', { x1, y1, x2, y2, stroke: color, 'stroke-width': width, 'stroke-linecap': 'round', 'marker-end': `url(#${id})` }));
}

function drawLayoutDiagram(data) {
  clearSvg(layoutDiagram);
  const width = 980, height = 520;
  layoutDiagram.appendChild(svgEl('rect', { x: 22, y: 22, width: width - 44, height: height - 44, rx: 28, fill: '#f8fbff', stroke: '#cbd5e1', 'stroke-width': 2 }));
  layoutDiagram.appendChild(svgEl('rect', { x: 52, y: 54, width: width - 104, height: height - 108, rx: 22, fill: '#ffffff', stroke: '#e2e8f0', 'stroke-dasharray': '8 7' }));
  addText(layoutDiagram, `${data.layout.label} - المساحة الكلية ${formatNumber(data.totalArea)} م²`, width / 2, 46, { fill: '#0f172a', size: 16, weight: 900 });

  const positions = getLayoutPositions(data.rows.length, layoutTypeInput.value, width, height);
  for (let i = 0; i < positions.length - 1; i++) drawArrow(layoutDiagram, positions[i].x + 55, positions[i].y, positions[i + 1].x - 55, positions[i + 1].y, '#0ea5e9', 4);

  data.rows.forEach((row, index) => {
    const p = positions[index];
    const color = colors[index % colors.length];
    layoutDiagram.appendChild(svgEl('rect', { x: p.x - 68, y: p.y - 34, width: 136, height: 68, rx: 18, fill: color, opacity: .92 }));
    addText(layoutDiagram, `${index + 1}`, p.x + 50, p.y - 12, { fill: '#fff', size: 12, weight: 900 });
    addText(layoutDiagram, row.name, p.x, p.y + 4, { fill: '#fff', size: 12, weight: 900 });
    addText(layoutDiagram, `${formatNumber(row.cellArea, 1)} م²`, p.x, p.y + 22, { fill: '#f8fafc', size: 11, weight: 700 });
  });

  addText(layoutDiagram, 'دخول الخامة', 100, height - 32, { fill: '#16a34a', weight: 900 });
  addText(layoutDiagram, 'خروج المنتج', width - 115, height - 32, { fill: '#dc2626', weight: 900 });
}

function wrapText(text, maxLength = 12) {
  if (text.length <= maxLength) return [text];
  const words = text.split(' ');
  const lines = [];
  let line = '';
  words.forEach((word) => {
    if ((line + ' ' + word).trim().length > maxLength) {
      if (line) lines.push(line.trim());
      line = word;
    } else {
      line = `${line} ${word}`;
    }
  });
  if (line) lines.push(line.trim());
  return lines.slice(0, 2);
}

function drawFlowChart(data) {
  clearSvg(flowChart);
  const width = 980, height = 520;
  flowChart.appendChild(svgEl('rect', { x: 0, y: 0, width, height, fill: '#ffffff' }));
  addText(flowChart, 'Production Flow Chart', width / 2, 34, { fill: '#0f172a', size: 18, weight: 900 });

  const nodes = [{ name: 'Raw Material', type: 'start' }, ...data.rows.map((row) => ({ name: row.name, type: row.safe ? 'safe' : 'danger' })), { name: 'Final Product', type: 'end' }];
  const cols = 4;
  const boxW = 170;
  const boxH = 64;
  const startX = 105;
  const startY = 88;
  const gapX = 235;
  const gapY = 128;
  const positions = nodes.map((node, index) => {
    const row = Math.floor(index / cols);
    const col = index % cols;
    const rtlCol = row % 2 === 0 ? col : cols - 1 - col;
    return { x: startX + rtlCol * gapX, y: startY + row * gapY };
  });

  for (let i = 0; i < positions.length - 1; i++) {
    const a = positions[i];
    const b = positions[i + 1];
    drawArrow(flowChart, a.x + boxW / 2, a.y + boxH / 2, b.x + boxW / 2, b.y + boxH / 2, '#64748b', 3);
  }

  nodes.forEach((node, index) => {
    const p = positions[index];
    const fill = node.type === 'start' ? '#22c55e' : node.type === 'end' ? '#f59e0b' : node.type === 'danger' ? '#ef4444' : '#0ea5e9';
    flowChart.appendChild(svgEl('rect', { x: p.x, y: p.y, width: boxW, height: boxH, rx: 18, fill, opacity: .94 }));
    const lines = wrapText(node.name, 18);
    lines.forEach((line, i) => addText(flowChart, line, p.x + boxW / 2, p.y + 28 + i * 17, { fill: '#fff', size: 13, weight: 900 }));
  });
}

addMachineBtn.addEventListener('click', () => {
  makeMachineRow({ name: `ماكينة ${machinesBody.children.length + 1}`, length: 2, width: 1.5, count: 1, time: 5 });
  calculateAll();
});

factoryTypeInput.addEventListener('change', () => loadFactoryPreset(factoryTypeInput.value));
resetPresetBtn.addEventListener('click', () => loadFactoryPreset(factoryTypeInput.value));
calculateBtn.addEventListener('click', calculateAll);
printReportBtn.addEventListener('click', () => window.print());
[projectNameInput, layoutTypeInput, orderUnitsInput, dailyDemandInput, shiftHoursInput, clearanceInput, aislePercentInput, storagePercentInput].forEach((input) => {
  input.addEventListener('input', calculateAll);
  input.addEventListener('change', calculateAll);
});

loadFactoryPreset('plastic');
