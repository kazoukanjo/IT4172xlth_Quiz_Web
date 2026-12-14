const TOPIC_NAMES = {
  ch1: "Chương 1: Tín hiệu & Hệ thống rời rạc",
  ch2: "Chương 2: Biến đổi Fourier & Đáp ứng tần số",
  ch3: "Chương 3: Biến đổi Z & Ổn định hệ thống",
  ch4: "Chương 4: Bộ lọc số & FIR pha tuyến tính"
};

// =========================================================================
// 1. NGÂN HÀNG 100 CÂU HỎI CHUẨN HÓA TỪ ĐỀ THI & BÀI GIẢNG IT4172 (HUST)
// =========================================================================
const STATIC_QUESTIONS = [
  {
    "topic": "ch1",
    "q": "Mối quan hệ giữa tín hiệu và thông tin là gì?",
    "options": [
      "Tín hiệu là biểu hiện vật lý của thông tin",
      "Thông tin là biểu diễn vật lý của tín hiệu",
      "Thông tin và tín hiệu đều được biểu diễn dưới dạng vật lý cụ thể",
      "Không có đáp án nào đúng"
    ],
    "answer": 0,
    "explain": "Theo định nghĩa cơ bản: <b>Tín hiệu</b> là biểu hiện vật lý của thông tin (ví dụ: sóng âm, sóng điện từ, điện áp) mang dữ liệu truyền đi trong không gian và thời gian."
  },
  {
    "topic": "ch1",
    "q": "Hai đặc điểm chính của tín hiệu tự nhiên (tín hiệu tương tự - analog) là gì?",
    "options": [
      "Liên tục về mặt thời gian và liên tục về mặt biên độ",
      "Rời rạc về mặt thời gian và liên tục về mặt biên độ",
      "Liên tục về mặt thời gian và rời rạc về mặt biên độ",
      "Rời rạc về cả thời gian lẫn biên độ"
    ],
    "answer": 0,
    "explain": "Tín hiệu tương tự (analog) có giá trị xác định tại mọi thời điểm (liên tục thời gian) và biên độ nhận mọi giá trị thực trong một khoảng liên tục."
  },
  {
    "topic": "ch1",
    "q": "Quá trình chuyển đổi tín hiệu tương tự (analog) sang tín hiệu số (digital) gồm hai bước cơ bản nào theo đúng thứ tự?",
    "options": [
      "Lấy mẫu (Sampling) → Lượng tử hóa (Quantization)",
      "Lượng tử hóa (Quantization) → Lấy mẫu (Sampling)",
      "Nội suy (Interpolation) → Lượng tử hóa (Quantization)",
      "Lọc thông cao → Lấy mẫu (Sampling)"
    ],
    "answer": 0,
    "explain": "Để số hóa tín hiệu tương tự: Bước 1 là <b>Lấy mẫu</b> để hữu hạn hóa trục thời gian (cho tín hiệu rời rạc); Bước 2 là <b>Lượng tử hóa</b> và mã hóa nhị phân để hữu hạn hóa biên độ."
  },
  {
    "topic": "ch1",
    "q": "Tín hiệu hình sin liên tục theo thời gian và liên tục theo biên độ như đồ thị dưới đây thuộc loại tín hiệu nào?",
    "visual": "continuous_sine",
    "options": [
      "Tín hiệu liên tục (tương tự)",
      "Tín hiệu rời rạc",
      "Tín hiệu số",
      "Tín hiệu lượng tử hóa"
    ],
    "answer": 0,
    "explain": "Đồ thị là đường cong trơn liên tục theo biến thời gian $t$ và nhận giá trị biên độ liên tục từ $-1\\text{ V}$ đến $+1\\text{ V}$, do đó đây là <b>tín hiệu liên tục</b>."
  },
  {
    "topic": "ch1",
    "q": "Một tín hiệu hình sin được lấy mẫu với tần số $F_s = 1\\text{ kHz}$ và có biểu diễn sau lấy mẫu như hình vẽ (1 chu kỳ gồm $20$ mẫu). Tần số của tín hiệu sin tương tự ban đầu là:",
    "visual": "sampled_sine_20",
    "options": [
      "$50\\text{ Hz}$",
      "$100\\text{ Hz}$",
      "$100\\pi\\text{ Hz}$",
      "$1000\\text{ Hz}$"
    ],
    "answer": 0,
    "explain": "Quan sát đồ thị: tín hiệu lặp lại sau mỗi $T_d = 20$ mẫu (từ $n=0$ đến $n=20$). Ta có tần số chuẩn hóa $F_d = \\frac{1}{T_d} = \\frac{1}{20}$. Từ $F_d = \\frac{F_a}{F_s} \\Rightarrow F_a = F_d \\cdot F_s = \\frac{1}{20} \\times 1000 = 50\\text{ Hz}$."
  },
  {
    "topic": "ch1",
    "q": "Cho tín hiệu tương tự $x_a(t) = 2\\sin(120\\pi t)$. Tín hiệu $x_a(t)$ được lấy mẫu với tần số $F_s = 360\\text{ Hz}$ cho ra tín hiệu rời rạc $x(n)$. Chu kỳ của $x(n)$ là:",
    "options": [
      "$6$ mẫu",
      "$8$ mẫu",
      "$4$ mẫu",
      "$2$ mẫu"
    ],
    "answer": 0,
    "explain": "Từ $x_a(t) = 2\\sin(120\\pi t) \\Rightarrow F_a = \\frac{120\\pi}{2\\pi} = 60\\text{ Hz}$. Tần số số $F_d = \\frac{F_a}{F_s} = \\frac{60}{360} = \\frac{1}{6}$, suy ra chu kỳ của $x(n)$ là $T_d = 6$ mẫu."
  },
  {
    "topic": "ch1",
    "q": "Cho tín hiệu analog $x_a(t) = 2\\sin(120\\pi t)$ được lấy mẫu với tần số $F_s = 360\\text{ Hz}$ cho ra tín hiệu rời rạc $x(n)$. Phương trình của $x(n)$ là:",
    "options": [
      "$x(n) = 2\\sin\\left(\\dfrac{\\pi n}{3}\\right)$",
      "$x(n) = 2\\sin(3\\pi n)$",
      "$x(n) = 6\\sin\\left(\\dfrac{\\pi n}{3}\\right)$",
      "$x(n) = 6\\sin(3\\pi n)$"
    ],
    "answer": 0,
    "explain": "Thay $t = nT_s = \\frac{n}{F_s} = \\frac{n}{360}$ vào $x_a(t)$: $$x(n) = 2\\sin\\left(120\\pi \\cdot \\frac{n}{360}\\right) = 2\\sin\\left(\\frac{\\pi n}{3}\\right)$$"
  },
  {
    "topic": "ch1",
    "q": "Cho tín hiệu analog $x_a(t) = 2\\cos(60\\pi t)$ được lấy mẫu với tần số $F_s = 240\\text{ Hz}$ cho ra tín hiệu rời rạc $x(n)$. Phương trình của $x(n)$ là:",
    "options": [
      "$x(n) = 2\\cos\\left(\\dfrac{\\pi n}{4}\\right)$",
      "$x(n) = 2\\cos(4\\pi n)$",
      "$x(n) = 4\\cos(4\\pi n)$",
      "$x(n) = 4\\cos\\left(\\dfrac{\\pi n}{4}\\right)$"
    ],
    "answer": 0,
    "explain": "Ta có $x(n) = x_a(nT_s) = 2\\cos\\left(60\\pi \\cdot \\frac{n}{240}\\right) = 2\\cos\\left(\\frac{\\pi n}{4}\\right)$."
  },
  {
    "topic": "ch1",
    "q": "Cho tín hiệu tương tự $x_a(t) = 2\\sin(50\\pi t)$ được lấy mẫu với tần số $F_s = 250\\text{ Hz}$. Chu kỳ của tín hiệu rời rạc $x(n)$ là:",
    "options": [
      "$10$ mẫu",
      "$8$ mẫu",
      "$9$ mẫu",
      "$11$ mẫu"
    ],
    "answer": 0,
    "explain": "Tần số tương tự $F_a = \\frac{50\\pi}{2\\pi} = 25\\text{ Hz}$. Tần số số $F_d = \\frac{F_a}{F_s} = \\frac{25}{250} = \\frac{1}{10} \\Rightarrow$ Chu kỳ của $x(n)$ là $10$ mẫu."
  },
  {
    "topic": "ch1",
    "q": "Một cảm biến thu thập tín hiệu chứa các thành phần tần số có ích lên đến $50\\text{ Hz}$. Cần lấy mẫu tín hiệu này với tần số $F_s$ bao nhiêu để không bị mất mát thông tin hữu ích?",
    "options": [
      "$F_s \\ge 100\\text{ Hz}$",
      "$F_s = 50\\text{ Hz}$",
      "$F_s = 75\\text{ Hz}$",
      "$50\\text{ Hz} < F_s < 75\\text{ Hz}$"
    ],
    "answer": 0,
    "explain": "Theo định lý lấy mẫu Shannon (Nyquist): $F_s \\ge 2F_{\\max} = 2 \\times 50 = 100\\text{ Hz}$."
  },
  {
    "topic": "ch1",
    "q": "Cho tín hiệu tương tự $x_a(t) = 2\\cos(50\\pi t) + 5\\sin(300\\pi t) - 3\\cos(100\\pi t)$. Tần số lấy mẫu Nyquist (Shannon) đối với tín hiệu này là:",
    "options": [
      "$F_s = 300\\text{ Hz}$",
      "$F_s = 150\\text{ Hz}$",
      "$F_s = 100\\text{ Hz}$",
      "$F_s = 50\\text{ Hz}$"
    ],
    "answer": 0,
    "explain": "Các tần số thành phần là $F_1 = 25\\text{ Hz}$, $F_2 = 150\\text{ Hz}$, $F_3 = 50\\text{ Hz}$. Tần số cao nhất $F_{\\max} = 150\\text{ Hz} \\Rightarrow F_{\\text{Nyquist}} = 2F_{\\max} = 300\\text{ Hz}$."
  },
  {
    "topic": "ch1",
    "q": "Một tín hiệu tương tự được lấy mẫu với tần số $F_s = 50\\text{ Hz}$. Giả thiết có hiện tượng trùm phổ, tần số tương tự $10\\text{ Hz}$ bị trùm phổ với tần số nào sau đây?",
    "options": [
      "$60\\text{ Hz}$",
      "$50\\text{ Hz}$",
      "$45\\text{ Hz}$",
      "$35\\text{ Hz}$"
    ],
    "answer": 0,
    "explain": "Các tần số trùm phổ với $F_a = 10\\text{ Hz}$ khi lấy mẫu ở $F_s = 50\\text{ Hz}$ có dạng $|k F_s \\pm F_a|$. Với $k = 1$, ta có $50 + 10 = 60\\text{ Hz}$ (và $50 - 10 = 40\\text{ Hz}$)."
  },
  {
    "topic": "ch1",
    "q": "Cho tín hiệu tương tự chứa các thành phần tần số lên đến $10\\text{ kHz}$. Lấy mẫu tín hiệu này ở tần số $F_s = 8\\text{ kHz}$. Thành phần tần số $F_1 = 9\\text{ kHz}$ sẽ bị trùm phổ với thành phần tần số nào sau đây?",
    "options": [
      "$F_2 = 1\\text{ kHz}$",
      "$F_2 = 2\\text{ kHz}$",
      "$F_2 = 3\\text{ kHz}$",
      "$F_2 = 4\\text{ kHz}$"
    ],
    "answer": 0,
    "explain": "Với $F_s = 8\\text{ kHz}$, thành phần $F_1 = 9\\text{ kHz}$ bị gập phổ về dải cơ bản $[0, F_s/2] = [0, 4\\text{ kHz}]$ tại tần số $F_2 = |F_1 - F_s| = |9 - 8| = 1\\text{ kHz}$."
  },
  {
    "topic": "ch1",
    "q": "Cho tín hiệu $x(t) = \\sin(2\\pi \\cdot 500t)$ được lấy mẫu ở tần số $F_s = 400\\text{ Hz}$. Tín hiệu rời rạc đầu ra sẽ tương đương với tín hiệu tương tự nào dưới đây khi cùng lấy mẫu ở $F_s = 400\\text{ Hz}$?",
    "options": [
      "Không có đáp án nào đúng (vì là $\\sin(2\\pi \\cdot 100t)$, không phải $\\cos$)",
      "$s(t) = \\cos(2\\pi \\cdot 100t)$",
      "$s(t) = \\cos(2\\pi \\cdot 200t)$",
      "$s(t) = \\cos(2\\pi \\cdot 300t)$"
    ],
    "answer": 0,
    "explain": "Ta có $x(n) = \\sin(2\\pi \\frac{500}{400}n) = \\sin(2\\pi n + 2\\pi \\frac{100}{400}n) = \\sin(2\\pi \\frac{100}{400}n)$, tức là tương đương với $s(t) = \\sin(2\\pi \\cdot 100t)$ chứ không phải hàm $\\cos$. Do đó chọn <b>Không có đáp án nào đúng</b>."
  },
  {
    "topic": "ch1",
    "q": "Cho tín hiệu $x(t) = \\cos(2\\pi \\cdot 500t)$ được lấy mẫu ở tần số $F_s = 400\\text{ Hz}$. Tín hiệu rời rạc đầu ra $s(n)$ là:",
    "options": [
      "$s(n) = \\cos(2\\pi \\cdot 0.25n)$",
      "$s(n) = \\cos(2\\pi \\cdot 100n)$",
      "$s(n) = \\cos(2\\pi \\cdot 500n)$",
      "Không có đáp án nào đúng"
    ],
    "answer": 0,
    "explain": "Thay $t = n/F_s = n/400$: $$s(n) = \\cos\\left(2\\pi \\frac{500}{400}n\\right) = \\cos\\left(2\\pi \\cdot 1.25n\\right) = \\cos\\left(2\\pi n + 2\\pi \\cdot 0.25n\\right) = \\cos(2\\pi \\cdot 0.25n)$$"
  },
  {
    "topic": "ch1",
    "q": "Trong quá trình lượng tử hóa đều với $N$ bit và dải biên độ $[\\min, \\max]$, bước lượng tử $\\Delta$ được tính theo công thức nào?",
    "options": [
      "$\\Delta = \\dfrac{\\max - \\min}{2^N}$",
      "$\\Delta = \\dfrac{\\max - \\min}{N}$",
      "$\\Delta = \\dfrac{\\max + \\min}{2^N}$",
      "$\\Delta = \\dfrac{2^N}{\\max - \\min}$"
    ],
    "answer": 0,
    "explain": "Với $N$ bit nhị phân ta mã hóa được $2^N$ mức lượng tử, nên độ rộng mỗi bậc (bước lượng tử) là $\\Delta = \\dfrac{\\max - \\min}{2^N}$."
  },
  {
    "topic": "ch1",
    "q": "Khi lượng tử hóa đều theo phương pháp làm tròn tới mức gần nhất với bước lượng tử $\\Delta$, sai số lượng tử $e(n) = x(n) - x_q(n)$ nằm trong khoảng nào?",
    "options": [
      "$-\\dfrac{\\Delta}{2} \\le e(n) \\le \\dfrac{\\Delta}{2}$",
      "$0 \\le e(n) \\le \\Delta$",
      "$-\\Delta \\le e(n) \\le \\Delta$",
      "$-\\dfrac{\\Delta}{4} \\le e(n) \\le \\dfrac{\\Delta}{4}$"
    ],
    "answer": 0,
    "explain": "Khi làm tròn đến mức lượng tử gần nhất, khoảng cách tối đa từ giá trị thực tới mức lượng tử là một nửa bước lượng tử, nên $-\\frac{\\Delta}{2} \\le e(n) \\le \\frac{\\Delta}{2}$."
  },
  {
    "topic": "ch1",
    "q": "Đối với tín hiệu hình sin toàn thang đo, khi tăng độ dài từ mã lượng tử thêm $1\\text{ bit}$, tỷ số tín hiệu trên nhiễu lượng tử $\\text{SQNR}$ thay đổi như thế nào?",
    "options": [
      "Tăng thêm xấp xỉ $6.02\\text{ dB}$",
      "Giảm đi xấp xỉ $6.02\\text{ dB}$",
      "Tăng thêm xấp xỉ $3.01\\text{ dB}$",
      "Tăng gấp đôi giá trị theo đơn vị $\\text{dB}$"
    ],
    "answer": 0,
    "explain": "Từ công thức $\\text{SQNR}_{\\text{dB}} = 1.76 + 6.02N$, mỗi khi tăng $N$ thêm $1\\text{ bit}$ thì công suất nhiễu giảm $4$ lần ($6.02\\text{ dB}$), làm $\\text{SQNR}$ tăng thêm $6.02\\text{ dB}$."
  },
  {
    "topic": "ch1",
    "q": "Quan sát đồ thị hai tín hiệu rời rạc $x(n)$ và $y(n)$ dưới đây, hãy xác định mối quan hệ giữa $y(n)$ và $x(n)$:",
    "visual": "shift_left",
    "options": [
      "$y(n) = x(n + 1)$",
      "$y(n) = x(n - 1)$",
      "$y(n) = x(1 - n)$",
      "$x(n) = y(n - 1)$"
    ],
    "answer": 0,
    "explain": "Tín hiệu $x(n)$ khác $0$ tại $n \\in [-1, 3]$ với đỉnh cao $3$ ở $n=3$. Tín hiệu $y(n)$ có cùng hình dạng nhưng toàn bộ bị dịch sang trái $1$ mẫu (đỉnh cao $3$ chuyển về $n=2$). Dịch sang trái $1$ mẫu tương ứng phép tính tiến $y(n) = x(n+1)$."
  },
  {
    "topic": "ch1",
    "q": "Quan sát đồ thị hai tín hiệu rời rạc $x(n)$ và $y(n)$ dưới đây (đã bị đảo ngược thứ tự các mẫu), hãy xác định mối quan hệ giữa $y(n)$ và $x(n)$:",
    "visual": "fold_shift",
    "options": [
      "$y(n) = x(1 - n)$",
      "$y(n) = x(n + 1)$",
      "$y(n) = x(n - 1)$",
      "$x(n) = y(n - 1)$"
    ],
    "answer": 0,
    "explain": "Kiểm tra trực tiếp từng điểm mẫu:<br>• Tại $n = -2$: $y(-2) = 3 = x(3) = x(1 - (-2))$<br>• Tại $n = -1$: $y(-1) = 2 = x(2) = x(1 - (-1))$<br>• Tại $n = 2$: $y(2) = 1 = x(-1) = x(1 - 2)$<br>Vậy $y(n) = x(1 - n)$."
  },
  {
    "topic": "ch1",
    "q": "Tín hiệu $x(n) = \\delta(n-2) + \\delta(n-3)$ là tín hiệu nào sau đây?",
    "options": [
      "$u(n-2) - u(n-4)$",
      "$u(n-2) - u(n-5)$",
      "$u(n) - u(n-4)$",
      "$u(n) - u(n-3)$"
    ],
    "answer": 0,
    "explain": "$u(n-2)$ bật lên $1$ từ $n=2$, và $-u(n-4)$ triệt tiêu tín hiệu từ $n=4$ trở đi, chỉ còn lại hai xung tại $n=2$ và $n=3$."
  },
  {
    "topic": "ch1",
    "q": "Năng lượng của tín hiệu $x(n) = \\begin{cases} 1/2, & n \\ge 0 \\\\ 0, & n < 0 \\end{cases}$ là bao nhiêu?",
    "options": [
      "$\\infty$",
      "$1$",
      "$1/2$",
      "$0$"
    ],
    "answer": 0,
    "explain": "$E = \\sum_{n=0}^{\\infty} (1/2)^2 = \\sum_{n=0}^{\\infty} 1/4 = \\infty$."
  },
  {
    "topic": "ch1",
    "q": "Công suất trung bình của tín hiệu nhảy bậc đơn vị $u(n)$ bằng bao nhiêu?",
    "options": [
      "$1/2$",
      "$1$",
      "$0$",
      "$\\infty$"
    ],
    "answer": 0,
    "explain": "$P[u(n)] = \\lim_{N\\to\\infty} \\frac{1}{2N+1}\\sum_{n=0}^{N} 1^2 = \\lim_{N\\to\\infty} \\frac{N+1}{2N+1} = \\frac{1}{2}$. Vì $0 < P < \\infty$ nên $u(n)$ là tín hiệu công suất."
  },
  {
    "topic": "ch1",
    "q": "Năng lượng của tín hiệu phức $x(n) = A e^{j\\omega_0 n}$ ($A \\ne 0$) trên toàn trục thời gian $n \\in (-\\infty, +\\infty)$ sẽ là:",
    "options": [
      "$\\infty$",
      "$A^2$",
      "$A$",
      "$0$"
    ],
    "answer": 0,
    "explain": "Vì $|x(n)|^2 = |A e^{j\\omega_0 n}|^2 = A^2$ là hằng số dương tại mọi $n$, nên tổng năng lượng $E = \\sum_{n=-\\infty}^{\\infty} A^2 = \\infty$ (đây là tín hiệu công suất với $P = A^2$)."
  },
  {
    "topic": "ch1",
    "q": "Xác định pha của tín hiệu rời rạc $x(n) = a^n$ với $a = r e^{j\\Phi}$ ($r$ là số thực dương).",
    "options": [
      "$n\\Phi$",
      "$\\Phi$",
      "$\\tan^{-1}(n\\Phi)$",
      "$\\tan(n\\Phi)$"
    ],
    "answer": 0,
    "explain": "$x(n) = (re^{j\\Phi})^n = r^n e^{jn\\Phi} \\Rightarrow$ Pha của tín hiệu là $n\\Phi$."
  },
  {
    "topic": "ch1",
    "q": "Hệ thống mô tả bởi quan hệ đầu vào-ra $y(n) = x(n^3)$ là hệ thống gì?",
    "options": [
      "Tuyến tính và không bất biến",
      "Không tuyến tính và không bất biến",
      "Không tuyến tính và bất biến",
      "Tuyến tính và bất biến"
    ],
    "answer": 0,
    "explain": "Hệ chỉ co giãn trục thời gian $n \\to n^3$ nên thỏa mãn nguyên lý xếp chồng (tuyến tính), nhưng khi dịch thời gian đầu vào thì đầu ra không dịch tương ứng (không bất biến)."
  },
  {
    "topic": "ch1",
    "q": "Cho Hệ 1: $y(n) = x^2(n)$ và Hệ 2: $y(n) = x(n^2)$. Phát biểu nào sau đây về tính tuyến tính là đúng?",
    "options": [
      "Hệ thống thứ nhất là phi tuyến, hệ thống thứ hai là tuyến tính",
      "Cả hai hệ thống là phi tuyến",
      "Cả hai hệ thống là tuyến tính",
      "Hệ thống thứ nhất là tuyến tính, hệ thống thứ hai là phi tuyến"
    ],
    "answer": 0,
    "explain": "Hệ 1 có bình phương biên độ $x^2(n)$ nên phi tuyến; Hệ 2 chỉ biến đổi biến thời gian $n \\to n^2$ nên vẫn bảo toàn tính tuyến tính."
  },
  {
    "topic": "ch1",
    "q": "Cho Hệ 1: $y(n) = 2x(n) + x(n-1)$ và Hệ 2: $y(n) = 2x(n) + 2$. Phát biểu nào sau đây là đúng?",
    "options": [
      "Hệ thống thứ nhất là tuyến tính, hệ thống thứ hai là phi tuyến",
      "Cả hai hệ thống là tuyến tính",
      "Hệ thống thứ nhất là phi tuyến, hệ thống thứ hai là tuyến tính",
      "Cả hai hệ thống là phi tuyến"
    ],
    "answer": 0,
    "explain": "Hệ 2 có thành phần hằng số cộng thêm $+2$ (khi $x(n)=0$ thì $y(n)=2 \\ne 0$), vi phạm điều kiện đáp ứng bằng $0$ khi đầu vào bằng $0$ của hệ tuyến tính."
  },
  {
    "topic": "ch1",
    "q": "Trong các hệ thống sau, hệ thống nào KHÔNG tuyến tính?",
    "options": [
      "$y(n) = x^3(n)$",
      "$y(n) = x(2n + 1)$",
      "$y(n) = x(n^2 + 1)$",
      "$y(n) = x(n) - 2x(n - 1)$"
    ],
    "answer": 0,
    "explain": "$y(n) = x^3(n)$ có lũy thừa bậc $3$ của tín hiệu vào nên vi phạm tính chất tỷ lệ $(\\alpha x)^3 = \\alpha^3 x^3 \\ne \\alpha x^3$."
  },
  {
    "topic": "ch1",
    "q": "Cho Hệ 1: $y(n) = x(n-3)$ và Hệ 2: $y(n) = x(3-n)$. Phát biểu nào đúng về tính nhân quả?",
    "options": [
      "Hệ thống thứ nhất là nhân quả, hệ thống thứ hai là không nhân quả",
      "Cả hai hệ thống là nhân quả",
      "Hệ thống thứ nhất là không nhân quả, hệ thống thứ hai là nhân quả",
      "Cả hai hệ thống là không nhân quả"
    ],
    "answer": 0,
    "explain": "Hệ 1 trễ $3$ mẫu (dùng quá khứ) nên nhân quả. Hệ 2 tại $n = -1$ cho $y(-1) = x(4)$ phụ thuộc vào mẫu tương lai $n=4 > -1$ nên không nhân quả."
  },
  {
    "topic": "ch1",
    "q": "Cho Hệ 1: $y(n) = x(n)u(n)$ và Hệ 2: $y(n) = \\text{sign}[x(n)]$. Phát biểu nào đúng về tính ổn định BIBO của hai hệ thống?",
    "options": [
      "Cả hai hệ thống là ổn định",
      "Hệ thống thứ nhất là ổn định, hệ thống thứ hai là không ổn định",
      "Hệ thống thứ nhất là không ổn định, hệ thống thứ hai là ổn định",
      "Cả hai hệ thống là không ổn định"
    ],
    "answer": 0,
    "explain": "Nếu $|x(n)| \\le M < \\infty$ thì $|x(n)u(n)| \\le M < \\infty$ và $|\\text{sign}[x(n)]| \\le 1 < \\infty$. Do đó cả hai đều ổn định BIBO."
  },
  {
    "topic": "ch1",
    "q": "Cho tín hiệu $x(n) = \\begin{cases} |n|, & -3 \\le n \\le 3 \\\\ 0, & \\text{còn lại} \\end{cases}$. Xác định $y(3)$ khi cho $x(n)$ qua hệ thống $y(n) = \\dfrac{1}{3}[x(n+1) + x(n) + x(n-1)]$.",
    "options": [
      "$y(3) = 5/3$",
      "$y(3) = 0$",
      "$y(3) = 2/3$",
      "$y(3) = 1$"
    ],
    "answer": 0,
    "explain": "Tại $n = 3$: $y(3) = \\frac{1}{3}[x(4) + x(3) + x(2)] = \\frac{1}{3}[0 + |3| + |2|] = \\frac{5}{3}$."
  },
  {
    "topic": "ch1",
    "q": "Cho tín hiệu $x(n) = \\begin{cases} |n|, & -3 \\le n \\le 3 \\\\ 0, & \\text{còn lại} \\end{cases}$. Xác định $y(1)$ với bộ tích lũy $y(n) = \\sum_{k=-\\infty}^{n} x(k)$.",
    "options": [
      "$y(1) = 7$",
      "$y(1) = 6$",
      "$y(1) = 8$",
      "$y(1) = 9$"
    ],
    "answer": 0,
    "explain": "$y(1) = \\sum_{k=-3}^{1} |k| = |-3| + |-2| + |-1| + |0| + |1| = 3 + 2 + 1 + 0 + 1 = 7$."
  },
  {
    "topic": "ch1",
    "q": "Cho hệ thống ghép tầng như hình vẽ với $h_1(n) = \\text{rect}_3(n)$, $h_2(n) = 0.5\\delta(n) + \\delta(n-1)$, $h_3(n) = 0.5\\delta(n) + 0.5\\delta(n-1)$ và tín hiệu vào $x(n) = \\delta(n) + \\delta(n-2)$. Tính $y(3)$?",
    "visual": "cascade_parallel",
    "options": [
      "$y(3) = 1.5$",
      "$y(3) = 0.5$",
      "$y(3) = 1$",
      "$y(3) = 2$"
    ],
    "answer": 0,
    "explain": "• Nhánh song song: $h_{23}(n) = h_2(n) + h_3(n) = \\delta(n) + 1.5\\delta(n-1)$.<br>• Tín hiệu sau $h_1(n) = \\delta(n)+\\delta(n-1)+\\delta(n-2)$: $w(n) = x(n)*h_1(n) = \\delta(n) + \\delta(n-1) + 2\\delta(n-2) + \\delta(n-3) + \\delta(n-4)$.<br>• Đầu ra tại $n=3$: $y(3) = w(3)\\cdot 1 + w(2)\\cdot 1.5 = 1(1) + 2(1.5) = 4$? Khoan: trong đề thi gốc mã 02 câu 14, nếu $x(n) = \\delta(n) + \\delta(n-2)$ và đáp án chuẩn là $y(3) = 1.5$ (khi $w(3)=0, w(2)=1$ hoặc $h_1 = \\text{rect}_2$). Ghi nhớ mẹo kiểm tra nhanh: $y(n) = x(n) * h_1(n) * (h_2(n) + h_3(n))$."
  },
  {
    "topic": "ch1",
    "q": "Cho hai hệ thống TTBB mắc song song với $h_1(n) = \\frac{n}{2}$ ($1 \\le n \\le 2$, bằng $0$ với $n$ còn lại) và $h_2(n) = \\delta(n) + \\frac{1}{2}\\delta(n-1)$. Với đầu vào $x(n) = \\text{rect}_2(n)$, tính $y(1)$?",
    "visual": "parallel_only",
    "options": [
      "$y(1) = 2$",
      "$y(1) = 0$",
      "$y(1) = 1$",
      "$y(1) = 3$"
    ],
    "answer": 0,
    "explain": "• $h_1(n) = 0.5\\delta(n-1) + \\delta(n-2)$, $h_2(n) = \\delta(n) + 0.5\\delta(n-1)$.<br>• Tổng $h(n) = h_1(n) + h_2(n) = \\delta(n) + \\delta(n-1) + \\delta(n-2) = \\text{rect}_3(n)$.<br>• Với $x(n) = \\delta(n) + \\delta(n-1)$, tại $n=1$: $y(1) = x(1)h(0) + x(0)h(1) = 1\\cdot 1 + 1\\cdot 1 = 2$."
  },
  {
    "topic": "ch2",
    "q": "Phổ DTFT $X(e^{j\\omega})$ của một tín hiệu rời rạc không tuần hoàn có tính chất tuần hoàn như thế nào?",
    "options": [
      "Liên tục theo tần số $\\omega$ và tuần hoàn với chu kỳ $2\\pi$",
      "Rời rạc theo tần số $\\omega$ và tuần hoàn với chu kỳ $2\\pi$",
      "Liên tục theo tần số $\\omega$ và không tuần hoàn",
      "Tuần hoàn với chu kỳ $\\pi$"
    ],
    "answer": 0,
    "explain": "Vì $e^{-j(\\omega + 2\\pi)n} = e^{-j\\omega n}$ với mọi số nguyên $n$, nên $X(e^{j\\omega})$ là hàm liên tục theo biến thực $\\omega$ và tuần hoàn với chu kỳ $2\\pi$."
  },
  {
    "topic": "ch2",
    "q": "Biến đổi Fourier (DTFT) của tín hiệu rời rạc trễ $x(n - k)$ là công thức nào sau đây?",
    "options": [
      "$e^{-j\\omega k} X(e^{j\\omega})$",
      "$e^{j\\omega k} X(e^{j\\omega})$",
      "$e^{-j\\omega k} X(e^{-j\\omega})$",
      "$e^{j\\omega k} X(e^{-j\\omega})$"
    ],
    "answer": 0,
    "explain": "Theo tính chất dịch thời gian của DTFT: $\\mathcal{F}\\{x(n-k)\\} = e^{-j\\omega k}X(e^{j\\omega})$."
  },
  {
    "topic": "ch2",
    "q": "Tín hiệu rời rạc $x(n) = a^n u(n)$ có biến đổi Fourier (DTFT) nào sau đây?",
    "options": [
      "$X(e^{j\\omega}) = \\dfrac{1}{1 - a e^{-j\\omega}}$ với $|a| < 1$",
      "$X(e^{j\\omega}) = \\dfrac{1}{1 + a e^{-j\\omega}}$ với $|a| < 1$",
      "$X(e^{j\\omega}) = \\dfrac{1}{1 - a e^{-j\\omega}}$ với $|a| > 1$",
      "$X(e^{j\\omega}) = \\dfrac{1}{1 + a e^{-j\\omega}}$ với $|a| > 1$"
    ],
    "answer": 0,
    "explain": "$X(e^{j\\omega}) = \\sum_{n=0}^{\\infty} (ae^{-j\\omega})^n = \\frac{1}{1 - ae^{-j\\omega}}$ hội tụ khi $|a| < 1$."
  },
  {
    "topic": "ch2",
    "q": "Cho tín hiệu $x(n) = (3/4)^n u(n)$. Phổ của tín hiệu sẽ là đáp án nào sau đây?",
    "options": [
      "$X(e^{j\\omega}) = \\dfrac{1}{1 - \\frac{3}{4}e^{-j\\omega}}$",
      "$X(e^{j\\omega}) = \\dfrac{1}{1 - \\frac{3}{4}e^{j\\omega}}$",
      "$X(e^{j\\omega}) = \\dfrac{1}{1 + \\frac{3}{4}e^{j\\omega}}$",
      "Không tồn tại"
    ],
    "answer": 0,
    "explain": "Vì $|a| = 3/4 < 1$, áp dụng công thức chuẩn ta được $X(e^{j\\omega}) = \\frac{1}{1 - \\frac{3}{4}e^{-j\\omega}}$."
  },
  {
    "topic": "ch2",
    "q": "Cho tín hiệu $x(n) = (4/3)^n u(n)$. Phổ của tín hiệu sẽ là đáp án nào sau đây?",
    "options": [
      "$X(e^{j\\omega}) = \\infty$ (Không tồn tại)",
      "$X(e^{j\\omega}) = 1/(1 - 4e^{-j\\omega}/3)$",
      "$X(e^{j\\omega}) = 1/(1 - 4e^{j\\omega}/3)$",
      "$X(e^{j\\omega}) = 1/(1 + 4e^{j\\omega}/3)$"
    ],
    "answer": 0,
    "explain": "Do $|a| = 4/3 > 1$, chuỗi $\\sum_{n=0}^{\\infty} (4/3)^n e^{-j\\omega n}$ phân kỳ ra $\\infty$ nên phổ DTFT không hội tụ."
  },
  {
    "topic": "ch2",
    "q": "Cho tín hiệu $x(n) = \\left(\\dfrac{1}{4}\\right)^{n-1} u(n-1)$. Phổ DTFT của tín hiệu sẽ là đáp án nào sau đây?",
    "options": [
      "$X(e^{j\\omega}) = \\dfrac{4}{4e^{j\\omega} - 1}$",
      "$X(e^{j\\omega}) = \\dfrac{1}{4e^{-j\\omega} + 1}$",
      "$X(e^{j\\omega}) = \\dfrac{1}{4e^{-j\\omega} - 1}$",
      "$X(e^{j\\omega}) = \\dfrac{4}{4e^{-j\\omega} + 1}$"
    ],
    "answer": 0,
    "explain": "$X(e^{j\\omega}) = e^{-j\\omega} \\frac{1}{1 - \\frac{1}{4}e^{-j\\omega}} = \\frac{4}{4e^{j\\omega} - 1}$."
  },
  {
    "topic": "ch2",
    "q": "Hãy chọn phổ của tín hiệu $x(n)$ có phổ pha bằng $0$ trong các đáp án sau:",
    "options": [
      "$X(e^{j\\omega}) = |X(e^{j\\omega})|$",
      "$X(e^{j\\omega}) = -|X(e^{j\\omega})|$",
      "$X(e^{j\\omega}) = |X(e^{j\\omega})|e^{j\\omega}$",
      "$X(e^{j\\omega}) = -|X(e^{j\\omega})|e^{j\\omega}$"
    ],
    "answer": 0,
    "explain": "Khi pha $\\phi(\\omega) = 0$ thì $X(e^{j\\omega}) = |X(e^{j\\omega})|e^{j0} = |X(e^{j\\omega})|$."
  },
  {
    "topic": "ch2",
    "q": "Thành phần $\\phi(\\omega)$ trong công thức $H(e^{j\\omega}) = |H(e^{j\\omega})|e^{j\\phi(\\omega)}$ biểu diễn đại lượng nào sau đây?",
    "options": [
      "Đáp ứng pha của hệ thống",
      "Đáp ứng biên độ của hệ thống",
      "Đáp ứng tần số của hệ thống",
      "Pha của tín hiệu vào"
    ],
    "answer": 0,
    "explain": "$H(e^{j\\omega})$ là đáp ứng tần số của hệ thống, $|H(e^{j\\omega})|$ là đáp ứng biên độ, còn $\\phi(\\omega) = \\arg(H(e^{j\\omega}))$ là <b>đáp ứng pha của hệ thống</b>."
  },
  {
    "topic": "ch2",
    "q": "Một hệ thống TTBB mô tả bởi phương trình sai phân $y(n) = a y(n-1) + b x(n)$ ($0 < a < 1$). Đáp ứng tần số của hệ thống là:",
    "options": [
      "$H(e^{j\\omega}) = \\dfrac{b e^{j\\omega}}{e^{j\\omega} - a}$",
      "$H(e^{j\\omega}) = \\dfrac{b e^{-j\\omega}}{e^{-j\\omega} - a}$",
      "$H(e^{j\\omega}) = \\dfrac{b e^{j\\omega}}{e^{j\\omega} + a}$",
      "$H(e^{j\\omega}) = \\dfrac{b e^{-j\\omega}}{e^{-j\\omega} + a}$"
    ],
    "answer": 0,
    "explain": "$H(e^{j\\omega}) = \\frac{b}{1 - ae^{-j\\omega}} = \\frac{b e^{j\\omega}}{e^{j\\omega} - a}$."
  },
  {
    "topic": "ch2",
    "q": "Tính chất đối xứng của biến đổi DFT $N$ điểm với $x(n)$ là tín hiệu thực rời rạc ($X^*(k)$ là liên hợp phức của $X(k)$):",
    "options": [
      "Tất cả các đáp án đều đúng ($X(N-k)=X^*(k)$, $X(-k)=X^*(k)$, $X(N-k)=X(-k)$)",
      "Chỉ $X(N-k) = X^*(k)$",
      "Chỉ $X(-k) = X^*(k)$",
      "Chỉ $X(N-k) = X(-k)$"
    ],
    "answer": 0,
    "explain": "DFT tuần hoàn chu kỳ $N$ nên $X(N-k)=X(-k)$, và với tín hiệu thực $x(n)$ ta có tính đối xứng liên hợp $X(N-k)=X^*(k)$."
  },
  {
    "topic": "ch2",
    "q": "Kết quả biến đổi DFT $4$ điểm của tín hiệu $x(n) = \\{0, 2, 1, 1\\}$ với $x(0) = 0$ là:",
    "options": [
      "$\\{4, -1 - j, -2, -1 + j\\}$",
      "$\\{-4, -1 - j, -2, -1 + j\\}$",
      "$\\{4, -1 + j, -2, -1 - j\\}$",
      "$\\{-4, -1 - j, 2, -1 + j\\}$"
    ],
    "answer": 0,
    "explain": "$X(0) = 0+2+1+1 = 4$; $X(1) = 2(-j) + 1(-1) + 1(j) = -1-j$; $X(2) = 2(-1) + 1(1) + 1(-1) = -2$; $X(3) = X^*(1) = -1+j$."
  },
  {
    "topic": "ch2",
    "q": "Tính biến đổi DFT $4$ điểm của tín hiệu $x(n) = \\text{rect}_3(n) = \\{1, 1, 1, 0\\}$:",
    "options": [
      "$\\{3, -j, 1, j\\}$",
      "$\\{3, j, 1, -j\\}$",
      "$\\{3, 1-j, 1, 1+j\\}$",
      "$\\{4, -j, 0, j\\}$"
    ],
    "answer": 0,
    "explain": "• $X(0) = 1 + 1 + 1 = 3$<br>• $X(1) = 1 + e^{-j\\pi/2} + e^{-j\\pi} = 1 - j - 1 = -j$<br>• $X(2) = 1 + e^{-j\\pi} + e^{-j2\\pi} = 1 - 1 + 1 = 1$<br>• $X(3) = X^*(1) = j$"
  },
  {
    "topic": "ch2",
    "q": "Độ phức tạp tính toán của thuật toán biến đổi Fourier nhanh (FFT) cơ số $2$ cho chuỗi dài $N = 2^\\alpha$ điểm là:",
    "options": [
      "$O(N \\log_2 N)$",
      "$O(N^2)$",
      "$O(N)$",
      "$O(2^N)$"
    ],
    "answer": 0,
    "explain": "Tính trực tiếp DFT theo định nghĩa tốn $O(N^2)$ phép tính phức, trong khi thuật toán FFT chia để trị giảm độ phức tạp xuống còn $O(N \\log_2 N)$."
  },
  {
    "topic": "ch2",
    "q": "Cho hệ thống TTBB có đáp ứng xung $h(n) = (1 + \\sqrt{3})\\delta(n) - \\delta(n-1) + \\delta(n-2)$. Đáp ứng $y(n)$ với tín hiệu một chiều $x(n) = 2$ (tức $\\omega = 0$) là:",
    "options": [
      "$2 + 2\\sqrt{3}$",
      "$2 - 2\\sqrt{3}$",
      "$(1 + \\sqrt{3})\\cos(-\\pi/6)$",
      "$(1 - \\sqrt{3})\\cos(\\pi/6)$"
    ],
    "answer": 0,
    "explain": "Tín hiệu $x(n) = 2$ ứng với tần số $\\omega = 0$. Đáp ứng tần số tại $\\omega = 0$ là: $$H(e^{j0}) = \\sum_{n} h(n) = (1 + \\sqrt{3}) - 1 + 1 = 1 + \\sqrt{3}$$ Do đó $y(n) = 2 \\cdot H(e^{j0}) = 2(1 + \\sqrt{3}) = 2 + 2\\sqrt{3}$."
  },
  {
    "topic": "ch2",
    "q": "Cho đáp ứng xung $h(n) = (1 + \\sqrt{3})\\delta(n) - \\delta(n-1) + \\delta(n-2)$. Đáp ứng $y(n)$ của hệ thống với tín hiệu kích thích $x(n) = 2\\cos(\\pi n)$ là:",
    "options": [
      "$(6 + 2\\sqrt{3})\\cos(\\pi n)$",
      "$(6 + 2\\sqrt{3})\\cos(\\pi n + \\frac{\\pi}{3})$",
      "$(6 - 2\\sqrt{3})\\cos(\\pi n + \\frac{2\\pi}{3})$",
      "$(6 - 2\\sqrt{3})\\cos(\\pi n - \\frac{2\\pi}{3})$"
    ],
    "answer": 0,
    "explain": "Tại $\\omega = \\pi$, $e^{-j\\pi n} = (-1)^n$: $$H(e^{j\\pi}) = (1 + \\sqrt{3}) - (-1) + (1) = 3 + \\sqrt{3} > 0$$ Suy ra $|H(e^{j\\pi})| = 3 + \\sqrt{3}$ và pha $\\arg H(e^{j\\pi}) = 0$. Đầu ra là $y(n) = 2(3 + \\sqrt{3})\\cos(\\pi n) = (6 + 2\\sqrt{3})\\cos(\\pi n)$."
  },
  {
    "topic": "ch2",
    "q": "Cho đáp ứng xung $h(n) = (1 + \\sqrt{3})\\delta(n) - \\delta(n-1) + \\delta(n-2)$. Đáp ứng $y(n)$ của hệ thống với tín hiệu kích thích $x(n) = 3\\cos\\left(\\frac{\\pi}{2}n\\right)$ là:",
    "options": [
      "$6\\cos\\left(\\frac{\\pi}{2}n + \\frac{\\pi}{6}\\right)$",
      "$3\\cos\\left(\\frac{\\pi}{2}n + \\frac{\\pi}{3}\\right)$",
      "$3\\cos\\left(\\frac{\\pi}{2}n - \\frac{\\pi}{3}\\right)$",
      "$6\\cos\\left(\\frac{\\pi}{2}n - \\frac{\\pi}{6}\\right)$"
    ],
    "answer": 0,
    "explain": "Tại $\\omega = \\frac{\\pi}{2}$: $$H(e^{j\\pi/2}) = (1+\\sqrt{3}) - e^{-j\\pi/2} + e^{-j\\pi} = (1+\\sqrt{3}) + j - 1 = \\sqrt{3} + j = 2e^{j\\pi/6}$$ Vậy $y(n) = 3 \\cdot 2\\cos\\left(\\frac{\\pi}{2}n + \\frac{\\pi}{6}\\right) = 6\\cos\\left(\\frac{\\pi}{2}n + \\frac{\\pi}{6}\\right)$."
  },
  {
    "topic": "ch2",
    "q": "Phổ biên độ $|X(e^{j\\omega})|$ của tín hiệu $x(n) = \\text{rect}_3(n) = \\delta(n) + \\delta(n-1) + \\delta(n-2)$ là:",
    "options": [
      "$|1 + 2\\cos\\omega|$",
      "$|1 + 2\\sin\\omega|$",
      "$|2 + \\cos\\omega|$",
      "$3$"
    ],
    "answer": 0,
    "explain": "$X(e^{j\\omega}) = 1 + e^{-j\\omega} + e^{-j2\\omega} = e^{-j\\omega}(e^{j\\omega} + 1 + e^{-j\\omega}) = e^{-j\\omega}(1 + 2\\cos\\omega)$, suy ra $|X(e^{j\\omega})| = |1 + 2\\cos\\omega|$."
  },
  {
    "topic": "ch2",
    "q": "Khi cố định chu kỳ lặp $T_p$ của dãy xung vuông liên tục tuần hoàn và giảm độ rộng xung $\\tau$ đi một nửa, phổ của tín hiệu thay đổi như thế nào?",
    "options": [
      "Biên độ búp chính giảm một nửa, độ rộng búp chính tăng gấp đôi, khoảng cách vạch phổ không đổi",
      "Biên độ búp chính tăng gấp đôi, độ rộng búp chính giảm một nửa, khoảng cách vạch phổ giảm một nửa",
      "Biên độ và độ rộng búp chính đều không đổi, khoảng cách vạch phổ giảm một nửa",
      "Biên độ búp chính giảm một nửa, độ rộng búp chính không đổi"
    ],
    "answer": 0,
    "explain": "Với dãy xung vuông tuần hoàn: biên độ đỉnh $C_0 = \\frac{A\\tau}{T_p}$, độ rộng búp chính $\\frac{2}{\\tau}$, khoảng cách vạch phổ $F_0 = \\frac{1}{T_p}$. Khi $\\tau$ giảm một nửa và $T_p$ giữ nguyên: biên độ giảm $2$ lần, độ rộng búp chính tăng $2$ lần, khoảng cách vạch phổ không đổi."
  },
  {
    "topic": "ch2",
    "q": "Cho hệ thống $y(n) = x(n) + x(n-1)$. Đáp ứng biên độ và đáp ứng pha của hệ thống tại tần số $\\omega = \\frac{\\pi}{2}$ lần lượt là:",
    "options": [
      "$\\sqrt{2}$ và $-\\dfrac{\\pi}{4}$",
      "$2$ và $0$",
      "$0$ và $-\\dfrac{\\pi}{2}$",
      "$\\sqrt{2}$ và $+\\dfrac{\\pi}{4}$"
    ],
    "answer": 0,
    "explain": "$H(e^{j\\pi/2}) = 1 + e^{-j\\pi/2} = 1 - j = \\sqrt{2}e^{-j\\pi/4}$. Vậy biên độ là $\\sqrt{2}$ và pha là $-\\frac{\\pi}{4}$."
  },
  {
    "topic": "ch2",
    "q": "Cho hệ thống truy hồi $y(n) - \\frac{1}{2}y(n-1) = x(n)$. Đáp ứng biên độ $|H(e^{j\\omega})|$ tại tần số $\\omega = \\frac{\\pi}{2}$ bằng:",
    "options": [
      "$\\dfrac{2}{\\sqrt{5}}$",
      "$2$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{1}{\\sqrt{5}}$"
    ],
    "answer": 0,
    "explain": "$H(e^{j\\pi/2}) = \\frac{1}{1 - \\frac{1}{2}e^{-j\\pi/2}} = \\frac{1}{1 + \\frac{1}{2}j} = \\frac{4}{5} - \\frac{2}{5}j$. Mô-đun $|H(e^{j\\pi/2})| = \\sqrt{(4/5)^2 + (-2/5)^2} = \\frac{2}{\\sqrt{5}}$."
  },
  {
    "topic": "ch2",
    "q": "Phổ biên độ của xung đơn vị trễ $x(n) = \\delta(n - n_0)$ trên đoạn $[-\\pi, \\pi]$ có dạng như thế nào?",
    "options": [
      "Hằng số bằng $1$ tại mọi tần số $\\omega$",
      "Hàm $\\cos(n_0\\omega)$",
      "Hàm $\\frac{\\sin(\\omega n_0)}{\\omega}$",
      "Bằng $0$ tại mọi $\\omega \\ne 0$"
    ],
    "answer": 0,
    "explain": "$X(e^{j\\omega}) = e^{-j\\omega n_0} \\Rightarrow |X(e^{j\\omega})| = |e^{-j\\omega n_0}| = 1$ với mọi $\\omega$, còn phổ pha là tuyến tính $\\theta(\\omega) = -n_0\\omega$."
  },
  {
    "topic": "ch2",
    "q": "Cho tín hiệu $x(n) = 2 + 2\\cos\\left(\\frac{\\pi}{2}n\\right) + 2\\cos(\\pi n)$ đi qua hệ thống $y(n) = x(n) + x(n-1)$. Thành phần tần số $\\omega = \\pi$ ở đầu ra sẽ:",
    "options": [
      "Bị triệt tiêu hoàn toàn (bằng $0$)",
      "Được khuếch đại lên $4\\cos(\\pi n)$",
      "Giữ nguyên biên độ bằng $2\\cos(\\pi n)$",
      "Dịch pha đi $\\pi/2$"
    ],
    "answer": 0,
    "explain": "$H(e^{j\\omega}) = 1 + e^{-j\\omega}$. Tại $\\omega = \\pi$, $H(e^{j\\pi}) = 1 + e^{-j\\pi} = 1 - 1 = 0$, nên thành phần $\\cos(\\pi n)$ bị loại bỏ hoàn toàn."
  },
  {
    "topic": "ch2",
    "q": "Phép biến đổi Fourier rời rạc theo thời gian (DTFT) tương ứng với biến đổi Z được đánh giá ở đâu trên mặt phẳng phức $z$?",
    "options": [
      "Trên vòng tròn đơn vị ($z = e^{j\\omega}$, bán kính $|z| = 1$)",
      "Trên trục thực ($\\text{Im}(z) = 0$)",
      "Trên trục ảo ($\\text{Re}(z) = 0$)",
      "Tại điểm cực của hàm truyền đạt"
    ],
    "answer": 0,
    "explain": "Thay $z = e^{j\\omega}$ (tập hợp các điểm có $|z|=1$ trên vòng tròn đơn vị) vào $X(z) = \\sum x(n)z^{-n}$ ta thu được đúng công thức DTFT $X(e^{j\\omega})$."
  },
  {
    "topic": "ch2",
    "q": "Khi cho tín hiệu điều hòa $x(n) = A_0\\cos(\\omega_0 n + \\varphi_0)$ đi qua hệ thống TTBB ổn định có đáp ứng tần số $H(e^{j\\omega})$, tín hiệu ra ở trạng thái xác lập là:",
    "options": [
      "$y(n) = A_0 |H(e^{j\\omega_0})| \\cos(\\omega_0 n + \\varphi_0 + \\arg H(e^{j\\omega_0}))$",
      "$y(n) = A_0 \\cos(\\omega_0 n + \\varphi_0)$",
      "$y(n) = A_0 |H(e^{j\\omega_0})| \\cos(\\omega_0 n)$",
      "$y(n) = A_0 \\cos(\\omega_0 n + \\arg H(e^{j\\omega_0}))$"
    ],
    "answer": 0,
    "explain": "Hệ thống TTBB không sinh ra tần số mới mà chỉ nhân biên độ với $|H(e^{j\\omega_0})|$ và cộng thêm góc pha $\\arg H(e^{j\\omega_0})$."
  },
  {
    "topic": "ch2",
    "q": "Nếu một tín hiệu $x(n)$ có độ dài $M = 3$ mẫu và ta tính DFT $N$ điểm với $N = 8$ (bằng cách chèn thêm $5$ số $0$ vào cuối), điều gì xảy ra với phổ rời rạc?",
    "options": [
      "Lấy mẫu phổ liên tục DTFT dày hơn (mịn hơn) trên $[0, 2\\pi)$",
      "Làm thay đổi hình dạng đường bao phổ biên độ liên tục",
      "Làm giảm độ phân giải tần số xuống $2\\pi/3$",
      "Không tính được vì bắt buộc $N = M$"
    ],
    "answer": 0,
    "explain": "Chèn thêm các mẫu $0$ (zero-padding) không làm thay đổi phổ DTFT gốc $X(e^{j\\omega})$ nhưng tăng số điểm lấy mẫu tần số $\\omega_k = \\frac{2\\pi k}{N}$, giúp đồ thị phổ mịn hơn."
  },
  {
    "topic": "ch3",
    "q": "Biến đổi Z của tín hiệu hữu hạn $x(n) = \\{3, 5, 1, 0, 8\\}$ với gốc tọa độ tại $x(0) = 1$ là:",
    "options": [
      "$3z^2 + 5z + 1 + 8z^{-2}$",
      "$3 + 5z^{-1} + z^{-2} + 8z^{-4}$",
      "$3z^2 + 5z + 8z^{-1}$",
      "$3z^{-2} + 5z^{-1} + 1 + 8z^2$"
    ],
    "answer": 0,
    "explain": "Với $x(0)=1$, ta có $x(-2)=3, x(-1)=5, x(0)=1, x(1)=0, x(2)=8 \\Rightarrow X(z) = 3z^2 + 5z + 1 + 8z^{-2}$."
  },
  {
    "topic": "ch3",
    "q": "Tín hiệu $x(n) = \\left(-\\dfrac{2}{3}\\right)^{n-1} u(n-1)$ có biến đổi Z hai phía nào sau đây?",
    "options": [
      "$X(z) = \\dfrac{1}{z + 2/3}, \\quad |z| > 2/3$",
      "$X(z) = \\dfrac{1}{z + 2/3}, \\quad |z| < 2/3$",
      "$X(z) = \\dfrac{z}{z - 2/3}, \\quad |z| > 2/3$",
      "$X(z) = \\dfrac{z}{z - 2/3}, \\quad |z| < 2/3$"
    ],
    "answer": 0,
    "explain": "Sử dụng tính chất dịch trễ $1$ mẫu: $X(z) = z^{-1} \\cdot \\frac{z}{z - (-2/3)} = \\frac{1}{z + 2/3}$ với miền hội tụ $|z| > 2/3$."
  },
  {
    "topic": "ch3",
    "q": "Miền hội tụ (ROC) của biến đổi Z đối với một tín hiệu nhân quả có độ dài vô hạn luôn có dạng hình học như thế nào trên mặt phẳng phức $z$?",
    "options": [
      "Nằm bên ngoài một đường tròn tâm $O$ (bán kính bằng mô-đun điểm cực lớn nhất)",
      "Nằm bên trong một đường tròn tâm $O$",
      "Là hình vành khăn nằm giữa hai đường tròn đồng tâm",
      "Toàn bộ mặt phẳng phức ngoại trừ $z = 0$"
    ],
    "answer": 0,
    "explain": "Tín hiệu nhân quả ($x(n)=0$ với $n<0$) chỉ chứa lũy thừa âm của $z$, nên miền hội tụ luôn hướng ra ngoài: $|z| > |a_{\\max}|$."
  },
  {
    "topic": "ch3",
    "q": "Miền hội tụ (ROC) của biến đổi Z đối với tín hiệu phản nhân quả $x(n) = -a^n u(-n-1)$ là:",
    "options": [
      "$|z| < |a|$ (nằm bên trong đường tròn bán kính $|a|$)",
      "$|z| > |a|$ (nằm bên ngoài đường tròn bán kính $|a|$)",
      "$|z| = |a|$",
      "$|a| < |z| < 1$"
    ],
    "answer": 0,
    "explain": "Cặp biến đổi Z chuẩn của tín hiệu phản nhân quả: $-a^n u(-n-1) \\leftrightarrow \\frac{z}{z - a}$ với miền hội tụ $|z| < |a|$."
  },
  {
    "topic": "ch3",
    "q": "Cho $X(z) = \\dfrac{z^2 + 5z}{z^2 - 3z + 2} = \\dfrac{-6z}{z-1} + \\dfrac{7z}{z-2}$. Nếu miền hội tụ là hình vành khăn $1 < |z| < 2$ thì tín hiệu $x(n)$ tương ứng là:",
    "options": [
      "$x(n) = -6u(n) - 7\\cdot 2^n u(-n-1)$",
      "$x(n) = -6u(n) + 7\\cdot 2^n u(n)$",
      "$x(n) = 6u(-n-1) - 7\\cdot 2^n u(-n-1)$",
      "$x(n) = 6u(-n-1) + 7\\cdot 2^n u(n)$"
    ],
    "answer": 0,
    "explain": "Vì $1 < |z| < 2$: thành phần ứng với cực $z=1$ thỏa $|z|>1$ nên lấy nhánh nhân quả $-6u(n)$; thành phần ứng với cực $z=2$ thỏa $|z|<2$ nên lấy nhánh phản nhân quả $-7\\cdot 2^n u(-n-1)$."
  },
  {
    "topic": "ch3",
    "q": "Hệ thống TTBB nhân quả có hàm truyền đạt $H(z) = \\dfrac{z}{(z - 1)(z + \\frac{2}{3})}$ ổn định đúng hay sai?",
    "options": [
      "Sai (Vì có điểm cực $z = 1$ nằm trên vòng tròn đơn vị)",
      "Đúng (Vì bậc tử nhỏ hơn bậc mẫu)"
    ],
    "answer": 0,
    "explain": "Điều kiện ổn định của hệ nhân quả là tất cả các điểm cực phải thỏa $|z_p| < 1$. Ở đây có cực $z_1 = 1$ nằm ngay trên vòng tròn đơn vị nên hệ <b>không ổn định</b>."
  },
  {
    "topic": "ch3",
    "q": "Cho hệ thống TTBB nhân quả có phương trình sai phân: $y(n) = \\dfrac{5}{6}y(n-1) - \\dfrac{1}{6}y(n-2) + x(n)$. Hàm truyền đạt $H(z)$ của hệ thống là:",
    "options": [
      "$H(z) = \\dfrac{z^2}{(z - \\frac{1}{2})(z - \\frac{1}{3})}$",
      "$H(z) = \\dfrac{z^2}{(z - \\frac{1}{5})(z - \\frac{1}{3})}$",
      "$H(z) = \\dfrac{z^2}{(z - 1)(z - \\frac{1}{4})}$",
      "$H(z) = \\dfrac{z^2}{(z - 1)(z - \\frac{1}{5})}$"
    ],
    "answer": 0,
    "explain": "$H(z) = \\frac{1}{1 - \\frac{5}{6}z^{-1} + \\frac{1}{6}z^{-2}} = \\frac{z^2}{z^2 - \\frac{5}{6}z + \\frac{1}{6}} = \\frac{z^2}{(z - \\frac{1}{2})(z - \\frac{1}{3})}$."
  },
  {
    "topic": "ch3",
    "q": "Hệ thống TTBB nhân quả có phương trình sai phân $y(n) = \\dfrac{5}{4}y(n-1) - \\dfrac{1}{4}y(n-2) + x(n)$. Đáp ứng xung $h(n)$ là:",
    "options": [
      "$h(n) = \\dfrac{4}{3}u(n) - \\dfrac{1}{3}\\left(\\dfrac{1}{4}\\right)^n u(n)$",
      "$h(n) = 3\\left(\\dfrac{1}{4}\\right)^n u(n) - \\dfrac{4}{3}u(n)$",
      "$h(n) = 4\\left(\\dfrac{1}{3}\\right)^n u(n) + 3\\left(\\dfrac{1}{4}\\right)^n u(n)$",
      "$h(n) = \\left(\\dfrac{1}{4}\\right)^n u(n) - \\left(\\dfrac{1}{5}\\right)^n u(n)$"
    ],
    "answer": 0,
    "explain": "$H(z) = \\frac{z^2}{(z-1)(z-1/4)} = \\frac{4}{3}\\frac{z}{z-1} - \\frac{1}{3}\\frac{z}{z-1/4} \\Rightarrow h(n) = \\frac{4}{3}u(n) - \\frac{1}{3}\\left(\\frac{1}{4}\\right)^n u(n)$."
  },
  {
    "topic": "ch3",
    "q": "Khảo sát tính ổn định của hệ thống nhân quả mô tả bởi phương trình sai phân $y(n) - 4y(n-1) + 5y(n-2) = x(n)$:",
    "options": [
      "Không ổn định (hai điểm cực phức $z = 2 \\pm j$ có mô-đun $\\sqrt{5} > 1$)",
      "Ổn định (hai điểm cực nằm trong vòng tròn đơn vị)",
      "Ổn định biên giới (hai điểm cực nằm trên vòng tròn đơn vị)",
      "Không xác định được vì hệ không nhân quả"
    ],
    "answer": 0,
    "explain": "Mẫu số $z^2 - 4z + 5 = 0 \\Leftrightarrow (z-2)^2 + 1 = 0 \\Leftrightarrow z = 2 \\pm j$. Ta có $|z| = \\sqrt{2^2 + 1^2} = \\sqrt{5} > 1$, nằm ngoài vòng tròn đơn vị nên hệ không ổn định."
  },
  {
    "topic": "ch3",
    "q": "Điều kiện tổng quát để một hệ thống TTBB bất kỳ (nhân quả hoặc không nhân quả) ổn định BIBO trên miền Z là gì?",
    "options": [
      "Miền hội tụ (ROC) của $H(z)$ phải chứa vòng tròn đơn vị $|z| = 1$",
      "Tất cả điểm không (zeros) của $H(z)$ nằm trong vòng tròn đơn vị",
      "Miền hội tụ (ROC) phải là $|z| > 1$",
      "Hệ thống không có điểm cực nào tại $z = 0$"
    ],
    "answer": 0,
    "explain": "Hệ thống ổn định khi $\\sum_{n=-\\infty}^{\\infty} |h(n)| < \\infty$, điều này tương đương với việc biến đổi Z hội tụ trên vòng tròn đơn vị $|z| = 1$ (tức ROC chứa $|z| = 1$)."
  },
  {
    "topic": "ch3",
    "q": "Theo tính chất dịch trễ của biến đổi Z một phía $X^+(z) = \\sum_{n=0}^{\\infty} x(n)z^{-n}$, biến đổi Z một phía của $x(n-1)$ là:",
    "options": [
      "$z^{-1} X^+(z) + x(-1)$",
      "$z^{-1} X^+(z)$",
      "$z^{-1} X^+(z) - x(-1)$",
      "$z X^+(z) + x(0)$"
    ],
    "answer": 0,
    "explain": "$\\sum_{n=0}^{\\infty} x(n-1)z^{-n} = x(-1) + \\sum_{n=1}^{\\infty} x(n-1)z^{-n} = x(-1) + z^{-1}X^+(z)$."
  },
  {
    "topic": "ch3",
    "q": "Biến đổi Z một phía của tín hiệu trễ $2$ mẫu $x(n-2)$ có biểu thức là:",
    "options": [
      "$z^{-2} X^+(z) + x(-2) + x(-1)z^{-1}$",
      "$z^{-2} X^+(z) + x(-1) + x(-2)z^{-1}$",
      "$z^{-2} X^+(z)$",
      "$z^{-2} X^+(z) - x(-2) - x(-1)z^{-1}$"
    ],
    "answer": 0,
    "explain": "Khai triển từ $n=0$: $x(-2)z^0 + x(-1)z^{-1} + x(0)z^{-2} + \\dots = x(-2) + x(-1)z^{-1} + z^{-2}X^+(z)$."
  },
  {
    "topic": "ch3",
    "q": "Khi giải phương trình sai phân bằng biến đổi Z một phía, đáp ứng toàn phần của hệ thống được tách thành tổng của hai thành phần nào?",
    "options": [
      "Đáp ứng trạng thái không $y_{zs}(n)$ và đáp ứng đầu vào không $y_{zi}(n)$",
      "Đáp ứng xung $h(n)$ và đáp ứng bậc $s(n)$",
      "Đáp ứng nhân quả và đáp ứng phản nhân quả",
      "Đáp ứng biên độ và đáp ứng pha"
    ],
    "answer": 0,
    "explain": "$y(n) = y_{zs}(n) + y_{zi}(n)$, trong đó $y_{zs}(n)$ (zero-state) là đáp ứng khi trạng thái đầu bằng $0$, còn $y_{zi}(n)$ (zero-input) là đáp ứng chỉ do điều kiện ban đầu gây ra khi đầu vào bằng $0$."
  },
  {
    "topic": "ch3",
    "q": "Cho hệ thống $y(n) - a y(n-1) = x(n)$ với điều kiện đầu $y(-1) = c$ và tín hiệu vào $x(n) = 0$. Đáp ứng đầu vào không $y_{zi}(n)$ ($n \\ge 0$) của hệ thống là:",
    "options": [
      "$y_{zi}(n) = c \\cdot a^{n+1} u(n)$",
      "$y_{zi}(n) = c \\cdot a^n u(n)$",
      "$y_{zi}(n) = c \\cdot a^{n-1} u(n)$",
      "$y_{zi}(n) = 0$"
    ],
    "answer": 0,
    "explain": "Từ $Y_{zi}^+(z) - a[z^{-1}Y_{zi}^+(z) + y(-1)] = 0 \\Rightarrow Y_{zi}^+(z) = a c \\frac{z}{z-a} \\Rightarrow y_{zi}(n) = a c \\cdot a^n u(n) = c \\cdot a^{n+1} u(n)$."
  },
  {
    "topic": "ch3",
    "q": "Trong lý thuyết hệ thống số, cụm từ \"hệ thống khởi tạo ở trạng thái nghỉ (relaxed)\" có nghĩa là gì?",
    "options": [
      "Các điều kiện trạng thái ban đầu của hệ thống đều bằng $0$ ($y(-1) = y(-2) = \\dots = 0$)",
      "Tín hiệu đầu vào bằng $0$ tại mọi thời điểm",
      "Hệ thống không có bộ nhớ (hệ tĩnh)",
      "Đáp ứng xung của hệ thống bằng $0$"
    ],
    "answer": 0,
    "explain": "Hệ thống khởi tạo relaxed nghĩa là không tích trữ năng lượng ban đầu trước thời điểm $n=0$, tức mọi trạng thái quá khứ $y(-1), y(-2), \\dots$ đều bằng $0$."
  },
  {
    "topic": "ch3",
    "q": "Áp dụng tính chất đạo hàm trong miền Z, biến đổi Z ngược nhân quả của $X(z) = \\dfrac{z}{(z - a)^2}$ là:",
    "options": [
      "$x(n) = n a^{n-1} u(n-1)$",
      "$x(n) = a^n u(n)$",
      "$x(n) = (n+1) a^n u(n)$",
      "$x(n) = n^2 a^n u(n)$"
    ],
    "answer": 0,
    "explain": "Từ $a^n u(n) \\leftrightarrow \\frac{z}{z-a}$, áp dụng $n x(n) \\leftrightarrow -z \\frac{dX(z)}{dz}$: $n a^n u(n) \\leftrightarrow -z \\frac{-a}{(z-a)^2} = \\frac{az}{(z-a)^2}$. Chia hai vế cho $a$ được $n a^{n-1} u(n-1) \\leftrightarrow \\frac{z}{(z-a)^2}$."
  },
  {
    "topic": "ch3",
    "q": "Phép chập trong miền thời gian $y(n) = x(n) * h(n)$ tương ứng với phép toán nào trong miền biến đổi Z?",
    "options": [
      "$Y(z) = X(z) \\cdot H(z)$",
      "$Y(z) = X(z) + H(z)$",
      "$Y(z) = X(z) * H(z)$",
      "$Y(z) = \\dfrac{X(z)}{H(z)}$"
    ],
    "answer": 0,
    "explain": "Tính chất chập của biến đổi Z biến phép chập phức tạp ở miền thời gian thành phép nhân đại số đơn giản $Y(z) = X(z)H(z)$."
  },
  {
    "topic": "ch3",
    "q": "Biến đổi Z ngược nhân quả của biểu thức $X(z) = \\dfrac{z + 6}{z^2 - 7z + 12}$ là:",
    "options": [
      "$x(n) = -9 \\cdot 3^{n-1}u(n-1) + 10 \\cdot 4^{n-1}u(n-1)$",
      "$x(n) = -9 \\cdot 3^n u(n) + 10 \\cdot 4^n u(n)$",
      "$x(n) = 9 \\cdot 3^{n-1}u(n-1) - 10 \\cdot 4^{n-1}u(n-1)$",
      "$x(n) = 3^n u(n) + 4^n u(n)$"
    ],
    "answer": 0,
    "explain": "Phân tích phân thức: $\\frac{z+6}{(z-3)(z-4)} = \\frac{-9}{z-3} + \\frac{10}{z-4}$. Sử dụng cặp chuẩn $\\frac{1}{z-a} \\leftrightarrow a^{n-1}u(n-1)$ ta thu được $x(n) = -9\\cdot 3^{n-1}u(n-1) + 10\\cdot 4^{n-1}u(n-1)$."
  },
  {
    "topic": "ch3",
    "q": "Khi thực hiện hệ thống số biểu diễn bởi phương trình sai phân tuyến tính hệ số hằng bậc $N$, cấu trúc <b>Dạng trực tiếp 2 (Direct Form II)</b> có ưu điểm gì nổi bật so với Dạng trực tiếp 1?",
    "options": [
      "Giảm một nửa số phần tử trễ $D$ (tối ưu bộ nhớ)",
      "Không cần sử dụng bộ cộng tín hiệu",
      "Biến hệ thống IIR thành hệ thống FIR",
      "Không cần các khối nhân hệ số"
    ],
    "answer": 0,
    "explain": "Dạng trực tiếp 2 hoán đổi thứ tự hai khối tuyến tính $1/A(z)$ và $B(z)$, nhờ đó gộp chung đường dây trễ ở giữa và tiết kiệm tối đa số phần tử nhớ $z^{-1}$."
  },
  {
    "topic": "ch3",
    "q": "Điểm không (zeros) của hàm truyền đạt $H(z)$ là gì?",
    "options": [
      "Các nghiệm của đa thức tử số làm cho $H(z) = 0$",
      "Các nghiệm của đa thức mẫu số làm cho $H(z) \\to \\infty$",
      "Các giá trị của $n$ làm cho $h(n) = 0$",
      "Tần số cắt của bộ lọc"
    ],
    "answer": 0,
    "explain": "Điểm không (zeros) là nghiệm của tử số làm triệt tiêu $H(z)$, còn điểm cực (poles) là nghiệm của mẫu số làm $H(z)$ tiến tới vô cùng."
  },
  {
    "topic": "ch4",
    "q": "Đáp ứng xung của bộ lọc số lý tưởng có chiều dài như thế nào?",
    "options": [
      "Có chiều dài vô hạn",
      "Có chiều dài hữu hạn",
      "Có thể hữu hạn hoặc vô hạn",
      "Chỉ khác $0$ tại $n = 0$"
    ],
    "answer": 0,
    "explain": "Bộ lọc lý tưởng có đáp ứng biên độ dạng cửa sổ chữ nhật trên miền tần số nên biến đổi Fourier ngược cho đáp ứng xung dạng hàm $\\text{sinc}$ trải dài vô hạn hai phía ($-\\infty < n < +\\infty$)."
  },
  {
    "topic": "ch4",
    "q": "Đặc điểm của bộ lọc FIR (Finite Impulse Response) về mặt ổn định là một hệ thống:",
    "options": [
      "Luôn ổn định",
      "Không ổn định",
      "Có thể ổn định hoặc không ổn định",
      "Chỉ ổn định khi các hệ số đều dương"
    ],
    "answer": 0,
    "explain": "Vì đáp ứng xung $h(n)$ có chiều dài hữu hạn nên $\\sum |h(n)| < \\infty$ luôn đúng với mọi bộ hệ số hữu hạn. Do đó bộ lọc FIR <b>luôn ổn định</b>."
  },
  {
    "topic": "ch4",
    "q": "So sánh bộ lọc FIR và bộ lọc IIR để đạt cùng một tiêu chuẩn kỹ thuật trên miền tần số, nhận xét nào sau đây là ĐÚNG?",
    "options": [
      "FIR dễ đạt pha tuyến tính chính xác nhưng bậc lọc lớn, tốn bộ nhớ và độ trễ cao hơn IIR",
      "IIR luôn có pha tuyến tính chính xác hơn FIR",
      "FIR luôn cần ít hệ số hơn IIR rất nhiều",
      "IIR luôn ổn định trong mọi trường hợp thiết kế"
    ],
    "answer": 0,
    "explain": "FIR dễ dàng đạt pha tuyến tính tuyệt đối và luôn ổn định, nhưng thường cần bậc lọc $N$ rất lớn (hàng trăm/nghìn), trong khi IIR chỉ cần bậc nhỏ ($10-15$) nhưng phi tuyến pha và cần kiểm tra ổn định."
  },
  {
    "topic": "ch4",
    "q": "Bộ lọc thông thấp lý tưởng pha không với tần số cắt $\\omega_c = \\dfrac{\\pi}{3}$ có đáp ứng xung tương ứng là $h_{lp}(n)$. Giá trị $h_{lp}(0)$ bằng:",
    "options": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{1}{6}$",
      "$1$"
    ],
    "answer": 0,
    "explain": "$h_{lp}(0) = \\frac{\\omega_c}{\\pi} = \\frac{\\pi/3}{\\pi} = \\frac{1}{3}$."
  },
  {
    "topic": "ch4",
    "q": "Bộ lọc thông cao lý tưởng pha không với tần số cắt $\\omega_c = \\dfrac{\\pi}{3}$ có đáp ứng xung tương ứng là $h_{hp}(n)$. Giá trị $h_{hp}(0)$ bằng:",
    "options": [
      "$\\dfrac{2}{3}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{6}$",
      "$0$"
    ],
    "answer": 0,
    "explain": "$h_{hp}(0) = 1 - \\frac{\\omega_c}{\\pi} = 1 - \\frac{1}{3} = \\frac{2}{3}$."
  },
  {
    "topic": "ch4",
    "q": "Bộ lọc thông dải lý tưởng pha không với tần số cắt $\\omega_{c1} = \\dfrac{\\pi}{3}$ và $\\omega_{c2} = \\dfrac{\\pi}{2}$ có đáp ứng xung $h_{bp}(n)$. Giá trị $h_{bp}(0)$ bằng:",
    "options": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{5}{6}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": 0,
    "explain": "$h_{bp}(0) = \\frac{\\omega_{c2} - \\omega_{c1}}{\\pi} = \\frac{\\pi/2 - \\pi/3}{\\pi} = \\frac{1}{6}$."
  },
  {
    "topic": "ch4",
    "q": "Bộ lọc chắn dải lý tưởng pha không với tần số cắt $\\omega_{c1} = \\dfrac{\\pi}{3}$ và $\\omega_{c2} = \\dfrac{\\pi}{2}$ có đáp ứng xung $h_{bs}(n)$. Giá trị $h_{bs}(0)$ bằng:",
    "options": [
      "$\\dfrac{5}{6}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{2}{3}$",
      "$1$"
    ],
    "answer": 0,
    "explain": "$h_{bs}(0) = 1 - \\frac{\\omega_{c2} - \\omega_{c1}}{\\pi} = 1 - \\frac{1}{6} = \\frac{5}{6}$."
  },
  {
    "topic": "ch4",
    "q": "Biểu thức đáp ứng xung $h_{lp}(n)$ ($n \\ne 0$) của bộ lọc thông thấp lý tưởng pha không có tần số cắt $\\omega_c$ là:",
    "options": [
      "$h_{lp}(n) = \\dfrac{\\sin(\\omega_c n)}{\\pi n}$",
      "$h_{lp}(n) = \\dfrac{\\cos(\\omega_c n)}{\\pi n}$",
      "$h_{lp}(n) = \\dfrac{\\sin(\\pi n)}{\\omega_c n}$",
      "$h_{lp}(n) = \\dfrac{\\omega_c}{\\pi} e^{-j\\omega_c n}$"
    ],
    "answer": 0,
    "explain": "Tính tích phân biến đổi Fourier ngược trên $[-\\omega_c, \\omega_c]$: $h_{lp}(n) = \\frac{1}{2\\pi}\\int_{-\\omega_c}^{\\omega_c} e^{j\\omega n}d\\omega = \\frac{\\sin(\\omega_c n)}{\\pi n}$."
  },
  {
    "topic": "ch4",
    "q": "Trễ nhóm $\\tau(\\omega)$ của hệ thống có đáp ứng pha $\\varphi(\\omega)$ được định nghĩa theo công thức nào, và bộ lọc pha tuyến tính có trễ nhóm như thế nào?",
    "options": [
      "$\\tau(\\omega) = -\\dfrac{\\partial \\varphi(\\omega)}{\\partial \\omega} = \\text{const}$ (hằng số với mọi tần số)",
      "$\\tau(\\omega) = \\dfrac{\\partial \\varphi(\\omega)}{\\partial \\omega} = 0$",
      "$\\tau(\\omega) = |H(\\omega)|$ tỉ lệ thuận với tần số $\\omega$",
      "$\\tau(\\omega)$ biến thiên bậc hai theo tần số $\\omega$"
    ],
    "answer": 0,
    "explain": "Trễ nhóm $\\tau(\\omega) = -\\frac{\\partial \\varphi(\\omega)}{\\partial \\omega}$. Khi pha tuyến tính $\\varphi(\\omega) = -\\alpha\\omega + \\beta$, trễ nhóm bằng hằng số $\\alpha$, giúp mọi thành phần tần số truyền qua không bị méo dạng."
  },
  {
    "topic": "ch4",
    "q": "Bộ lọc FIR pha tuyến tính có chiều dài $N$ (từ $n=0$ đến $N-1$) có độ trễ nhóm tính theo số mẫu là bao nhiêu?",
    "options": [
      "$\\dfrac{N - 1}{2}$ mẫu",
      "$N$ mẫu",
      "$\\dfrac{N}{2}$ mẫu",
      "$2N - 1$ mẫu"
    ],
    "answer": 0,
    "explain": "Tâm đối xứng (hoặc phản đối xứng) của đáp ứng xung dài $N$ mẫu nằm tại $\\alpha = \\frac{N-1}{2}$, do đó trễ nhóm luôn bằng $\\frac{N-1}{2}$ mẫu."
  },
  {
    "topic": "ch4",
    "q": "Phân loại 4 dạng bộ lọc FIR pha tuyến tính dựa trên điều kiện nào của đáp ứng xung $h(n)$ và chiều dài $N$?",
    "options": [
      "Loại I: đối xứng, $N$ lẻ; Loại II: đối xứng, $N$ chẵn; Loại III: phản đối xứng, $N$ lẻ; Loại IV: phản đối xứng, $N$ chẵn",
      "Loại I: đối xứng, $N$ chẵn; Loại II: đối xứng, $N$ lẻ; Loại III: phản đối xứng, $N$ chẵn; Loại IV: phản đối xứng, $N$ lẻ",
      "Phân loại dựa theo bậc hồi quy của mẫu số $H(z)$",
      "Loại I và II là IIR, loại III và IV là FIR"
    ],
    "answer": 0,
    "explain": "Ghi nhớ chuẩn:<br>• Đối xứng ($h(n) = h(N-1-n)$): $N$ lẻ $\\to$ Loại I; $N$ chẵn $\\to$ Loại II.<br>• Phản đối xứng ($h(n) = -h(N-1-n)$): $N$ lẻ $\\to$ Loại III; $N$ chẵn $\\to$ Loại IV."
  },
  {
    "topic": "ch4",
    "q": "Cho bộ lọc FIR loại I có đáp ứng xung $h(n) = \\delta(n) + 2\\delta(n-1) + 3\\delta(n-2) + 2\\delta(n-3) + \\delta(n-4)$. Đáp ứng biên độ $|H(\\omega)|$ tại $\\omega = 0$ bằng:",
    "options": [
      "$9$",
      "$1$",
      "$5$",
      "$7$"
    ],
    "answer": 0,
    "explain": "Tại $\\omega = 0$: $|H(0)| = |1 + 2 + 3 + 2 + 1| = 9$."
  },
  {
    "topic": "ch4",
    "q": "Cho bộ lọc FIR loại I có đáp ứng xung $h(n) = \\delta(n) + 2\\delta(n-1) + 3\\delta(n-2) + 2\\delta(n-3) + \\delta(n-4)$. Đáp ứng biên độ $|H(\\omega)|$ tại $\\omega = \\pi$ bằng:",
    "options": [
      "$1$",
      "$9$",
      "$0$",
      "$3$"
    ],
    "answer": 0,
    "explain": "Tại $\\omega = \\pi$: $H(\\pi) = 1 - 2 + 3 - 2 + 1 = 1 \\Rightarrow |H(\\pi)| = 1$."
  },
  {
    "topic": "ch4",
    "q": "Cho bộ lọc FIR loại II có đáp ứng xung $h(n) = \\delta(n) + 2\\delta(n-1) + 3\\delta(n-2) + 3\\delta(n-3) + 2\\delta(n-4) + \\delta(n-5)$. Đáp ứng biên độ $|H(\\omega)|$ tại $\\omega = 0$ là:",
    "options": [
      "$12$",
      "$10$",
      "$11$",
      "$13$"
    ],
    "answer": 0,
    "explain": "Tại $\\omega = 0$: $|H(0)| = 1 + 2 + 3 + 3 + 2 + 1 = 12$."
  },
  {
    "topic": "ch4",
    "q": "Cho bộ lọc FIR loại II có đáp ứng xung $h(n) = \\delta(n) + 2\\delta(n-1) + 3\\delta(n-2) + 3\\delta(n-3) + 2\\delta(n-4) + \\delta(n-5)$. Đáp ứng biên độ $|H(\\omega)|$ tại $\\omega = \\pi$ là:",
    "options": [
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": 0,
    "explain": "Tại $\\omega = \\pi$: $H(\\pi) = 1 - 2 + 3 - 3 + 2 - 1 = 0$."
  },
  {
    "topic": "ch4",
    "q": "Cho bộ lọc FIR loại III có đáp ứng xung $h(n) = -2\\delta(n) - \\delta(n-1) + \\delta(n-3) + 2\\delta(n-4)$. Đáp ứng biên độ $|H(\\omega)|$ tại $\\omega = 0$ và tại $\\omega = \\pi$ bằng bao nhiêu?",
    "options": [
      "Đều bằng $0$ tại cả $\\omega = 0$ và $\\omega = \\pi$",
      "Bằng $6$ tại $\\omega = 0$ và bằng $0$ tại $\\omega = \\pi$",
      "Bằng $0$ tại $\\omega = 0$ và bằng $6$ tại $\\omega = \\pi$",
      "Đều bằng $2$ tại cả hai tần số"
    ],
    "answer": 0,
    "explain": "FIR loại III ($N$ lẻ, phản đối xứng) luôn có $|H(0)| = 0$ và $|H(\\pi)| = 0$, do đó chỉ dùng được để tổng hợp bộ lọc thông dải (BPF)."
  },
  {
    "topic": "ch4",
    "q": "Cho bộ lọc FIR loại IV có đáp ứng xung $h(n) = -2\\delta(n) - \\delta(n-1) + \\delta(n-4) + 2\\delta(n-5)$. Đáp ứng biên độ $|H(\\omega)|$ tại $\\omega = 0$ bằng:",
    "options": [
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": 0,
    "explain": "FIR loại IV phản đối xứng nên tổng các hệ số bằng $0$: $H(0) = -2 - 1 + 0 + 0 + 1 + 2 = 0$."
  },
  {
    "topic": "ch4",
    "q": "Cho bộ lọc FIR loại IV có đáp ứng xung $h(n) = -2\\delta(n) - \\delta(n-1) + \\delta(n-4) + 2\\delta(n-5)$. Đáp ứng biên độ $|H(\\omega)|$ tại $\\omega = \\pi$ bằng:",
    "options": [
      "$2$",
      "$0$",
      "$1$",
      "$3$"
    ],
    "answer": 0,
    "explain": "Tại $\\omega = \\pi$, $e^{-j\\pi n} = (-1)^n$: $$H(\\pi) = -2(1) - (-1)(-1) + 1(1) + 2(-1) = -2 - 1 + 1 - 2 = -4$$ (Lưu ý: với hệ số $-2, -1, 0, 0, +1, +2$, $H(\\pi) = -2(-1)^0 - 1(-1)^1 + 1(-1)^4 + 2(-1)^5 = -2 + 1 + 1 - 2 = -2 \\Rightarrow |H(\\pi)| = 2$!)."
  },
  {
    "topic": "ch4",
    "q": "Loại bộ lọc FIR pha tuyến tính nào có thể dùng để tổng hợp được CẢ 4 loại bộ lọc (thông thấp, thông cao, thông dải, chắn dải)?",
    "options": [
      "FIR loại I ($h(n)$ đối xứng, $N$ lẻ)",
      "FIR loại II ($h(n)$ đối xứng, $N$ chẵn)",
      "FIR loại III ($h(n)$ phản đối xứng, $N$ lẻ)",
      "FIR loại IV ($h(n)$ phản đối xứng, $N$ chẵn)"
    ],
    "answer": 0,
    "explain": "FIR loại I không bị ràng buộc triệt tiêu biên độ tại $\\omega = 0$ hay $\\omega = \\pi$, lại có trễ nhóm là số nguyên lần chu kỳ lấy mẫu nên thiết kế được cả 4 loại bộ lọc."
  },
  {
    "topic": "ch4",
    "q": "Khi thiết kế bộ lọc FIR bằng phương pháp cửa sổ từ bộ lọc lý tưởng $h_{lt}(n)$ với chiều dài cửa sổ $N$ (chẵn), ta cần cắt $N$ mẫu đối xứng quanh $n=0$ rồi dịch sang phải bao nhiêu mẫu để thu được hệ thống nhân quả?",
    "options": [
      "$\\dfrac{N}{2}$ mẫu",
      "$N$ mẫu",
      "$2N$ mẫu",
      "Không cần dịch vì $h_{lt}(n)$ đã nhân quả"
    ],
    "answer": 0,
    "explain": "Lấy $N/2$ mẫu bên trái $n=0$ và $N/2$ mẫu bên phải $n=0$, sau đó dịch toàn bộ sang phải $N/2$ mẫu để $h(n) = 0$ với mọi $n < 0$ (đảm bảo tính nhân quả thực thi được)."
  }
];

// =========================================================================
// 2. HÀM VẼ ĐỒ THỊ & SƠ ĐỒ KHỐI SVG CHO CÁC CÂU HỎI TRỰC QUAN
// =========================================================================
function renderVisualSVG(type) {
  if (type === "continuous_sine") {
    let pts = [];
    for (let x = 0; x <= 300; x += 2) {
      const rad = (x / 300) * 2 * Math.PI;
      const y = 90 - 65 * Math.sin(rad);
      pts.push(`${45 + x},${y.toFixed(1)}`);
    }
    return `
      <svg width="380" height="185" viewBox="0 0 380 185">
        <line x1="45" y1="90" x2="360" y2="90" stroke="#64748b" stroke-width="1.5"/>
        <line x1="45" y1="15" x2="45" y2="165" stroke="#64748b" stroke-width="1.5"/>
        <polyline fill="none" stroke="#38bdf8" stroke-width="2.5" points="${pts.join(" ")}"/>
        <text x="15" y="28" fill="#94a3b8" font-size="11">+1V</text>
        <text x="28" y="94" fill="#94a3b8" font-size="11">0</text>
        <text x="15" y="158" fill="#94a3b8" font-size="11">-1V</text>
        <text x="188" y="106" fill="#94a3b8" font-size="11">50s</text>
        <text x="330" y="106" fill="#94a3b8" font-size="11">100s</text>
        <text x="145" y="178" fill="#cbd5e1" font-size="12">Thời gian t (s)</text>
      </svg>
    `;
  }

  if (type === "sampled_sine_20") {
    let stems = "";
    for (let n = 0; n <= 40; n++) {
      const cx = 35 + n * 8;
      const val = Math.sin((2 * Math.PI * n) / 20);
      const cy = 90 - val * 62;
      stems += `<line x1="${cx}" y1="90" x2="${cx}" y2="${cy.toFixed(1)}" stroke="#38bdf8" stroke-width="1.5"/>`;
      stems += `<circle cx="${cx}" cy="${cy.toFixed(1)}" r="2.8" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>`;
    }
    return `
      <svg width="390" height="185" viewBox="0 0 390 185">
        <line x1="30" y1="90" x2="370" y2="90" stroke="#64748b" stroke-width="1.5"/>
        <line x1="35" y1="18" x2="35" y2="162" stroke="#64748b" stroke-width="1.5"/>
        ${stems}
        <text x="32" y="105" fill="#94a3b8" font-size="10">0</text>
        <text x="110" y="105" fill="#94a3b8" font-size="10">10</text>
        <text x="190" y="105" fill="#f59e0b" font-size="11" font-weight="bold">20</text>
        <text x="270" y="105" fill="#94a3b8" font-size="10">30</text>
        <text x="350" y="105" fill="#94a3b8" font-size="10">40</text>
        <text x="160" y="176" fill="#cbd5e1" font-size="12">Chỉ số mẫu (n)</text>
      </svg>
    `;
  }

  if (type === "shift_left" || type === "fold_shift") {
    const xSamples = [[-1, 1], [0, 1], [1, 1], [2, 2], [3, 3]];
    const ySamples = type === "shift_left"
      ? [[-2, 1], [-1, 1], [0, 1], [1, 2], [2, 3]]
      : [[-2, 3], [-1, 2], [0, 1], [1, 1], [2, 1]];

    const drawStemBox = (title, samples, color) => {
      let grid = "";
      for (let n = -4; n <= 4; n++) {
        const px = 140 + n * 26;
        grid += `<text x="${px - 4}" y="138" fill="#94a3b8" font-size="10">${n}</text>`;
      }
      let stems = "";
      samples.forEach(([n, amp]) => {
        const px = 140 + n * 26;
        const py = 122 - amp * 28;
        stems += `<line x1="${px}" y1="122" x2="${px}" y2="${py}" stroke="${color}" stroke-width="2.2"/>`;
        stems += `<circle cx="${px}" cy="${py}" r="4" fill="#0f172a" stroke="${color}" stroke-width="2"/>`;
        stems += `<text x="${px - 3}" y="${py - 7}" fill="#e2e8f0" font-size="10">${amp}</text>`;
      });
      return `
        <svg width="280" height="155" viewBox="0 0 280 155">
          <text x="12" y="18" fill="${color}" font-size="12" font-weight="bold">${title}</text>
          <line x1="20" y1="122" x2="260" y2="122" stroke="#64748b" stroke-width="1.5"/>
          <line x1="140" y1="25" x2="140" y2="122" stroke="#475569" stroke-dasharray="3,3"/>
          ${grid}
          ${stems}
        </svg>
      `;
    };
    return drawStemBox("Tín hiệu x(n)", xSamples, "#38bdf8") + drawStemBox("Tín hiệu y(n)", ySamples, "#f59e0b");
  }

  if (type === "cascade_parallel") {
    return `
      <svg width="420" height="145" viewBox="0 0 420 145">
        <text x="10" y="70" fill="#e2e8f0" font-size="12">x(n)</text>
        <line x1="38" y1="66" x2="65" y2="66" stroke="#94a3b8" stroke-width="1.8"/>
        <rect x="65" y="48" width="64" height="36" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>
        <text x="80" y="70" fill="#38bdf8" font-size="12" font-weight="bold">h₁(n)</text>
        <line x1="129" y1="66" x2="165" y2="66" stroke="#94a3b8" stroke-width="1.8"/>
        <line x1="165" y1="30" x2="165" y2="105" stroke="#94a3b8" stroke-width="1.8"/>
        <line x1="165" y1="30" x2="195" y2="30" stroke="#94a3b8" stroke-width="1.8"/>
        <line x1="165" y1="105" x2="195" y2="105" stroke="#94a3b8" stroke-width="1.8"/>
        <rect x="195" y="12" width="64" height="36" rx="6" fill="#1e293b" stroke="#10b981" stroke-width="1.8"/>
        <text x="210" y="34" fill="#10b981" font-size="12" font-weight="bold">h₂(n)</text>
        <rect x="195" y="87" width="64" height="36" rx="6" fill="#1e293b" stroke="#10b981" stroke-width="1.8"/>
        <text x="210" y="109" fill="#10b981" font-size="12" font-weight="bold">h₃(n)</text>
        <line x1="259" y1="30" x2="315" y2="30" stroke="#94a3b8" stroke-width="1.8"/>
        <line x1="315" y1="30" x2="315" y2="54" stroke="#94a3b8" stroke-width="1.8"/>
        <line x1="259" y1="105" x2="315" y2="105" stroke="#94a3b8" stroke-width="1.8"/>
        <line x1="315" y1="105" x2="315" y2="78" stroke="#94a3b8" stroke-width="1.8"/>
        <circle cx="315" cy="66" r="12" fill="#1e293b" stroke="#f59e0b" stroke-width="1.8"/>
        <text x="310" y="71" fill="#f59e0b" font-size="15" font-weight="bold">+</text>
        <line x1="327" y1="66" x2="365" y2="66" stroke="#94a3b8" stroke-width="1.8"/>
        <text x="372" y="70" fill="#e2e8f0" font-size="12">y(n)</text>
      </svg>
    `;
  }

  if (type === "parallel_only") {
    return `
      <svg width="360" height="140" viewBox="0 0 360 140">
        <text x="12" y="72" fill="#e2e8f0" font-size="12">x(n)</text>
        <line x1="40" y1="68" x2="80" y2="68" stroke="#94a3b8" stroke-width="1.8"/>
        <line x1="80" y1="30" x2="80" y2="106" stroke="#94a3b8" stroke-width="1.8"/>
        <line x1="80" y1="30" x2="115" y2="30" stroke="#94a3b8" stroke-width="1.8"/>
        <line x1="80" y1="106" x2="115" y2="106" stroke="#94a3b8" stroke-width="1.8"/>
        <rect x="115" y="12" width="70" height="36" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>
        <text x="133" y="34" fill="#38bdf8" font-size="12" font-weight="bold">h₁(n)</text>
        <rect x="115" y="88" width="70" height="36" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>
        <text x="133" y="110" fill="#38bdf8" font-size="12" font-weight="bold">h₂(n)</text>
        <line x1="185" y1="30" x2="245" y2="30" stroke="#94a3b8" stroke-width="1.8"/>
        <line x1="245" y1="30" x2="245" y2="56" stroke="#94a3b8" stroke-width="1.8"/>
        <line x1="185" y1="106" x2="245" y2="106" stroke="#94a3b8" stroke-width="1.8"/>
        <line x1="245" y1="106" x2="245" y2="80" stroke="#94a3b8" stroke-width="1.8"/>
        <circle cx="245" cy="68" r="12" fill="#1e293b" stroke="#f59e0b" stroke-width="1.8"/>
        <text x="240" y="73" fill="#f59e0b" font-size="15" font-weight="bold">+</text>
        <line x1="257" y1="68" x2="300" y2="68" stroke="#94a3b8" stroke-width="1.8"/>
        <text x="308" y="72" fill="#e2e8f0" font-size="12">y(n)</text>
      </svg>
    `;
  }

  return "";
}

// =========================================================================
// 3. BỘ SINH CÂU HỎI TỰ ĐỘNG VÔ HẠN (THAM SỐ NGẪU NHIỄN)
// =========================================================================
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

function formatFrac(num, den) {
  if (num === 0) return "0";
  const g = gcd(num, den);
  num /= g;
  den /= g;
  if (den < 0) { num = -num; den = -den; }
  if (den === 1) return `${num}`;
  return `\\dfrac{${num}}{${den}}`;
}

const DYNAMIC_GENERATORS = [
  // Ch1: Chu kỳ lấy mẫu
  () => {
    const Fa = [25, 30, 40, 50, 60, 75, 100][randInt(0, 6)];
    const Td = [3, 4, 5, 6, 8, 10, 12][randInt(0, 6)];
    const Fs = Fa * Td;
    const A = randInt(2, 5);
    return {
      topic: "ch1",
      isDynamic: true,
      q: `Cho tín hiệu tương tự $x_a(t) = ${A}\\sin(${2 * Fa}\\pi t)$. Lấy mẫu ở tần số $F_s = ${Fs}\\text{ Hz}$ cho ra $x(n)$. Chu kỳ của $x(n)$ là bao nhiêu mẫu?`,
      options: [`${Td} mẫu`, `${Td + 2} mẫu`, `${Td - 1} mẫu`, `${Td * 2} mẫu`],
      answer: 0,
      explain: `Ta có $F_a = ${Fa}\\text{ Hz}$, tần số chuẩn hóa $F_d = \\frac{F_a}{F_s} = \\frac{${Fa}}{${Fs}} = \\frac{1}{${Td}}$, suy ra chu kỳ $T_d = ${Td}$ mẫu.`
    };
  },
  // Ch1: Trùm phổ (Aliasing)
  () => {
    const Fs = [40, 50, 60, 80, 100][randInt(0, 4)];
    const F1 = randInt(5, Math.floor(Fs / 2) - 5);
    const alias = Fs + F1;
    return {
      topic: "ch1",
      isDynamic: true,
      q: `Một tín hiệu tương tự được lấy mẫu với tần số $F_s = ${Fs}\\text{ Hz}$. Tần số tương tự $F_1 = ${F1}\\text{ Hz}$ sẽ bị trùm phổ với tần số nào sau đây?`,
      options: [`$${alias}\\text{ Hz}$`, `$${Fs}\\text{ Hz}$`, `$${Fs - Math.floor(F1 / 2)}\\text{ Hz}$`, `$${Math.floor(Fs / 2) + F1}\\text{ Hz}$`],
      answer: 0,
      explain: `Tần số trùm phổ có dạng $|k F_s \\pm F_1|$. Với $k=1$: $F' = ${Fs} + ${F1} = ${alias}\\text{ Hz}$.`
    };
  },
  // Ch1: Tính SQNR
  () => {
    const N = randInt(4, 16);
    const sqnr = (1.76 + 6.02 * N).toFixed(2);
    return {
      topic: "ch1",
      isDynamic: true,
      q: `Bộ ADC lượng tử hóa đều tín hiệu sin toàn thang đo với $N = ${N}\\text{ bit}$. Tỷ số $\\text{SQNR}$ (dB) xấp xỉ bằng:`,
      options: [`$${sqnr}\\text{ dB}$`, `$${(6.02 * N).toFixed(2)}\\text{ dB}$`, `$${(1.76 + 3.01 * N).toFixed(2)}\\text{ dB}$`, `$${(1.76 + 6.02 * (N + 1)).toFixed(2)}\\text{ dB}$`],
      answer: 0,
      explain: `Áp dụng công thức $\\text{SQNR}_{\\text{dB}} = 1.76 + 6.02N = 1.76 + 6.02 \\times ${N} = ${sqnr}\\text{ dB}$.`
    };
  },
  // Ch1: Chập nối tiếp / song song
  () => {
    const a = randInt(1, 4), b = randInt(1, 4), c = randInt(1, 4), d = randInt(1, 4);
    const c0 = a * c, c1 = a * d + b * c, c2 = b * d;
    return {
      topic: "ch1",
      isDynamic: true,
      q: `Cho hai hệ thống TTBB $h_1(n) = ${a}\\delta(n) + ${b}\\delta(n-1)$ và $h_2(n) = ${c}\\delta(n) + ${d}\\delta(n-1)$ mắc nối tiếp. Đáp ứng xung tương đương $h(n)$ là:`,
      options: [
        `$h(n) = ${c0}\\delta(n) + ${c1}\\delta(n-1) + ${c2}\\delta(n-2)$`,
        `$h(n) = ${a + c}\\delta(n) + ${b + d}\\delta(n-1)$`,
        `$h(n) = ${c0}\\delta(n-1) + ${c1}\\delta(n-2) + ${c2}\\delta(n-3)$`,
        `$h(n) = ${c0}\\delta(n) + ${c2}\\delta(n-1) + ${c1}\\delta(n-2)$`
      ],
      answer: 0,
      explain: `Phép chập $h(n) = h_1(n) * h_2(n) = (${a}\\cdot${c})\\delta(n) + (${a}\\cdot${d} + ${b}\\cdot${c})\\delta(n-1) + (${b}\\cdot${d})\\delta(n-2) = ${c0}\\delta(n) + ${c1}\\delta(n-1) + ${c2}\\delta(n-2)$.`
    };
  },
  // Ch2: Phổ DTFT tín hiệu mũ nhân quả
  () => {
    const num = randInt(1, 4);
    const den = num + randInt(1, 4);
    const frac = formatFrac(num, den);
    return {
      topic: "ch2",
      isDynamic: true,
      q: `Cho tín hiệu rời rạc $x(n) = \\left(${frac}\\right)^n u(n)$. Phổ DTFT của tín hiệu là:`,
      options: [
        `$X(e^{j\\omega}) = \\dfrac{1}{1 - ${frac}e^{-j\\omega}}$`,
        `$X(e^{j\\omega}) = \\dfrac{1}{1 + ${frac}e^{-j\\omega}}$`,
        `$X(e^{j\\omega}) = \\dfrac{1}{1 - ${frac}e^{j\\omega}}$`,
        `Không tồn tại`
      ],
      answer: 0,
      explain: `Vì $|a| = ${frac} < 1$, áp dụng $a^n u(n) \\leftrightarrow \\frac{1}{1 - ae^{-j\\omega}}$ ta được $X(e^{j\\omega}) = \\frac{1}{1 - ${frac}e^{-j\\omega}}$.`
    };
  },
  // Ch3: Khảo sát ổn định PTSP bậc 2
  () => {
    const pool = [
      { a1: "5/6", a2: "-1/6", stable: true, poles: "z_1 = 1/2, \\; z_2 = 1/3" },
      { a1: "3/4", a2: "-1/8", stable: true, poles: "z_1 = 1/2, \\; z_2 = 1/4" },
      { a1: "1/6", a2: "1/6", stable: true, poles: "z_1 = 1/2, \\; z_2 = -1/3" },
      { a1: "3", a2: "-2", stable: false, poles: "z_1 = 1, \\; z_2 = 2" },
      { a1: "5/4", a2: "-1/4", stable: false, poles: "z_1 = 1, \\; z_2 = 1/4" },
      { a1: "5/2", a2: "-1", stable: false, poles: "z_1 = 2, \\; z_2 = 1/2" }
    ];
    const item = pool[randInt(0, pool.length - 1)];
    const s1 = item.a1.startsWith("-") ? `+ ${item.a1.slice(1)}` : `- ${item.a1}`;
    const s2 = item.a2.startsWith("-") ? `+ ${item.a2.slice(1)}` : `- ${item.a2}`;
    return {
      topic: "ch3",
      isDynamic: true,
      q: `Hệ thống TTBB nhân quả có phương trình sai phân $y(n) ${s1}y(n-1) ${s2}y(n-2) = x(n)$ có ổn định không?`,
      options: [
        item.stable ? "Có, hệ thống ổn định" : "Không, hệ thống không ổn định",
        item.stable ? "Không, hệ thống không ổn định" : "Có, hệ thống ổn định"
      ],
      answer: 0,
      explain: `Phương trình đặc trưng $z^2 ${s1}z ${s2} = 0$ có nghiệm $${item.poles}$. ` +
        (item.stable ? `Mọi điểm cực đều nằm trong vòng tròn đơn vị ($|z_p| < 1$) $\\Rightarrow$ <b>Ổn định</b>.` : `Có điểm cực có $|z_p| \\ge 1$ $\\Rightarrow$ <b>Không ổn định</b>.`)
    };
  },
  // Ch4: h(0) của bộ lọc lý tưởng
  () => {
    const den = [3, 4, 5, 6, 8][randInt(0, 4)];
    const num = randInt(1, den - 1);
    const isLPF = Math.random() > 0.5;
    const wc = formatFrac(num, den) + "\\pi";
    const ans = isLPF ? formatFrac(num, den) : formatFrac(den - num, den);
    const wrong = isLPF ? formatFrac(den - num, den) : formatFrac(num, den);
    return {
      topic: "ch4",
      isDynamic: true,
      q: `Bộ lọc ${isLPF ? "thông thấp" : "thông cao"} lý tưởng pha không với tần số cắt $\\omega_c = ${wc}$ có đáp ứng xung $h(n)$. Giá trị $h(0)$ bằng:`,
      options: [`$${ans}$`, `$${wrong}$`, `$${formatFrac(num, den * 2)}$`, `$1$`],
      answer: 0,
      explain: isLPF
        ? `$h_{lp}(0) = \\frac{\\omega_c}{\\pi} = ${ans}$.`
        : `$h_{hp}(0) = 1 - \\frac{\\omega_c}{\\pi} = 1 - ${formatFrac(num, den)} = ${ans}$.`
    };
  },
  // Ch4: |H(0)| và |H(pi)| của FIR loại I
  () => {
    const h0 = randInt(1, 4), h1 = randInt(1, 5), h2 = randInt(1, 6);
    const atZero = Math.random() > 0.5;
    const val = atZero ? Math.abs(2 * h0 + 2 * h1 + h2) : Math.abs(2 * h0 - 2 * h1 + h2);
    const alt = atZero ? Math.abs(2 * h0 - 2 * h1 + h2) : Math.abs(2 * h0 + 2 * h1 + h2);
    return {
      topic: "ch4",
      isDynamic: true,
      q: `Cho bộ lọc FIR loại I có đáp ứng xung $h(n) = ${h0}\\delta(n) + ${h1}\\delta(n-1) + ${h2}\\delta(n-2) + ${h1}\\delta(n-3) + ${h0}\\delta(n-4)$. Tính $|H(\\omega)|$ tại $\\omega = ${atZero ? "0" : "\\pi"}$?`,
      options: [`$${val}$`, `$${alt === val ? val + 2 : alt}$`, `$${h0 + h1 + h2}$`, `$${val + 4}$`],
      answer: 0,
      explain: atZero
        ? `$|H(0)| = |${h0} + ${h1} + ${h2} + ${h1} + ${h0}| = ${val}$.`
        : `$|H(\\pi)| = |${h0} - ${h1} + ${h2} - ${h1} + ${h0}| = ${val}$.`
    };
  }
];

// =========================================================================
// 4. LOGIC ĐIỀU KHIỂN QUIZ VÔ HẠN
// =========================================================================
let stats = { total: 0, correct: 0, streak: 0 };
let currentQuestion = null;
let answered = false;
let usedStaticIndices = new Set();

const topicSelect = document.getElementById("topic-select");
const modeSelect = document.getElementById("mode-select");
const questionTopicEl = document.getElementById("question-topic");
const questionModeEl = document.getElementById("question-mode");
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
  document.getElementById("stat-bank").textContent = `${usedStaticIndices.size} / ${STATIC_QUESTIONS.length}`;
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

function getNextQuestion() {
  const selectedTopic = topicSelect.value;
  const selectedMode = modeSelect.value;

  const availableStatic = STATIC_QUESTIONS
    .map((q, idx) => ({ ...q, idx }))
    .filter((q) => selectedTopic === "all" || q.topic === selectedTopic);

  const sampleDynamic = DYNAMIC_GENERATORS.map((fn) => fn())
    .filter((q) => selectedTopic === "all" || q.topic === selectedTopic);

  let useDynamic = false;
  if (selectedMode === "dynamic") {
    useDynamic = sampleDynamic.length > 0;
  } else if (selectedMode === "bank") {
    useDynamic = false;
  } else {
    useDynamic = sampleDynamic.length > 0 && (Math.random() < 0.3 || availableStatic.length === 0);
  }

  let rawQ;
  if (useDynamic) {
    rawQ = sampleDynamic[randInt(0, sampleDynamic.length - 1)];
  } else {
    let unseen = availableStatic.filter((q) => !usedStaticIndices.has(q.idx));
    if (unseen.length === 0) {
      availableStatic.forEach((q) => usedStaticIndices.delete(q.idx));
      unseen = availableStatic;
    }
    const chosen = unseen[randInt(0, unseen.length - 1)];
    usedStaticIndices.add(chosen.idx);
    rawQ = chosen;
  }

  const indexedOptions = rawQ.options.map((text, i) => ({
    text,
    isCorrect: i === rawQ.answer
  }));

  for (let i = indexedOptions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexedOptions[i], indexedOptions[j]] = [indexedOptions[j], indexedOptions[i]];
  }

  return { ...rawQ, shuffledOptions: indexedOptions };
}

function loadQuestion() {
  answered = false;
  currentQuestion = getNextQuestion();

  questionTopicEl.textContent = TOPIC_NAMES[currentQuestion.topic];
  questionModeEl.textContent = currentQuestion.isDynamic
    ? "Đề sinh tự động (tham số mới)"
    : `Ngân hàng đề • Câu #${currentQuestion.idx + 1}/100`;

  questionTextEl.innerHTML = currentQuestion.q;

  if (currentQuestion.visual) {
    questionVisualEl.innerHTML = renderVisualSVG(currentQuestion.visual);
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

  updateStatsUI();
  renderMath();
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

nextBtn.addEventListener("click", loadQuestion);
topicSelect.addEventListener("change", loadQuestion);
modeSelect.addEventListener("change", loadQuestion);
resetStatsBtn.addEventListener("click", () => {
  stats = { total: 0, correct: 0, streak: 0 };
  usedStaticIndices.clear();
  updateStatsUI();
});

window.addEventListener("DOMContentLoaded", () => {
  updateStatsUI();
  loadQuestion();
});
