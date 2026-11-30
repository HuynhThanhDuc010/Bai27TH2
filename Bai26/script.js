/* ================================================================
   TỆP script.js - ĐIỀU KHIỂN GAME BÀI TẬP 26
   Phát triển từ source Bài tập 23a, giữ cách viết hàm và sự kiện cơ bản.
   ================================================================ */

'use strict';

// Lấy các phần tử HTML cần dùng trong trò chơi.
const arena = document.getElementById('arena');
const target = document.getElementById('target');
const scoreDisplay = document.getElementById('score');
const timeDisplay = document.getElementById('time');
const levelNameDisplay = document.getElementById('levelName');
const levelSpeedDisplay = document.getElementById('levelSpeed');
const levelProgressTitle = document.getElementById('levelProgressTitle');
const levelProgressText = document.getElementById('levelProgressText');
const levelProgressBar = document.getElementById('levelProgressBar');
const levelProgressFill = document.getElementById('levelProgressFill');
const levelNote = document.getElementById('levelNote');
const durationInput = document.getElementById('durationInput');
const playerNameInput = document.getElementById('playerNameInput');
const startButton = document.getElementById('startBtn');
const changeBgButton = document.getElementById('changeBgBtn');
const playerButton = document.getElementById('playerBtn');
const playerInfo = document.getElementById('playerInfo');
const statusDisplay = document.getElementById('status');
const arenaMessage = document.getElementById('arenaMessage');
const resultBox = document.getElementById('result');
const finalScore = document.getElementById('finalScore');
const finalDetail = document.getElementById('finalDetail');
const leaderboardBody = document.getElementById('leaderboardBody');

// Thông tin sinh viên lấy từ source Bài tập 23a.
const STUDENT_NAME = 'Huỳnh Thanh Đức';
const STUDENT_ID = '241A010770';

// Giới hạn thời gian và quy ước điểm tối đa của mỗi Level.
const MIN_DURATION = 5;
const MAX_DURATION = 300;
const LEVEL_MAX_SCORE = 15;
const LEVEL_ADVANCE_SCORE = Math.floor(LEVEL_MAX_SCORE * 2 / 3) + 1; // 11 điểm: lớn hơn 2/3 của 15.
const LEADERBOARD_KEY = 'bt26_top5_241A010770';

// Mỗi Level có thời gian tự di chuyển khác nhau: càng về sau càng nhanh.
const LEVELS = [
  { name: 'Level 1', speed: 'chậm', moveInterval: 1400 },
  { name: 'Level 2', speed: 'trung bình', moveInterval: 900 },
  { name: 'Level 3', speed: 'nhanh', moveInterval: 520 }
];

// Danh sách màu nền ngẫu nhiên cho sân chơi.
const backgroundThemes = [
  { name: 'xanh biển', color: '#dbeafe', grid: 'rgba(255,255,255,.48)' },
  { name: 'xanh mint', color: '#d1fae5', grid: 'rgba(255,255,255,.55)' },
  { name: 'hồng phấn', color: '#fce7f3', grid: 'rgba(255,255,255,.60)' },
  { name: 'tím lavender', color: '#ede9fe', grid: 'rgba(255,255,255,.58)' },
  { name: 'vàng kem', color: '#fef3c7', grid: 'rgba(255,255,255,.62)' },
  { name: 'xanh ngọc nhạt', color: '#ccfbf1', grid: 'rgba(255,255,255,.58)' },
  { name: 'cam đào', color: '#ffedd5', grid: 'rgba(255,255,255,.60)' }
];

// Các biến trạng thái của trò chơi.
let score = 0;               // Tổng điểm của toàn bộ lượt chơi.
let levelScore = 0;          // Số điểm đạt được trong Level hiện tại.
let levelIndex = 0;          // Chỉ số Level: 0, 1 hoặc 2.
let highestLevel = 1;        // Level cao nhất người chơi đã đạt.
let timeLeft = 30;
let isPlaying = false;
let finalLevelMilestoneReached = false;
let currentPlayerName = STUDENT_NAME;
let countdownTimer = null;
let moveTimer = null;
let endTime = 0;
let currentThemeIndex = 0;
let leaderboard = loadLeaderboard();

// Tạo số nguyên ngẫu nhiên trong khoảng min đến max.
function randomInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Di chuyển mục tiêu đến vị trí ngẫu nhiên, không vượt khỏi sân.
function moveTarget() {
  if (!isPlaying) return;

  const radius = 16;
  const availableWidth = Math.max(radius * 2, arena.clientWidth - radius * 2);
  const availableHeight = Math.max(radius * 2, arena.clientHeight - radius * 2);
  const left = randomInteger(radius, availableWidth - radius);
  const top = randomInteger(radius, availableHeight - radius);

  target.style.left = `${left}px`;
  target.style.top = `${top}px`;
}

// Dừng các bộ hẹn giờ để tránh nhiều bộ đếm chạy chồng lên nhau.
function clearGameTimers() {
  if (countdownTimer !== null) clearInterval(countdownTimer);
  if (moveTimer !== null) clearInterval(moveTimer);
  countdownTimer = null;
  moveTimer = null;
}

// Bắt đầu lại bộ hẹn giờ di chuyển theo tốc độ Level hiện tại.
function startMoveTimer() {
  if (moveTimer !== null) clearInterval(moveTimer);
  moveTimer = setInterval(moveTarget, LEVELS[levelIndex].moveInterval);
}

// Đổi màu nền sân chơi và tránh lặp lại đúng màu liền trước.
function changeArenaBackground() {
  if (isPlaying) return;

  let nextIndex = randomInteger(0, backgroundThemes.length - 1);
  while (backgroundThemes.length > 1 && nextIndex === currentThemeIndex) {
    nextIndex = randomInteger(0, backgroundThemes.length - 1);
  }

  currentThemeIndex = nextIndex;
  const selectedTheme = backgroundThemes[currentThemeIndex];
  arena.style.setProperty('--arena-background', selectedTheme.color);
  arena.style.setProperty('--arena-grid', selectedTheme.grid);
  statusDisplay.textContent = `Đã đổi nền sang màu ${selectedTheme.name}.`;
}

// Hiện hoặc ẩn thông tin người chơi.
function togglePlayerInfo() {
  if (isPlaying) return;

  const isHidden = playerInfo.hidden;
  playerInfo.hidden = !isHidden;
  playerButton.setAttribute('aria-expanded', String(isHidden));
  playerButton.textContent = isHidden ? '👤 Ẩn thông tin' : '👤 Người chơi';

  if (isHidden) {
    playerInfo.textContent = `Mã sinh viên: ${STUDENT_ID} · ${STUDENT_NAME}`;
  }
}

// Kiểm tra thời gian được chọn có hợp lệ hay không.
function getSelectedDuration() {
  const enteredValue = Number(durationInput.value);

  if (!Number.isInteger(enteredValue) || enteredValue < MIN_DURATION || enteredValue > MAX_DURATION) {
    durationInput.setAttribute('aria-invalid', 'true');
    statusDisplay.textContent = `Vui lòng nhập số nguyên từ ${MIN_DURATION} đến ${MAX_DURATION} giây.`;
    durationInput.focus();
    return null;
  }

  durationInput.removeAttribute('aria-invalid');
  return enteredValue;
}

// Đọc tên người chơi; nếu để trống thì dùng họ tên sinh viên.
function getPlayerName() {
  const enteredName = playerNameInput.value.trim().replace(/[\r\n]+/g, ' ').slice(0, 24);
  return enteredName || STUDENT_NAME;
}

// Cập nhật tên Level, tốc độ và thanh tiến độ.
function updateLevelDisplay() {
  const currentLevel = LEVELS[levelIndex];
  const visibleLevelScore = Math.min(levelScore, LEVEL_MAX_SCORE);
  const progressPercent = (visibleLevelScore / LEVEL_MAX_SCORE) * 100;

  levelNameDisplay.textContent = currentLevel.name;
  levelSpeedDisplay.textContent = `Tốc độ ${currentLevel.speed}`;
  levelProgressTitle.textContent = `Tiến độ ${currentLevel.name}`;
  levelProgressText.textContent = `${visibleLevelScore}/${LEVEL_MAX_SCORE} điểm`;
  levelProgressFill.style.width = `${progressPercent}%`;
  levelProgressBar.setAttribute('aria-valuenow', String(visibleLevelScore));

  if (levelIndex < 2) {
    levelNote.textContent = `Đạt ${LEVEL_ADVANCE_SCORE}/${LEVEL_MAX_SCORE} điểm (hơn 2/3) để chuyển sang ${LEVELS[levelIndex + 1].name}.`;
  } else if (finalLevelMilestoneReached) {
    levelNote.textContent = 'Bạn đã vượt mốc hơn 2/3 của Level 3. Các lần bấm tiếp theo được cộng điểm thưởng đến khi hết giờ.';
  } else {
    levelNote.textContent = `Đạt ${LEVEL_ADVANCE_SCORE}/${LEVEL_MAX_SCORE} điểm (hơn 2/3) để hoàn thành mục tiêu Level 3.`;
  }
}

// Cập nhật đồng hồ dựa trên thời gian thực của máy tính.
function updateCountdown() {
  if (!isPlaying) return;

  const remainingMilliseconds = Math.max(0, endTime - Date.now());
  timeLeft = Math.ceil(remainingMilliseconds / 1000);
  timeDisplay.textContent = String(timeLeft);

  if (remainingMilliseconds <= 0) {
    finishGame();
  }
}

// Bắt đầu một lượt chơi mới.
function startGame() {
  const selectedDuration = getSelectedDuration();
  if (selectedDuration === null) return;

  clearGameTimers();
  score = 0;
  levelScore = 0;
  levelIndex = 0;
  highestLevel = 1;
  timeLeft = selectedDuration;
  endTime = Date.now() + selectedDuration * 1000;
  isPlaying = true;
  finalLevelMilestoneReached = false;
  currentPlayerName = getPlayerName();

  scoreDisplay.textContent = '0';
  timeDisplay.textContent = String(timeLeft);
  finalScore.textContent = '0';
  finalDetail.textContent = '';
  resultBox.hidden = true;
  arenaMessage.hidden = true;
  target.style.display = 'block';
  target.disabled = false;
  startButton.disabled = true;
  startButton.textContent = 'Đang chơi…';
  durationInput.disabled = true;
  playerNameInput.disabled = true;
  changeBgButton.disabled = true;
  playerButton.disabled = true;
  statusDisplay.textContent = `Bắt đầu! ${currentPlayerName}, hãy chinh phục 3 Levels trong ${selectedDuration} giây.`;

  updateLevelDisplay();
  moveTarget();
  startMoveTimer();
  countdownTimer = setInterval(updateCountdown, 100);
}

// Chuyển sang Level tiếp theo khi đạt hơn 2/3 điểm tối đa của Level hiện tại.
function checkLevelProgress() {
  if (levelScore < LEVEL_ADVANCE_SCORE) return;

  if (levelIndex < 2) {
    const completedLevel = LEVELS[levelIndex].name;
    levelIndex += 1;
    levelScore = 0;
    highestLevel = Math.max(highestLevel, levelIndex + 1);
    updateLevelDisplay();
    startMoveTimer();
    statusDisplay.textContent = `Xuất sắc! Bạn đã đạt ${LEVEL_ADVANCE_SCORE}/${LEVEL_MAX_SCORE} điểm ở ${completedLevel}. Đã chuyển sang ${LEVELS[levelIndex].name} với tốc độ ${LEVELS[levelIndex].speed}.`;
  } else if (!finalLevelMilestoneReached) {
    finalLevelMilestoneReached = true;
    updateLevelDisplay();
    statusDisplay.textContent = `Bạn đã vượt mốc hơn 2/3 của Level 3. Hãy tiếp tục ghi điểm thưởng đến khi hết giờ!`;
  }
}

// Kết thúc trò chơi và lưu thành tích.
function finishGame() {
  if (!isPlaying) return;

  isPlaying = false;
  timeLeft = 0;
  timeDisplay.textContent = '0';
  clearGameTimers();
  target.style.display = 'none';
  target.disabled = true;
  startButton.disabled = false;
  startButton.textContent = '↻ Chơi lại';
  durationInput.disabled = false;
  playerNameInput.disabled = false;
  changeBgButton.disabled = false;
  playerButton.disabled = false;
  finalScore.textContent = String(score);
  finalDetail.textContent = `Người chơi: ${currentPlayerName} · Đạt đến ${LEVELS[highestLevel - 1].name}.`;
  resultBox.hidden = false;
  arenaMessage.hidden = false;
  arenaMessage.innerHTML = '<span class="message-icon" aria-hidden="true">⏱️</span><strong>Đã hết thời gian!</strong><span>Nhấn “Chơi lại” để thử sức lần nữa.</span>';

  const isSaved = savePlayerResult();
  renderLeaderboard();
  statusDisplay.textContent = isSaved
    ? `Kết thúc! ${currentPlayerName} đạt ${score} điểm. Thành tích đã được cập nhật trong Top 5.`
    : `Kết thúc! ${currentPlayerName} đạt ${score} điểm. Trình duyệt không cho phép lưu LocalStorage trong phiên này.`;
}

// Xử lý khi người chơi bấm trúng mục tiêu.
function handleTargetClick() {
  if (!isPlaying) return;

  // Kiểm tra thời điểm kết thúc ngay khi bấm, tránh ghi điểm sau khi đã hết giờ.
  if (Date.now() >= endTime) {
    finishGame();
    return;
  }

  score += 1;
  levelScore += 1;
  scoreDisplay.textContent = String(score);
  updateLevelDisplay();
  checkLevelProgress();
  moveTarget();
}

// Đọc bảng xếp hạng từ LocalStorage và kiểm tra dữ liệu đầu vào.
function loadLeaderboard() {
  try {
    const savedData = localStorage.getItem(LEADERBOARD_KEY);
    const parsedData = savedData ? JSON.parse(savedData) : [];
    if (!Array.isArray(parsedData)) return [];

    return parsedData.filter((item) =>
      item && typeof item.name === 'string' && typeof item.studentId === 'string' &&
      Number.isFinite(item.score) && Number.isInteger(item.score) &&
      Number.isInteger(item.level) && item.level >= 1 && item.level <= 3 &&
      typeof item.date === 'string'
    ).slice(0, 5);
  } catch (error) {
    return [];
  }
}

// Lưu thành tích tốt nhất của mỗi tên người chơi, sau đó chỉ giữ 5 người đứng đầu.
function savePlayerResult() {
  const newRecord = {
    name: currentPlayerName,
    studentId: STUDENT_ID,
    score: score,
    level: highestLevel,
    date: new Date().toISOString()
  };

  const existingIndex = leaderboard.findIndex((item) =>
    item.name.toLocaleLowerCase('vi-VN') === newRecord.name.toLocaleLowerCase('vi-VN')
  );

  if (existingIndex >= 0) {
    if (leaderboard[existingIndex].score > newRecord.score) {
      return true; // Giữ lại điểm cao hơn đã có trước đó.
    }
    leaderboard.splice(existingIndex, 1);
  }

  leaderboard.push(newRecord);
  leaderboard.sort((a, b) => b.score - a.score || b.level - a.level || new Date(b.date) - new Date(a.date));
  leaderboard = leaderboard.slice(0, 5);

  try {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(leaderboard));
    return true;
  } catch (error) {
    return false;
  }
}

// Hiển thị Top 5 bằng textContent để tránh chèn HTML từ tên người chơi.
function renderLeaderboard() {
  leaderboardBody.replaceChildren();

  if (leaderboard.length === 0) {
    const emptyRow = document.createElement('tr');
    const emptyCell = document.createElement('td');
    emptyCell.colSpan = 5;
    emptyCell.className = 'empty-leaderboard';
    emptyCell.textContent = 'Chưa có kết quả. Hãy chơi một lượt để ghi tên vào bảng xếp hạng.';
    emptyRow.appendChild(emptyCell);
    leaderboardBody.appendChild(emptyRow);
    return;
  }

  leaderboard.forEach((item, index) => {
    const row = document.createElement('tr');
    const values = [String(index + 1), item.name, item.studentId, String(item.score), `Level ${item.level}`];

    values.forEach((value, cellIndex) => {
      const cell = document.createElement('td');
      cell.textContent = value;
      if (cellIndex === 0) cell.className = 'rank-cell';
      if (cellIndex === 3) cell.className = 'score-cell';
      row.appendChild(cell);
    });
    leaderboardBody.appendChild(row);
  });
}

// Gắn các sự kiện click cho nút và mục tiêu.
target.addEventListener('click', handleTargetClick);
startButton.addEventListener('click', startGame);
changeBgButton.addEventListener('click', changeArenaBackground);
playerButton.addEventListener('click', togglePlayerInfo);

// Tải bảng xếp hạng khi mở trang.
renderLeaderboard();
updateLevelDisplay();

// Dừng bộ hẹn giờ khi người dùng rời khỏi trang.
window.addEventListener('pagehide', clearGameTimers);
