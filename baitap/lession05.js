let totalRequests = 0;
let successfulReservations = 0;
let rejectedRequests = 0;
let pendingApproval = 0;

while (true) {
    let hasNewRequest = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)");
    
    if (hasNewRequest === "không") {
        console.log("\n========== BÁO CÁO KẾT THÚC CA LÀM VIỆC ==========");
        console.log("Tổng số yêu cầu đã xử lý: " + totalRequests);
        console.log("Số yêu cầu được đặt trước thành công: " + successfulReservations);
        console.log("Số yêu cầu bị từ chối: " + rejectedRequests);
        console.log("Số yêu cầu chờ xét duyệt: " + pendingApproval);
        console.log("==================================================");
        break;
    }
    
    if (hasNewRequest === "có") {
        let readerName = prompt("Tên bạn đọc:");
        let bookCode = prompt("Mã sách muốn đặt trước:");
        let bookTitle = prompt("Tên sách:");
        let waitingDays = parseInt(prompt("Số ngày dự kiến chờ:"));
        let priority = prompt("Ưu tiên (nhập số):\n1 = Sinh viên bình thường\n2 = Giảng viên/Nghiên cứu sinh\n3 = Nhân viên thư viện / Đặc cách");
        
        totalRequests++;
        
        if (waitingDays > 45) {
            rejectedRequests++;
            console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
        } else if (priority === "3") {
            successfulReservations++;
            console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
        } else if (priority === "2" && waitingDays <= 30) {
            successfulReservations++;
            console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
        } else if (priority === "1" && waitingDays <= 21) {
            successfulReservations++;
            console.log("Đặt trước thành công");
        } else {
            pendingApproval++;
            console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
        }
    }
}