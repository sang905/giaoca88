/* VIET HAN - GIẤY GIAO CA V3 */

const LOGO_SRC = "data:image/png;base64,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";

const DEFAULT_ROWS = [
  {
    may: "Máy 80A",
    noiDung: "Tiếp kế hoạch dây điện."
  },
  {
    may: "Máy 80B",
    noiDung: "Chạy bán thành phẩm báo cháy."
  },
  {
    may: "Máy bọc lõi",
    noiDung:
      "Bọc 7 sợi x 0.154 chạy loạt 4 quả (quả nào xong kiểm tra bao gói luôn). CHÚ Ý: những quả đồng nào quy đổi ra mét thiếu thì cho Hàn bồi thêm lấy những hàng trả về cho đủ mét"
  },
  {
    may: "Máy bọc hoàn",
    noiDung: "Kéo xong 0.41 chuyển về kéo đồng 0.57 đồng SEI (hàng winder)."
  },
  {
    may: "Bện đôi, bện tổng",
    noiDung: "Theo kế hoạch."
  },
  {
    may: "Máy bện mica",
    noiDung: "Dây 32S x 0.192, cài số mét ra 2 lô 25.000m."
  }
];

let rows = JSON.parse(JSON.stringify(DEFAULT_ROWS));
let signatureData = "";

const $ = (id) => document.getElementById(id);

function todayISO() {
  const d = new Date();
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0")
  ].join("-");
}

function dateVN(value) {
  if (!value) return "";
  const [y, m, d] = value.split("-");
  return `${d}/${m}/${y}`;
}

function escapeHTML(text) {
  return String(text || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function showToast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  setTimeout(() => $("toast").classList.remove("show"), 1600);
}

function renderInputs() {
  $("machineList").innerHTML = rows
    .map(
      (row, index) => `
        <div class="machine-item">
          <div class="machine-top">
            <div class="stt-badge">${index + 1}</div>

            <input
              value="${escapeHTML(row.may)}"
              oninput="updateRow(${index}, 'may', this.value)"
              placeholder="Tên máy"
            />

            <button class="delete-btn" onclick="deleteRow(${index})">×</button>
          </div>

          <div class="machine-body">
            <textarea
              oninput="updateRow(${index}, 'noiDung', this.value)"
              placeholder="Nội dung giao ca"
            >${escapeHTML(row.noiDung)}</textarea>
          </div>
        </div>
      `
    )
    .join("");

  updatePreview();
}

function updateRow(index, key, value) {
  rows[index][key] = value;
  updatePreview();
}

function addRow() {
  rows.push({ may: "Máy mới", noiDung: "" });
  renderInputs();
  showToast("Đã thêm dòng");
}

function deleteRow(index) {
  if (rows.length <= 1) {
    showToast("Cần giữ ít nhất 1 dòng");
    return;
  }

  rows.splice(index, 1);
  renderInputs();
}

function loadDefaultRows() {
  rows = JSON.parse(JSON.stringify(DEFAULT_ROWS));
  renderInputs();
  showToast("Đã nạp mẫu chuẩn");
}

function updatePreview() {
  $("pNgay").textContent = dateVN($("ngay").value);
  $("pCaGiao").textContent = $("caGiao").value;
  $("pCaNhan").textContent = $("caNhan").value;
  $("pNguoiGiao").textContent = $("nguoiGiao").value;

  $("pNguoiNhan").textContent = $("nguoiNhan").value;
  $("dotsNhan").style.display = $("nguoiNhan").value ? "none" : "inline";

  $("pQuanLy").textContent = $("quanLy").value;
  $("dotsQL").style.display = $("quanLy").value ? "none" : "inline";

  $("paper").classList.toggle("hand-mode", $("vietTay").checked);

  $("previewRows").innerHTML = rows
    .map(
      (row, index) => `
        <tr>
          <td class="c-stt">${index + 1}</td>
          <td class="c-may">
            <div class="machine-text">${escapeHTML(row.may)}</div>
          </td>
          <td>
            <div class="content-text">${escapeHTML(row.noiDung)}</div>
          </td>
        </tr>
      `
    )
    .join("");

  $("pTenKy").textContent = $("nguoiGiao").value;

  if (signatureData) {
    $("signatureImage").src = signatureData;
    $("signatureImage").style.display = "inline-block";
  } else {
    $("signatureImage").removeAttribute("src");
    $("signatureImage").style.display = "none";
  }

  scalePaper();
}

function saveLocal() {
  const data = {
    ngay: $("ngay").value,
    caGiao: $("caGiao").value,
    caNhan: $("caNhan").value,
    nguoiGiao: $("nguoiGiao").value,
    nguoiNhan: $("nguoiNhan").value,
    quanLy: $("quanLy").value,
    vietTay: $("vietTay").checked,
    rows,
    signatureData
  };

  localStorage.setItem("vietHanGiaoCaV3", JSON.stringify(data));
  showToast("Đã lưu tạm");
}

function loadLocal() {
  try {
    const raw = localStorage.getItem("vietHanGiaoCaV3");
    if (!raw) return false;

    const data = JSON.parse(raw);
    $("ngay").value = data.ngay || todayISO();
    $("caGiao").value = data.caGiao || "Ca ngày";
    $("caNhan").value = data.caNhan || "Ca đêm";
    $("nguoiGiao").value = data.nguoiGiao || "Nguyễn Bá Sáng";
    $("nguoiNhan").value = data.nguoiNhan || "";
    $("quanLy").value = data.quanLy || "";
    $("vietTay").checked = data.vietTay !== false;

    rows = Array.isArray(data.rows) && data.rows.length
      ? data.rows
      : JSON.parse(JSON.stringify(DEFAULT_ROWS));

    signatureData = data.signatureData || "";
    return true;
  } catch (err) {
    return false;
  }
}

function scalePaper() {
  const area = $("previewArea");
  const scaleBox = $("paperScale");
  const paper = $("paper");

  if (!area || !scaleBox || !paper) return;

  const scale = Math.min(1, (area.clientWidth - 2) / 1000);
  scaleBox.style.transform = `scale(${scale})`;
  scaleBox.style.height = `${paper.offsetHeight * scale}px`;
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function exportPNG() {
  updatePreview();

  if (typeof html2canvas === "undefined") {
    showToast("Chưa tải được thư viện xuất ảnh");
    return;
  }

  const oldTransform = $("paperScale").style.transform;
  const oldHeight = $("paperScale").style.height;
  $("paperScale").style.transform = "none";
  $("paperScale").style.height = "auto";

  await new Promise((resolve) => setTimeout(resolve, 180));

  const canvas = await html2canvas($("paper"), {
    backgroundColor: "#ffffff",
    scale: 2,
    useCORS: true,
    allowTaint: true,
    logging: false,
    windowWidth: 1100,
    windowHeight: 1550
  });

  $("paperScale").style.transform = oldTransform;
  $("paperScale").style.height = oldHeight;
  scalePaper();

  canvas.toBlob(
    async (blob) => {
      const fileName = "giay-giao-ca-viet-han-v3.png";
      const file = new File([blob], fileName, { type: "image/png" });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            files: [file],
            title: "Giấy giao ca sản xuất",
            text: "Giấy giao ca sản xuất Việt Hàn"
          });
          showToast("Đã mở chia sẻ");
          return;
        } catch (err) {}
      }

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      a.click();

      setTimeout(() => URL.revokeObjectURL(url), 1500);
      showToast("Đã xuất ảnh");
    },
    "image/png",
    1
  );
}

/* Chữ ký */
const canvas = $("signatureCanvas");
const ctx = canvas.getContext("2d");

let isDrawing = false;
let lastPoint = null;

function resizeSignatureCanvas() {
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;

  canvas.width = rect.width * ratio;
  canvas.height = rect.height * ratio;

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.lineWidth = 2.5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#1642d8";

  if (signatureData) {
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.drawImage(img, 0, 0, rect.width, rect.height);
    };
    img.src = signatureData;
  }
}

function getPoint(event) {
  const rect = canvas.getBoundingClientRect();
  const touch = event.touches ? event.touches[0] : event;

  return {
    x: touch.clientX - rect.left,
    y: touch.clientY - rect.top
  };
}

function startDraw(event) {
  event.preventDefault();
  isDrawing = true;
  lastPoint = getPoint(event);
}

function moveDraw(event) {
  if (!isDrawing) return;
  event.preventDefault();

  const point = getPoint(event);
  ctx.beginPath();
  ctx.moveTo(lastPoint.x, lastPoint.y);
  ctx.lineTo(point.x, point.y);
  ctx.stroke();

  lastPoint = point;
  signatureData = canvas.toDataURL("image/png");
  updatePreview();
}

function endDraw() {
  if (!isDrawing) return;
  isDrawing = false;
  lastPoint = null;
  signatureData = canvas.toDataURL("image/png");
  updatePreview();
}

function clearSignature() {
  const rect = canvas.getBoundingClientRect();
  ctx.clearRect(0, 0, rect.width, rect.height);

  signatureData = "";
  updatePreview();
  showToast("Đã xóa chữ ký");
}

function initEvents() {
  ["mousedown", "touchstart"].forEach((eventName) => {
    canvas.addEventListener(eventName, startDraw, { passive: false });
  });

  ["mousemove", "touchmove"].forEach((eventName) => {
    canvas.addEventListener(eventName, moveDraw, { passive: false });
  });

  ["mouseup", "mouseleave", "touchend", "touchcancel"].forEach((eventName) => {
    canvas.addEventListener(eventName, endDraw);
  });

  ["ngay", "nguoiGiao", "caGiao", "caNhan", "nguoiNhan", "quanLy", "vietTay"].forEach(
    (id) => {
      $(id).addEventListener("input", updatePreview);
      $(id).addEventListener("change", updatePreview);
    }
  );

  window.addEventListener("resize", () => {
    resizeSignatureCanvas();
    scalePaper();
  });
}

function initApp() {
  $("appLogo").src = LOGO_SRC;
  $("paperLogo").src = LOGO_SRC;

  if (!loadLocal()) {
    $("ngay").value = todayISO();
  }

  renderInputs();
  initEvents();

  setTimeout(() => {
    resizeSignatureCanvas();
    updatePreview();
    scalePaper();
  }, 120);
}

initApp();
