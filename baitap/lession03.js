let successCount = 0;
let failCount = 0;

while (true) {
    let continueRenew = prompt("Có yêu cầu gia hạn mới không? (có/không)");

    if (!continueRenew) {
        continue;
    }

    continueRenew = continueRenew.toLowerCase();

    if (continueRenew === "không") {
        break;
    }

    if (continueRenew !== "có") {
        console.log("Vui lòng nhập 'có' hoặc 'không'");
        continue;
    }

    let readerName = prompt("Nhập tên bạn đọc:");
    let bookName = prompt("Nhập tên sách:");
    let borrowedDays = +prompt("Nhập số ngày đã mượn hiện tại (>= 1):");
    let extendDays = +prompt("Nhập số ngày muốn gia hạn thêm (>= 1):");

    let Days = borrowedDays + extendDays;

    if (Days > 60) {
        console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
        failCount++;
    } else if (borrowedDays > 45) {
        console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
        failCount++;
    } else {
        console.log("Gia hạn thành công");
        successCount++;
    }
}

console.log("----- THỐNG KÊ CA LÀM VIỆC -----");
console.log(`Số lần gia hạn thành công: ${successCount}`);
console.log(`Số lần gia hạn không thành công: ${failCount}`);
