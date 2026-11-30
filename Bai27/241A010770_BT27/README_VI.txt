BAI TAP 27 - WEBSITE HO TRO DAY HOC LAP TRINH JAVA
Sinh vien: Huynh Thanh Duc
MSSV: 241A010770

1. CAC FILE CHINH
- trangchu27.html: Trang chu tong hop ket qua Bai 25, Bai 26 va Bai 27.
- index.html: Trang chinh cua Java Learning Lab.
- app.js: Du lieu chuong hoc, bai tap, giao dien va luong xu ly LocalStorage.
- styles.css: Giao dien responsive.
- netlify/functions/judge.js: Netlify Function de gui ma Java den Judge0 CE va doi chieu 5 bo test.
- assets/avatar.png: Anh dai dien cua sinh vien.
- assets/bt25-chuong3.png, assets/bt25-chuong4.png: Anh minh chung ket qua Bai 25.

2. CHAY THU TAI MAY TINH
- Giai nen ZIP.
- Mo Terminal tai thu muc du an va chay: npx serve .
- Mo URL local do lenh cung cap, truy cap index.html hoac trangchu27.html.
- De test giao dien co the mo file truc tiep, nhung chuc nang Netlify Function khong chay voi file://.

3. PHAN QUYEN GIANG VIEN
- Vao menu Giang vien.
- Mat khau demo mac dinh: java2026
- Doi mat khau bang cach sua hang TEACHER_PASSWORD o dau app.js.
- Giang vien co the tao/sua/xoa bai tap; moi bai gom de bai, ma khoi tao, loi giai tham khao va 5 cap Input/Expected Output.
- Tao bo kiem tra gom dung 1 bai; tao de thi gom 2-3 bai.
- Du lieu bai tap va bo de duoc luu trong LocalStorage cua trinh duyet hien tai.

4. PHAN SINH VIEN
- Vao Kiểm tra / Thi.
- Nhap ho ten va MSSV.
- Chon Kiểm tra (1 bai) hoac Thi (2-3 bai).
- Chon bo de, chon bai (doi voi de thi), nhap loi giai Java trong editor va nop.
- Moi bai co 5 test; moi test dung duoc 2 diem.
- Ket qua duoc luu trong LocalStorage va xem tai muc Ket qua cham diem.

5. CHAM JAVA THAT QUA JUDGE0
- Netlify Function trong thu muc netlify/functions duoc tao de khong de API key nam trong JavaScript frontend.
- Endpoint mac dinh: https://ce.judge0.com
- Java CE language_id = 62 (Java OpenJDK 13.0.1 theo danh sach Judge0 CE).
- Neu instance Judge0 can API key, vao Netlify Site configuration > Environment variables va them:
  JUDGE0_API_KEY = <API key cua instance>
- Neu dung endpoint khac, them:
  JUDGE0_ENDPOINT = https://<judge0-host>
- Sau khi them/cap nhat bien moi truong, deploy lai website.
- Can deploy bang Netlify CLI hoac ket noi Git repository de Netlify build Netlify Function. Kieu deploy chi keo tha mot thu muc HTML tinh co the khong build Function.
- Neu dich vu Judge0 khong kha dung, giao dien co che do “Nhap dau ra de doi chieu”. Che do nay chi so sanh output sinh vien tu nhap voi bo test, KHONG bien dich hoac chay ma Java.

6. GIOI HAN / LUU Y QUAN TRONG
- Phan dang nhap giang vien la phan quyen demo o frontend, khong phai xac thuc an toan. Mat khau trong app.js co the duoc xem boi nguoi co source code.
- LocalStorage chi ton tai tren mot trinh duyet/thiet bi. Du lieu giang vien tao tren may cua giang vien khong tu dong dong bo sang may sinh vien khac. De su dung that cho nhieu nguoi, can backend/database va xac thuc phia server.
- Bai giang Java trong website la noi dung tong hop theo chuong de minh hoa; chua doi chieu voi de cuong/slides rieng cua giang vien.

7. DEPLOY NETLIFY
Cach khuyen nghi de co ca website va Netlify Function:
- Dua thu muc nay len GitHub.
- Trong Netlify chon Add new site > Import an existing project > chon repository.
- Build command: de trong (hoac echo 'static site'). Publish directory: .
- Functions directory: netlify/functions (da khai bao trong netlify.toml).
- Neu can API key, khai bao Environment variables truoc khi deploy.
- Trang chu bai tap: https://TEN-SITE.netlify.app/trangchu27.html
- Website Java: https://TEN-SITE.netlify.app/index.html

Bai 25:
- Chuong 3: https://ntan-tdt.github.io/ltw.vhu.io/tr_chuong3.html
- Chuong 4: https://ntan-tdt.github.io/ltw.vhu.io/tr_chuong4.html
Bai 26:
- https://bai26-1zot.netlify.app/trangchu.html

© 2026 - Bài tập 27 | 241A010770
