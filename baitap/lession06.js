let totalFeedback = 0;
let severeComplaints = 0;
let moderateComplaints = 0;
let minorComplaints = 0;
let improvements = 0;
let positives = 0;

while (true) {
    let hasNew = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)");
    
    if (hasNew === "không") {
        console.log("\n========== BÁO CÁO KẾT THÚC CA LÀM VIỆC ==========");
        console.log("Tổng số phản hồi/khiếu nại đã xử lý: " + totalFeedback);
        console.log("Số khiếu nại nghiêm trọng (mức 3): " + severeComplaints);
        console.log("Số khiếu nại trung bình (mức 2): " + moderateComplaints);
        console.log("Số khiếu nại nhẹ (mức 1): " + minorComplaints);
        console.log("Số đề xuất cải thiện: " + improvements);
        console.log("Số phản hồi tích cực: " + positives);
        break;
    }
    
    if (hasNew === "có") {
        let readerName = "";
        while (readerName === "") {
            readerName = prompt("Tên bạn đọc:");
        }
        
        let cardId = prompt("Mã thẻ bạn đọc (nếu có, có thể để trống):");
        
        let feedbackType = prompt("Loại phản hồi (nhập số):\n1 = Phàn nàn / Khiếu nại\n2 = Đề xuất cải thiện\n3 = Phản hồi tích cực / Khen ngợi");
        
        let severity = "";
        if (feedbackType === "1") {
            severity = prompt("Mức độ nghiêm trọng (nhập số):\n1 = Nhẹ\n2 = Trung bình\n3 = Nghiêm trọng");
        }
        
        let content = prompt("Nội dung ngắn gọn:");
        
        totalFeedback++;
        
        if (feedbackType === "1" && severity === "3") {
            severeComplaints++;
            console.log("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
        } else if (feedbackType === "1" && severity === "2") {
            moderateComplaints++;
            console.log("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
        } else if (feedbackType === "1" && severity === "1") {
            minorComplaints++;
            console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
        } else if (feedbackType === "2") {
            improvements++;
            console.log("→ Cảm ơn! Đề xuất đã được ghi nhận");
        } else if (feedbackType === "3") {
            positives++;
            console.log("→ Cảm ơn bạn đã phản hồi tích cực!");
        }
    }
}