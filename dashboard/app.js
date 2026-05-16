const SHEETS = [
  { name: "01_ตู้เย็นคลัง ตู้แช่ 3 ประตู", code: "Stock3Door", id: "1juXXCTX6YknVZutgwujtCNGJVh0sVdF_i9n7uBjhPQ8" },
  { name: "02_ตู้เย็นคลังวัคซีน", code: "StockVaccine2Door", id: "1mCanxYToSdGjz1T7aor73VUX0ajId5_-kb45AgZYjiA" },
  { name: "03_ตู้เย็นคลินิค", code: "SubClinic", id: "1QUXTj21S1xYL8KZW-jfC-pu2rPhk8OsODYu3L68we_U" },
  { name: "04_ตู้เย็น OPD", code: "OPD2Door", id: "1-yIikS0bEbo0-BQte7CTohdXgAMg1ZOQlGJfvOPmzVs" },
  { name: "05_ตู้เย็นวัคซีน OPD", code: "SubOPDVaccine", id: "1YAFkKHDZRuQVbcPXuImGM1JTi6WzwVA6iTSsMHkZapQ" },
  { name: "06_ตู้เย็นคลังวัคซีน 3", code: "Stock Vaccen 3", id: "1fHhB8wPiM2TVVUXmBhCFwR6xMirz8JanHV8Bybb87yo" },
  { name: "07_ตู้เย็นคลัง ER1", code: "ER1", id: "1T-0VtScVHR0fSYnDTkrHxdbPwF0nP21WIcdJVKaDONk" },
  { name: "08_ตู้เย็นคลัง ER2", code: "ER2", id: "1bpnGIWB1gB6Xojpcyl6_YOzVxJn4AhEKK6ZEOQU2Boc" },
  { name: "09_ตู้เย็นคลัง ORLR", code: "ORLR", id: "18URfrvWYo71shuePKzzF5Y1BKd7lc_wI5gBm_lxsAQU" },
  { name: "10_คลังสำรองห้องคลอด", code: "SubStockORLR", id: "166H_wRu3ZZ3LIbOZXSUejngpyDorsYLL8VAvKhKCa98" },
  { name: "11_ตู้เย็นคลัง Ward1", code: "Ward1", id: "1cEC6cUDpnCRLXWDzytiIHTtFIXXHuR20RhjXUCvyXF4" },
  { name: "12_ตู้เย็นคลัง Ward2", code: "Ward2", id: "19XqcR7Mq8LJAEPpsiHXRNbD1T-EBiCISQV_4lE3MIsg" },
  { name: "13_คลังเก็บยาเม็ด", code: "TabletStock", id: "11Asl0NnmJbWaL0f_nMwEfkUCGmx_YsSyYWBjC6D5LE4" },
  { name: "14_คลังเก็บยาน้ำ", code: "LiquidStock", id: "1mgSMDx-iW-c5YPnGtOYyWDSTx0WWO9P34wlIja4Pm20" },
  { name: "15_คลังหน่วยจ่ายกลาง", code: "Stock Supply", id: "14LtA3wtMSd6KXjBGEivWLdyzlj3uds-CC33jNcLoqyk" },
  { name: "16_ตู้เย็น LAB1 Blood Bank", code: "LAB1", id: "1NhFXVRptyI7KzQdNJ8vsZ8N_8SBeDGiYam3A3OY-IP4" },
  { name: "17_ตู้เย็น LAB2 เก็บน้ำยา Lab", code: "LAB2", id: "11oOVYKAq1NUvffkDuZC1NXb2ta9gjQsuxzd601CLF7c" },
  { name: "18_ตู้เย็น LAB3 เก็บสิ่งส่งตรวจ", code: "LAB3", id: "1NR6-tEXnS6EHATjJJMVndGUkRuIMVflSYu-j8rc-Wq8" },
  { name: "19_ตู้เย็น LAB4 Freezer", code: "LAB4", id: "1ynE50UmmKBxLsb_cdSUyCCEM0u3pL49PmNk6fqWvd5U" },
  { name: "20_ตู้เย็น LAB5 คลังพัสดุ Lab", code: "LAB5", id: "1r-F3FPGaMScWX60de2LQREZs4xNhJq8IlYvCeuxBxso" },
  { name: "21_ตู้เย็นคลังวัคซีน2", code: "StockVaccine2", id: "1Qc3izjq9EA2oeqi8rWeWImGvtwYy6FDacU1mGO9eTP0" },
];

const OFFLINE_AFTER_HOURS = 24;

const state = {
  records: [],
  sensors: [],
  errors: [],
  isLoading: false,
};

const chartState = {
  model: null,
  hoverPoint: null,
};

const els = {
  rangeSelect: document.getElementById("rangeSelect"),
  refreshButton: document.getElementById("refreshButton"),
  searchInput: document.getElementById("searchInput"),
  sensorSelect: document.getElementById("sensorSelect"),
  minThreshold: document.getElementById("minThreshold"),
  maxThreshold: document.getElementById("maxThreshold"),
  totalSensors: document.getElementById("totalSensors"),
  normalSensors: document.getElementById("normalSensors"),
  alertSensors: document.getElementById("alertSensors"),
  latestUpdate: document.getElementById("latestUpdate"),
  chartMeta: document.getElementById("chartMeta"),
  trendChart: document.getElementById("trendChart"),
  chartTooltip: document.getElementById("chartTooltip"),
  offlineSummary: document.getElementById("offlineSummary"),
  sensorGrid: document.getElementById("sensorGrid"),
  offlineCount: document.getElementById("offlineCount"),
  offlineList: document.getElementById("offlineList"),
  logTable: document.getElementById("logTable"),
  loadStatus: document.getElementById("loadStatus"),
};

function querySheet(sheet) {
  return new Promise((resolve, reject) => {
    const callbackName = `sheetCallback_${sheet.id.replace(/[^a-zA-Z0-9]/g, "")}_${Date.now()}`;
    const endpoint = `https://docs.google.com/spreadsheets/d/${sheet.id}/gviz/tq?tqx=out:json&tq=${encodeURIComponent("select A,B,C")}`;
    const script = document.createElement("script");
    const timeout = window.setTimeout(() => {
      cleanup();
      reject(new Error("timeout"));
    }, 20000);

    window.google = window.google || {};
    window.google.visualization = window.google.visualization || {};
    window.google.visualization.Query = {
      setResponse(response) {
        cleanup();
        resolve(parseSheetResponse(sheet, response));
      },
    };

    function cleanup() {
      window.clearTimeout(timeout);
      script.remove();
      delete window[callbackName];
    }

    script.onerror = () => {
      cleanup();
      reject(new Error("load failed"));
    };
    script.src = endpoint;
    document.head.appendChild(script);
  });
}

function parseSheetResponse(sheet, response) {
  if (!response?.table?.rows) return [];
  return response.table.rows
    .map((row) => {
      const cells = row.c || [];
      const rawDate = cellValue(cells[0]);
      const rawTime = cellValue(cells[1]);
      const temp = Number(cellValue(cells[2]));
      const timestamp = parseTimestamp(rawDate, rawTime);

      if (!timestamp || !Number.isFinite(temp)) return null;
      return {
        sensorId: sheet.id,
        sensorName: sheet.name,
        code: sheet.code,
        timestamp,
        temp,
      };
    })
    .filter(Boolean);
}

function cellValue(cell) {
  if (!cell) return "";
  return cell.f ?? cell.v ?? "";
}

function parseTimestamp(rawDate, rawTime) {
  if (rawDate instanceof Date) return rawDate;
  const dateText = String(rawDate || "").trim();
  const timeText = String(rawTime || "").trim();
  const normalized = dateText.includes(":") ? dateText : `${dateText} ${timeText}`;
  const parsed = new Date(normalized.replace(/\.\d+$/, ""));
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function filteredRecords() {
  const range = els.rangeSelect.value;
  const maxAgeHours = range === "all" ? Infinity : Number(range);
  const latest = state.records.reduce((max, record) => Math.max(max, record.timestamp.getTime()), 0);
  const cutoff = latest - maxAgeHours * 60 * 60 * 1000;
  return state.records.filter((record) => record.timestamp.getTime() >= cutoff);
}

function sensorSummaries(records, allRecords = state.records) {
  const bySensor = new Map();
  for (const sheet of SHEETS) {
    bySensor.set(sheet.id, { ...sheet, records: [], allRecords: [] });
  }
  for (const record of records) {
    bySensor.get(record.sensorId)?.records.push(record);
  }
  for (const record of allRecords) {
    bySensor.get(record.sensorId)?.allRecords.push(record);
  }

  const referenceTime = allRecords.reduce((max, record) => Math.max(max, record.timestamp.getTime()), 0);

  return [...bySensor.values()].map((sensor) => {
    sensor.records.sort((a, b) => b.timestamp - a.timestamp);
    sensor.allRecords.sort((a, b) => b.timestamp - a.timestamp);
    const latest = sensor.records[0] || null;
    const lastSeen = sensor.allRecords[0] || null;
    const offlineHours = lastSeen && referenceTime ? (referenceTime - lastSeen.timestamp.getTime()) / 36e5 : Infinity;
    const temps = sensor.records.map((record) => record.temp).filter((temp) => !isSensorError(temp));
    return {
      ...sensor,
      latest,
      lastSeen,
      offlineHours,
      isOffline: Boolean(lastSeen) && offlineHours > OFFLINE_AFTER_HOURS,
      hasData: Boolean(lastSeen),
      min: temps.length ? Math.min(...temps) : null,
      max: temps.length ? Math.max(...temps) : null,
      avg: temps.length ? temps.reduce((sum, temp) => sum + temp, 0) / temps.length : null,
    };
  });
}

function statusFor(temp, timestamp) {
  if (!Number.isFinite(temp)) return { text: "No data", className: "warn" };
  if (isSensorError(temp)) return { text: "Sensor error", className: "bad" };
  const min = Number(els.minThreshold.value);
  const max = Number(els.maxThreshold.value);
  if (temp < min || temp > max) return { text: "Alert", className: "bad" };
  return { text: "Normal", className: "ok" };
}

function render() {
  const search = els.searchInput.value.trim().toLowerCase();
  const selectedSensorId = els.sensorSelect.value;
  const records = filteredRecords();
  const allSummaries = sensorSummaries(records);
  const filteredSummaries = allSummaries.filter((sensor) => {
    const haystack = `${sensor.name} ${sensor.code}`.toLowerCase();
    const matchesSearch = haystack.includes(search);
    const matchesSensor = selectedSensorId === "all" || sensor.id === selectedSensorId;
    return matchesSearch && matchesSensor;
  });
  const offlineSummaries = state.isLoading
    ? []
    : filteredSummaries.filter((sensor) => sensor.isOffline);
  const onlineSummaries = state.isLoading
    ? filteredSummaries.filter((sensor) => sensor.latest)
    : filteredSummaries.filter((sensor) => !sensor.isOffline);
  const visibleSensorIds = new Set(onlineSummaries.map((sensor) => sensor.id));
  const visibleRecords = records.filter((record) => visibleSensorIds.has(record.sensorId));
  const latest = state.records.reduce((max, record) => (record.timestamp > max ? record.timestamp : max), new Date(0));
  const alertCount = onlineSummaries.filter((sensor) => sensor.latest && statusFor(sensor.latest.temp, sensor.latest.timestamp).className === "bad").length;

  els.totalSensors.textContent = SHEETS.length;
  els.normalSensors.textContent = onlineSummaries.length;
  els.alertSensors.textContent = alertCount;
  els.offlineSummary.textContent = offlineSummaries.length;
  els.latestUpdate.textContent = latest.getTime() ? formatDate(latest) : "-";
  els.chartMeta.textContent = `${visibleRecords.length.toLocaleString()} records จาก ${onlineSummaries.length} sensors`;
  els.loadStatus.textContent = state.errors.length ? `โหลดสำเร็จบางส่วน, error ${state.errors.length} ไฟล์` : "โหลดข้อมูลสำเร็จ";

  renderOffline(offlineSummaries);
  renderCards(onlineSummaries);
  renderTable(visibleRecords);
  drawChart(visibleRecords, onlineSummaries.slice(0, selectedSensorId === "all" ? 10 : 1));
}

function renderOffline(summaries) {
  const section = els.offlineList.closest(".offline-section");
  section.classList.toggle("visible", summaries.length > 0);
  els.offlineCount.textContent = summaries.length
    ? `${summaries.length} offline`
    : "0 offline";
  els.offlineList.innerHTML = summaries
    .map((sensor) => {
      const lastSeen = sensor.lastSeen ? formatDate(sensor.lastSeen.timestamp) : "ไม่เคยมีข้อมูล";
      return `<span class="offline-chip" title="${escapeHtml(sensor.name)} - ล่าสุด: ${escapeHtml(lastSeen)}">${escapeHtml(sensor.name)} · ${escapeHtml(lastSeen)}</span>`;
    })
    .join("");
}

function renderCards(summaries) {
  const selectedSensorId = els.sensorSelect.value;
  els.sensorGrid.innerHTML = summaries
    .map((sensor) => {
      const latest = sensor.latest;
      const status = latest ? statusFor(latest.temp, latest.timestamp) : { text: "No data", className: "warn" };
      const cardClass = [
        "sensor-card",
        status.className === "bad" ? "alert" : "",
        status.className === "warn" ? "stale" : "",
        selectedSensorId === sensor.id ? "selected" : "",
      ].filter(Boolean).join(" ");
      return `
        <article
          class="${cardClass}"
          data-sensor-id="${sensor.id}"
          role="button"
          tabindex="0"
          aria-pressed="${selectedSensorId === sensor.id ? "true" : "false"}"
        >
          <div class="sensor-head">
            <div class="sensor-name">${escapeHtml(sensor.name)}</div>
            <span class="badge ${status.className}">${status.text}</span>
          </div>
          <div class="temp">${latest ? `${formatTemp(latest.temp)}°C` : "-"}</div>
          <div class="meta">
            ${escapeHtml(sensor.code)}<br />
            ล่าสุด: ${latest ? formatDate(latest.timestamp) : "-"}<br />
            Min/Avg/Max: ${formatMaybe(sensor.min)} / ${formatMaybe(sensor.avg)} / ${formatMaybe(sensor.max)}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderTable(records) {
  const rows = [...records]
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, 120)
    .map((record) => {
      const status = statusFor(record.temp, record.timestamp);
      return `
        <tr>
          <td>${formatDate(record.timestamp)}</td>
          <td>${escapeHtml(record.sensorName)}</td>
          <td>${formatTemp(record.temp)}°C</td>
          <td><span class="badge ${status.className}">${status.text}</span></td>
        </tr>
      `;
    });
  els.logTable.innerHTML = rows.join("");
}

function drawChart(records, summaries) {
  const canvas = els.trendChart;
  const chartRecords = records.filter((record) => !isSensorError(record.temp));
  if (!chartRecords.length) {
    chartState.model = null;
    chartState.hoverPoint = null;
    hideChartTooltip();
    paintChart(null);
    return;
  }

  const padding = { top: 28, right: 24, bottom: 44, left: 56 };
  const minTime = Math.min(...chartRecords.map((record) => record.timestamp.getTime()));
  const maxTime = Math.max(...chartRecords.map((record) => record.timestamp.getTime()));
  const minTemp = Math.floor(Math.min(...chartRecords.map((record) => record.temp)) - 1);
  const maxTemp = Math.ceil(Math.max(...chartRecords.map((record) => record.temp)) + 1);
  const colors = ["#0f6cbd", "#14845d", "#bd6b00", "#b42318", "#6b46c1", "#087f8c", "#8f4e00", "#3b5bdb", "#0b7285", "#c2255c"];

  const series = summaries.map((sensor, index) => ({
    sensor,
    color: colors[index % colors.length],
    points: chartRecords
      .filter((record) => record.sensorId === sensor.id)
      .sort((a, b) => a.timestamp - b.timestamp)
      .map((record) => ({
        ...record,
        x: scale(record.timestamp.getTime(), minTime, maxTime, padding.left, canvas.width - padding.right),
        y: scale(record.temp, minTemp, maxTemp, canvas.height - padding.bottom, padding.top),
      })),
  })).filter((item) => item.points.length);

  chartState.model = {
    width: canvas.width,
    height: canvas.height,
    padding,
    minTemp,
    maxTemp,
    series,
  };
  chartState.hoverPoint = null;
  hideChartTooltip();
  paintChart(chartState.model);
}

function paintChart(model, hoverPoint = chartState.hoverPoint) {
  const canvas = els.trendChart;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#fbfcfd";
  ctx.fillRect(0, 0, width, height);

  if (!model) {
    ctx.fillStyle = "#66757f";
    ctx.font = "20px sans-serif";
    ctx.fillText("ไม่มีข้อมูลสำหรับกราฟ", 32, 56);
    return;
  }

  drawAxes(ctx, width, height, model.padding, model.minTemp, model.maxTemp);

  model.series.forEach((item) => {
    if (item.points.length < 2) return;
    ctx.beginPath();
    ctx.strokeStyle = item.color;
    ctx.lineWidth = 2;
    item.points.forEach((point, pointIndex) => {
      if (pointIndex === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    });
    ctx.stroke();
  });

  if (!hoverPoint) return;

  ctx.save();
  ctx.strokeStyle = "rgba(24, 32, 36, 0.18)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(hoverPoint.x, model.padding.top);
  ctx.lineTo(hoverPoint.x, height - model.padding.bottom);
  ctx.stroke();

  ctx.fillStyle = hoverPoint.color;
  ctx.beginPath();
  ctx.arc(hoverPoint.x, hoverPoint.y, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawAxes(ctx, width, height, padding, minTemp, maxTemp) {
  ctx.strokeStyle = "#dce3e7";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padding.left, padding.top);
  ctx.lineTo(padding.left, height - padding.bottom);
  ctx.lineTo(width - padding.right, height - padding.bottom);
  ctx.stroke();

  ctx.fillStyle = "#66757f";
  ctx.font = "13px sans-serif";
  for (let i = 0; i <= 5; i += 1) {
    const temp = minTemp + ((maxTemp - minTemp) / 5) * i;
    const y = scale(temp, minTemp, maxTemp, height - padding.bottom, padding.top);
    ctx.fillText(`${temp.toFixed(0)}°C`, 10, y + 4);
    ctx.strokeStyle = "#eef2f4";
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();
  }
}

function scale(value, inMin, inMax, outMin, outMax) {
  if (inMin === inMax) return (outMin + outMax) / 2;
  return outMin + ((value - inMin) / (inMax - inMin)) * (outMax - outMin);
}

function chartPointer(event) {
  const rect = els.trendChart.getBoundingClientRect();
  const scaleX = els.trendChart.width / rect.width;
  const scaleY = els.trendChart.height / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
    cssX: event.clientX - rect.left,
    cssY: event.clientY - rect.top,
    rect,
  };
}

function nearestChartPoint(pointer) {
  if (!chartState.model) return null;
  let nearest = null;
  let minDistance = Infinity;

  for (const item of chartState.model.series) {
    for (const point of item.points) {
      const distance = Math.hypot(point.x - pointer.x, point.y - pointer.y);
      if (distance < minDistance) {
        minDistance = distance;
        nearest = {
          ...point,
          color: item.color,
          sensorName: point.sensorName,
        };
      }
    }
  }

  return minDistance <= 28 ? nearest : null;
}

function showChartTooltip(point, pointer) {
  els.chartTooltip.hidden = false;
  els.chartTooltip.innerHTML = `
    <strong>${escapeHtml(point.sensorName)}</strong>
    <div>${escapeHtml(formatDate(point.timestamp))}</div>
    <div><span style="color:${point.color};font-weight:800">Temperature</span> ${formatTemp(point.temp)}°C</div>
  `;

  const gap = 14;
  const maxLeft = pointer.rect.width - els.chartTooltip.offsetWidth - 8;
  const maxTop = pointer.rect.height - els.chartTooltip.offsetHeight - 8;
  const left = Math.min(pointer.cssX + gap, maxLeft);
  const top = Math.min(pointer.cssY + gap, maxTop);

  els.chartTooltip.style.left = `${Math.max(8, left)}px`;
  els.chartTooltip.style.top = `${Math.max(8, top)}px`;
}

function hideChartTooltip() {
  els.chartTooltip.hidden = true;
}

async function loadAll() {
  els.loadStatus.textContent = "กำลังโหลด Google Sheets...";
  els.refreshButton.disabled = true;
  state.isLoading = true;
  state.records = [];
  state.errors = [];

  for (const [index, sheet] of SHEETS.entries()) {
    try {
      state.records.push(...await querySheet(sheet));
    } catch (error) {
      state.errors.push({ sheet, error });
    }
    els.loadStatus.textContent = `โหลด ${index + 1}/${SHEETS.length} ไฟล์, ${state.records.length.toLocaleString()} records`;
    render();
  }

  els.refreshButton.disabled = false;
  state.isLoading = false;
  render();
}

function formatDate(date) {
  return new Intl.DateTimeFormat("th-TH", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function isSensorError(temp) {
  return temp === 85 || temp <= -40;
}

function formatTemp(temp) {
  return Number(temp).toFixed(1).replace(/\.0$/, "");
}

function formatMaybe(value) {
  return Number.isFinite(value) ? formatTemp(value) : "-";
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[char]);
}

els.refreshButton.addEventListener("click", loadAll);
els.rangeSelect.addEventListener("change", render);
els.searchInput.addEventListener("input", render);
els.sensorSelect.addEventListener("change", render);
els.minThreshold.addEventListener("input", render);
els.maxThreshold.addEventListener("input", render);
els.trendChart.addEventListener("mousemove", (event) => {
  const pointer = chartPointer(event);
  const point = nearestChartPoint(pointer);
  chartState.hoverPoint = point;
  paintChart(chartState.model, point);
  if (!point) {
    hideChartTooltip();
    return;
  }
  showChartTooltip(point, pointer);
});
els.trendChart.addEventListener("mouseleave", () => {
  chartState.hoverPoint = null;
  hideChartTooltip();
  paintChart(chartState.model, null);
});
els.sensorGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".sensor-card[data-sensor-id]");
  if (!card) return;
  els.sensorSelect.value = card.dataset.sensorId;
  render();
});
els.sensorGrid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".sensor-card[data-sensor-id]");
  if (!card) return;
  event.preventDefault();
  els.sensorSelect.value = card.dataset.sensorId;
  render();
});

function populateSensorSelect() {
  els.sensorSelect.insertAdjacentHTML(
    "beforeend",
    SHEETS.map((sheet) => `<option value="${sheet.id}">${escapeHtml(sheet.name)} (${escapeHtml(sheet.code)})</option>`).join("")
  );
}

populateSensorSelect();
loadAll();
