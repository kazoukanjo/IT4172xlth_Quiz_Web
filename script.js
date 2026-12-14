const TOPIC_NAMES = {
  ch1: "Chương 1: Tín hiệu & Hệ thống rời rạc",
  ch2: "Chương 2: Biến đổi Fourier & Đáp ứng tần số",
  ch3: "Chương 3: Biến đổi Z & Ổn định hệ thống",
  ch4: "Chương 4: Bộ lọc số & FIR pha tuyến tính"
};

// =========================================================================
// 1. CÁC HÀM TOÁN HỌC HỖ TRỢ TÍNH TOÁN & ĐỊNH DẠNG LATEX
// =========================================================================
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[randInt(0, arr.length - 1)];
}

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

function frac(num, den) {
  if (num === 0) return "0";
  const g = gcd(num, den);
  num /= g;
  den /= g;
  if (den < 0) {
    num = -num;
    den = -den;
  }
  if (den === 1) return `${num}`;
  return `\\dfrac{${num}}{${den}}`;
}

function piFrac(num, den) {
  if (num === 0) return "0";
  const g = gcd(num, den);
  num /= g;
  den /= g;
  if (den < 0) {
    num = -num;
    den = -den;
  }
  const numStr = num === 1 ? "\\pi" : num === -1 ? "-\\pi" : `${num}\\pi`;
  if (den === 1) return numStr;
  return `\\dfrac{${numStr}}{${den}}`;
}

// Biểu diễn dãy số thành tổ hợp xung đơn vị h(n) = c0*delta(n) + c1*delta(n-1) + ...
function formatImpulse(arr, startN = 0) {
  const terms = [];
  arr.forEach((c, idx) => {
    if (c === 0) return;
    const n = startN + idx;
    const absC = Math.abs(c);
    const sign = terms.length === 0 ? (c < 0 ? "-" : "") : (c < 0 ? " - " : " + ");
    const coeff = absC === 1 ? "" : `${absC}`;
    const delta = n === 0 ? "\\delta(n)" : n > 0 ? `\\delta(n-${n})` : `\\delta(n+${-n})`;
    terms.push(`${sign}${coeff}${delta}`);
  });
  return terms.length > 0 ? terms.join("") : "0";
}

// Phép chập hai mảng hữu hạn
function convolve(a, b) {
  const res = new Array(a.length + b.length - 1).fill(0);
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < b.length; j++) {
      res[i + j] += a[i] * b[j];
    }
  }
  return res;
}

// Đảm bảo 4 đáp án không trùng nhau
function buildUniqueOptions(correctStr, distractorCandidates, fallbackFn) {
  const set = new Set([correctStr]);
  const list = [correctStr];
  for (const cand of distractorCandidates) {
    if (!set.has(cand)) {
      set.add(cand);
      list.push(cand);
    }
    if (list.length === 4) break;
  }
  let guard = 1;
  while (list.length < 4) {
    const extra = fallbackFn(guard++);
    if (!set.has(extra)) {
      set.add(extra);
      list.push(extra);
    }
  }
  return list;
}

// Vẽ đồ thị stem động cho các bài dịch/đảo tín hiệu
function renderDynamicStemSVG(xMap, yMap) {
  const drawOne = (title, map, color) => {
    let grid = "";
    for (let n = -5; n <= 5; n++) {
      const px = 145 + n * 23;
      grid += `<text x="${px - 4}" y="138" fill="#94a3b8" font-size="9.5">${n}</text>`;
    }
    let stems = "";
    Object.entries(map).forEach(([nStr, amp]) => {
      const n = Number(nStr);
      const px = 145 + n * 23;
      const py = 122 - amp * 26;
      stems += `<line x1="${px}" y1="122" x2="${px}" y2="${py}" stroke="${color}" stroke-width="2.2"/>`;
      stems += `<circle cx="${px}" cy="${py}" r="3.8" fill="#0f172a" stroke="${color}" stroke-width="2"/>`;
      stems += `<text x="${px - 3}" y="${py - 7}" fill="#e2e8f0" font-size="10">${amp}</text>`;
    });
    return `
      <svg width="290" height="155" viewBox="0 0 290 155">
        <text x="12" y="18" fill="${color}" font-size="12" font-weight="bold">${title}</text>
        <line x1="18" y1="122" x2="272" y2="122" stroke="#64748b" stroke-width="1.5"/>
        <line x1="145" y1="25" x2="145" y2="122" stroke="#475569" stroke-dasharray="3,3"/>
        ${grid}
        ${stems}
      </svg>
    `;
  };
  return drawOne("Tín hiệu x(n)", xMap, "#38bdf8") + drawOne("Tín hiệu y(n)", yMap, "#f59e0b");
}

// =========================================================================
// 2. 30 DẠNG BÀI TẬP THAM SỐ HÓA (TỰ SINH SỐ & TÍNH TOÁN LẠI 100%)
// =========================================================================
const QUESTION_TEMPLATES = [
  // -------------------- CHƯƠNG 1 (11 DẠNG) --------------------
  {
    id: 1,
    topic: "ch1",
    name: "Chu kỳ tín hiệu rời rạc sau lấy mẫu",
    generate() {
      const A = randInt(2, 8);
      const Fa = pick([20, 25, 30, 40, 50, 60, 75, 80, 100]);
      const Td = pick([3, 4, 5, 6, 8, 9, 10, 12]);
      const Fs = Fa * Td;
      const correct = `${Td} mẫu`;
      const options = buildUniqueOptions(
        correct,
        [`${Td + 2} mẫu`, `${Td - 1} mẫu`, `${Td * 2} mẫu`, `${Fa} mẫu`],
        (k) => `${Td + k + 2} mẫu`
      );
      return {
        q: `Cho tín hiệu tương tự $x_a(t) = ${A}\\sin(${2 * Fa}\\pi t)$. Tín hiệu $x_a(t)$ được lấy mẫu với tần số $F_s = ${Fs}\\text{ Hz}$ cho ra tín hiệu rời rạc $x(n)$. Chu kỳ của $x(n)$ là:`,
        options,
        answer: 0,
        explain: `Từ $x_a(t) = ${A}\\sin(2\\pi F_a t)$ suy ra $F_a = \\dfrac{${2 * Fa}\\pi}{2\\pi} = ${Fa}\\text{ Hz}$.<br>Tần số số chuẩn hóa: $F_d = \\dfrac{F_a}{F_s} = \\dfrac{${Fa}}{${Fs}} = \\dfrac{1}{${Td}}$.<br>Do đó chu kỳ của tín hiệu rời rạc $x(n)$ là $T_d = ${Td}$ mẫu.`
      };
    }
  },
  {
    id: 2,
    topic: "ch1",
    name: "Phương trình tín hiệu rời rạc x(n)",
    generate() {
      const A = randInt(2, 9);
      const Fa = pick([30, 40, 50, 60, 75, 100, 120]);
      const k = pick([3, 4, 5, 6, 8]);
      const Fs = Fa * k;
      const isCos = Math.random() > 0.5;
      const fnName = isCos ? "\\cos" : "\\sin";
      const omegaD = piFrac(2, k);
      const correct = `$x(n) = ${A}${fnName}\\left(${omegaD} n\\right)$`;
      const options = buildUniqueOptions(
        correct,
        [
          `$x(n) = ${A}${fnName}(${k}\\pi n)$`,
          `$x(n) = ${A * 2}${fnName}\\left(${omegaD} n\\right)$`,
          `$x(n) = ${A}${fnName}\\left(${piFrac(1, k)} n\\right)$`,
          `$x(n) = ${A}${fnName}\\left(${piFrac(4, k)} n\\right)$`
        ],
        (m) => `$x(n) = ${A + m}${fnName}\\left(${omegaD} n\\right)$`
      );
      return {
        q: `Cho tín hiệu analog $x_a(t) = ${A}${fnName}(${2 * Fa}\\pi t)$. Tín hiệu $x_a(t)$ được lấy mẫu với tần số $F_s = ${Fs}\\text{ Hz}$ cho ra tín hiệu rời rạc $x(n)$. Phương trình của $x(n)$ là:`,
        options,
        answer: 0,
        explain: `Thay $t = nT_s = \\dfrac{n}{F_s} = \\dfrac{n}{${Fs}}$ vào phương trình tín hiệu tương tự:<br>$$x(n) = x_a\\left(\\frac{n}{${Fs}}\\right) = ${A}${fnName}\\left(${2 * Fa}\\pi \\cdot \\frac{n}{${Fs}}\\right) = ${A}${fnName}\\left(${omegaD} n\\right)$$`
      };
    }
  },
  {
    id: 3,
    topic: "ch1",
    name: "Tần số lấy mẫu Nyquist (Shannon)",
    generate() {
      const A1 = randInt(2, 6), A2 = randInt(2, 7), A3 = randInt(2, 6);
      const f1 = pick([20, 25, 40, 50]);
      const f2 = pick([100, 120, 150, 180, 200]);
      const f3 = pick([40, 60, 75, 90]);
      const fMax = Math.max(f1, f2, f3);
      const nyquist = 2 * fMax;
      const correct = `$F_s = ${nyquist}\\text{ Hz}$`;
      const options = buildUniqueOptions(
        correct,
        [
          `$F_s = ${fMax}\\text{ Hz}$`,
          `$F_s = ${2 * f3}\\text{ Hz}$`,
          `$F_s = ${2 * f1}\\text{ Hz}$`,
          `$F_s = ${nyquist + 100}\\text{ Hz}$`
        ],
        (k) => `$F_s = ${nyquist + k * 50}\\text{ Hz}$`
      );
      return {
        q: `Cho tín hiệu tương tự $x_a(t) = ${A1}\\cos(${2 * f1}\\pi t) + ${A2}\\sin(${2 * f2}\\pi t) - ${A3}\\cos(${2 * f3}\\pi t)$. Hãy xác định tần số lấy mẫu Nyquist tối thiểu đối với tín hiệu này?`,
        options,
        answer: 0,
        explain: `Tần số từng thành phần (từ $\\omega = 2\\pi F$): $F_1 = ${f1}\\text{ Hz}$, $F_2 = ${f2}\\text{ Hz}$, $F_3 = ${f3}\\text{ Hz}$.<br>Tần số cực đại của tín hiệu là $F_{\\max} = ${fMax}\\text{ Hz}$.<br>Theo định lý lấy mẫu Shannon–Nyquist: $F_s = 2F_{\\max} = 2 \\times ${fMax} = ${nyquist}\\text{ Hz}$.`
      };
    }
  },
  {
    id: 4,
    topic: "ch1",
    name: "Hiện tượng trùm phổ (Aliasing)",
    generate() {
      const Fs = pick([40, 50, 60, 80, 100, 120]);
      const F1 = randInt(5, Math.floor(Fs / 2) - 5);
      const aliasHigh = Fs + F1;
      const correct = `$${aliasHigh}\\text{ Hz}$`;
      const options = buildUniqueOptions(
        correct,
        [
          `$${Fs}\\text{ Hz}$`,
          `$${Fs - Math.floor(F1 / 2)}\\text{ Hz}$`,
          `$${Math.floor(Fs / 2) + F1}\\text{ Hz}$`,
          `$${2 * Fs - Math.floor(F1 / 2)}\\text{ Hz}$`
        ],
        (k) => `$${aliasHigh + k * 7}\\text{ Hz}$`
      );
      return {
        q: `Một tín hiệu tương tự được lấy mẫu với tần số $F_s = ${Fs}\\text{ Hz}$. Giả thiết có hiện tượng trùm phổ. Vậy tần số tương tự $F_1 = ${F1}\\text{ Hz}$ bị trùm phổ với tần số nào sau đây?`,
        options,
        answer: 0,
        explain: `Các tần số tương tự $F'$ bị trùm phổ với $F_1 = ${F1}\\text{ Hz}$ khi lấy mẫu ở $F_s = ${Fs}\\text{ Hz}$ thỏa mãn $F' = |k F_s \\pm F_1|$ ($k = 1, 2, \\dots$).<br>Với $k = 1$: $F' = ${Fs} + ${F1} = ${aliasHigh}\\text{ Hz}$ (hoặc $F' = ${Fs} - ${F1} = ${Fs - F1}\\text{ Hz}$).`
      };
    }
  },
  {
    id: 5,
    topic: "ch1",
    name: "Lượng tử hóa đều & Tính SQNR",
    generate() {
      const N = randInt(4, 16);
      const sqnr = (1.76 + 6.02 * N).toFixed(2);
      const correct = `$${sqnr}\\text{ dB}$`;
      const options = buildUniqueOptions(
        correct,
        [
          `$${(6.02 * N).toFixed(2)}\\text{ dB}$`,
          `$${(1.76 + 3.01 * N).toFixed(2)}\\text{ dB}$`,
          `$${(1.76 + 6.02 * (N + 1)).toFixed(2)}\\text{ dB}$`,
          `$${(1.76 + 6.02 * (N - 1)).toFixed(2)}\\text{ dB}$`
        ],
        (k) => `$${(1.76 + 6.02 * (N + k + 1)).toFixed(2)}\\text{ dB}$`
      );
      return {
        q: `Một bộ chuyển đổi ADC lượng tử hóa đều tín hiệu hình sin toàn thang đo sử dụng từ mã dài $N = ${N}\\text{ bit}$. Tỷ số tín hiệu trên nhiễu lượng tử $\\text{SQNR}$ tính theo $\\text{dB}$ là:`,
        options,
        answer: 0,
        explain: `Đối với tín hiệu sin toàn thang đo lượng tử hóa đều $N$ bit:<br>$$\\text{SQNR}_{\\text{dB}} = 1.76 + 6.02N = 1.76 + 6.02 \\times ${N} = ${sqnr}\\text{ dB}$$`
      };
    }
  },
  {
    id: 6,
    topic: "ch1",
    name: "Biến đổi trục thời gian tín hiệu rời rạc (Đồ thị)",
    generate() {
      const a = randInt(1, 2), b = randInt(2, 3), c = randInt(3, 4);
      const xMap = { "-1": a, "0": a, "1": a, "2": b, "3": c };
      const mode = pick(["shift_left", "shift_right", "fold_shift"]);
      let yMap = {};
      let correct = "";
      let explain = "";

      if (mode === "shift_left") {
        const k = pick([1, 2]);
        Object.entries(xMap).forEach(([n, v]) => { yMap[Number(n) - k] = v; });
        correct = `$y(n) = x(n + ${k})$`;
        explain = `Toàn bộ các mẫu của $x(n)$ giữ nguyên thứ tự và biên độ nhưng dịch sang <b>trái</b> $${k}$ đơn vị (ví dụ đỉnh cao $${c}$ từ $n=3$ chuyển sang $n=${3 - k}$), tương ứng phép tính tiến $y(n) = x(n + ${k})$.`;
      } else if (mode === "shift_right") {
        const k = pick([1, 2]);
        Object.entries(xMap).forEach(([n, v]) => { yMap[Number(n) + k] = v; });
        correct = `$y(n) = x(n - ${k})$`;
        explain = `Toàn bộ các mẫu của $x(n)$ giữ nguyên thứ tự và biên độ nhưng dịch sang <b>phải</b> $${k}$ đơn vị (đỉnh cao $${c}$ từ $n=3$ chuyển sang $n=${3 + k}$), tương ứng phép trễ $y(n) = x(n - ${k})$.`;
      } else {
        const cShift = pick([1, 2]);
        Object.entries(xMap).forEach(([n, v]) => { yMap[cShift - Number(n)] = v; });
        correct = `$y(n) = x(${cShift} - n)$`;
        explain = `Thứ tự các mẫu của $y(n)$ bị đảo ngược so với $x(n)$ (phép đảo trục). Kiểm tra điểm đỉnh cao $${c}$: ở $x(n)$ nằm tại $n=3$, còn ở $y(n)$ nằm tại $n=${cShift - 3}$. Thử $y(${cShift - 3}) = x(${cShift} - (${cShift - 3})) = x(3) = ${c} \\Rightarrow y(n) = x(${cShift} - n)$.`;
      }

      const options = buildUniqueOptions(
        correct,
        [`$y(n) = x(n + 1)$`, `$y(n) = x(n - 1)$`, `$y(n) = x(1 - n)$`, `$y(n) = x(2 - n)$`, `$y(n) = x(n + 2)$`],
        (k) => `$y(n) = x(n - ${k + 2})$`
      );

      return {
        q: `Cho tín hiệu rời rạc $x(n)$ và $y(n)$ có dạng biểu diễn như hai đồ thị dưới đây. Hãy xác định mối quan hệ giữa $y(n)$ và $x(n)$:`,
        visualHTML: renderDynamicStemSVG(xMap, yMap),
        options,
        answer: 0,
        explain
      };
    }
  },
  {
    id: 7,
    topic: "ch1",
    name: "Năng lượng của tín hiệu rời rạc hữu hạn",
    generate() {
      const s0 = randInt(-3, 4);
      const s1 = randInt(-4, 4);
      const s2 = randInt(-3, 4);
      const s3 = randInt(-4, 4);
      const E = s0 * s0 + s1 * s1 + s2 * s2 + s3 * s3;
      const sumAbs = Math.abs(s0) + Math.abs(s1) + Math.abs(s2) + Math.abs(s3);
      const correct = `$E = ${E}$`;
      const options = buildUniqueOptions(
        correct,
        [`$E = ${sumAbs}$`, `$E = ${E + 4}$`, `$E = \\infty$`, `$E = ${Math.max(1, E - 3)}$`],
        (k) => `$E = ${E + k * 2}$`
      );
      return {
        q: `Tính năng lượng $E$ của tín hiệu rời rạc $x(n) = \\{${s0}, ${s1}, ${s2}, ${s3}\\}$ (bằng $0$ tại mọi $n$ khác):`,
        options,
        answer: 0,
        explain: `Năng lượng tín hiệu rời rạc được tính bằng tổng bình phương biên độ các mẫu:<br>$$E = \\sum_{n=-\\infty}^{\\infty} |x(n)|^2 = (${s0})^2 + (${s1})^2 + (${s2})^2 + (${s3})^2 = ${s0*s0} + ${s1*s1} + ${s2*s2} + ${s3*s3} = ${E}$$`
      };
    }
  },
  {
    id: 8,
    topic: "ch1",
    name: "Phân loại tính chất hệ thống (Tuyến tính, Bất biến, Nhân quả)",
    generate() {
      const a = randInt(2, 6);
      const k = randInt(2, 5);
      const bank = [
        {
          eq: `y(n) = x(n^{${k}})`,
          ans: "Tuyến tính và không bất biến",
          exp: `• Với $x = \\alpha x_1 + \\beta x_2 \\Rightarrow y(n) = \\alpha x_1(n^{${k}}) + \\beta x_2(n^{${k}})$ nên hệ <b>tuyến tính</b>.<br>• Dịch đầu vào $x(n - n_0)$ cho $x(n^{${k}} - n_0) \\ne x((n - n_0)^{${k}})$ nên hệ <b>không bất biến</b>.`
        },
        {
          eq: `y(n) = n x^{2}(n)`,
          ans: "Không tuyến tính và không bất biến",
          exp: `• Có bình phương $x^2(n)$ nên vi phạm tính tỷ lệ $\\Rightarrow$ <b>không tuyến tính</b>.<br>• Có hệ số $n$ phụ thuộc tường minh vào chỉ số thời gian $\\Rightarrow$ <b>không bất biến</b>.`
        },
        {
          eq: `y(n) = ${a}x^{3}(n)`,
          ans: "Không tuyến tính và bất biến",
          exp: `• Lũy thừa bậc $3$ của đầu vào làm vi phạm nguyên lý xếp chồng $\\Rightarrow$ <b>không tuyến tính</b>.<br>• Dịch đầu vào $x(n - n_0)$ cho đầu ra ${a}x^3(n - n_0) = y(n - n_0) $\\Rightarrow$ <b>bất biến</b>.`
        },
        {
          eq: `y(n) = ${a}x(n) + ${k}x(n - 2)`,
          ans: "Tuyến tính và bất biến",
          exp: `Đây là phương trình sai phân tuyến tính hệ số hằng nên hệ thống vừa <b>tuyến tính</b> vừa <b>bất biến</b> theo thời gian.`
        }
      ];
      const item = pick(bank);
      const allChoices = [
        "Tuyến tính và không bất biến",
        "Không tuyến tính và không bất biến",
        "Không tuyến tính và bất biến",
        "Tuyến tính và bất biến"
      ];
      const options = buildUniqueOptions(item.ans, allChoices, () => "Hệ thống phi tuyến");
      return {
        q: `Hệ thống rời rạc mô tả bởi quan hệ đầu vào-ra $${item.eq}$ có tính chất nào sau đây?`,
        options,
        answer: 0,
        explain: item.exp
      };
    }
  },
  {
    id: 9,
    topic: "ch1",
    name: "Phép chập & Mắc nối tiếp / song song hệ thống TTBB",
    generate() {
      const a = randInt(1, 4), b = randInt(1, 5);
      const c = randInt(1, 4), d = randInt(1, 5);
      const isSeries = Math.random() > 0.35;
      if (isSeries) {
        const res = convolve([a, b], [c, d]);
        const correct = `$h(n) = ${formatImpulse(res)}$`;
        const options = buildUniqueOptions(
          correct,
          [
            `$h(n) = ${formatImpulse([a + c, b + d])}$`,
            `$h(n) = ${formatImpulse(res, 1)}$`,
            `$h(n) = ${formatImpulse([res[0], res[2], res[1]])}$`,
            `$h(n) = ${formatImpulse([a * c + 1, res[1], b * d])}$`
          ],
          (k) => `$h(n) = ${formatImpulse([res[0] + k, res[1], res[2]])}$`
        );
        return {
          q: `Cho hai hệ thống TTBB có đáp ứng xung lần lượt là $h_1(n) = ${formatImpulse([a, b])}$ và $h_2(n) = ${formatImpulse([c, d])}$ được mắc <b>nối tiếp</b>. Hãy xác định đáp ứng xung $h(n)$ của hệ thống tương đương?`,
          options,
          answer: 0,
          explain: `Hai hệ thống mắc nối tiếp có đáp ứng xung tương đương là phép chập $h(n) = h_1(n) * h_2(n)$:<br>• $h(0) = ${a}\\times${c} = ${res[0]}$<br>• $h(1) = ${a}\\times${d} + ${b}\\times${c} = ${res[1]}$<br>• $h(2) = ${b}\\times${d} = ${res[2]}$<br>Vậy $h(n) = ${formatImpulse(res)}$.`
        };
      } else {
        const res = [a + c, b + d];
        const conv = convolve([a, b], [c, d]);
        const correct = `$h(n) = ${formatImpulse(res)}$`;
        const options = buildUniqueOptions(
          correct,
          [
            `$h(n) = ${formatImpulse(conv)}$`,
            `$h(n) = ${formatImpulse(res, 1)}$`,
            `$h(n) = ${formatImpulse([a + c + 1, b + d])}$`,
            `$h(n) = ${formatImpulse([a + d, b + c])}$`
          ],
          (k) => `$h(n) = ${formatImpulse([res[0] + k, res[1]])}$`
        );
        return {
          q: `Cho hai hệ thống TTBB có đáp ứng xung lần lượt là $h_1(n) = ${formatImpulse([a, b])}$ và $h_2(n) = ${formatImpulse([c, d])}$ được mắc <b>song song</b>. Hãy xác định đáp ứng xung $h(n)$ của hệ thống tương đương?`,
          options,
          answer: 0,
          explain: `Hai hệ thống mắc song song có đáp ứng xung tương đương là tổng hai đáp ứng xung:<br>$$h(n) = h_1(n) + h_2(n) = (${a}+${c})\\delta(n) + (${b}+${d})\\delta(n-1) = ${formatImpulse(res)}$$`
        };
      }
    }
  },
  {
    id: 10,
    topic: "ch1",
    name: "Tính đáp ứng y(n) của hệ FIR với tín hiệu đầu vào",
    generate() {
      const h0 = randInt(1, 4), h1 = randInt(1, 4);
      const x0 = randInt(1, 3), x1 = randInt(1, 3), x2 = randInt(1, 3);
      const y = convolve([x0, x1, x2], [h0, h1]);
      const correct = `$y(n) = ${formatImpulse(y)}$`;
      const options = buildUniqueOptions(
        correct,
        [
          `$y(n) = ${formatImpulse(y, 1)}$`,
          `$y(n) = ${formatImpulse([y[0], y[1], y[2]])}$`,
          `$y(n) = ${formatImpulse([y[0] + 1, y[1], y[2], y[3]])}$`,
          `$y(n) = ${formatImpulse([x0 * h0, x1 * h1, x2 * h0])}$`
        ],
        (k) => `$y(n) = ${formatImpulse([y[0] + k, y[1], y[2], y[3]])}$`
      );
      return {
        q: `Cho hệ thống TTBB có đáp ứng xung $h(n) = ${formatImpulse([h0, h1])}$. Với tín hiệu vào $x(n) = ${formatImpulse([x0, x1, x2])}$, hãy tính đáp ứng $y(n)$ của hệ thống:`,
        options,
        answer: 0,
        explain: `Áp dụng $y(n) = x(n) * h(n) = ${h0}x(n) + ${h1}x(n-1)$:<br>• $y(0) = ${h0}\\cdot${x0} = ${y[0]}$<br>• $y(1) = ${h0}\\cdot${x1} + ${h1}\\cdot${x0} = ${y[1]}$<br>• $y(2) = ${h0}\\cdot${x2} + ${h1}\\cdot${x1} = ${y[2]}$<br>• $y(3) = ${h1}\\cdot${x2} = ${y[3]}$<br>Vậy $y(n) = ${formatImpulse(y)}$.`
      };
    }
  },
  {
    id: 11,
    topic: "ch1",
    name: "Tính giá trị đầu ra tại một thời điểm y(n₀)",
    generate() {
      const M = pick([2, 3]);
      const n0 = pick([1, 2, 3]);
      // x(n) = |n| với -M <= n <= M
      const xVal = (n) => (Math.abs(n) <= M ? Math.abs(n) : 0);
      const ansNum = xVal(n0 + 1) + xVal(n0) + xVal(n0 - 1);
      const correct = `$y(${n0}) = ${frac(ansNum, 3)}$`;
      const options = buildUniqueOptions(
        correct,
        [
          `$y(${n0}) = ${frac(ansNum + 1, 3)}$`,
          `$y(${n0}) = ${frac(Math.max(0, ansNum - 1), 3)}$`,
          `$y(${n0}) = ${frac(ansNum + 2, 3)}$`,
          `$y(${n0}) = 0$`
        ],
        (k) => `$y(${n0}) = ${frac(ansNum + k + 2, 3)}$`
      );
      return {
        q: `Cho tín hiệu $x(n) = \\begin{cases} |n|, & -${M} \\le n \\le ${M} \\\\ 0, & \\text{còn lại} \\end{cases}$. Hãy xác định $y(${n0})$ khi cho $x(n)$ đi qua bộ lọc trung bình trượt $y(n) = \\dfrac{1}{3}[x(n+1) + x(n) + x(n-1)]$:`,
        options,
        answer: 0,
        explain: `Thay $n = ${n0}$ vào phương trình hệ thống:<br>$$y(${n0}) = \\frac{1}{3}[x(${n0 + 1}) + x(${n0}) + x(${n0 - 1})] = \\frac{1}{3}[${xVal(n0 + 1)} + ${xVal(n0)} + ${xVal(n0 - 1)}] = ${frac(ansNum, 3)}$$`
      };
    }
  },

  // -------------------- CHƯƠNG 2 (7 DẠNG) --------------------
  {
    id: 12,
    topic: "ch2",
    name: "Biến đổi Fourier (DTFT) của tín hiệu mũ nhân quả",
    generate() {
      const num = randInt(1, 5);
      const den = num + randInt(1, 4);
      const aStr = frac(num, den);
      const correct = `$X(e^{j\\omega}) = \\dfrac{1}{1 - ${aStr}e^{-j\\omega}}$`;
      const options = buildUniqueOptions(
        correct,
        [
          `$X(e^{j\\omega}) = \\dfrac{1}{1 - ${aStr}e^{j\\omega}}$`,
          `$X(e^{j\\omega}) = \\dfrac{1}{1 + ${aStr}e^{-j\\omega}}$`,
          `Không tồn tại ($X(e^{j\\omega}) = \\infty$)`,
          `$X(e^{j\\omega}) = \\dfrac{e^{-j\\omega}}{1 - ${aStr}e^{-j\\omega}}$`
        ],
        (k) => `$X(e^{j\\omega}) = \\dfrac{${k + 1}}{1 - ${aStr}e^{-j\\omega}}$`
      );
      return {
        q: `Cho tín hiệu rời rạc $x(n) = \\left(${aStr}\\right)^n u(n)$. Phổ biến đổi Fourier (DTFT) của tín hiệu sẽ là đáp án nào sau đây?`,
        options,
        answer: 0,
        explain: `Vì $|a| = ${aStr} < 1$, chuỗi $X(e^{j\\omega}) = \\sum_{n=0}^{\\infty} \\left(${aStr}e^{-j\\omega}\\right)^n$ hội tụ và có tổng bằng:<br>$$X(e^{j\\omega}) = \\frac{1}{1 - ${aStr}e^{-j\\omega}}$$`
      };
    }
  },
  {
    id: 13,
    topic: "ch2",
    name: "Điều kiện hội tụ DTFT của tín hiệu mũ",
    generate() {
      const den = randInt(2, 5);
      const num = den + randInt(1, 4);
      const aStr = frac(num, den);
      const correct = `Không tồn tại ($X(e^{j\\omega}) = \\infty$)`;
      const options = buildUniqueOptions(
        correct,
        [
          `$X(e^{j\\omega}) = \\dfrac{1}{1 - ${aStr}e^{-j\\omega}}$`,
          `$X(e^{j\\omega}) = \\dfrac{1}{1 - ${aStr}e^{j\\omega}}$`,
          `$X(e^{j\\omega}) = \\dfrac{1}{1 + ${aStr}e^{j\\omega}}$`
        ],
        (k) => `$X(e^{j\\omega}) = ${k}$`
      );
      return {
        q: `Cho tín hiệu rời rạc $x(n) = \\left(${aStr}\\right)^n u(n)$. Phổ biến đổi Fourier (DTFT) của tín hiệu là:`,
        options,
        answer: 0,
        explain: `Do cơ số $|a| = ${aStr} > 1$, biên độ $|x(n)| \\to \\infty$ khi $n \\to \\infty$ (không khả tổng tuyệt đối), nên biến đổi Fourier (DTFT) của tín hiệu <b>không tồn tại</b> ($X(e^{j\\omega}) = \\infty$).`
      };
    }
  },
  {
    id: 14,
    topic: "ch2",
    name: "DTFT của tín hiệu mũ bị trễ 1 mẫu",
    generate() {
      const den = randInt(2, 6);
      const correct = `$X(e^{j\\omega}) = \\dfrac{${den}}{${den}e^{j\\omega} - 1}$`;
      const options = buildUniqueOptions(
        correct,
        [
          `$X(e^{j\\omega}) = \\dfrac{1}{${den}e^{-j\\omega} + 1}$`,
          `$X(e^{j\\omega}) = \\dfrac{1}{${den}e^{-j\\omega} - 1}$`,
          `$X(e^{j\\omega}) = \\dfrac{${den}}{${den}e^{-j\\omega} + 1}$`,
          `$X(e^{j\\omega}) = \\dfrac{${den}}{${den}e^{j\\omega} + 1}$`
        ],
        (k) => `$X(e^{j\\omega}) = \\dfrac{${den + k}}{${den}e^{j\\omega} - 1}$`
      );
      return {
        q: `Cho tín hiệu $x(n) = \\left(\\dfrac{1}{${den}}\\right)^{n-1} u(n-1)$. Phổ DTFT của tín hiệu sẽ là đáp án nào sau đây?`,
        options,
        answer: 0,
        explain: `Áp dụng tính chất dịch trễ $1$ mẫu cho tín hiệu $\\left(\\frac{1}{${den}}\\right)^n u(n)$:<br>$$X(e^{j\\omega}) = e^{-j\\omega} \\cdot \\frac{1}{1 - \\frac{1}{${den}}e^{-j\\omega}} = \\frac{${den}}{${den}e^{j\\omega} - 1}$$`
      };
    }
  },
  {
    id: 15,
    topic: "ch2",
    name: "Đáp ứng tần số H(e^{jω}) của hệ truy hồi bậc 1",
    generate() {
      const b = randInt(1, 5);
      const bStr = b === 1 ? "" : `${b}`;
      const correct = `$H(e^{j\\omega}) = \\dfrac{${bStr}e^{j\\omega}}{e^{j\\omega} - a}$`;
      const options = buildUniqueOptions(
        correct,
        [
          `$H(e^{j\\omega}) = \\dfrac{${bStr}e^{-j\\omega}}{e^{-j\\omega} - a}$`,
          `$H(e^{j\\omega}) = \\dfrac{${bStr}e^{j\\omega}}{e^{j\\omega} + a}$`,
          `$H(e^{j\\omega}) = \\dfrac{${bStr}e^{-j\\omega}}{e^{-j\\omega} + a}$`
        ],
        (k) => `$H(e^{j\\omega}) = \\dfrac{${b + k}e^{j\\omega}}{e^{j\\omega} - a}$`
      );
      return {
        q: `Một hệ thống TTBB mô tả bởi phương trình sai phân $y(n) = a y(n-1) + ${bStr}x(n)$ với $0 < a < 1$. Đáp ứng tần số của hệ thống là:`,
        options,
        answer: 0,
        explain: `Biến đổi DTFT hai vế: $Y(e^{j\\omega})(1 - a e^{-j\\omega}) = ${bStr}X(e^{j\\omega})$.<br>Suy ra $H(e^{j\\omega}) = \\dfrac{${b}}{1 - ae^{-j\\omega}} = \\dfrac{${bStr}e^{j\\omega}}{e^{j\\omega} - a}$.`
      };
    }
  },
  {
    id: 16,
    topic: "ch2",
    name: "Tính biến đổi DFT 4 điểm",
    generate() {
      const x0 = randInt(0, 2);
      const x1 = randInt(1, 3);
      const x2 = randInt(0, 2);
      const x3 = randInt(1, 3);
      // X(0) = x0 + x1 + x2 + x3
      // X(1) = (x0 - x2) + j*(x3 - x1)
      // X(2) = x0 - x1 + x2 - x3
      // X(3) = (x0 - x2) + j*(x1 - x3)
      const fmtC = (re, im) => {
        if (im === 0) return `${re}`;
        const absIm = Math.abs(im);
        const jPart = absIm === 1 ? "j" : `${absIm}j`;
        if (re === 0) return im < 0 ? `-${jPart}` : `${jPart}`;
        return `${re} ${im < 0 ? "-" : "+"} ${jPart}`;
      };
      const X0 = fmtC(x0 + x1 + x2 + x3, 0);
      const X1 = fmtC(x0 - x2, x3 - x1);
      const X2 = fmtC(x0 - x1 + x2 - x3, 0);
      const X3 = fmtC(x0 - x2, x1 - x3);

      const correct = `$\\{${X0},\\; ${X1},\\; ${X2},\\; ${X3}\\}$`;
      const options = buildUniqueOptions(
        correct,
        [
          `$\\{${X0},\\; ${X3},\\; ${X2},\\; ${X1}\\}$`,
          `$\\{-${x0 + x1 + x2 + x3},\\; ${X1},\\; ${X2},\\; ${X3}\\}$`,
          `$\\{${X0},\\; ${X1},\\; ${fmtC(-(x0 - x1 + x2 - x3), 0)},\\; ${X3}\\}$`
        ],
        (k) => `$\\{${x0 + x1 + x2 + x3 + k},\\; ${X1},\\; ${X2},\\; ${X3}\\}$`
      );
      return {
        q: `Kết quả biến đổi DFT $4$ điểm của tín hiệu $x(n) = \\{${x0}, ${x1}, ${x2}, ${x3}\\}$ (với $x(0) = ${x0}$) là:`,
        options,
        answer: 0,
        explain: `Áp dụng công thức DFT $4$ điểm $X(k) = \\sum_{n=0}^{3} x(n)e^{-j\\frac{\\pi}{2}kn}$:<br>• $X(0) = ${x0} + ${x1} + ${x2} + ${x3} = ${X0}$<br>• $X(1) = ${x0} + ${x1}(-j) + ${x2}(-1) + ${x3}(j) = ${X1}$<br>• $X(2) = ${x0} - ${x1} + ${x2} - ${x3} = ${X2}$<br>• $X(3) = X^*(1) = ${X3}$`
      };
    }
  },
  {
    id: 17,
    topic: "ch2",
    name: "Đáp ứng xác lập của hệ thống với kích thích hình sin",
    generate() {
      // h(n) = (1 + sqrt(3))*delta(n) - delta(n-1) + delta(n-2)
      // At w = pi/2: H = sqrt(3) + j = 2 * e^{j*pi/6}
      // At w = pi: H = 3 + sqrt(3)
      const A = randInt(2, 5);
      const isPiHalf = Math.random() > 0.5;
      if (isPiHalf) {
        const outAmp = 2 * A;
        const correct = `$${outAmp}\\cos\\left(\\dfrac{\\pi}{2}n + \\dfrac{\\pi}{6}\\right)$`;
        const options = buildUniqueOptions(
          correct,
          [
            `$${A}\\cos\\left(\\dfrac{\\pi}{2}n + \\dfrac{\\pi}{6}\\right)$`,
            `$${outAmp}\\cos\\left(\\dfrac{\\pi}{2}n - \\dfrac{\\pi}{6}\\right)$`,
            `$${A}\\cos\\left(\\dfrac{\\pi}{2}n - \\dfrac{\\pi}{3}\\right)$`,
            `$${outAmp}\\cos\\left(\\dfrac{\\pi}{2}n + \\dfrac{\\pi}{3}\\right)$`
          ],
          (k) => `$${outAmp + k}\\cos\\left(\\dfrac{\\pi}{2}n + \\dfrac{\\pi}{6}\\right)$`
        );
        return {
          q: `Cho đáp ứng xung $h(n) = (1 + \\sqrt{3})\\delta(n) - \\delta(n-1) + \\delta(n-2)$. Đáp ứng $y(n)$ của hệ thống với tín hiệu kích thích $x(n) = ${A}\\cos\\left(\\dfrac{\\pi}{2}n\\right)$ là:`,
          options,
          answer: 0,
          explain: `Tính đáp ứng tần số tại $\\omega = \\frac{\\pi}{2}$:<br>$$H(e^{j\\pi/2}) = (1+\\sqrt{3}) - e^{-j\\pi/2} + e^{-j\\pi} = (1+\\sqrt{3}) + j - 1 = \\sqrt{3} + j = 2e^{j\\pi/6}$$<br>Vậy $y(n) = ${A} \\cdot 2\\cos\\left(\\dfrac{\\pi}{2}n + \\dfrac{\\pi}{6}\\right) = ${outAmp}\\cos\\left(\\dfrac{\\pi}{2}n + \\dfrac{\\pi}{6}\\right)$.`
        };
      } else {
        const correct = `$(${3 * A} + ${A}\\sqrt{3})\\cos(\\pi n)$`;
        const options = buildUniqueOptions(
          correct,
          [
            `$(${3 * A} + ${A}\\sqrt{3})\\cos\\left(\\pi n + \\dfrac{\\pi}{3}\\right)$`,
            `$(${3 * A} - ${A}\\sqrt{3})\\cos(\\pi n)$`,
            `$(${A} + ${A}\\sqrt{3})\\cos(\\pi n)$`,
            `$(${3 * A} - ${A}\\sqrt{3})\\cos\\left(\\pi n - \\dfrac{2\\pi}{3}\\right)$`
          ],
          (k) => `$(${3 * A + k} + ${A}\\sqrt{3})\\cos(\\pi n)$`
        );
        return {
          q: `Cho đáp ứng xung $h(n) = (1 + \\sqrt{3})\\delta(n) - \\delta(n-1) + \\delta(n-2)$. Đáp ứng $y(n)$ của hệ thống với tín hiệu kích thích $x(n) = ${A}\\cos(\\pi n)$ là:`,
          options,
          answer: 0,
          explain: `Tại $\\omega = \\pi$, ta có $e^{-j\\pi n} = (-1)^n$:<br>$$H(e^{j\\pi}) = (1+\\sqrt{3}) - (-1) + 1 = 3 + \\sqrt{3} > 0$$<br>Do đó $|H(e^{j\\pi})| = 3 + \\sqrt{3}$ và pha bằng $0$, suy ra $y(n) = ${A}(3+\\sqrt{3})\\cos(\\pi n) = (${3 * A} + ${A}\\sqrt{3})\\cos(\\pi n)$.`
        };
      }
    }
  },
  {
    id: 18,
    topic: "ch2",
    name: "Đáp ứng biên độ hệ FIR 2 mẫu tại ω = π/2",
    generate() {
      const a = randInt(1, 5);
      const b = randInt(1, 5);
      // H(e^{j*pi/2}) = a - j*b => |H|^2 = a^2 + b^2
      const sq = a * a + b * b;
      const rootInt = Math.round(Math.sqrt(sq));
      const magStr = rootInt * rootInt === sq ? `${rootInt}` : `\\sqrt{${sq}}`;
      const correct = `$|H(e^{j\\pi/2})| = ${magStr}$`;
      const options = buildUniqueOptions(
        correct,
        [
          `$|H(e^{j\\pi/2})| = ${a + b}$`,
          `$|H(e^{j\\pi/2})| = ${Math.abs(a - b)}$`,
          `$|H(e^{j\\pi/2})| = ${sq}$`,
          `$|H(e^{j\\pi/2})| = \\sqrt{${a + b}}$`
        ],
        (k) => `$|H(e^{j\\pi/2})| = \\sqrt{${sq + k}}$`
      );
      return {
        q: `Cho hệ thống TTBB có phương trình sai phân $y(n) = ${a}x(n) + ${b}x(n-1)$. Đáp ứng biên độ $|H(e^{j\\omega})|$ tại tần số $\\omega = \\dfrac{\\pi}{2}$ bằng bao nhiêu?`,
        options,
        answer: 0,
        explain: `Đáp ứng tần số: $H(e^{j\\omega}) = ${a} + ${b}e^{-j\\omega}$.<br>Tại $\\omega = \\frac{\\pi}{2}$: $H(e^{j\\pi/2}) = ${a} - ${b}j$.<br>Suy ra $|H(e^{j\\pi/2})| = \\sqrt{${a}^2 + (-${b})^2} = \\sqrt{${sq}}${rootInt * rootInt === sq ? ` = ${rootInt}` : ""}.`
      };
    }
  },

  // -------------------- CHƯƠNG 3 (6 DẠNG) --------------------
  {
    id: 19,
    topic: "ch3",
    name: "Biến đổi Z của dãy tín hiệu hữu hạn",
    generate() {
      const a = randInt(2, 6), b = randInt(2, 7), c = randInt(1, 5), d = randInt(2, 8);
      // x(n) = {a, b, c, 0, d} with origin at c (index 2 => n=-2,-1,0,1,2)
      const correct = `$${a}z^2 + ${b}z + ${c} + ${d}z^{-2}$`;
      const options = buildUniqueOptions(
        correct,
        [
          `$${a} + ${b}z^{-1} + ${c}z^{-2} + ${d}z^{-4}$`,
          `$${a}z^2 + ${b}z + ${d}z^{-1}$`,
          `$${a}z^{-2} + ${b}z^{-1} + ${c} + ${d}z^2$`,
          `$${a}z^3 + ${b}z^2 + ${c}z + ${d}z^{-1}$`
        ],
        (k) => `$${a + k}z^2 + ${b}z + ${c} + ${d}z^{-2}$`
      );
      return {
        q: `Biến đổi Z của tín hiệu $x(n) = \\{${a}, ${b}, ${c}, 0, ${d}\\}$ với gốc tọa độ tại $x(0) = ${c}$ là:`,
        options,
        answer: 0,
        explain: `Vì $x(0) = ${c}$ nên các mẫu lần lượt tại $n = -2, -1, 0, 1, 2$ là: $x(-2)=${a}, x(-1)=${b}, x(0)=${c}, x(1)=0, x(2)=${d}$.<br>Áp dụng $X(z) = \\sum x(n)z^{-n}$:<br>$$X(z) = ${a}z^2 + ${b}z + ${c} + ${d}z^{-2}$$`
      };
    }
  },
  {
    id: 20,
    topic: "ch3",
    name: "Biến đổi Z hai phía & Miền hội tụ (ROC)",
    generate() {
      const num = randInt(2, 5);
      const den = num + randInt(1, 4);
      const aStr = frac(num, den);
      const correct = `$X(z) = \\dfrac{1}{z + ${aStr}}, \\quad |z| > ${aStr}$`;
      const options = buildUniqueOptions(
        correct,
        [
          `$X(z) = \\dfrac{1}{z + ${aStr}}, \\quad |z| < ${aStr}$`,
          `$X(z) = \\dfrac{z}{z - ${aStr}}, \\quad |z| > ${aStr}$`,
          `$X(z) = \\dfrac{z}{z + ${aStr}}, \\quad |z| > ${aStr}$`,
          `$X(z) = \\dfrac{1}{z - ${aStr}}, \\quad |z| < ${aStr}$`
        ],
        (k) => `$X(z) = \\dfrac{${k + 1}}{z + ${aStr}}, \\quad |z| > ${aStr}$`
      );
      return {
        q: `Tín hiệu $x(n) = \\left(-${aStr}\\right)^{n-1} u(n-1)$ sẽ có biến đổi Z hai phía nào sau đây?`,
        options,
        answer: 0,
        explain: `Áp dụng cặp biến đổi chuẩn $a^n u(n) \\leftrightarrow \\dfrac{z}{z-a}$ ($|z| > |a|$) và tính chất dịch trễ $1$ mẫu ($n \\to n-1 \\leftrightarrow z^{-1}$):<br>$$X(z) = z^{-1} \\cdot \\frac{z}{z - (-${aStr})} = \\frac{1}{z + ${aStr}}, \\quad |z| > ${aStr}$$`
      };
    }
  },
  {
    id: 21,
    topic: "ch3",
    name: "Khảo sát tính ổn định của hệ thống nhân quả trên miền Z",
    generate() {
      const p1Num = randInt(1, 3), p1Den = p1Num + randInt(1, 3);
      const p1 = frac(p1Num, p1Den);
      const isStable = Math.random() > 0.5;
      const p2 = isStable ? frac(1, randInt(2, 5)) : pick(["1", "2", "\\dfrac{3}{2}", "\\dfrac{4}{3}"]);
      const correct = isStable ? "Đúng (Hệ thống ổn định)" : "Sai (Hệ thống không ổn định)";
      const wrong = isStable ? "Sai (Hệ thống không ổn định)" : "Đúng (Hệ thống ổn định)";
      return {
        q: `Hệ thống TTBB nhân quả có hàm truyền đạt $H(z) = \\dfrac{z}{(z - ${p2})(z + ${p1})}$ ổn định đúng hay sai?`,
        options: [correct, wrong],
        answer: 0,
        explain: `Hệ thống TTBB nhân quả ổn định khi và chỉ khi <b>mọi điểm cực đều nằm bên trong vòng tròn đơn vị</b> ($|z_p| < 1$).<br>Ở đây $H(z)$ có hai điểm cực $z_1 = ${p2}$ và $z_2 = -${p1}$. ` +
          (isStable
            ? `Cả hai điểm cực đều thỏa $|z_p| < 1$ nên hệ thống <b>ổn định</b>.`
            : `Điểm cực $z_1 = ${p2}$ có mô-đun $|z_1| \\ge 1$ (nằm trên hoặc ngoài vòng tròn đơn vị) nên hệ thống <b>không ổn định</b>.`)
      };
    }
  },
  {
    id: 22,
    topic: "ch3",
    name: "Tìm hàm truyền đạt H(z) từ phương trình sai phân bậc 2",
    generate() {
      const pairs = [
        { p1: "\\frac{1}{2}", p2: "\\frac{1}{3}", sum: "\\frac{5}{6}", prod: "\\frac{1}{6}" },
        { p1: "\\frac{1}{2}", p2: "\\frac{1}{4}", sum: "\\frac{3}{4}", prod: "\\frac{1}{8}" },
        { p1: "\\frac{1}{3}", p2: "\\frac{1}{4}", sum: "\\frac{7}{12}", prod: "\\frac{1}{12}" },
        { p1: "\\frac{1}{2}", p2: "\\frac{1}{5}", sum: "\\frac{7}{10}", prod: "\\frac{1}{10}" }
      ];
      const item = pick(pairs);
      const correct = `$H(z) = \\dfrac{z^2}{(z - ${item.p1})(z - ${item.p2})}$`;
      const options = buildUniqueOptions(
        correct,
        [
          `$H(z) = \\dfrac{z^2}{(z + ${item.p1})(z + ${item.p2})}$`,
          `$H(z) = \\dfrac{z}{(z - ${item.p1})(z - ${item.p2})}$`,
          `$H(z) = \\dfrac{z^2}{(z - 1)(z - ${item.p2})}$`,
          `$H(z) = \\dfrac{1}{(z - ${item.p1})(z - ${item.p2})}$`
        ],
        (k) => `$H(z) = \\dfrac{${k + 1}z^2}{(z - ${item.p1})(z - ${item.p2})}$`
      );
      return {
        q: `Cho hệ thống TTBB nhân quả có phương trình sai phân: $y(n) = ${item.sum}y(n-1) - ${item.prod}y(n-2) + x(n)$. Hàm truyền đạt $H(z)$ của hệ thống là:`,
        options,
        answer: 0,
        explain: `Biến đổi Z hai vế: $Y(z)\\left(1 - ${item.sum}z^{-1} + ${item.prod}z^{-2}\\right) = X(z)$.<br>Suy ra:<br>$$H(z) = \\frac{Y(z)}{X(z)} = \\frac{1}{1 - ${item.sum}z^{-1} + ${item.prod}z^{-2}} = \\frac{z^2}{z^2 - ${item.sum}z + ${item.prod}} = \\frac{z^2}{(z - ${item.p1})(z - ${item.p2})}$$`
      };
    }
  },
  {
    id: 23,
    topic: "ch3",
    name: "Tìm đáp ứng xung h(n) từ PTSP bậc 2 (Khai triển phân thức)",
    generate() {
      // y(n) = (1 + a)*y(n-1) - a*y(n-2) + x(n), where a = 1/d
      // H(z) = z^2 / ((z - 1)(z - 1/d)) = [ d/(d-1) * z/(z-1) - 1/(d-1) * z/(z - 1/d) ]
      const d = pick([2, 3, 4, 5]);
      const sumStr = frac(d + 1, d);
      const prodStr = frac(1, d);
      const c1 = frac(d, d - 1);
      const c2 = frac(1, d - 1);
      const correct = `$h(n) = ${c1}u(n) - ${c2}\\left(${prodStr}\\right)^n u(n)$`;
      const options = buildUniqueOptions(
        correct,
        [
          `$h(n) = ${c2}\\left(${prodStr}\\right)^n u(n) - ${c1}u(n)$`,
          `$h(n) = ${c1}u(n) + ${c2}\\left(${prodStr}\\right)^n u(n)$`,
          `$h(n) = u(n) - \\left(${prodStr}\\right)^n u(n)$`,
          `$h(n) = ${d}u(n) - \\left(${prodStr}\\right)^n u(n)$`
        ],
        (k) => `$h(n) = ${frac(d + k, d - 1)}u(n) - ${c2}\\left(${prodStr}\\right)^n u(n)$`
      );
      return {
        q: `Hệ thống TTBB nhân quả có phương trình sai phân $y(n) = ${sumStr}y(n-1) - ${prodStr}y(n-2) + x(n)$. Tìm đáp ứng xung $h(n)$?`,
        options,
        answer: 0,
        explain: `Hàm truyền đạt: $H(z) = \\dfrac{z^2}{(z - 1)(z - ${prodStr})}$.<br>Khai triển thành phân thức đơn giản:<br>$$\\frac{H(z)}{z} = \\frac{z}{(z - 1)(z - ${prodStr})} = \\frac{${c1}}{z - 1} - \\frac{${c2}}{z - ${prodStr}}$$<br>Nhân hai vế với $z$ và biến đổi Z ngược nhân quả: $h(n) = ${c1}u(n) - ${c2}\\left(${prodStr}\\right)^n u(n)$.`
      };
    }
  },
  {
    id: 24,
    topic: "ch3",
    name: "Đáp ứng đầu vào không y_zi(n) bằng biến đổi Z một phía",
    generate() {
      const c = randInt(2, 6);
      const den = pick([2, 3, 4, 5]);
      const aStr = frac(1, den);
      const correct = `$y_{zi}(n) = ${c}\\left(${aStr}\\right)^{n+1} u(n)$`;
      const options = buildUniqueOptions(
        correct,
        [
          `$y_{zi}(n) = ${c}\\left(${aStr}\\right)^n u(n)$`,
          `$y_{zi}(n) = ${c}\\left(${aStr}\\right)^{n-1} u(n)$`,
          `$y_{zi}(n) = 0$`,
          `$y_{zi}(n) = ${c * den}\\left(${aStr}\\right)^n u(n)$`
        ],
        (k) => `$y_{zi}(n) = ${c + k}\\left(${aStr}\\right)^{n+1} u(n)$`
      );
      return {
        q: `Cho hệ thống $y(n) - ${aStr}y(n-1) = x(n)$ với trạng thái ban đầu $y(-1) = ${c}$. Khi ngắt tín hiệu vào ($x(n) = 0$), đáp ứng đầu vào không $y_{zi}(n)$ ($n \\ge 0$) của hệ thống là:`,
        options,
        answer: 0,
        explain: `Biến đổi Z một phía hai vế khi $x(n)=0$:<br>$$Y_{zi}^+(z) - ${aStr}\\left[z^{-1}Y_{zi}^+(z) + y(-1)\\right] = 0 \\Rightarrow Y_{zi}^+(z) = ${c}\\cdot${aStr} \\frac{z}{z - ${aStr}}$$<br>Biến đổi Z ngược cho $y_{zi}(n) = ${c}\\left(${aStr}\\right)^{n+1} u(n)$.`
      };
    }
  },

  // -------------------- CHƯƠNG 4 (6 DẠNG) --------------------
  {
    id: 25,
    topic: "ch4",
    name: "Đáp ứng xung tại n = 0 của bộ lọc thông thấp lý tưởng (LPF)",
    generate() {
      const den = pick([3, 4, 5, 6, 8, 10]);
      const num = randInt(1, den - 1);
      const wc = piFrac(num, den);
      const ans = frac(num, den);
      const wrong1 = frac(den - num, den);
      const correct = `$h_{lp}(0) = ${ans}$`;
      const options = buildUniqueOptions(
        correct,
        [
          `$h_{lp}(0) = ${wrong1}$`,
          `$h_{lp}(0) = ${frac(num, den * 2)}$`,
          `$h_{lp}(0) = 1$`,
          `$h_{lp}(0) = 0$`
        ],
        (k) => `$h_{lp}(0) = ${frac(num, den + k + 2)}$`
      );
      return {
        q: `Bộ lọc thông thấp lý tưởng pha không với tần số cắt $\\omega_c = ${wc}$ có đáp ứng xung tương ứng là $h_{lp}(n)$. Hãy tính $h_{lp}(0)$?`,
        options,
        answer: 0,
        explain: `Công thức đáp ứng xung bộ lọc thông thấp lý tưởng pha không tại gốc $n = 0$:<br>$$h_{lp}(0) = \\frac{\\omega_c}{\\pi} = \\frac{${wc}}{\\pi} = ${ans}$$`
      };
    }
  },
  {
    id: 26,
    topic: "ch4",
    name: "Đáp ứng xung tại n = 0 của bộ lọc thông cao lý tưởng (HPF)",
    generate() {
      const den = pick([3, 4, 5, 6, 8, 10]);
      const num = randInt(1, den - 1);
      const wc = piFrac(num, den);
      const ans = frac(den - num, den);
      const wrong1 = frac(num, den);
      const correct = `$h_{hp}(0) = ${ans}$`;
      const options = buildUniqueOptions(
        correct,
        [
          `$h_{hp}(0) = ${wrong1}$`,
          `$h_{hp}(0) = ${frac(den - num, den * 2)}$`,
          `$h_{hp}(0) = 1$`,
          `$h_{hp}(0) = 0$`
        ],
        (k) => `$h_{hp}(0) = ${frac(den - num, den + k + 2)}$`
      );
      return {
        q: `Bộ lọc thông cao lý tưởng pha không với tần số cắt $\\omega_c = ${wc}$ có đáp ứng xung tương ứng là $h_{hp}(n)$. Hãy tính $h_{hp}(0)$?`,
        options,
        answer: 0,
        explain: `Bộ lọc thông cao lý tưởng là phần bù của thông thấp lý tưởng ($h_{hp}(n) = \\delta(n) - h_{lp}(n)$):<br>$$h_{hp}(0) = 1 - \\frac{\\omega_c}{\\pi} = 1 - ${wrong1} = ${ans}$$`
      };
    }
  },
  {
    id: 27,
    topic: "ch4",
    name: "Đáp ứng xung tại n = 0 của bộ lọc thông dải / chắn dải lý tưởng",
    generate() {
      const pairs = [
        { d1: 3, d2: 2 }, // pi/3 and pi/2 -> diff = 1/6
        { d1: 4, d2: 2 }, // pi/4 and pi/2 -> diff = 1/4
        { d1: 6, d2: 3 }, // pi/6 and pi/3 -> diff = 1/6
        { d1: 6, d2: 2 }, // pi/6 and pi/2 -> diff = 1/3
        { d1: 4, d2: 3 }  // pi/4 and pi/3 -> diff = 1/12
      ];
      const p = pick(pairs);
      const wc1 = piFrac(1, p.d1);
      const wc2 = piFrac(1, p.d2);
      const diffNum = p.d1 - p.d2;
      const diffDen = p.d1 * p.d2;
      const bpAns = frac(diffNum, diffDen);
      const bsAns = frac(diffDen - diffNum, diffDen);
      const isBPF = Math.random() > 0.5;

      if (isBPF) {
        const correct = `$h_{bp}(0) = ${bpAns}$`;
        const options = buildUniqueOptions(
          correct,
          [`$h_{bp}(0) = ${bsAns}$`, `$h_{bp}(0) = ${frac(1, p.d1)}$`, `$h_{bp}(0) = ${frac(1, p.d2)}$`, `$h_{bp}(0) = 1$`],
          (k) => `$h_{bp}(0) = ${frac(1, diffDen + k)}$`
        );
        return {
          q: `Bộ lọc thông dải lý tưởng pha không với tần số cắt $\\omega_{c1} = ${wc1}$ và $\\omega_{c2} = ${wc2}$ có đáp ứng xung tương ứng là $h_{bp}(n)$. Hãy tính $h_{bp}(0)$?`,
          options,
          answer: 0,
          explain: `Với bộ lọc thông dải lý tưởng:<br>$$h_{bp}(0) = \\frac{\\omega_{c2} - \\omega_{c1}}{\\pi} = ${frac(1, p.d2)} - ${frac(1, p.d1)} = ${bpAns}$$`
        };
      } else {
        const correct = `$h_{bs}(0) = ${bsAns}$`;
        const options = buildUniqueOptions(
          correct,
          [`$h_{bs}(0) = ${bpAns}$`, `$h_{bs}(0) = ${frac(1, p.d1)}$`, `$h_{bs}(0) = ${frac(1, p.d2)}$`, `$h_{bs}(0) = 0$`],
          (k) => `$h_{bs}(0) = ${frac(diffDen - diffNum, diffDen + k)}$`
        );
        return {
          q: `Bộ lọc chắn dải lý tưởng pha không với tần số cắt $\\omega_{c1} = ${wc1}$ và $\\omega_{c2} = ${wc2}$ có đáp ứng xung tương ứng là $h_{bs}(n)$. Hãy tính $h_{bs}(0)$?`,
          options,
          answer: 0,
          explain: `Bộ lọc chắn dải lý tưởng là phần bù của thông dải lý tưởng:<br>$$h_{bs}(0) = 1 - \\frac{\\omega_{c2} - \\omega_{c1}}{\\pi} = 1 - ${bpAns} = ${bsAns}$$`
        };
      }
    }
  },
  {
    id: 28,
    topic: "ch4",
    name: "Đáp ứng biên độ |H(ω)| của bộ lọc FIR loại I",
    generate() {
      const h0 = randInt(1, 4), h1 = randInt(1, 5), h2 = randInt(1, 6);
      const arr = [h0, h1, h2, h1, h0];
      const atZero = Math.random() > 0.5;
      const val = atZero ? Math.abs(2 * h0 + 2 * h1 + h2) : Math.abs(2 * h0 - 2 * h1 + h2);
      const other = atZero ? Math.abs(2 * h0 - 2 * h1 + h2) : Math.abs(2 * h0 + 2 * h1 + h2);
      const correct = `$|H(${atZero ? "0" : "\\pi"})| = ${val}$`;
      const options = buildUniqueOptions(
        correct,
        [
          `$|H(${atZero ? "0" : "\\pi"})| = ${other}$`,
          `$|H(${atZero ? "0" : "\\pi"})| = ${h0 + h1 + h2}$`,
          `$|H(${atZero ? "0" : "\\pi"})| = 0$`,
          `$|H(${atZero ? "0" : "\\pi"})| = ${val + 3}$`
        ],
        (k) => `$|H(${atZero ? "0" : "\\pi"})| = ${val + k + 3}$`
      );
      return {
        q: `Cho bộ lọc FIR loại I có đáp ứng xung $h(n) = ${formatImpulse(arr)}$. Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = ${atZero ? "0" : "\\pi"}$?`,
        options,
        answer: 0,
        explain: atZero
          ? `Tại $\\omega = 0$, $e^{-j0\\cdot n} = 1$, nên:<br>$$|H(0)| = |${h0} + ${h1} + ${h2} + ${h1} + ${h0}| = ${val}$$`
          : `Tại $\\omega = \\pi$, $e^{-j\\pi n} = (-1)^n$, nên:<br>$$|H(\\pi)| = |${h0} - ${h1} + ${h2} - ${h1} + ${h0}| = ${val}$$`
      };
    }
  },
  {
    id: 29,
    topic: "ch4",
    name: "Đáp ứng biên độ |H(ω)| của bộ lọc FIR loại II",
    generate() {
      const h0 = randInt(1, 3), h1 = randInt(1, 4), h2 = randInt(1, 5);
      const arr = [h0, h1, h2, h2, h1, h0];
      const atZero = Math.random() > 0.45;
      const val = atZero ? 2 * (h0 + h1 + h2) : 0;
      const correct = `$|H(${atZero ? "0" : "\\pi"})| = ${val}$`;
      const options = buildUniqueOptions(
        correct,
        [
          `$|H(${atZero ? "0" : "\\pi"})| = ${atZero ? 0 : 2 * (h0 + h1 + h2)}$`,
          `$|H(${atZero ? "0" : "\\pi"})| = ${h0 + h1 + h2}$`,
          `$|H(${atZero ? "0" : "\\pi"})| = 1$`,
          `$|H(${atZero ? "0" : "\\pi"})| = 2$`
        ],
        (k) => `$|H(${atZero ? "0" : "\\pi"})| = ${val + k + 2}$`
      );
      return {
        q: `Cho bộ lọc FIR loại II có đáp ứng xung $h(n) = ${formatImpulse(arr)}$. Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = ${atZero ? "0" : "\\pi"}$?`,
        options,
        answer: 0,
        explain: atZero
          ? `Tại $\\omega = 0$, cộng toàn bộ các hệ số đối xứng:<br>$$|H(0)| = 2(${h0} + ${h1} + ${h2}) = ${val}$$`
          : `Bộ lọc FIR loại II ($N$ chẵn, đối xứng) luôn triệt tiêu đáp ứng biên độ tại $\\omega = \\pi$:<br>$$H(\\pi) = ${h0} - ${h1} + ${h2} - ${h2} + ${h1} - ${h0} = 0$$`
      };
    }
  },
  {
    id: 30,
    topic: "ch4",
    name: "Đáp ứng biên độ |H(ω)| của bộ lọc FIR loại III & loại IV",
    generate() {
      const a = randInt(1, 4), b = randInt(1, 4);
      const isType3 = Math.random() > 0.5;
      if (isType3) {
        const arr = [-a, -b, 0, b, a];
        const wStr = Math.random() > 0.5 ? "0" : "\\pi";
        const correct = `$|H(${wStr})| = 0$`;
        const options = buildUniqueOptions(
          correct,
          [
            `$|H(${wStr})| = ${2 * (a + b)}$`,
            `$|H(${wStr})| = ${Math.abs(2 * a - 2 * b) + 1}$`,
            `$|H(${wStr})| = ${a + b}$`
          ],
          (k) => `$|H(${wStr})| = ${k + 1}$`
        );
        return {
          q: `Cho bộ lọc FIR loại III có đáp ứng xung $h(n) = ${formatImpulse(arr)}$. Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = ${wStr}$?`,
          options,
          answer: 0,
          explain: `Bộ lọc FIR loại III có chiều dài $N = 5$ lẻ và phản đối xứng ($h(n) = -h(N-1-n)$), nên đáp ứng biên độ luôn bằng $0$ tại cả $\\omega = 0$ lẫn $\\omega = \\pi$.`
        };
      } else {
        const arr = [-a, -b, 0, 0, b, a];
        const atZero = Math.random() > 0.5;
        const val = atZero ? 0 : Math.abs(-2 * a + 2 * b);
        const correct = `$|H(${atZero ? "0" : "\\pi"})| = ${val}$`;
        const options = buildUniqueOptions(
          correct,
          [
            `$|H(${atZero ? "0" : "\\pi"})| = ${atZero ? Math.abs(-2 * a + 2 * b) + 2 : 0}$`,
            `$|H(${atZero ? "0" : "\\pi"})| = ${2 * (a + b)}$`,
            `$|H(${atZero ? "0" : "\\pi"})| = ${a + b}$`,
            `$|H(${atZero ? "0" : "\\pi"})| = 1$`
          ],
          (k) => `$|H(${atZero ? "0" : "\\pi"})| = ${val + k + 2}$`
        );
        return {
          q: `Cho bộ lọc FIR loại IV có đáp ứng xung $h(n) = ${formatImpulse(arr)}$. Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = ${atZero ? "0" : "\\pi"}$?`,
          options,
          answer: 0,
          explain: atZero
            ? `Tại $\\omega = 0$, tổng các hệ số phản đối xứng triệt tiêu nhau: $H(0) = -${a} - ${b} + ${b} + ${a} = 0$.`
            : `Tại $\\omega = \\pi$, $e^{-j\\pi n} = (-1)^n$: $$H(\\pi) = -${a}(1) - (-${b})(-1) + ${b}(1) + ${a}(-1) = ${-2 * a + 2 * b} \\Rightarrow |H(\\pi)| = ${val}$$`
        };
      }
    }
  }
];

// =========================================================================
// 3. ĐIỀU KHIỂN TRẠNG THÁI, TRỘN ĐÁP ÁN & HIỂN THỊ KATEX
// =========================================================================
let stats = { total: 0, correct: 0, streak: 0 };
let currentTemplate = null;
let currentQuestion = null;
let answered = false;
let lastTemplateId = null;

const topicSelect = document.getElementById("topic-select");
const rerollBtn = document.getElementById("reroll-btn");
const questionTopicEl = document.getElementById("question-topic");
const questionTemplateEl = document.getElementById("question-template");
const questionTextEl = document.getElementById("question-text");
const questionVisualEl = document.getElementById("question-visual");
const optionsContainer = document.getElementById("options-container");
const explanationBox = document.getElementById("explanation-box");
const resultBanner = document.getElementById("result-banner");
const explanationContent = document.getElementById("explanation-content");
const nextBtn = document.getElementById("next-btn");
const resetStatsBtn = document.getElementById("reset-stats-btn");

function updateStatsUI() {
  document.getElementById("stat-total").textContent = stats.total;
  document.getElementById("stat-correct").textContent = stats.correct;
  const rate = stats.total === 0 ? 0 : Math.round((stats.correct / stats.total) * 100);
  document.getElementById("stat-rate").textContent = `${rate}%`;
  document.getElementById("stat-streak").textContent = `${stats.streak} 🔥`;
}

function renderMath() {
  if (window.renderMathInElement) {
    renderMathInElement(document.querySelector(".quiz-card"), {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false }
      ],
      throwOnError: false
    });
  }
}

function instantiateFromTemplate(tpl) {
  const raw = tpl.generate();
  const indexedOptions = raw.options.map((text, i) => ({
    text,
    isCorrect: i === raw.answer
  }));

  for (let i = indexedOptions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexedOptions[i], indexedOptions[j]] = [indexedOptions[j], indexedOptions[i]];
  }

  return {
    ...raw,
    topic: tpl.topic,
    templateId: tpl.id,
    templateName: tpl.name,
    shuffledOptions: indexedOptions
  };
}

function renderCurrentQuestion() {
  answered = false;
  questionTopicEl.textContent = TOPIC_NAMES[currentQuestion.topic];
  questionTemplateEl.textContent = `Dạng #${currentQuestion.templateId}: ${currentQuestion.templateName}`;
  questionTextEl.innerHTML = currentQuestion.q;

  if (currentQuestion.visualHTML) {
    questionVisualEl.innerHTML = currentQuestion.visualHTML;
    questionVisualEl.classList.remove("hidden");
  } else {
    questionVisualEl.innerHTML = "";
    questionVisualEl.classList.add("hidden");
  }

  optionsContainer.innerHTML = "";
  explanationBox.classList.add("hidden");

  const letters = ["A", "B", "C", "D"];
  currentQuestion.shuffledOptions.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerHTML = `
      <span class="option-letter">${letters[idx]}</span>
      <span class="option-content">${opt.text}</span>
    `;
    btn.addEventListener("click", () => handleSelectOption(idx, btn));
    optionsContainer.appendChild(btn);
  });

  renderMath();
}

function loadRandomQuestion() {
  const selectedTopic = topicSelect.value;
  const pool = QUESTION_TEMPLATES.filter(
    (t) => selectedTopic === "all" || t.topic === selectedTopic
  );

  // Tránh lặp lại cùng 1 dạng bài 2 lần liên tiếp nếu nhóm có > 1 dạng
  let candidates = pool.filter((t) => t.id !== lastTemplateId);
  if (candidates.length === 0) candidates = pool;

  currentTemplate = pick(candidates);
  lastTemplateId = currentTemplate.id;
  currentQuestion = instantiateFromTemplate(currentTemplate);
  renderCurrentQuestion();
}

function rerollCurrentTemplate() {
  if (!currentTemplate) return;
  currentQuestion = instantiateFromTemplate(currentTemplate);
  renderCurrentQuestion();
}

function handleSelectOption(selectedIdx, selectedBtn) {
  if (answered) return;
  answered = true;

  const buttons = optionsContainer.querySelectorAll(".option-btn");
  const isRight = currentQuestion.shuffledOptions[selectedIdx].isCorrect;

  stats.total += 1;
  if (isRight) {
    stats.correct += 1;
    stats.streak += 1;
    selectedBtn.classList.add("correct");
    resultBanner.textContent = "✓ Chính xác!";
    resultBanner.className = "result-banner is-correct";
  } else {
    stats.streak = 0;
    selectedBtn.classList.add("wrong");
    resultBanner.textContent = "✕ Chưa chính xác!";
    resultBanner.className = "result-banner is-wrong";

    currentQuestion.shuffledOptions.forEach((opt, idx) => {
      if (opt.isCorrect) {
        buttons[idx].classList.add("correct");
      }
    });
  }

  buttons.forEach((btn) => (btn.disabled = true));
  updateStatsUI();

  explanationContent.innerHTML = currentQuestion.explain;
  explanationBox.classList.remove("hidden");
  renderMath();
}

nextBtn.addEventListener("click", loadRandomQuestion);
rerollBtn.addEventListener("click", rerollCurrentTemplate);
topicSelect.addEventListener("change", loadRandomQuestion);
resetStatsBtn.addEventListener("click", () => {
  stats = { total: 0, correct: 0, streak: 0 };
  updateStatsUI();
});

window.addEventListener("DOMContentLoaded", () => {
  updateStatsUI();
  loadRandomQuestion();
});
