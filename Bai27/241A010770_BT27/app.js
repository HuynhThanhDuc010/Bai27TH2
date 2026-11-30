/* Java Learning Lab - Bài tập 27 | 241A010770
   Lưu ý: Teacher password is a front-end demo gate, not production authentication.
*/
(() => {
  'use strict';

  const TEACHER_PASSWORD = 'java2026'; // Đổi mật khẩu demo tại đây.
  const JUDGE_LANGUAGE_ID = 62; // Judge0 CE: Java (OpenJDK 13.0.1)
  const KEYS = {
    problems: 'jll27_problems_v1', assignments: 'jll27_assignments_v1',
    results: 'jll27_results_v1'
  };
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const normalizeOutput = value => String(value ?? '').replace(/\r/g, '').trim().split('\n').map(line => line.trimEnd()).join('\n');
  const uid = prefix => `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`;
  const dateText = value => new Date(value).toLocaleString('vi-VN', {dateStyle:'short', timeStyle:'short'});

  const chapters = [
    {
      id:'c1', number:'01', title:'Tổng quan về Java', short:'Nền tảng & môi trường', desc:'Làm quen Java, JDK, JVM và quy trình biên dịch – thực thi chương trình.',
      objectives:['Phân biệt JDK, JRE và JVM.','Hiểu quy trình từ mã nguồn .java đến bytecode .class.','Tạo được chương trình Main đầu tiên và chạy từ Terminal/IDE.'],
      sections:[
        {title:'Java là gì?',body:'Java là ngôn ngữ lập trình hướng đối tượng, có kiểu dữ liệu tĩnh và chạy trên máy ảo Java (JVM). Mã nguồn Java được biên dịch thành bytecode; JVM thực thi bytecode trên các nền tảng phù hợp.'},
        {title:'JDK – JRE – JVM',body:'JVM là máy ảo thực thi bytecode. JRE gồm JVM và thư viện cần thiết để chạy chương trình. JDK gồm JRE cùng công cụ phát triển như javac, javadoc và debugger. Khi học và lập trình, cần cài JDK.'},
        {title:'Cấu trúc chương trình',body:'Một ứng dụng console cơ bản có lớp Main và phương thức main. Tên file cần phù hợp tên public class. Java phân biệt chữ hoa và chữ thường; câu lệnh thường kết thúc bằng dấu chấm phẩy.'},
        {title:'Biên dịch và thực thi',body:'javac Main.java dùng trình biên dịch tạo Main.class (bytecode). java Main yêu cầu JVM nạp lớp và thực thi phương thức main. IDE như IntelliJ IDEA, Eclipse hoặc VS Code có thể hỗ trợ tạo project, chạy và gỡ lỗi; người học vẫn nên hiểu quy trình javac/java.'},
        {title:'Package và quy tắc đặt tên',body:'package dùng để tổ chức lớp thành nhóm logic. import cho phép sử dụng lớp ở package khác. Tên lớp thường dùng PascalCase, tên biến/phương thức dùng camelCase và hằng số static final thường viết HOA_CÓ_GẠCH_DƯỚI.'}
      ],
      code:'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, Java!");\n    }\n}',
      run:'javac Main.java\njava Main',
      notes:['public class Main nên được lưu trong Main.java.','main viết thường; thiếu static hoặc sai chữ ký có thể khiến JVM không tìm thấy điểm bắt đầu.','System.out.println in nội dung và xuống dòng; print không tự xuống dòng.'],
      exercises:[
        ['Cấp 1 · Nhận biết','In ra dòng chữ Hello Java.','System.out.println("Hello Java");'],
        ['Cấp 2 · Thông hiểu','In họ tên trên một dòng và mã sinh viên trên dòng kế tiếp.','System.out.println("Huynh Thanh Duc");\nSystem.out.println("241A010770");'],
        ['Cấp 3 · Vận dụng','Tạo biến version kiểu double bằng 21.0 và in ra màn hình.','double version = 21.0;\nSystem.out.println(version);'],
        ['Cấp 4 · Nâng cao','Giải thích vai trò của main và vì sao tên file cần khớp public class.','// Điểm bắt đầu của ứng dụng Java là main.\n// Với public class Main, lưu mã nguồn trong Main.java.']
      ]
    },
    {
      id:'c2', number:'02', title:'Biến, kiểu dữ liệu và nhập xuất', short:'Kiểu dữ liệu · Scanner · Toán tử', desc:'Khai báo biến, chuyển kiểu, biểu thức và đọc dữ liệu từ bàn phím.',
      objectives:['Chọn đúng kiểu nguyên thủy và kiểu tham chiếu.','Sử dụng toán tử số học, so sánh và logic.','Đọc dữ liệu bằng Scanner và định dạng kết quả.'],
      sections:[
        {title:'Biến và kiểu dữ liệu',body:'Java có các kiểu nguyên thủy thường dùng: byte, short, int, long, float, double, char và boolean. String là lớp dùng để biểu diễn chuỗi. Biến phải được khai báo kiểu trước khi sử dụng.'},
        {title:'Chuyển kiểu',body:'Chuyển kiểu mở rộng (widening) thường tự động, ví dụ int sang double. Chuyển kiểu thu hẹp (narrowing) cần ép kiểu tường minh và có thể mất dữ liệu, ví dụ double sang int.'},
        {title:'Nhập dữ liệu với Scanner',body:'Tạo Scanner bằng new Scanner(System.in). nextInt đọc số nguyên; nextDouble đọc số thực; next đọc một từ; nextLine đọc cả dòng. Sau nextInt/nextDouble, cần chú ý ký tự xuống dòng còn trong bộ đệm trước khi gọi nextLine.'},
        {title:'Toán tử và thứ tự ưu tiên',body:'Toán tử số học gồm +, -, *, /, %. Toán tử quan hệ gồm ==, !=, >, <, >=, <=; logic gồm &&, ||, !. Biểu thức có thể dùng ngoặc để làm rõ thứ tự tính. Với phép chia nguyên, phần thập phân bị loại bỏ.'},
        {title:'Hằng số và phạm vi biến',body:'Dùng final để khai báo giá trị không được gán lại. Biến cục bộ phải được khởi tạo trước khi đọc. Biến khai báo trong một khối chỉ có phạm vi trong khối đó; không khai báo trùng tên biến đang còn hiệu lực trong cùng phạm vi.'}
      ],
      code:'import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        System.out.println(a + b);\n        sc.close();\n    }\n}',
      run:'javac Main.java\njava Main',
      notes:['Dùng == để so sánh giá trị kiểu nguyên thủy; so sánh nội dung String nên dùng equals.','Phép chia int / int cho kết quả nguyên. Muốn kết quả thập phân, hãy chuyển ít nhất một toán hạng sang double.','Nên đặt tên biến có ý nghĩa và khởi tạo trước khi đọc giá trị.'],
      exercises:[
        ['Cấp 1 · Nhận biết','Khai báo int age = 20 và in giá trị age.','int age = 20;\nSystem.out.println(age);'],
        ['Cấp 2 · Thông hiểu','Nhập hai số nguyên và in tổng.','Scanner sc = new Scanner(System.in);\nint a = sc.nextInt(), b = sc.nextInt();\nSystem.out.println(a + b);'],
        ['Cấp 3 · Vận dụng','Nhập chiều dài, chiều rộng kiểu double và tính diện tích hình chữ nhật.','double dai = sc.nextDouble();\ndouble rong = sc.nextDouble();\nSystem.out.println(dai * rong);'],
        ['Cấp 4 · Nâng cao','Nhập điểm 3 môn, tính điểm trung bình và in 2 chữ số thập phân.','double a=sc.nextDouble(), b=sc.nextDouble(), c=sc.nextDouble();\nSystem.out.printf("%.2f%n", (a+b+c)/3);']
      ]
    },
    {
      id:'c3', number:'03', title:'Cấu trúc rẽ nhánh và vòng lặp', short:'if · switch · for · while', desc:'Điều khiển luồng chương trình theo điều kiện và lặp qua các bước.',
      objectives:['Sử dụng if/else và switch đúng ngữ cảnh.','Chọn for, while hoặc do-while phù hợp.','Tránh vòng lặp vô hạn và lỗi lệch biên.'],
      sections:[
        {title:'Rẽ nhánh if – else',body:'if kiểm tra biểu thức boolean. Có thể kết hợp else if để phân nhiều trường hợp. Các nhánh cần được sắp xếp sao cho điều kiện cụ thể được kiểm tra trước điều kiện tổng quát.'},
        {title:'switch',body:'switch phù hợp khi so sánh một biểu thức với nhiều giá trị rời rạc. Với cú pháp switch dạng cổ điển, dùng break để tránh rơi xuống nhánh kế tiếp ngoài ý muốn.'},
        {title:'Vòng lặp',body:'for thường dùng khi biết trước số lần lặp; while kiểm tra điều kiện trước mỗi lượt; do-while thực hiện thân vòng lặp ít nhất một lần. break thoát vòng lặp; continue chuyển sang lượt kế tiếp.'},
        {title:'Lựa chọn cấu trúc lặp',body:'Dùng for khi cần biến đếm; while khi số lần lặp phụ thuộc điều kiện; do-while khi cần chạy thân ít nhất một lần (ví dụ nhập lại dữ liệu). Vòng lặp lồng nhau hữu ích cho bảng hai chiều nhưng cần chú ý độ phức tạp thời gian.'}
      ],
      code:'int n = 7;\nif (n % 2 == 0) {\n    System.out.println("Chan");\n} else {\n    System.out.println("Le");\n}\n\nfor (int i = 1; i <= 5; i++) {\n    System.out.println(i);\n}',
      run:'Điều kiện được kiểm tra trước khi thực hiện nhánh hoặc vòng lặp.',
      notes:['Kiểm tra điều kiện biên như n = 0, n = 1 và số âm.','Trong for (int i = 0; i < n; i++), lượt lặp chạy n lần.','Bảo đảm biến điều khiển thay đổi để vòng lặp có thể kết thúc.'],
      exercises:[
        ['Cấp 1 · Nhận biết','Nhập số nguyên và thông báo chẵn hay lẻ.','int n=sc.nextInt();\nSystem.out.println(n%2==0 ? "Chan" : "Le");'],
        ['Cấp 2 · Thông hiểu','Nhập n, in các số từ 1 đến n.','int n=sc.nextInt();\nfor(int i=1;i<=n;i++) System.out.print(i+" ");'],
        ['Cấp 3 · Vận dụng','Tính tổng các số chẵn từ 1 đến n.','int n=sc.nextInt(), sum=0;\nfor(int i=2;i<=n;i+=2) sum+=i;\nSystem.out.println(sum);'],
        ['Cấp 4 · Nâng cao','Nhập n và đếm số lượng chữ số của n bằng vòng lặp.','long n=Math.abs(sc.nextLong()); int dem=(n==0?1:0);\nwhile(n>0){dem++; n/=10;}\nSystem.out.println(dem);']
      ]
    },
    {
      id:'c4', number:'04', title:'Mảng và xử lý chuỗi', short:'Array · String · StringBuilder', desc:'Lưu nhiều phần tử, duyệt mảng, tìm kiếm và xử lý văn bản.',
      objectives:['Khai báo, khởi tạo và duyệt mảng một chiều.','Tìm min/max, đếm, tính tổng và tìm kiếm.','Sử dụng các phương thức String và StringBuilder.'],
      sections:[
        {title:'Mảng một chiều',body:'Mảng lưu một dãy phần tử cùng kiểu và có kích thước cố định sau khi tạo. Chỉ số bắt đầu từ 0, phần tử cuối có chỉ số length - 1. Truy cập ngoài phạm vi gây ArrayIndexOutOfBoundsException.'},
        {title:'Duyệt và xử lý mảng',body:'Có thể duyệt bằng for truyền thống khi cần chỉ số hoặc for-each khi chỉ cần giá trị. Các mẫu xử lý phổ biến: tính tổng, đếm theo điều kiện, tìm phần tử lớn nhất/nhỏ nhất và tìm kiếm tuyến tính.'},
        {title:'String và StringBuilder',body:'String là bất biến (immutable): thao tác tạo chuỗi mới. Các phương thức hữu ích gồm length, charAt, substring, equals, contains, trim và split. StringBuilder hiệu quả hơn khi nối chuỗi nhiều lần.'},
        {title:'Mảng hai chiều và thuật toán duyệt',body:'Mảng hai chiều có thể xem như mảng các mảng, khai báo int[][] a = new int[rows][cols]. Duyệt bằng hai vòng lặp lồng nhau. Với dữ liệu không vuông, có thể có các hàng có độ dài khác nhau nên cần dùng a[i].length.'}
      ],
      code:'int[] a = {4, 8, 2, 9};\nint max = a[0];\nfor (int x : a) {\n    if (x > max) max = x;\n}\nSystem.out.println(max);\n\nString s = "Java";\nSystem.out.println(s.length());',
      run:'Mảng có thuộc tính length; String sử dụng phương thức length().',
      notes:['Không nhầm a.length với s.length().','Không khởi tạo max bằng 0 nếu mảng có thể chứa toàn số âm; nên dùng a[0].','So sánh nội dung String bằng equals, không dùng ==.'],
      exercises:[
        ['Cấp 1 · Nhận biết','Khai báo mảng 5 số nguyên và in số phần tử.','int[] a={1,2,3,4,5};\nSystem.out.println(a.length);'],
        ['Cấp 2 · Thông hiểu','Nhập n số nguyên và tính tổng mảng.','int n=sc.nextInt(), sum=0;\nint[] a=new int[n];\nfor(int i=0;i<n;i++){a[i]=sc.nextInt();sum+=a[i];}\nSystem.out.println(sum);'],
        ['Cấp 3 · Vận dụng','Tìm phần tử lớn nhất trong mảng.','int max=a[0];\nfor(int x:a) if(x>max) max=x;\nSystem.out.println(max);'],
        ['Cấp 4 · Nâng cao','Kiểm tra chuỗi có phải palindrome (đọc xuôi/ngược như nhau).','String s=sc.next();\nString rev=new StringBuilder(s).reverse().toString();\nSystem.out.println(s.equalsIgnoreCase(rev) ? "YES" : "NO");']
      ]
    },
    {
      id:'c5', number:'05', title:'Phương thức và đệ quy', short:'Method · Parameter · Return', desc:'Tách chương trình thành các phương thức nhỏ, dễ đọc và tái sử dụng.',
      objectives:['Phân biệt tham số và đối số.','Sử dụng kiểu trả về void hoặc giá trị cụ thể.','Hiểu nạp chồng phương thức và điều kiện dừng đệ quy.'],
      sections:[
        {title:'Khai báo phương thức',body:'Phương thức gồm access modifier (nếu có), static (nếu có), kiểu trả về, tên, danh sách tham số và thân hàm. Phương thức void không trả về giá trị; các kiểu khác cần return giá trị tương thích.'},
        {title:'Tham số và phạm vi biến',body:'Biến cục bộ chỉ tồn tại trong khối khai báo. Tham số nhận giá trị khi gọi phương thức. Java truyền tham trị (pass-by-value); với biến tham chiếu, giá trị được truyền là bản sao của tham chiếu.'},
        {title:'Đệ quy',body:'Đệ quy là phương thức gọi lại chính nó. Một lời giải đệ quy cần điều kiện dừng và bước thu nhỏ bài toán. Thiếu điều kiện dừng có thể gây StackOverflowError.'},
        {title:'Nạp chồng phương thức',body:'Overloading cho phép nhiều phương thức cùng tên nhưng khác danh sách tham số (số lượng, kiểu hoặc thứ tự). Chỉ thay đổi kiểu trả về không đủ để tạo một phương thức overload. Trình biên dịch chọn phương thức phù hợp dựa trên tham số khi gọi.'}
      ],
      code:'static int tong(int a, int b) {\n    return a + b;\n}\n\nstatic long giaiThua(int n) {\n    if (n <= 1) return 1; // dieu kien dung\n    return n * giaiThua(n - 1);\n}',
      run:'Gọi hàm: int ketQua = tong(3, 5);',
      notes:['Mỗi phương thức nên tập trung giải quyết một nhiệm vụ.','Đảm bảo mọi nhánh của phương thức có kiểu trả về khác void đều trả về giá trị.','Đệ quy phải tiến gần đến điều kiện dừng.'],
      exercises:[
        ['Cấp 1 · Nhận biết','Viết phương thức void in dòng chữ Java.','static void inJava(){ System.out.println("Java"); }'],
        ['Cấp 2 · Thông hiểu','Viết phương thức nhận hai số và trả về tổng.','static int sum(int a,int b){ return a+b; }'],
        ['Cấp 3 · Vận dụng','Viết phương thức kiểm tra số nguyên tố.','static boolean isPrime(int n){\n if(n<2)return false;\n for(int i=2;i<=n/i;i++) if(n%i==0)return false;\n return true;\n}'],
        ['Cấp 4 · Nâng cao','Tính Fibonacci bằng đệ quy có ghi nhớ (memoization).','static long fib(int n,long[] memo){\n if(n<=1)return n;\n if(memo[n]!=0)return memo[n];\n return memo[n]=fib(n-1,memo)+fib(n-2,memo);\n}']
      ]
    },
    {
      id:'c6', number:'06', title:'Lập trình hướng đối tượng', short:'Class · Object · Encapsulation', desc:'Mô hình hóa dữ liệu bằng lớp, đối tượng, constructor và đóng gói.',
      objectives:['Phân biệt lớp và đối tượng.','Tạo thuộc tính, phương thức và constructor.','Đóng gói trạng thái bằng private, getter và setter.'],
      sections:[
        {title:'Class và Object',body:'Class là bản thiết kế mô tả trạng thái (field) và hành vi (method). Object là một thể hiện cụ thể của lớp, được tạo bằng từ khóa new. Mỗi object có trạng thái riêng.'},
        {title:'Constructor',body:'Constructor có tên trùng tên lớp và không khai báo kiểu trả về. Constructor được gọi khi tạo object. Có thể nạp chồng constructor để hỗ trợ nhiều cách khởi tạo.'},
        {title:'Đóng gói',body:'Đóng gói giúp che giấu dữ liệu nội bộ. Thường khai báo field private, sau đó cung cấp getter/setter phù hợp để kiểm soát việc đọc và thay đổi dữ liệu.'},
        {title:'Access modifier và static',body:'public có thể được truy cập rộng; private chỉ trong lớp; protected hỗ trợ truy cập trong package và lớp con; mặc định là package-private. Thành viên static thuộc về lớp, dùng chung giữa các object; không thể truy cập trực tiếp thành viên instance nếu không có object.'}
      ],
      code:'class SinhVien {\n    private String hoTen;\n    private double diem;\n\n    public SinhVien(String hoTen, double diem) {\n        this.hoTen = hoTen;\n        this.diem = diem;\n    }\n    public double getDiem() { return diem; }\n}\n\n// SinhVien sv = new SinhVien("An", 8.5);',
      run:'this tham chiếu đến đối tượng hiện tại; new tạo đối tượng mới.',
      notes:['Không đặt field public nếu không cần thiết.','this.field dùng để phân biệt thuộc tính với tham số cùng tên.','Một lớp có thể có nhiều constructor khác danh sách tham số.'],
      exercises:[
        ['Cấp 1 · Nhận biết','Tạo lớp Dog có thuộc tính name kiểu String.','class Dog { String name; }'],
        ['Cấp 2 · Thông hiểu','Tạo constructor nhận name và gán cho thuộc tính.','class Dog {\n String name;\n Dog(String name){this.name=name;}\n}'],
        ['Cấp 3 · Vận dụng','Tạo lớp Rectangle có phương thức tính diện tích.','class Rectangle {\n double width,height;\n Rectangle(double w,double h){width=w;height=h;}\n double area(){return width*height;}\n}'],
        ['Cấp 4 · Nâng cao','Thiết kế lớp BankAccount: private balance, deposit và withdraw có kiểm tra số tiền.','class BankAccount {\n private double balance;\n void deposit(double x){if(x>0)balance+=x;}\n boolean withdraw(double x){if(x>0&&x<=balance){balance-=x;return true;}return false;}\n}']
      ]
    },
    {
      id:'c7', number:'07', title:'Kế thừa, đa hình và interface', short:'extends · override · abstract', desc:'Tái sử dụng mã nguồn và lập trình theo hợp đồng hành vi.',
      objectives:['Sử dụng extends và super.','Phân biệt overloading và overriding.','Hiểu đa hình, lớp abstract và interface.'],
      sections:[
        {title:'Kế thừa',body:'Lớp con dùng extends để kế thừa thành viên được phép truy cập từ lớp cha. super có thể gọi constructor hoặc phương thức của lớp cha. Java chỉ cho kế thừa đơn lớp đối với class.'},
        {title:'Đa hình và ghi đè',body:'Overriding là lớp con định nghĩa lại phương thức kế thừa với cùng chữ ký phù hợp. Một biến tham chiếu kiểu cha có thể trỏ đến object lớp con; phương thức instance được chọn theo kiểu thực tế của object.'},
        {title:'Abstract class và interface',body:'Abstract class có thể chứa phương thức abstract và phương thức đã cài đặt. Interface mô tả hợp đồng; một lớp có thể implements nhiều interface. Nên lập trình theo abstraction để giảm phụ thuộc.'},
        {title:'Ép kiểu và đa hình',body:' instanceof giúp kiểm tra kiểu thực tế của object trước khi ép kiểu tham chiếu. Tránh ép kiểu xuống không cần thiết; ưu tiên gọi phương thức qua interface hoặc kiểu cha để tận dụng đa hình và giảm phụ thuộc vào lớp cụ thể.'}
      ],
      code:'class Animal {\n    void sound() { System.out.println("..."); }\n}\nclass Dog extends Animal {\n    @Override\n    void sound() { System.out.println("Gau gau"); }\n}\n\nAnimal a = new Dog();\na.sound(); // Gau gau',
      run:'@Override giúp trình biên dịch phát hiện trường hợp ghi đè sai chữ ký.',
      notes:['Overloading khác overriding: overloading thay đổi danh sách tham số; overriding định nghĩa lại hành vi ở lớp con.','Không thể giảm mức truy cập khi override.','Interface phù hợp khi nhiều lớp không cùng cây kế thừa nhưng cần chung một hành vi.'],
      exercises:[
        ['Cấp 1 · Nhận biết','Tạo lớp Cat kế thừa Animal.','class Cat extends Animal { }'],
        ['Cấp 2 · Thông hiểu','Ghi đè phương thức sound() trong lớp Cat.','class Cat extends Animal {\n @Override void sound(){System.out.println("Meo meo");}\n}'],
        ['Cấp 3 · Vận dụng','Tạo interface Shape có area() và lớp Circle implements Shape.','interface Shape { double area(); }\nclass Circle implements Shape {\n double r; Circle(double r){this.r=r;}\n public double area(){return Math.PI*r*r;}\n}'],
        ['Cấp 4 · Nâng cao','Dùng danh sách Animal để gọi sound() đa hình cho nhiều loại động vật.','List<Animal> list=List.of(new Dog(),new Cat());\nfor(Animal a:list) a.sound();']
      ]
    },
    {
      id:'c8', number:'08', title:'Ngoại lệ, Collections và tệp', short:'try/catch · List · Set · Map · File', desc:'Xử lý lỗi có kiểm soát, chọn cấu trúc dữ liệu và đọc ghi dữ liệu cơ bản.',
      objectives:['Dùng try/catch/finally và ném ngoại lệ phù hợp.','Chọn List, Set hoặc Map theo nhu cầu.','Đọc/ghi tệp văn bản bằng API Java cơ bản.'],
      sections:[
        {title:'Xử lý ngoại lệ',body:'try chứa đoạn mã có thể phát sinh lỗi; catch xử lý loại ngoại lệ phù hợp; finally thường dùng cho thao tác dọn dẹp. try-with-resources tự đóng tài nguyên triển khai AutoCloseable.'},
        {title:'Collections',body:'List lưu thứ tự và cho phép trùng lặp; Set lưu phần tử duy nhất; Map ánh xạ khóa đến giá trị. ArrayList phù hợp truy cập theo chỉ số thường xuyên; HashSet/HashMap thường dùng tra cứu theo khóa.'},
        {title:'Đọc và ghi tệp',body:'Các lớp trong java.nio.file như Path và Files hỗ trợ đọc/ghi tệp. Cần xử lý IOException và lưu ý đường dẫn tương đối được tính từ thư mục làm việc của chương trình.'},
        {title:'Generics',body:'Generics cho phép tham số hóa kiểu, ví dụ List<String> hoặc Map<String,Integer>. Nhờ đó trình biên dịch kiểm tra kiểu dữ liệu và giảm việc ép kiểu. Với collection, nên khai báo interface ở kiểu biến (List) và khởi tạo bằng lớp triển khai (ArrayList).'}
      ],
      code:'import java.util.*;\n\nList<Integer> ds = new ArrayList<>();\nds.add(8);\nds.add(5);\nCollections.sort(ds);\n\nMap<String, Integer> diem = new HashMap<>();\ndiem.put("An", 9);\nSystem.out.println(diem.get("An"));\n\ntry {\n    int x = Integer.parseInt("abc");\n} catch (NumberFormatException e) {\n    System.out.println("Du lieu khong hop le");\n}',
      run:'Dùng import java.util.*; cho ví dụ ngắn; dự án thật nên import lớp cần thiết.',
      notes:['Không bắt Exception quá rộng nếu có thể bắt loại lỗi cụ thể.','HashMap không bảo đảm thứ tự duyệt; dùng LinkedHashMap nếu cần giữ thứ tự thêm.','Không bỏ qua ngoại lệ mà không ghi log hoặc xử lý.'],
      exercises:[
        ['Cấp 1 · Nhận biết','Tạo ArrayList<Integer> và thêm 3 số.','List<Integer> a=new ArrayList<>();\na.add(2);a.add(4);a.add(6);'],
        ['Cấp 2 · Thông hiểu','Dùng HashSet để loại bỏ phần tử trùng trong danh sách.','Set<Integer> unique=new HashSet<>(list);'],
        ['Cấp 3 · Vận dụng','Đếm tần suất xuất hiện của từng từ bằng HashMap.','Map<String,Integer> freq=new HashMap<>();\nfor(String w: words) freq.put(w,freq.getOrDefault(w,0)+1);'],
        ['Cấp 4 · Nâng cao','Đọc toàn bộ dòng từ file text và xử lý IOException.','Path path=Path.of("data.txt");\ntry {\n for(String line: Files.readAllLines(path)) System.out.println(line);\n} catch(IOException e) {\n System.err.println(e.getMessage());\n}']
      ]
    }
  ];

  const defaultProblems = [
    {id:'p_sum2',title:'Tính tổng hai số nguyên',chapter:'c2',level:'Dễ',points:10,statement:'Đọc hai số nguyên a và b từ stdin. In ra tổng a + b.',starter:'import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        // TODO: In tong a + b\n    }\n}',solution:'System.out.println(a + b);',tests:[['2 3','5'],['-4 7','3'],['0 0','0'],['100 250','350'],['-10 -20','-30']]},
    {id:'p_max3',title:'Tìm số lớn nhất trong ba số',chapter:'c3',level:'Dễ',points:10,statement:'Nhập ba số nguyên a, b, c. In ra giá trị lớn nhất.',starter:'import java.util.Scanner;\npublic class Main {\n public static void main(String[] args) {\n  Scanner sc = new Scanner(System.in);\n  int a=sc.nextInt(), b=sc.nextInt(), c=sc.nextInt();\n  // TODO: Tim max\n }\n}',solution:'System.out.println(Math.max(a, Math.max(b, c)));',tests:[['1 2 3','3'],['9 4 2','9'],['-1 -5 -3','-1'],['7 7 2','7'],['0 0 0','0']]},
    {id:'p_evenodd',title:'Kiểm tra chẵn lẻ',chapter:'c3',level:'Dễ',points:10,statement:'Nhập số nguyên n. In ra Chan nếu n chia hết cho 2, ngược lại in Le.',starter:'import java.util.Scanner;\npublic class Main {\n public static void main(String[] args) {\n  Scanner sc=new Scanner(System.in);\n  int n=sc.nextInt();\n  // TODO: Chan hay Le\n }\n}',solution:'System.out.println(n % 2 == 0 ? "Chan" : "Le");',tests:[['2','Chan'],['7','Le'],['0','Chan'],['-4','Chan'],['-3','Le']]},
    {id:'p_sum_n',title:'Tính tổng từ 1 đến n',chapter:'c3',level:'Trung bình',points:10,statement:'Nhập n (0 ≤ n ≤ 100000). Tính và in tổng 1 + 2 + ... + n.',starter:'import java.util.Scanner;\npublic class Main {\n public static void main(String[] args) {\n  Scanner sc=new Scanner(System.in);\n  int n=sc.nextInt();\n  long sum=0;\n  // TODO: Su dung vong lap\n  System.out.println(sum);\n }\n}',solution:'for (int i = 1; i <= n; i++) sum += i;',tests:[['5','15'],['1','1'],['0','0'],['10','55'],['100','5050']]},
    {id:'p_prime',title:'Kiểm tra số nguyên tố',chapter:'c5',level:'Trung bình',points:10,statement:'Nhập n. In YES nếu n là số nguyên tố, ngược lại in NO. Số nguyên tố là số nguyên lớn hơn 1 chỉ có hai ước dương.',starter:'import java.util.Scanner;\npublic class Main {\n public static void main(String[] args) {\n  Scanner sc=new Scanner(System.in);\n  int n=sc.nextInt();\n  boolean prime=n>=2;\n  // TODO: Kiem tra uoc tu 2 den can bac hai cua n\n  System.out.println(prime ? "YES" : "NO");\n }\n}',solution:'for (int i = 2; i <= n / i; i++) {\n    if (n % i == 0) { prime = false; break; }\n}',tests:[['2','YES'],['1','NO'],['17','YES'],['21','NO'],['49','NO']]},
    {id:'p_count_even',title:'Đếm số chẵn trong dãy',chapter:'c4',level:'Trung bình',points:10,statement:'Dòng đầu là n. Dòng tiếp theo gồm n số nguyên. In số lượng phần tử chẵn.',starter:'import java.util.Scanner;\npublic class Main {\n public static void main(String[] args) {\n  Scanner sc=new Scanner(System.in);\n  int n=sc.nextInt(), count=0;\n  for(int i=0;i<n;i++){\n   int x=sc.nextInt();\n   // TODO: Dem so chan\n  }\n  System.out.println(count);\n }\n}',solution:'if (x % 2 == 0) count++;',tests:[['5 1 2 3 4 5','2'],['4 2 4 6 8','4'],['3 1 3 5','0'],['1 0','1'],['6 -2 -1 0 1 2 3','3']]},
    {id:'p_reverse',title:'Đảo ngược chuỗi',chapter:'c4',level:'Trung bình',points:10,statement:'Nhập một chuỗi không có khoảng trắng. In chuỗi theo thứ tự ký tự đảo ngược.',starter:'import java.util.Scanner;\npublic class Main {\n public static void main(String[] args) {\n  Scanner sc=new Scanner(System.in);\n  String s=sc.next();\n  // TODO: Dao nguoc chuoi\n }\n}',solution:'System.out.println(new StringBuilder(s).reverse());',tests:[['java','avaj'],['abc','cba'],['a','a'],['12345','54321'],['level','level']]},
    {id:'p_factorial',title:'Tính giai thừa',chapter:'c5',level:'Trung bình',points:10,statement:'Nhập n (0 ≤ n ≤ 20). In n! (quy ước 0! = 1).',starter:'import java.util.Scanner;\npublic class Main {\n public static void main(String[] args) {\n  Scanner sc=new Scanner(System.in);\n  int n=sc.nextInt();\n  long f=1;\n  // TODO: Tinh giai thua\n  System.out.println(f);\n }\n}',solution:'for (int i = 2; i <= n; i++) f *= i;',tests:[['0','1'],['1','1'],['5','120'],['10','3628800'],['20','2432902008176640000']]},
    {id:'p_sum_digits',title:'Tính tổng chữ số',chapter:'c3',level:'Trung bình',points:10,statement:'Nhập số nguyên không âm n. Tính tổng các chữ số của n.',starter:'import java.util.Scanner;\npublic class Main {\n public static void main(String[] args) {\n  Scanner sc=new Scanner(System.in);\n  long n=sc.nextLong();\n  long sum=0;\n  // TODO: Tach tung chu so\n  System.out.println(sum);\n }\n}',solution:'while (n > 0) { sum += n % 10; n /= 10; }',tests:[['123','6'],['0','0'],['9','9'],['1005','6'],['987654','39']]},
    {id:'p_palindrome',title:'Kiểm tra chuỗi đối xứng',chapter:'c4',level:'Khó',points:10,statement:'Nhập chuỗi không có khoảng trắng. In YES nếu chuỗi đối xứng, ngược lại in NO. Phân biệt chữ hoa và chữ thường.',starter:'import java.util.Scanner;\npublic class Main {\n public static void main(String[] args) {\n  Scanner sc=new Scanner(System.in);\n  String s=sc.next();\n  // TODO: So sanh voi chuoi dao nguoc\n }\n}',solution:'String reverse = new StringBuilder(s).reverse().toString();\nSystem.out.println(s.equals(reverse) ? "YES" : "NO");',tests:[['level','YES'],['java','NO'],['a','YES'],['abba','YES'],['Abba','NO']]},
    {id:'p_second_max',title:'Tìm số lớn thứ hai phân biệt',chapter:'c4',level:'Nâng cao',points:10,statement:'Dòng đầu là n (n ≥ 2). Dòng tiếp theo gồm n số nguyên. In số lớn thứ hai phân biệt. Đề bảo đảm tồn tại đáp án.',starter:'import java.util.Scanner;\npublic class Main {\n public static void main(String[] args) {\n  Scanner sc=new Scanner(System.in);\n  int n=sc.nextInt();\n  int max=Integer.MIN_VALUE, second=Integer.MIN_VALUE;\n  for(int i=0;i<n;i++){\n   int x=sc.nextInt();\n   // TODO: Cap nhat max va second\n  }\n  System.out.println(second);\n }\n}',solution:'if (x > max) { second = max; max = x; }\nelse if (x < max && x > second) { second = x; }',tests:[['5 1 2 3 4 5','4'],['5 9 9 7 7 2','7'],['4 -1 -2 -3 -4','-2'],['3 10 5 8','8'],['6 0 0 -1 4 4 2','2']]},
    {id:'p_frequency',title:'Đếm tần suất ký tự',chapter:'c8',level:'Nâng cao',points:10,statement:'Nhập chuỗi không có khoảng trắng. In tần suất các ký tự theo thứ tự xuất hiện đầu tiên, mỗi dòng gồm ký tự và số lần xuất hiện. Gợi ý dùng LinkedHashMap.',starter:'import java.util.*;\npublic class Main {\n public static void main(String[] args) {\n  Scanner sc=new Scanner(System.in);\n  String s=sc.next();\n  Map<Character,Integer> freq=new LinkedHashMap<>();\n  // TODO: Dem tan suat va in theo thu tu\n }\n}',solution:'for (char ch : s.toCharArray()) freq.put(ch, freq.getOrDefault(ch, 0) + 1);\nfor (var e : freq.entrySet()) System.out.println(e.getKey() + " " + e.getValue());',tests:[['banana','b 1\na 3\nn 2'],['java','j 1\na 2\nv 1'],['a','a 1'],['aabb','a 2\nb 2'],['abcabc','a 2\nb 2\nc 2']]}
  ];

  const defaultAssignments = [
    {id:'a_check1',title:'Kiểm tra nhanh · Nhập xuất Java',type:'check',description:'Một bài tập khởi động, tập trung nhập xuất và toán tử.',problemIds:['p_sum2'],createdAt:new Date().toISOString()},
    {id:'a_check2',title:'Kiểm tra nhanh · Rẽ nhánh',type:'check',description:'Một bài tập kiểm tra điều kiện.',problemIds:['p_max3'],createdAt:new Date().toISOString()},
    {id:'a_exam1',title:'Đề thi Java cơ bản',type:'exam',description:'Đề gồm ba bài về nhập xuất, điều kiện và vòng lặp.',problemIds:['p_sum2','p_max3','p_sum_n'],createdAt:new Date().toISOString()},
    {id:'a_exam2',title:'Đề thi Java tổng hợp',type:'exam',description:'Đề gồm ba bài về chuỗi, mảng và số học.',problemIds:['p_count_even','p_prime','p_palindrome'],createdAt:new Date().toISOString()}
  ];

  function load(key, fallback) {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
    catch { return fallback; }
  }
  const savedProblems = load(KEYS.problems, null);
  let problems = Array.isArray(savedProblems) ? savedProblems : structuredCloneSafe(defaultProblems);
  if (!Array.isArray(savedProblems)) localStorage.setItem(KEYS.problems, JSON.stringify(problems));
  const savedAssignments = load(KEYS.assignments, null);
  let assignments = Array.isArray(savedAssignments) ? savedAssignments : structuredCloneSafe(defaultAssignments);
  if (!Array.isArray(savedAssignments)) localStorage.setItem(KEYS.assignments, JSON.stringify(assignments));
  let results = load(KEYS.results, []);
  const clone = value => JSON.parse(JSON.stringify(value));
  function structuredCloneSafe(value) { return JSON.parse(JSON.stringify(value)); }
  const saveAll = () => {
    localStorage.setItem(KEYS.problems, JSON.stringify(problems));
    localStorage.setItem(KEYS.assignments, JSON.stringify(assignments));
    localStorage.setItem(KEYS.results, JSON.stringify(results));
  };

  const state = {
    view:'home', chapter:'c1', theoryLevelFilter:'all', practiceFilter:'all', practiceSearch:'',
    teacherAuth:false, teacherTab:'problems', editingProblem:null,
    studentStep:0, student:null, mode:'check', pendingProblemId:null, activePackage:null, selectedProblemIds:[],
    gradingMode:'judge', judgeError:'', assessmentDone:false, latestScore:null
  };

  const app = $('#app');
  const toast = message => {
    const box = $('#toast'); box.textContent = message; box.classList.add('show');
    clearTimeout(toast.timer); toast.timer = setTimeout(() => box.classList.remove('show'), 3000);
  };
  const problemById = id => problems.find(p => p.id === id);
  const chapterById = id => chapters.find(c => c.id === id) || chapters[0];
  const levelClass = level => level === 'Dễ' ? 'pill-easy' : level === 'Trung bình' ? 'pill-medium' : level === 'Khó' ? 'pill-hard' : 'pill-advanced';
  const setNav = () => {
    $$('.nav-link').forEach(button => button.classList.toggle('active', button.dataset.view === state.view));
  };
  const go = view => { state.view = view; setNav(); render(); $('#mainNav').classList.remove('open'); window.scrollTo({top:0,behavior:'smooth'}); };
  const statCard = (label, value, caption, symbol) => `<div class="stat-card"><div class="stat-top"><span>${label}</span><span class="stat-icon">${symbol}</span></div><div class="stat-num">${value}</div><div class="stat-caption">${caption}</div></div>`;

  function renderHome() {
    const recent = [...results].slice(-4).reverse();
    return `
      <section class="hero">
        <div class="hero-copy"><span class="eyebrow">JAVA PROGRAMMING · LEARNING SPACE</span>
          <h1>Học Java bài bản.<br>Luyện tập có phương pháp.</h1>
          <p>Không gian học tập dành cho môn Lập trình Java: xem lý thuyết theo chương, mở lời giải theo từng cấp độ, thực hành với bộ test và theo dõi kết quả sau mỗi lần nộp bài.</p>
          <div class="hero-actions"><button class="btn btn-white" data-view="theory">Khám phá chương học →</button><button class="btn btn-outline" data-view="student">Bắt đầu kiểm tra</button></div>
        </div>
        <div class="hero-visual"><div class="code-window"><div class="window-head"><i class="window-dot"></i><i class="window-dot"></i><i class="window-dot"></i><span>Main.java</span></div><div class="code-lines"><div><span class="kw">public class</span> Main {</div><div class="indent"><span class="kw">public static void</span> main(String[] args) {</div><div class="indent2"><span class="kw">String</span> goal = <span class="str">"Practice daily"</span>;</div><div class="indent2">System.out.println(goal);</div><div class="indent">}</div><div>}</div><br><div class="cm">// Learn by doing.</div></div></div></div>
      </section>
      <div class="stats-grid">
        ${statCard('Chương học', chapters.length, 'Nội dung Java theo chủ đề','▤')}
        ${statCard('Bài tập mẫu', problems.length, 'Có sẵn trong ngân hàng','⌘')}
        ${statCard('Bộ đề', assignments.length, 'Kiểm tra và thi','▣')}
        ${statCard('Lượt đã nộp', results.length, 'Lưu trên trình duyệt này','✓')}
      </div>
      <div class="section-head"><div><div class="section-kicker">LEARNING PATH</div><h2>Chương học phần</h2><p>Chọn một chương để xem kiến thức trọng tâm, ví dụ và bài tập theo 4 mức độ.</p></div><button class="btn btn-soft" data-view="theory">Xem toàn bộ chương →</button></div>
      <div class="cards-grid">${chapters.slice(0,6).map(ch => `<article class="chapter-card"><div class="chapter-top"><span class="chapter-number">${ch.number}</span><span class="chapter-tag">${ch.sections.length} chủ đề</span></div><h3>${ch.title}</h3><p>${ch.desc}</p><button class="text-action" data-action="open-chapter" data-id="${ch.id}">Học chương này <span>→</span></button></article>`).join('')}</div>
      <div class="section-head"><div><div class="section-kicker">PRACTICE & ASSESSMENT</div><h2>Thực hành và đánh giá</h2><p>Giảng viên quản lý nội dung; sinh viên thực hiện bài kiểm tra hoặc đề thi theo danh sách được giao.</p></div></div>
      <div class="two-col">
        <div class="panel-card"><div class="panel-title"><div><h3>Hoạt động gần đây</h3><p>Kết quả từ các lượt nộp trên thiết bị này</p></div><button class="text-action" data-view="results">Xem tất cả →</button></div>
          ${recent.length ? `<div class="mini-list">${recent.map(r => `<div class="mini-row"><div class="mini-icon">${r.mode==='exam'?'▣':'✓'}</div><div><strong>${escapeHtml(r.studentName)} · ${escapeHtml(r.modeLabel)}</strong><small>${dateText(r.createdAt)} · ${r.problemCount} bài</small></div><span class="right">${r.score}/${r.maxScore}</span></div>`).join('')}</div>` : `<div class="empty-state">Chưa có kết quả nào. Vào mục Kiểm tra / Thi để bắt đầu lượt thực hành đầu tiên.</div>`}
        </div>
        <div class="panel-card"><div class="panel-title"><div><h3>Không gian giảng viên</h3><p>Quản lý bài tập và bộ test</p></div><span class="pill pill-info">Teacher</span></div><div class="mini-list"><div class="mini-row"><div class="mini-icon">＋</div><div><strong>Tạo bài tập mới</strong><small>Đề bài, lời giải và 5 bộ test</small></div></div><div class="mini-row"><div class="mini-icon">▦</div><div><strong>Thiết lập đề kiểm tra / thi</strong><small>Chọn 1 bài hoặc 2–3 bài</small></div></div><div class="mini-row"><div class="mini-icon">◎</div><div><strong>Theo dõi kết quả</strong><small>Xem điểm và xuất bảng CSV</small></div></div></div><button class="btn btn-primary" style="margin-top:15px;width:100%" data-view="teacher">Mở khu vực giảng viên →</button></div>
      </div>`;
  }

  function renderTheory() {
    const ch = chapterById(state.chapter);
    const levelNames = ['Cấp 1 · Nhận biết','Cấp 2 · Thông hiểu','Cấp 3 · Vận dụng','Cấp 4 · Nâng cao'];
    return `<div class="page-heading"><div class="section-kicker">THEORY LIBRARY</div><h1>Lý thuyết học phần</h1><p>Chọn chương ở danh sách bên trái. Mỗi chương gồm mục tiêu, nội dung cốt lõi, ví dụ mã nguồn, lưu ý và bài tập kèm lời giải theo bốn mức độ tăng dần.</p></div>
      <div class="lesson-layout"><aside class="lesson-sidebar"><h3>Danh sách chương</h3>${chapters.map(item => `<button class="chapter-menu-item ${item.id===ch.id?'active':''}" data-action="set-chapter" data-id="${item.id}"><span>${item.number}</span>${item.title}</button>`).join('')}</aside>
      <section class="lesson-content"><div class="lesson-banner"><span class="eyebrow">CHƯƠNG ${ch.number}</span><h2>${ch.title}</h2><p>${ch.desc}</p></div>
        <div class="panel-card lesson-panel"><h3>Mục tiêu học tập</h3><ul>${ch.objectives.map(o=>`<li>${o}</li>`).join('')}</ul></div>
        ${ch.sections.map((s,i)=>`<div class="panel-card lesson-panel"><h3>${i+1}. ${s.title}</h3><p>${s.body}</p></div>`).join('')}
        <div class="panel-card lesson-panel"><div class="panel-title"><div><h3>Ví dụ mã nguồn</h3><p>Ví dụ Java minh họa nội dung chương</p></div><span class="pill pill-info">Main.java</span></div><pre class="code-block">${escapeHtml(ch.code)}</pre><p><strong>Gợi ý:</strong> ${escapeHtml(ch.run)}</p></div>
        <div class="panel-card lesson-panel"><h3>Những lỗi thường gặp</h3><ul>${ch.notes.map(n=>`<li>${n}</li>`).join('')}</ul></div>
        <div class="panel-card lesson-panel"><div class="panel-title"><div><h3>Bài tập theo 4 mức độ</h3><p>Mỗi mức độ có nhiệm vụ và lời giải tham khảo.</p></div><span class="pill pill-info">4 Levels</span></div><div class="level-list">${ch.exercises.map((ex,i)=>`<div class="level-item"><div class="level-header"><span class="pill ${['pill-easy','pill-medium','pill-hard','pill-advanced'][i]}">${ex[0]}</span><strong>${ex[1]}</strong></div><div class="level-body"><p>${ex[1]}</p><button class="solution-toggle" data-action="toggle-solution" data-id="${ch.id}_${i}">Xem lời giải tham khảo +</button><div class="solution-box" id="solution_${ch.id}_${i}"><pre class="code-block">${escapeHtml(ex[2])}</pre></div></div></div>`).join('')}</div></div>
        <div class="hero-actions" style="margin-top:18px"><button class="btn btn-primary" data-view="practice">Luyện bài tập trong ngân hàng →</button><button class="btn btn-soft" data-action="next-chapter" data-id="${ch.id}">Chương tiếp theo</button></div>
      </section></div>`;
  }

  function renderPractice() {
    const filtered = problems.filter(p => (state.practiceFilter==='all'||p.level===state.practiceFilter) && (`${p.title} ${p.statement} ${p.chapter}`.toLowerCase().includes(state.practiceSearch.toLowerCase())));
    return `<div class="page-heading"><div class="section-kicker">EXERCISE BANK</div><h1>Ngân hàng bài tập Java</h1><p>Các bài tập được chia thành bốn mức độ: Dễ, Trung bình, Khó và Nâng cao. Mỗi bài mẫu có năm bộ test; mỗi test đúng được 2 điểm.</p></div>
      <div class="toolbar"><input class="field search-field" id="practiceSearch" value="${escapeHtml(state.practiceSearch)}" placeholder="Tìm bài tập, chủ đề...">${['all','Dễ','Trung bình','Khó','Nâng cao'].map(level=>`<button class="filter-chip ${state.practiceFilter===level?'active':''}" data-action="filter-practice" data-level="${level}">${level==='all'?'Tất cả mức':level}</button>`).join('')}</div>
      <div class="practice-grid">${filtered.map(p=>`<article class="problem-card"><div class="problem-card-top"><span class="pill ${levelClass(p.level)}">${p.level}</span><span class="chapter-tag">${chapterById(p.chapter).number} · Java</span></div><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.statement)}</p><div class="problem-meta"><span>5 bộ test</span><span>·</span><span>10 điểm</span></div><div class="problem-actions"><button class="btn btn-soft btn-small" data-action="view-problem" data-id="${p.id}">Chi tiết</button><button class="btn btn-primary btn-small" data-action="practice-problem" data-id="${p.id}">Làm bài →</button></div></article>`).join('') || `<div class="empty-state">Không tìm thấy bài tập phù hợp.</div>`}</div>
      <div class="notice" style="margin-top:18px">Lưu ý: Các bài tập mẫu được biên soạn để minh họa website. Giảng viên có thể thêm, sửa, xóa bài tập và bộ test trong khu vực Giảng viên. Dữ liệu LocalStorage chỉ tồn tại trên trình duyệt/thiết bị đã tạo dữ liệu.</div>`;
  }

  function renderProblemModal(p) {
    const body = `<div class="modal-backdrop" data-action="close-modal"><div class="modal" role="dialog" aria-modal="true"><button class="modal-close" data-action="close-modal">Đóng ✕</button><span class="pill ${levelClass(p.level)}">${p.level}</span><h3 style="margin-top:14px">${escapeHtml(p.title)}</h3><p>${escapeHtml(p.statement)}</p><div class="notice">Bộ test: ${p.tests.length} · Tổng điểm tối đa: ${p.tests.length*2}. Dùng Java class Main và đọc dữ liệu từ System.in.</div><h4 style="font-size:11px;margin:17px 0 8px">Mã khởi tạo</h4><pre class="code-block">${escapeHtml(p.starter)}</pre><button class="btn btn-primary" data-action="practice-problem" data-id="${p.id}">Bắt đầu làm bài →</button></div></div>`;
    $('#modal-root')?.remove(); document.body.insertAdjacentHTML('beforeend', `<div id="modal-root">${body}</div>`);
  }

  function renderTeacherLogin() {
    return `<div class="page-heading"><div class="section-kicker">TEACHER WORKSPACE</div><h1>Khu vực giảng viên</h1><p>Quản lý ngân hàng bài tập, thiết lập bộ đề và theo dõi kết quả sinh viên.</p></div>
      <div class="panel-card" style="max-width:520px;margin:0 auto;padding:28px"><div class="stat-icon" style="width:44px;height:44px;font-size:20px;margin-bottom:15px">♙</div><h3 style="font-size:19px;margin:0 0 7px">Đăng nhập giảng viên</h3><p class="muted" style="font-size:11px;line-height:1.7">Đây là cơ chế phân quyền demo phía giao diện. Mật khẩu mẫu được ghi trong README và có thể thay trong app.js. Không dùng cơ chế này để bảo vệ dữ liệu nhạy cảm trên môi trường thật.</p><form id="teacherLoginForm"><div class="form-group"><label class="label" for="teacherPassword">Mật khẩu giảng viên</label><input class="field" id="teacherPassword" type="password" required placeholder="Nhập mật khẩu"></div><button class="btn btn-primary" type="submit" style="width:100%">Đăng nhập →</button></form></div>`;
  }

  function teacherProblemsPanel() {
    const p = state.editingProblem ? problemById(state.editingProblem) : null;
    return `<div class="teacher-grid"><div class="panel-card"><div class="panel-title"><div><h3>${p?'Cập nhật bài tập':'Tạo bài tập mới'}</h3><p>Điền đề bài, mức độ và năm bộ test.</p></div>${p?`<button class="text-action" data-action="cancel-edit">Hủy sửa</button>`:''}</div>
      <form id="problemForm">
        <input type="hidden" id="problemId" value="${p?escapeHtml(p.id):''}">
        <div class="form-group"><label class="label">Tên bài tập</label><input class="field" id="problemTitle" required maxlength="100" value="${escapeHtml(p?.title||'')}" placeholder="Ví dụ: Tính tổng hai số"></div>
        <div class="form-grid"><div class="form-group"><label class="label">Chương</label><select class="select" id="problemChapter">${chapters.map(c=>`<option value="${c.id}" ${p?.chapter===c.id?'selected':''}>${c.number} · ${c.title}</option>`).join('')}</select></div><div class="form-group"><label class="label">Mức độ</label><select class="select" id="problemLevel">${['Dễ','Trung bình','Khó','Nâng cao'].map(l=>`<option ${p?.level===l?'selected':''}>${l}</option>`).join('')}</select></div></div>
        <div class="form-group"><label class="label">Đề bài</label><textarea class="textarea" id="problemStatement" required placeholder="Mô tả đầu vào, yêu cầu và đầu ra...">${escapeHtml(p?.statement||'')}</textarea></div>
        <div class="form-group"><label class="label">Mã khởi tạo (Java)</label><textarea class="textarea" id="problemStarter" style="min-height:145px" placeholder="public class Main { ... }">${escapeHtml(p?.starter||'import java.util.Scanner;\npublic class Main {\n public static void main(String[] args) {\n  Scanner sc = new Scanner(System.in);\n }\n}')}</textarea></div>
        <div class="form-group"><label class="label">Lời giải tham khảo (chỉ giảng viên xem)</label><textarea class="textarea" id="problemSolution" placeholder="Mã lời giải hoàn chỉnh...">${escapeHtml(p?.solution||'')}</textarea></div>
        <div class="form-group"><label class="label">Năm bộ test (mỗi bộ gồm dữ liệu vào và kết quả mong đợi)</label><p class="muted" style="font-size:10px;line-height:1.6;margin:0 0 10px">Mỗi test đúng sẽ được 2 điểm. Không để lộ đầu ra mong đợi trong giao diện sinh viên.</p><div id="testEditor">${Array.from({length:5},(_,i)=>`<div class="test-row"><span class="test-index">T${i+1}</span><textarea class="textarea" id="testInput${i}" placeholder="Input test ${i+1}">${escapeHtml(p?.tests?.[i]?.[0]||'')}</textarea><textarea class="textarea" id="testOutput${i}" placeholder="Expected output ${i+1}">${escapeHtml(p?.tests?.[i]?.[1]||'')}</textarea></div>`).join('')}</div></div>
        <button class="btn btn-primary" type="submit">${p?'Lưu thay đổi':'Lưu bài tập'} →</button>
      </form></div>
      <div class="panel-card"><div class="panel-title"><div><h3>Danh sách bài tập</h3><p>${problems.length} bài đang lưu trên trình duyệt</p></div><button class="btn btn-soft btn-small" data-action="export-data">Xuất dữ liệu JSON</button></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Tên bài</th><th>Mức</th><th>Test</th><th>Thao tác</th></tr></thead><tbody>${problems.map(item=>`<tr><td><strong>${escapeHtml(item.title)}</strong></td><td><span class="pill ${levelClass(item.level)}">${item.level}</span></td><td>${item.tests.length}/5</td><td><button class="text-action" data-action="edit-problem" data-id="${item.id}">Sửa</button> · <button class="text-action" data-action="delete-problem" data-id="${item.id}">Xóa</button></td></tr>`).join('')}</tbody></table></div></div></div>`;
  }

  function teacherAssignmentsPanel() {
    return `<div class="teacher-grid"><div class="panel-card"><div class="panel-title"><div><h3>Tạo bộ đề / bài kiểm tra</h3><p>Chọn danh sách bài tập đã chuẩn bị.</p></div></div><form id="assignmentForm"><div class="form-group"><label class="label">Tên bộ đề</label><input class="field" id="assignmentTitle" required placeholder="Ví dụ: Kiểm tra giữa kỳ"></div><div class="form-group"><label class="label">Hình thức</label><select class="select" id="assignmentType"><option value="check">Kiểm tra · 1 bài</option><option value="exam">Thi · 2 đến 3 bài</option></select></div><div class="form-group"><label class="label">Mô tả</label><textarea class="textarea" id="assignmentDescription" style="min-height:70px" placeholder="Nội dung hoặc lưu ý cho sinh viên"></textarea></div><div class="form-group"><label class="label">Chọn bài tập đưa vào bộ đề</label><div class="assignment-list">${problems.map(p=>`<label class="assignment-row"><input type="checkbox" name="assignmentProblem" value="${p.id}"><span><strong>${escapeHtml(p.title)}</strong><small>${p.level} · ${chapterById(p.chapter).title} · ${p.tests.length} test</small></span></label>`).join('')}</div></div><button class="btn btn-primary" type="submit">Lưu bộ đề →</button></form></div>
      <div class="panel-card"><div class="panel-title"><div><h3>Bộ đề đã lưu</h3><p>Sinh viên sẽ nhìn thấy các bộ đề ở màn hình Kiểm tra / Thi.</p></div></div>${assignments.length?`<div class="assignment-list">${assignments.map(a=>`<div class="assignment-row"><div class="mini-icon">${a.type==='exam'?'▣':'✓'}</div><div style="flex:1"><strong>${escapeHtml(a.title)}</strong><small>${a.type==='exam'?'Đề thi':'Bài kiểm tra'} · ${(a.problemIds||[]).length} bài · ${escapeHtml(a.description||'')}</small></div><button class="text-action" data-action="delete-assignment" data-id="${a.id}">Xóa</button></div>`).join('')}</div>`:`<div class="empty-state">Chưa có bộ đề.</div>`}</div></div>`;
  }

  function teacherSettingsPanel() {
    return `<div class="panel-card" style="max-width:860px"><div class="panel-title"><div><h3>Cấu hình và dữ liệu</h3><p>Thông tin vận hành website Bài tập 27.</p></div></div>
      <div class="notice success-notice"><strong>Judge0 / Netlify Function:</strong> Khi triển khai qua Netlify với thư mục functions được build, website gửi mã Java đến <code>/.netlify/functions/judge</code>. Hàm này gọi Judge0 CE để biên dịch và chạy 5 bộ test ở phía máy chủ.</div>
      <ul style="font-size:11px;color:#61718a;line-height:1.9;padding-left:18px"><li>Endpoint mặc định: <code>https://ce.judge0.com</code>.</li><li>Language ID cho Java CE: <strong>62</strong>.</li><li>Nếu Judge0 yêu cầu xác thực, cấu hình biến môi trường <code>JUDGE0_API_KEY</code> trong Netlify. Có thể đổi endpoint bằng <code>JUDGE0_ENDPOINT</code>.</li><li>Không nhập API key bí mật trực tiếp trong mã frontend.</li><li>Đăng bằng thao tác kéo thả file tĩnh có thể không build Netlify Function. Để dùng chấm Java thật, nên deploy bằng GitHub/Netlify build hoặc Netlify CLI.</li></ul>
      <div class="notice" style="margin-top:15px"><strong>Giới hạn LocalStorage:</strong> Danh sách bài tập, bộ đề và kết quả đang lưu trên trình duyệt đang sử dụng. Muốn chia sẻ giữa máy giảng viên và nhiều máy sinh viên cần bổ sung backend/database và xác thực phía máy chủ.</div>
      <div class="toolbar"><button class="btn btn-soft" data-action="export-data">Tải backup JSON</button><label class="btn btn-soft" for="importFile">Nhập backup JSON</label><input type="file" id="importFile" accept="application/json" hidden><button class="btn btn-danger" data-action="reset-demo">Khôi phục dữ liệu mẫu</button></div>
      <p class="muted" style="font-size:10px">Mật khẩu demo giảng viên: <code>java2026</code> (đổi tại hằng số TEACHER_PASSWORD trong app.js). Đây chỉ là phân quyền giao diện, không phải cơ chế bảo mật thực tế.</p>
    </div>`;
  }

  function renderTeacher() {
    if (!state.teacherAuth) return renderTeacherLogin();
    const content = state.teacherTab==='problems' ? teacherProblemsPanel() : state.teacherTab==='assignments' ? teacherAssignmentsPanel() : teacherSettingsPanel();
    return `<div class="page-heading"><div class="section-kicker">TEACHER WORKSPACE</div><h1>Quản lý học phần</h1><p>Tạo bài tập, thiết lập bộ test, tổ chức bài kiểm tra và đề thi. Dữ liệu được lưu trong LocalStorage trên trình duyệt hiện tại.</p></div>
      <div class="panel-card" style="margin-bottom:15px;padding:13px 16px;display:flex;align-items:center;justify-content:space-between;gap:15px"><div style="font-size:11px;color:#4c5e78"><strong style="color:#1b2c48">Chế độ giảng viên</strong><span style="margin-left:8px">Đã đăng nhập bản demo</span></div><button class="btn btn-danger btn-small" data-action="teacher-logout">Đăng xuất</button></div>
      <div class="teacher-tabs"><button class="tab-btn ${state.teacherTab==='problems'?'active':''}" data-action="teacher-tab" data-tab="problems">Tạo / quản lý bài tập</button><button class="tab-btn ${state.teacherTab==='assignments'?'active':''}" data-action="teacher-tab" data-tab="assignments">Tạo bộ đề</button><button class="tab-btn ${state.teacherTab==='settings'?'active':''}" data-action="teacher-tab" data-tab="settings">Cấu hình & backup</button></div>${content}`;
  }

  function renderStudentIdentity() {
    return `<div class="student-layout"><aside class="student-summary"><span class="eyebrow">STUDENT PORTAL</span><h3>Kiểm tra kiến thức.<br>Chứng minh cách giải.</h3><p>Nhập thông tin cá nhân, chọn hình thức đánh giá và làm bài trực tiếp trên hệ thống. Mỗi bài có 5 bộ test, mỗi test đúng được 2 điểm.</p><div class="student-step"><span class="step-no">1</span><div><strong>Thông tin sinh viên</strong><small>Họ tên và mã số sinh viên</small></div></div><div class="student-step"><span class="step-no">2</span><div><strong>Chọn hình thức</strong><small>Kiểm tra một bài hoặc thi 2–3 bài</small></div></div><div class="student-step"><span class="step-no">3</span><div><strong>Viết lời giải Java</strong><small>Nộp bài và nhận điểm theo bộ test</small></div></div></aside>
      <section class="panel-card"><div class="panel-title"><div><h3>Thông tin dự thi</h3><p>Vui lòng nhập chính xác thông tin trước khi tiếp tục.</p></div><span class="pill pill-info">Sinh viên</span></div><form id="studentInfoForm"><div class="form-group"><label class="label">Họ và tên</label><input class="field" id="studentName" required maxlength="80" placeholder="Nhập họ tên đầy đủ"></div><div class="form-group"><label class="label">Mã số sinh viên</label><input class="field" id="studentId" required maxlength="30" placeholder="Ví dụ: 241A010770"></div><div class="form-group"><label class="label">Chọn phần thực hành</label><div class="choice-grid"><label class="choice-card selected" id="modeCheckCard"><input type="radio" name="studentMode" value="check" checked> <strong>Kiểm tra</strong><small>Chọn một bài tập từ danh sách do giảng viên chuẩn bị.</small></label><label class="choice-card" id="modeExamCard"><input type="radio" name="studentMode" value="exam"> <strong>Thi</strong><small>Chọn từ hai đến ba bài tập trong bộ đề có sẵn.</small></label></div></div><button class="btn btn-primary" type="submit" style="width:100%">Tiếp tục chọn đề →</button></form></section></div>`;
  }

  function renderStudentPackages() {
    const type = state.mode;
    const items = assignments.filter(a=>a.type===type && (a.problemIds||[]).some(id=>problemById(id)));
    return `<div class="page-heading"><div class="section-kicker">STUDENT PORTAL · STEP 2</div><h1>Chọn ${type==='check'?'bài kiểm tra':'đề thi'}</h1><p>Xin chào <strong>${escapeHtml(state.student.name)}</strong> · MSSV: <strong>${escapeHtml(state.student.id)}</strong>. Chọn một bộ ${type==='check'?'kiểm tra':'đề thi'} đã được giảng viên chuẩn bị.</p></div><div class="panel-card"><div class="panel-title"><div><h3>${type==='check'?'Danh sách bài kiểm tra':'Danh sách đề thi'}</h3><p>${items.length} bộ đề đang khả dụng trên thiết bị này.</p></div><button class="text-action" data-action="student-back">← Quay lại</button></div>${items.length?`<div class="cards-grid">${items.map(a=>`<button class="choice-card" style="text-align:left" data-action="select-package" data-id="${a.id}"><span class="pill ${type==='exam'?'pill-advanced':'pill-info'}">${type==='exam'?'Đề thi':'Kiểm tra'}</span><strong style="margin-top:10px">${escapeHtml(a.title)}</strong><small>${escapeHtml(a.description||'')}<br>${(a.problemIds||[]).filter(id=>problemById(id)).length} bài tập</small><span class="text-action" style="margin-top:12px">Chọn bộ đề →</span></button>`).join('')}</div>`:`<div class="empty-state">Giảng viên chưa tạo bộ ${type==='check'?'kiểm tra':'đề thi'} nào. Hãy đăng nhập khu vực Giảng viên để tạo bộ đề trước.</div>`}</div>`;
  }

  function renderStudentChooseTasks() {
    const pack = assignments.find(a=>a.id===state.activePackage);
    if (!pack) { state.studentStep=1; return renderStudentPackages(); }
    const list = (pack.problemIds||[]).map(problemById).filter(Boolean);
    const selectedCount = state.selectedProblemIds.length;
    return `<div class="page-heading"><div class="section-kicker">STUDENT PORTAL · STEP 3</div><h1>Chọn bài tập thực hiện</h1><p>${escapeHtml(pack.title)} · ${state.mode==='check'?'Chọn đúng 1 bài tập.':'Chọn từ 2 đến 3 bài tập để làm bài thi.'}</p></div><div class="panel-card"><div class="panel-title"><div><h3>${escapeHtml(pack.title)}</h3><p>${escapeHtml(pack.description||'')}</p></div><button class="text-action" data-action="student-packages-back">← Chọn bộ khác</button></div><div class="assignment-list">${list.map(p=>`<label class="assignment-row"><input type="${state.mode==='check'?'radio':'checkbox'}" name="studentProblem" value="${p.id}" ${state.selectedProblemIds.includes(p.id)?'checked':''}><span style="flex:1"><strong>${escapeHtml(p.title)}</strong><small>${p.level} · ${p.tests.length} bộ test · tối đa 10 điểm</small></span><span class="pill ${levelClass(p.level)}">${p.level}</span></label>`).join('')}</div><div class="toolbar" style="justify-content:space-between"><span class="muted" style="font-size:10px">Đã chọn: <strong id="selectedTaskCount">${selectedCount}</strong> bài</span><button class="btn btn-primary" data-action="start-assessment">Bắt đầu làm bài →</button></div></div>`;
  }

  function renderAssessment() {
    const taskList = state.selectedProblemIds.map(problemById).filter(Boolean);
    const max = taskList.length * 10;
    return `<div class="page-heading"><div class="section-kicker">JAVA PRACTICE · LIVE GRADING</div><h1>${state.mode==='exam'?'Bài thi':'Bài kiểm tra'} lập trình Java</h1><p>Sinh viên: <strong>${escapeHtml(state.student.name)}</strong> · MSSV: <strong>${escapeHtml(state.student.id)}</strong> · ${taskList.length} bài · Tối đa ${max} điểm.</p></div>
      <div class="panel-card" style="margin-bottom:14px"><div class="panel-title"><div><h3>Chế độ chấm điểm</h3><p>Ưu tiên chạy Java thật trên Judge0. Chế độ đối chiếu thủ công chỉ dùng khi dịch vụ chạy mã chưa khả dụng.</p></div></div><div class="toolbar"><button class="filter-chip ${state.gradingMode==='judge'?'active':''}" data-action="grading-mode" data-mode="judge">Biên dịch Java (Judge0)</button><button class="filter-chip ${state.gradingMode==='manual'?'active':''}" data-action="grading-mode" data-mode="manual">Nhập đầu ra để đối chiếu</button></div>${state.gradingMode==='manual'?`<div class="notice">Chế độ thủ công không biên dịch mã Java. Sinh viên tự chạy chương trình trong IDE, nhập đầu ra tương ứng để hệ thống so sánh với đáp án mẫu.</div>`:`<div class="notice success-notice">Khi Netlify Function được triển khai và Judge0 sẵn sàng, mã nguồn sẽ được biên dịch và chạy độc lập với từng bộ input. Mỗi test đúng được 2 điểm.</div>`}${state.judgeError?`<div class="notice danger-notice" style="margin-top:10px">${escapeHtml(state.judgeError)}</div>`:''}</div>
      ${taskList.map((p,i)=>`<section class="panel-card student-task"><div class="student-task-head"><div><span class="pill ${levelClass(p.level)}">${p.level}</span><h3 style="margin-top:9px">${i+1}. ${escapeHtml(p.title)}</h3><p>${escapeHtml(p.statement)}</p></div><span class="pill pill-info">10 điểm</span></div><div class="notice">Dùng <code>public class Main</code>. Đọc dữ liệu từ <code>System.in</code> và in kết quả ra <code>System.out</code>. Không in lời nhắc thừa.</div><div class="editor-label"><span>JAVA SOURCE CODE</span><span>Main.java · OpenJDK</span></div><textarea class="editor" id="code_${p.id}" spellcheck="false">${escapeHtml(p.starter)}</textarea>${state.gradingMode==='manual'?`<div class="manual-output"><strong style="grid-column:1/-1;font-size:10px;color:#4d617d">Đầu ra tự chạy · nhập kết quả cho từng test</strong>${p.tests.map((t,j)=>`<label>Test ${j+1} · Input: <code>${escapeHtml(t[0])}</code><textarea class="textarea" id="manual_${p.id}_${j}" placeholder="Nhập output của chương trình"></textarea></label>`).join('')}</div>`:''}<div id="result_${p.id}" class="test-result" aria-live="polite"></div></section>`).join('')}
      <div class="panel-card"><div class="panel-title"><div><h3>Nộp toàn bộ bài</h3><p>Hệ thống sẽ chấm 5 test cho từng bài, mỗi test tối đa 2 điểm.</p></div><span class="pill pill-info">${max} điểm</span></div><button class="btn btn-primary" id="submitAssessment" data-action="submit-assessment" style="width:100%">${state.gradingMode==='judge'?'Biên dịch, chạy test và nộp bài':'Đối chiếu đầu ra và nộp bài'} →</button><div id="submissionStatus" style="margin-top:12px"></div><div id="scoreResult"></div></div>`;
  }

  function renderStudent() {
    if (state.studentStep===0) return renderStudentIdentity();
    if (state.studentStep===1) return renderStudentPackages();
    if (state.studentStep===2) return renderStudentChooseTasks();
    if (state.studentStep===3) return renderAssessment();
    return renderStudentIdentity();
  }

  function renderResults() {
    const ordered = [...results].reverse();
    return `<div class="page-heading"><div class="section-kicker">ASSESSMENT RESULTS</div><h1>Kết quả chấm điểm</h1><p>Lịch sử lượt nộp được lưu cục bộ trên trình duyệt hiện tại. Giảng viên có thể xuất dữ liệu CSV để tổng hợp.</p></div><div class="panel-card"><div class="panel-title"><div><h3>Lịch sử sinh viên</h3><p>${results.length} lượt nộp đã lưu</p></div><button class="btn btn-soft btn-small" data-action="export-csv">Xuất CSV</button></div>${ordered.length?`<div class="table-wrap"><table class="data-table"><thead><tr><th>Thời gian</th><th>Họ tên</th><th>MSSV</th><th>Hình thức</th><th>Số bài</th><th>Điểm</th></tr></thead><tbody>${ordered.map(r=>`<tr><td>${dateText(r.createdAt)}</td><td><strong>${escapeHtml(r.studentName)}</strong></td><td>${escapeHtml(r.studentId)}</td><td>${r.modeLabel}</td><td>${r.problemCount}</td><td><strong>${r.score}/${r.maxScore}</strong></td></tr>`).join('')}</tbody></table></div>`:`<div class="empty-state">Chưa có lượt nộp. Kết quả sẽ hiển thị tại đây sau khi sinh viên hoàn thành bài kiểm tra hoặc bài thi.</div>`}</div>`;
  }

  function render() {
    setNav();
    if (state.view==='home') app.innerHTML = renderHome();
    else if (state.view==='theory') app.innerHTML = renderTheory();
    else if (state.view==='practice') app.innerHTML = renderPractice();
    else if (state.view==='teacher') app.innerHTML = renderTeacher();
    else if (state.view==='student') app.innerHTML = renderStudent();
    else if (state.view==='results') app.innerHTML = renderResults();
    else app.innerHTML = renderHome();
    const root = $('#app'); if (root) root.focus?.();
  }

  function openNewPractice(id) {
    const p = problemById(id); if (!p) return;
    state.pendingProblemId=p.id; state.studentStep=0; state.student=null;
    state.mode='check'; state.activePackage=null; state.selectedProblemIds=[]; state.gradingMode='judge'; state.judgeError=''; state.assessmentDone=false;
    go('student');
  }

  function choosePackage(id) {
    const pack = assignments.find(a=>a.id===id); if(!pack) return;
    state.activePackage=id;
    const tasks=(pack.problemIds||[]).filter(pid=>problemById(pid));
    state.selectedProblemIds=state.mode==='check' ? tasks.slice(0,1) : tasks.slice(0,Math.min(2,tasks.length));
    state.studentStep=2; render();
  }

  function updateSelectedProblems() {
    const values=$$('input[name="studentProblem"]:checked').map(input=>input.value);
    state.selectedProblemIds=values;
    const count=$('#selectedTaskCount'); if(count)count.textContent=values.length;
  }

  function renderTestResult(p, resultsForProblem) {
    const target=$(`#result_${p.id}`); if(!target)return;
    target.innerHTML=resultsForProblem.map((r,i)=>`<div class="test-result-item ${r.passed?'pass':'fail'}"><strong>Test ${i+1}</strong><br>${r.passed?'Đúng +2':'Sai +0'}<br><small>${escapeHtml(r.status||'')}</small></div>`).join('');
  }

  const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
  async function judgeOneTest(sourceCode, stdin, expectedOutput) {
    const createResponse = await fetch('/.netlify/functions/judge', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({action:'create', sourceCode, stdin})
    });
    const created = await createResponse.json().catch(()=>({}));
    if (!createResponse.ok || !created.token) throw new Error(created.error || created.message || `Không tạo được lượt chạy (HTTP ${createResponse.status}).`);
    for (let attempt=0; attempt<35; attempt++) {
      await delay(900);
      const pollResponse = await fetch('/.netlify/functions/judge', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({action:'poll', token:created.token, expectedOutput})
      });
      const data = await pollResponse.json().catch(()=>({}));
      if (!pollResponse.ok || data.error) throw new Error(data.error || data.message || `Không lấy được kết quả (HTTP ${pollResponse.status}).`);
      if (!data.pending) return data;
    }
    throw new Error('Judge0 đang xử lý quá lâu. Vui lòng nộp lại sau ít phút.');
  }

  async function submitAssessment() {
    if (state.assessmentDone) { toast('Lượt này đã nộp. Hãy tạo lượt mới để làm lại.'); return; }
    const tasks=state.selectedProblemIds.map(problemById).filter(Boolean);
    if(!tasks.length)return;
    const button=$('#submitAssessment'), status=$('#submissionStatus');
    if(button){button.disabled=true;button.textContent='Đang chấm bài...';}
    if(status)status.innerHTML='<div class="notice"><span class="spinner" style="display:inline-block;vertical-align:middle;margin-right:8px"></span>Đang xử lý các bộ test. Không đóng trang trong lúc hệ thống chấm điểm.</div>';
    let allScores=[];
    try {
      for(const p of tasks){
        const source=$(`#code_${p.id}`)?.value||'';
        if(!source.trim())throw new Error(`Bạn chưa nhập lời giải cho bài: ${p.title}`);
        let testResults=[];
        if(state.gradingMode==='judge'){
          // Run five independent submissions concurrently; expected outputs stay on the server.
          testResults=await Promise.all(p.tests.map(t=>judgeOneTest(source,t[0],t[1])));
        } else {
          testResults=p.tests.map((t,i)=>{
            const actual=$(`#manual_${p.id}_${i}`)?.value??'';
            return {passed:normalizeOutput(actual)===normalizeOutput(t[1]),status:'Đối chiếu thủ công'};
          });
        }
        renderTestResult(p,testResults);
        allScores.push({problemId:p.id,title:p.title,passed:testResults.filter(t=>t.passed).length,results:testResults,score:testResults.filter(t=>t.passed).length*2});
      }
      const score=allScores.reduce((sum,item)=>sum+item.score,0), maxScore=tasks.length*10;
      const record={id:uid('result'),studentName:state.student.name,studentId:state.student.id,mode:state.mode,modeLabel:state.mode==='exam'?'Thi':'Kiểm tra',problemCount:tasks.length,score,maxScore,details:allScores,createdAt:new Date().toISOString(),gradingMode:state.gradingMode};
      results.push(record); saveAll(); state.assessmentDone=true; state.latestScore=record;
      if(status)status.innerHTML='<div class="notice success-notice">Đã chấm xong. Kết quả được lưu trong lịch sử trên trình duyệt này.</div>';
      $('#scoreResult').innerHTML=`<div class="score-banner"><div><strong>HOÀN THÀNH ${record.modeLabel.toUpperCase()}</strong><span class="muted" style="display:block;margin-top:5px;font-size:10px">${allScores.map(s=>`${escapeHtml(s.title)}: ${s.passed}/5 test`).join(' · ')}</span></div><div class="score-number">${score}<small style="font-size:13px;color:#71958e">/${maxScore}</small></div></div><div class="toolbar"><button class="btn btn-soft" data-action="student-new">Lượt làm mới</button><button class="btn btn-dark" data-view="results">Xem lịch sử kết quả</button></div>`;
      if(button){button.disabled=true;button.textContent='Đã nộp bài ✓';}
      toast(`Đã chấm xong: ${score}/${maxScore} điểm.`);
    } catch(error) {
      state.judgeError=state.gradingMode==='judge' ? `Không thể chấm qua Judge0: ${error.message} Bạn có thể thử lại sau hoặc chuyển sang chế độ nhập đầu ra để đối chiếu.` : error.message;
      if(status)status.innerHTML=`<div class="notice danger-notice">${escapeHtml(state.judgeError)}</div>`;
      if(button){button.disabled=false;button.textContent='Thử nộp lại';}
      // Render mode toggle and manual fields while preserving typed source.
      const currentCodes={};tasks.forEach(p=>currentCodes[p.id]=$(`#code_${p.id}`)?.value||'');
      if(state.gradingMode==='judge'){
        const errorText=state.judgeError; state.gradingMode='manual'; render(); state.judgeError=errorText;
        tasks.forEach(p=>{const box=$(`#code_${p.id}`);if(box)box.value=currentCodes[p.id];});
        const notice=$('#submissionStatus');if(notice)notice.innerHTML=`<div class="notice danger-notice">${escapeHtml(errorText)} Hệ thống đã chuyển sang chế độ đối chiếu thủ công; hãy kiểm tra và nhập output của từng test rồi nộp lại.</div>`;
      }
      toast('Chưa thể chấm Java tự động. Kiểm tra cấu hình Judge0 hoặc dùng chế độ thủ công.');
    }
  }

  function saveProblem(form) {
    const id=$('#problemId').value||uid('problem');
    const tests=Array.from({length:5},(_,i)=>[$(`#testInput${i}`).value,$(`#testOutput${i}`).value]);
    if(tests.some(t=>!t[0].trim()||!t[1].trim())){toast('Vui lòng nhập đủ input và output cho cả 5 bộ test.');return;}
    const item={id,title:$('#problemTitle').value.trim(),chapter:$('#problemChapter').value,level:$('#problemLevel').value,points:10,statement:$('#problemStatement').value.trim(),starter:$('#problemStarter').value,solution:$('#problemSolution').value,tests,updatedAt:new Date().toISOString()};
    if(!item.title||!item.statement){toast('Vui lòng nhập tên bài và đề bài.');return;}
    const index=problems.findIndex(p=>p.id===id);
    if(index>=0)problems[index]=item;else problems.push(item);
    saveAll();state.editingProblem=null;toast(index>=0?'Đã cập nhật bài tập.':'Đã tạo bài tập mới.');render();
  }

  function saveAssignment() {
    const title=$('#assignmentTitle').value.trim(),type=$('#assignmentType').value,description=$('#assignmentDescription').value.trim();
    const problemIds=$$('input[name="assignmentProblem"]:checked').map(x=>x.value);
    if(!title){toast('Vui lòng nhập tên bộ đề.');return;}
    if(type==='check'&&problemIds.length!==1){toast('Bài kiểm tra cần chọn đúng 1 bài tập.');return;}
    if(type==='exam'&&(problemIds.length<2||problemIds.length>3)){toast('Đề thi cần chọn từ 2 đến 3 bài tập.');return;}
    assignments.push({id:uid('assign'),title,type,description,problemIds,createdAt:new Date().toISOString()});
    saveAll();toast('Đã lưu bộ đề. Sinh viên có thể nhìn thấy trên cùng trình duyệt.');render();
  }

  function download(name, content, type='application/json') {
    const blob=new Blob([content],{type});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;a.click();URL.revokeObjectURL(url);
  }
  function exportData(){download('241A010770_BT27_backup.json',JSON.stringify({problems,assignments,results},null,2));}
  function exportCsv(){const rows=[['Thoi gian','Ho ten','MSSV','Hinh thuc','So bai','Diem','Toi da'],...results.map(r=>[dateText(r.createdAt),r.studentName,r.studentId,r.modeLabel,r.problemCount,r.score,r.maxScore])];const csv='\uFEFF'+rows.map(row=>row.map(x=>`"${String(x??'').replace(/"/g,'""')}"`).join(',')).join('\n');download('241A010770_BT27_ket_qua.csv',csv,'text/csv;charset=utf-8');}

  document.addEventListener('click', event => {
    const viewBtn=event.target.closest('[data-view]');
    if(viewBtn && viewBtn.dataset.view){event.preventDefault();go(viewBtn.dataset.view);return;}
    const btn=event.target.closest('[data-action]');if(!btn)return;
    const action=btn.dataset.action,id=btn.dataset.id;
    if(action==='open-chapter'){state.chapter=id;go('theory');}
    else if(action==='set-chapter'){state.chapter=id;render();}
    else if(action==='next-chapter'){const i=chapters.findIndex(c=>c.id===id);state.chapter=chapters[(i+1)%chapters.length].id;render();window.scrollTo(0,0);}
    else if(action==='toggle-solution'){const box=$(`#solution_${id}`);box?.classList.toggle('open');btn.textContent=box?.classList.contains('open')?'Ẩn lời giải −':'Xem lời giải tham khảo +';}
    else if(action==='filter-practice'){state.practiceFilter=btn.dataset.level;render();}
    else if(action==='view-problem'){const p=problemById(id);if(p)renderProblemModal(p);}
    else if(action==='close-modal'){if(event.target===btn)$('#modal-root')?.remove();}
    else if(action==='practice-problem'){ $('#modal-root')?.remove();openNewPractice(id); }
    else if(action==='teacher-logout'){state.teacherAuth=false;state.editingProblem=null;render();}
    else if(action==='teacher-tab'){state.teacherTab=btn.dataset.tab;state.editingProblem=null;render();}
    else if(action==='cancel-edit'){state.editingProblem=null;render();}
    else if(action==='edit-problem'){state.editingProblem=id;render();window.scrollTo(0,0);}
    else if(action==='delete-problem'){if(confirm('Xóa bài tập này khỏi ngân hàng?')){problems=problems.filter(p=>p.id!==id);assignments=assignments.map(a=>({...a,problemIds:a.problemIds.filter(pid=>pid!==id)}));saveAll();render();toast('Đã xóa bài tập.');}}
    else if(action==='delete-assignment'){if(confirm('Xóa bộ đề này?')){assignments=assignments.filter(a=>a.id!==id);saveAll();render();}}
    else if(action==='export-data'){exportData();toast('Đã xuất backup JSON.');}
    else if(action==='export-csv'){exportCsv();toast('Đã xuất bảng kết quả CSV.');}
    else if(action==='reset-demo'){if(confirm('Khôi phục toàn bộ dữ liệu mẫu? Dữ liệu hiện tại sẽ bị thay thế.')){problems=clone(defaultProblems);assignments=clone(defaultAssignments);results=[];saveAll();state.editingProblem=null;render();toast('Đã khôi phục dữ liệu mẫu.');}}
    else if(action==='select-package'){choosePackage(id);}
    else if(action==='student-back'){state.studentStep=0;render();}
    else if(action==='student-packages-back'){state.studentStep=1;state.activePackage=null;render();}
    else if(action==='start-assessment'){
      updateSelectedProblems();const n=state.selectedProblemIds.length;
      if(state.mode==='check'&&n!==1){toast('Phần kiểm tra cần chọn đúng 1 bài.');return;}
      if(state.mode==='exam'&&(n<2||n>3)){toast('Phần thi cần chọn từ 2 đến 3 bài.');return;}
      state.studentStep=3;state.assessmentDone=false;state.gradingMode='judge';state.judgeError='';render();window.scrollTo(0,0);
    }
    else if(action==='grading-mode'){const drafts=Object.fromEntries(state.selectedProblemIds.map(pid=>[pid,$(`#code_${pid}`)?.value||'']));const manualDrafts=Object.fromEntries($$('.manual-output textarea').map(el=>[el.id,el.value]));state.gradingMode=btn.dataset.mode;state.judgeError='';render();Object.entries(drafts).forEach(([pid,value])=>{const el=$(`#code_${pid}`);if(el)el.value=value;});Object.entries(manualDrafts).forEach(([id,value])=>{const el=$(`#${id}`);if(el)el.value=value;});}
    else if(action==='submit-assessment'){submitAssessment();}
    else if(action==='student-new'){state.studentStep=0;state.student=null;state.pendingProblemId=null;state.activePackage=null;state.selectedProblemIds=[];state.assessmentDone=false;state.latestScore=null;go('student');}
  });

  document.addEventListener('submit', event => {
    if(event.target.id==='teacherLoginForm'){
      event.preventDefault();const password=$('#teacherPassword').value;
      if(password===TEACHER_PASSWORD){state.teacherAuth=true;state.teacherTab='problems';toast('Đăng nhập giảng viên thành công.');render();}
      else toast('Mật khẩu không chính xác.');
    }
    else if(event.target.id==='problemForm'){event.preventDefault();saveProblem(event.target);}
    else if(event.target.id==='assignmentForm'){event.preventDefault();saveAssignment();}
    else if(event.target.id==='studentInfoForm'){
      event.preventDefault();const name=$('#studentName').value.trim(),id=$('#studentId').value.trim();
      if(!name||!id){toast('Vui lòng nhập họ tên và mã số sinh viên.');return;}
      state.student={name,id};
      if(state.pendingProblemId){state.mode='check';state.selectedProblemIds=[state.pendingProblemId];state.pendingProblemId=null;state.studentStep=3;state.assessmentDone=false;state.gradingMode='judge';}
      else {state.mode=$('input[name="studentMode"]:checked').value;state.studentStep=1;}
      render();
    }
  });
  document.addEventListener('input', event => {
    if(event.target.id==='practiceSearch'){state.practiceSearch=event.target.value;const pos=event.target.selectionStart;render();const next=$('#practiceSearch');if(next){next.focus();next.setSelectionRange(pos,pos);}}
  });
  document.addEventListener('change', event => {
    if(event.target.name==='studentProblem')updateSelectedProblems();
    if(event.target.name==='studentMode'){
      const isCheck=event.target.value==='check';$('#modeCheckCard')?.classList.toggle('selected',isCheck);$('#modeExamCard')?.classList.toggle('selected',!isCheck);
    }
    if(event.target.id==='importFile'&&event.target.files?.[0]){
      const file=event.target.files[0],reader=new FileReader();reader.onload=()=>{try{const data=JSON.parse(reader.result);if(!Array.isArray(data.problems)||!Array.isArray(data.assignments))throw new Error('Tập tin backup không đúng định dạng.');problems=data.problems;assignments=data.assignments;results=Array.isArray(data.results)?data.results:[];saveAll();render();toast('Đã nhập dữ liệu backup.');}catch(err){toast(err.message);}};reader.readAsText(file);
    }
  });
  $('#mobileMenu')?.addEventListener('click',()=>$('#mainNav').classList.toggle('open'));
  $$('.nav-link').forEach(button=>button.addEventListener('click',()=>go(button.dataset.view)));
  render();
})();
