AGplanner v2.0 — Mobile PWA

1. LOGO: Thay logo.png bằng ảnh PNG của bạn, nên là 512 x 512 px, tên chính xác logo.png. Website và biểu tượng 512 dùng ảnh này. Để tạo biểu tượng 192 cho mọi thiết bị, chạy python -m pip install Pillow rồi python prepare-icons.py. Nếu dùng GitHub Actions theo hướng dẫn dưới đây, hệ thống tự tạo cả hai kích thước từ logo.png; không cần cài Python trên máy. Logo AG có sẵn chỉ là ảnh giữ chỗ. Nên để nội dung chính nằm giữa ảnh để không bị cắt khi hệ điều hành bo tròn icon.

2. CHẠY TRÊN PC: Mở index.html bằng Live Server. Không cần Node/Vite. Bản PWA chạy qua HTTPS hoặc localhost. Mở trực tiếp file HTML vẫn có thể dùng planner nhưng không cài PWA hay cache offline.

3. ĐĂNG WEB: Tạo repository AGplanner trên GitHub. Upload NỘI DUNG bên trong thư mục AGplanner vào thư mục gốc của repository, gồm cả .github/workflows/pages.yml. Nhánh main. Vào Settings > Pages > Build and deployment > Source, chọn GitHub Actions. Workflow Deploy AGplanner sẽ xây dựng biểu tượng từ logo.png và đưa website lên Pages. Nếu chỉ dùng Deploy from a branch, cần tự chạy prepare-icons.py trước khi tải file lên để logo-192.png cũng thay đổi.

4. ANDROID: Sau khi website được đăng lên HTTPS, mở URL bằng Chrome trên điện thoại, nhấn Install trong web hoặc menu ⋮ > Cài đặt ứng dụng / Thêm vào màn hình chính. AGplanner có cửa sổ riêng. iPhone/iPad: Safari > Chia sẻ > Thêm vào MH chính. Không phải APK độc lập. Không cần CH Play. Logo đã cài có thể cần gỡ và cài lại để cập nhật; nhớ Export dữ liệu trước.

5. OFFLINE: Mở web trực tuyến lần đầu và đợi service worker tải đủ tài nguyên. Sau đó mở ứng dụng offline; dữ liệu lưu cục bộ theo origin (địa chỉ web) trên từng thiết bị. Không đồng bộ tự động giữa PC/điện thoại; Export JSON trên PC rồi Import trên điện thoại. Bản này không có backend hoặc cộng tác trực tuyến. Mã chia sẻ vẫn tạo bản sao độc lập.

6. CẬP NHẬT: Sao lưu JSON trước. Nếu dùng cùng origin với bản NovelFlow, AGplanner tự đọc khóa dữ liệu cũ nếu chưa có dữ liệu AGplanner. Không xóa bản lưu cũ. Nếu chuyển từ localhost sang GitHub Pages, phải Import JSON vì khác origin. Không đăng tải JSON riêng tư lên repo công khai.

7. MOBILE: Menu ☰ mở thanh điều hướng; chạm node/dây rồi Edit; chạm nút + cạnh node rồi chạm node đích để nối. Kéo nền để di chuyển, dùng nút +/- và Fit để zoom. Chưa hỗ trợ pinch-to-zoom. Mọi module và canvas mở rộng của v1.2 được giữ lại.

--- Hướng dẫn chức năng từ v1.2 ---
AGplanner v1.2 — Routes & Expandable Canvas

MỞ: Giải nén, mở thư mục AGplanner trong VS Code, chạy index.html bằng Live Server (hoặc mở trực tiếp trong Chrome/Edge). Không cần Node, Vite hay cài thư viện.

TRƯỚC KHI CẬP NHẬT: Export JSON ở phiên bản cũ để sao lưu. Nếu chạy cùng địa chỉ và cùng cổng Live Server, dữ liệu localStorage cũ sẽ tự được chuyển đổi. Nếu đổi địa chỉ/cổng, dùng Import để mở JSON cũ. Không xóa dữ liệu trình duyệt nếu chưa sao lưu.

STORY MAP: Tạo node; nhấn nút + ở cạnh node nguồn rồi chọn node đích. Không cần nhập tên khi nối. Click dây rồi Edit, hoặc nhấp đúp dây để đổi tên, nguồn/đích, màu, kiểu, điều kiện và hiệu ứng. Esc hủy nối. Node có thể chọn mốc đã tạo trong Timeline. Open layer mở sơ đồ con.
TIMELINE: Lịch tháng + lịch ngày. Chọn ngày, tạo mốc (tên, ngày, giờ), sau đó chọn mốc đó ở Scene Editor. Có thể tạo mốc tự do không có ngày. Sửa mốc sẽ cập nhật tất cả node tham chiếu.
CHARACTERS: Thêm tên, vai trò, tiểu sử, màu. Có thể tự tạo biến Thiện cảm = 0 hoặc thêm các biến riêng.
CONDITIONS: Bật trong Settings nếu muốn. Biến số hoặc Có/Không có giá trị ban đầu. Thêm/sửa trực tiếp từ trang Conditions hoặc Characters. Chọn biến bằng menu ở Edge Editor, không cần code. Mọi điều kiện mới trên một dây phải đúng (AND). Thay đổi giá trị trong Playthrough chỉ áp dụng cho lần chạy đó. Quy tắc cú pháp cũ được giữ lại khi nhập.

LƯU TRỮ: localStorage, Export/Import JSON, share code là bản sao độc lập, chưa có backend/cộng tác trực tuyến. PWA cần HTTPS hoặc localhost và truy cập lần đầu online. Có thể cần Ctrl+Shift+R sau khi nâng cấp; không xóa storage trước khi Export.

KIỂM THỬ: Cú pháp JS đã kiểm tra. Các luồng chính kiểm thử trong Chromium với HTML/JS nạp trực tiếp và localStorage mô phỏng (không kiểm thử HTTP/PWA/cache thực tế do môi trường chặn điều hướng). Giao diện vẫn dùng hỗn hợp Việt/Anh.

AGplanner v1.2 — Routes & Expandable Canvas
ROUTES: Tạo route, chọn nhân vật sở hữu (hoặc không gắn nhân vật), màu, ghi chú, điều kiện mở. AND = tất cả điều kiện; OR = ít nhất một điều kiện. Chọn route ở Scene Editor; node con mặc định kế thừa route của lớp cha, hoặc chọn Common route (riêng). Tên route cũ dạng văn bản sẽ tự chuyển thành route riêng khi nhập dữ liệu. Đổi tên route cập nhật các node; xóa route không xóa node. Xóa nhân vật không xóa route. Điều kiện route áp dụng khi bật Conditions, tại thời điểm chuyển sang route khác; thay đổi điểm của lựa chọn được tính trước khi kiểm tra điều kiện vào route. Điều kiện trên chính dây vẫn được kiểm tra trước khi thay đổi điểm. Playthrough hiện vẫn đi theo dây nối; chưa tự chuyển vào/ra canvas con.
CANVAS: Tự tăng kích thước theo vị trí node; nút Canvas đặt chiều rộng/chiều cao tối thiểu cho từng layer riêng, Tự động để bỏ kích thước thủ công. Kéo nền trống để di chuyển; cuộn để di chuyển; Ctrl + cuộn để zoom quanh con trỏ; Fit để xem toàn bộ layer; Auto layout sắp xếp thành lưới, có thể Undo. Chọn Route trong thanh công cụ để tô rõ route và làm mờ những node khác. Canvas tự mở rộng, không phải vô hạn tuyệt đối; giới hạn bộ nhớ/trình duyệt vẫn áp dụng. Kích thước thủ công tối đa 1.000.000 px mỗi chiều.
KIỂM THỬ v1.2: Chromium nạp HTML/JS trực tiếp với localStorage mô phỏng: tạo/sửa route, điều kiện mở route có hiệu ứng điểm, gắn nhân vật, nhập dữ liệu route cũ, đổi tên, canvas 26.600+ px và 222 node, Fit/Auto layout; kiểm thử lại luồng Characters, Variables, Timeline, kết nối, chỉnh dây, Playthrough từ v1.1. Không có lỗi JavaScript trong các luồng đã kiểm thử. Chưa kiểm thử HTTP, PWA, thiết bị di động hoặc cộng tác trực tuyến.

KIỂM THỬ AGplanner v2.0: node --check app.js và sw.js thành công; Chromium nạp trực tiếp HTML/JS với bộ nhớ mô phỏng ở kích thước 390 x 844, xác nhận tên, menu điện thoại, tạo/sửa node, cửa sổ hướng dẫn cài và chuyển dữ liệu NovelFlow. Kiểm thử lại Characters, Variables, Timeline, dây nối và Playthrough trên desktop thành công. Môi trường chặn HTTP localhost (ERR_BLOCKED_BY_ADMINISTRATOR), chưa kiểm thử service worker, cài đặt PWA và offline thực tế trên điện thoại. Chưa xuất APK Android (không có Android SDK).
