/* ================================================================
   TỆP script.js - ĐIỀU KHIỂN LOGIC GAME BÀI TẬP 23a
   Các lệnh quan trọng đều được giải thích bằng tiếng Việt.
   ================================================================ */

'use strict'; // Bật chế độ JavaScript nghiêm ngặt để dễ phát hiện lỗi lập trình.

// Lấy các phần tử HTML theo id để JavaScript có thể đọc và thay đổi chúng.
const arena = document.getElementById('arena'); // Khu vực chơi 600 x 400 pixel.
const target = document.getElementById('target'); // Hình tròn mục tiêu để bấm.
const scoreDisplay = document.getElementById('score'); // Vị trí hiển thị điểm.
const timeDisplay = document.getElementById('time'); // Vị trí hiển thị thời gian còn lại.
const durationInput = document.getElementById('durationInput'); // Ô nhập thời gian tùy chọn.
const startButton = document.getElementById('startBtn'); // Nút bắt đầu hoặc chơi lại.
const changeBgButton = document.getElementById('changeBgBtn'); // Nút đổi màu nền sân chơi.
const playerButton = document.getElementById('playerBtn'); // Nút hiển thị thông tin người chơi.
const playerInfo = document.getElementById('playerInfo'); // Khung hiển thị mã sinh viên.
const statusDisplay = document.getElementById('status'); // Dòng thông báo trạng thái.
const arenaMessage = document.getElementById('arenaMessage'); // Lời nhắc ở giữa sân.
const resultBox = document.getElementById('result'); // Khung kết quả sau khi hết giờ.
const finalScore = document.getElementById('finalScore'); // Vị trí hiển thị tổng điểm cuối cùng.

// Khai báo thông tin sinh viên theo dữ liệu của bài tập.
const STUDENT_NAME = 'Huỳnh Thanh Đức'; // Họ tên sinh viên.
const STUDENT_ID = '241A010770'; // Mã số sinh viên.

// Khai báo kích thước sân và mục tiêu để tính tọa độ không bị vượt biên.
const ARENA_WIDTH = 600; // Chiều rộng sân theo yêu cầu đề bài.
const ARENA_HEIGHT = 400; // Chiều cao sân theo yêu cầu đề bài.
const TARGET_SIZE = 28; // Chiều rộng và chiều cao của mục tiêu hình tròn.
const MIN_DURATION = 5; // Thời gian chơi nhỏ nhất được cho phép (giây).
const MAX_DURATION = 300; // Thời gian chơi lớn nhất được cho phép (giây).

// Danh sách màu nền có thể được chọn ngẫu nhiên.
const backgroundThemes = [
  { name: 'xanh biển', color: '#dbeafe', grid: 'rgba(255,255,255,.48)' },
  { name: 'xanh mint', color: '#d1fae5', grid: 'rgba(255,255,255,.55)' },
  { name: 'hồng phấn', color: '#fce7f3', grid: 'rgba(255,255,255,.60)' },
  { name: 'tím lavender', color: '#ede9fe', grid: 'rgba(255,255,255,.58)' },
  { name: 'vàng kem', color: '#fef3c7', grid: 'rgba(255,255,255,.62)' },
  { name: 'xanh ngọc nhạt', color: '#ccfbf1', grid: 'rgba(255,255,255,.58)' },
  { name: 'cam đào', color: '#ffedd5', grid: 'rgba(255,255,255,.60)' }
];

// Các biến lưu trạng thái của trò chơi.
let score = 0; // Tổng điểm hiện tại của người chơi.
let timeLeft = 30; // Số giây còn lại, mặc định là 30 giây như Bài 23.
let isPlaying = false; // Cho biết trò chơi đang chạy hay không.
let countdownTimer = null; // Biến lưu bộ hẹn giờ đếm ngược.
let moveTimer = null; // Biến lưu bộ hẹn giờ tự di chuyển mục tiêu.
let endTime = 0; // Thời điểm kết thúc tính theo mili giây của máy tính.
let currentThemeIndex = 0; // Ghi nhớ màu nền hiện tại để tránh chọn trùng liên tiếp.

// Tạo một số nguyên ngẫu nhiên từ min đến max, bao gồm cả hai đầu mút.
function randomInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Đặt mục tiêu vào vị trí ngẫu nhiên và bảo đảm nằm trọn trong sân.
function moveTarget() {
  if (!isPlaying) return; // Nếu game không chạy thì không được di chuyển mục tiêu.

  const radius = TARGET_SIZE / 2; // Tính bán kính để chừa mép sân.
  const left = randomInteger(radius, ARENA_WIDTH - radius); // Chọn tọa độ ngang ngẫu nhiên.
  const top = randomInteger(radius, ARENA_HEIGHT - radius); // Chọn tọa độ dọc ngẫu nhiên.

  target.style.left = `${left}px`; // Gán tọa độ ngang cho mục tiêu bằng CSS.
  target.style.top = `${top}px`; // Gán tọa độ dọc cho mục tiêu bằng CSS.
}

// Xóa hai bộ hẹn giờ để tránh nhiều đồng hồ chạy chồng lên nhau.
function clearGameTimers() {
  if (countdownTimer !== null) clearInterval(countdownTimer); // Dừng bộ đếm ngược nếu đang tồn tại.
  if (moveTimer !== null) clearInterval(moveTimer); // Dừng bộ tự di chuyển nếu đang tồn tại.
  countdownTimer = null; // Đặt lại biến đếm ngược về rỗng.
  moveTimer = null; // Đặt lại biến di chuyển về rỗng.
}

// Đổi nền sân chơi sang một màu được chọn ngẫu nhiên trong danh sách.
function changeArenaBackground() {
  let nextIndex = randomInteger(0, backgroundThemes.length - 1); // Chọn chỉ số màu ngẫu nhiên.

  // Lặp lại nếu vô tình chọn đúng màu hiện tại và có từ hai màu trở lên.
  while (backgroundThemes.length > 1 && nextIndex === currentThemeIndex) {
    nextIndex = randomInteger(0, backgroundThemes.length - 1); // Chọn lại màu khác.
  }

  currentThemeIndex = nextIndex; // Lưu chỉ số màu mới đang sử dụng.
  const selectedTheme = backgroundThemes[currentThemeIndex]; // Lấy thông tin màu từ danh sách.

  arena.style.setProperty('--arena-background', selectedTheme.color); // Đổi màu nền sân bằng biến CSS.
  arena.style.setProperty('--arena-grid', selectedTheme.grid); // Đổi màu các đường kẻ trang trí.
  statusDisplay.textContent = `Đã đổi nền sang màu ${selectedTheme.name}.`; // Báo cho người chơi biết màu mới.
}

// Hiển thị hoặc ẩn họ tên và mã sinh viên khi bấm nút Người chơi.
function togglePlayerInfo() {
  const isHidden = playerInfo.hidden; // Kiểm tra khung thông tin hiện đang ẩn hay hiện.
  playerInfo.hidden = !isHidden; // Đảo trạng thái ẩn/hiện của khung thông tin.
  playerButton.setAttribute('aria-expanded', String(isHidden)); // Cập nhật trạng thái mở rộng để hỗ trợ trình đọc màn hình.
  playerButton.textContent = isHidden ? '👤 Ẩn thông tin' : '👤 Người chơi'; // Đổi nội dung nút tương ứng.

  if (isHidden) {
    playerInfo.innerHTML = `Mã sinh viên: <strong>${STUDENT_ID}</strong> · ${STUDENT_NAME}`; // Điền mã và họ tên sinh viên.
  }
}

// Đọc và kiểm tra thời lượng người chơi đã nhập.
function getSelectedDuration() {
  const enteredValue = Number(durationInput.value); // Chuyển nội dung ô nhập thành số.

  if (!Number.isInteger(enteredValue) || enteredValue < MIN_DURATION || enteredValue > MAX_DURATION) {
    durationInput.setAttribute('aria-invalid', 'true'); // Đánh dấu ô nhập không hợp lệ.
    statusDisplay.textContent = `Vui lòng nhập số nguyên từ ${MIN_DURATION} đến ${MAX_DURATION} giây.`; // Báo lỗi cho người dùng.
    durationInput.focus(); // Đưa con trỏ trở lại ô nhập để người dùng sửa.
    return null; // Trả về null để không bắt đầu trò chơi.
  }

  durationInput.removeAttribute('aria-invalid'); // Xóa trạng thái lỗi nếu dữ liệu hợp lệ.
  return enteredValue; // Trả về thời gian hợp lệ.
}

// Cập nhật thời gian dựa trên thời điểm thực, tránh sai lệch do bộ hẹn giờ.
function updateCountdown() {
  const remainingMilliseconds = Math.max(0, endTime - Date.now()); // Tính số mili giây còn lại, không cho số âm.
  timeLeft = Math.ceil(remainingMilliseconds / 1000); // Đổi mili giây thành giây và làm tròn lên.
  timeDisplay.textContent = String(timeLeft); // Hiển thị thời gian còn lại trên trang.

  if (remainingMilliseconds <= 0) {
    finishGame(); // Khi hết thời gian thì kết thúc trò chơi.
  }
}

// Bắt đầu một lượt chơi mới với thời lượng do người chơi chọn.
function startGame() {
  const selectedDuration = getSelectedDuration(); // Đọc và kiểm tra thời gian tùy chọn.
  if (selectedDuration === null) return; // Dừng nếu thời gian nhập không hợp lệ.

  clearGameTimers(); // Xóa bộ hẹn giờ cũ trước khi mở lượt mới.
  score = 0; // Đặt điểm về 0.
  timeLeft = selectedDuration; // Gán số giây do người chơi chọn.
  endTime = Date.now() + selectedDuration * 1000; // Tính chính xác thời điểm kết thúc.
  isPlaying = true; // Chuyển trạng thái thành đang chơi.

  scoreDisplay.textContent = '0'; // Cập nhật điểm trên màn hình.
  timeDisplay.textContent = String(timeLeft); // Hiển thị thời lượng mới.
  finalScore.textContent = '0'; // Xóa điểm tổng kết của lượt trước.
  resultBox.hidden = true; // Ẩn bảng kết quả cũ.
  arenaMessage.hidden = true; // Ẩn thông báo giữa sân.
  target.style.display = 'block'; // Hiện mục tiêu khi bắt đầu chơi.
  target.disabled = false; // Cho phép bấm vào mục tiêu.
  startButton.disabled = true; // Không cho bắt đầu thêm lượt khi đang chơi.
  startButton.textContent = 'Đang chơi…'; // Đổi chữ nút để báo trạng thái.
  durationInput.disabled = true; // Khóa ô thời gian trong lúc chơi.
  statusDisplay.textContent = `Trò chơi bắt đầu! Bạn có ${selectedDuration} giây.`; // Thông báo thời gian của lượt chơi.

  moveTarget(); // Xuất hiện mục tiêu ở vị trí ngẫu nhiên ngay lập tức.
  moveTimer = setInterval(moveTarget, 1000); // Tự đổi vị trí mục tiêu sau mỗi 1 giây.
  countdownTimer = setInterval(updateCountdown, 100); // Cập nhật đồng hồ thường xuyên để hiển thị chính xác.
}

// Kết thúc trò chơi, khóa mục tiêu và hiển thị tổng số điểm.
function finishGame() {
  if (!isPlaying) return; // Không kết thúc lặp lại nếu game đã dừng.

  isPlaying = false; // Đổi trạng thái để mọi lần bấm mục tiêu sau đó không có tác dụng.
  timeLeft = 0; // Đặt thời gian còn lại bằng 0.
  timeDisplay.textContent = '0'; // Hiển thị đồng hồ về 0.
  clearGameTimers(); // Dừng toàn bộ bộ hẹn giờ của trò chơi.
  target.style.display = 'none'; // Ẩn mục tiêu khỏi sân chơi.
  target.disabled = true; // Khóa không cho bấm mục tiêu.
  startButton.disabled = false; // Cho phép người chơi bắt đầu một lượt mới.
  startButton.textContent = '↻ Chơi lại'; // Đổi nhãn nút thành Chơi lại.
  durationInput.disabled = false; // Cho phép chọn thời gian cho lượt tiếp theo.
  finalScore.textContent = String(score); // Đưa tổng điểm vào bảng kết quả.
  resultBox.hidden = false; // Hiện bảng kết quả sau khi hết giờ.
  arenaMessage.hidden = false; // Hiện thông báo kết thúc trong sân.
  arenaMessage.innerHTML = '<span class="message-icon" aria-hidden="true">⏱️</span><strong>Đã hết thời gian!</strong><span>Nhấn “Chơi lại” để thử lần nữa.</span>'; // Thay lời nhắc giữa sân.
  statusDisplay.textContent = `Kết thúc! ${STUDENT_NAME} (${STUDENT_ID}) đạt ${score} điểm.`; // Hiển thị kết quả dạng thông báo.
}

// Xử lý sự kiện click chuột vào mục tiêu.
target.addEventListener('click', function () {
  if (!isPlaying) return; // Bỏ qua click nếu trò chơi không còn chạy.

  score += 1; // Cộng một điểm sau mỗi lần bấm trúng.
  scoreDisplay.textContent = String(score); // Cập nhật điểm mới lên màn hình.
  moveTarget(); // Di chuyển mục tiêu ngay sau khi người chơi bấm trúng.
});

// Gắn sự kiện click vào nút Bắt đầu/Chơi lại.
startButton.addEventListener('click', startGame); // Mỗi lần bấm sẽ gọi hàm bắt đầu trò chơi.

// Gắn sự kiện click vào nút đổi màu nền.
changeBgButton.addEventListener('click', changeArenaBackground); // Mỗi lần bấm sẽ chọn một màu ngẫu nhiên.

// Gắn sự kiện click vào nút Người chơi.
playerButton.addEventListener('click', togglePlayerInfo); // Mỗi lần bấm sẽ hiện hoặc ẩn mã sinh viên.

// Xóa bộ hẹn giờ khi người dùng rời khỏi hoặc tải lại trang.
window.addEventListener('pagehide', clearGameTimers); // Tránh bộ đếm còn chạy khi trang không còn hiển thị.
