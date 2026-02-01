let totalBooks = 0;// số sách kiểm kê
let lostBooks = 0; // số sách mất
let outOfStockBooks = 0; // số sách hết hàng
let manyStockBooks = 0;   // sách tồn kho nhiều
let normalStockBooks = 0;  // sách tồn kho bình thường

while (true) {
    let isContinue = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)");

    if (!isContinue) {
        continue;
    }

    isContinue = isContinue.toLowerCase();

    if (isContinue === "không") {
        break;
    }
    if (isContinue !== "có") {
        console.log("Vui lòng nhập 'có' hoặc 'không'");
        continue;
    }

    let bookId = "";
    while (bookId === "") {
        bookId = prompt("Nhập mã sách (không được để trống):");
        if (!bookId) {
            console.log("Mã sách không hợp lệ, nhập lại!");
        }
    }

    let bookName = prompt("Nhập tên sách:");
    let quantity = +prompt("Nhập số lượng thực tế trong kho (>= 0):");
    let status = +prompt(
        "Nhập tình trạng sách:\n1 - Bình thường\n2 - Mất"
    );

    totalBooks++;

    if (status === 2) {
        console.log("Kết quả: Sách mất");
        lostBooks++;
    } else if (status === 1 && quantity === 0) {
        console.log("Kết quả: Sách hết hàng");
        outOfStockBooks++;
    } else if (status === 1 && quantity >= 10) {
        console.log("Kết quả: Sách tồn kho nhiều");
        manyStockBooks++;
    } else if (status === 1 && quantity >= 1 && quantity <= 9) {
        console.log("Kết quả: Sách tồn kho bình thường");
        normalStockBooks++;
    } else {
        console.log("Thông tin sách không hợp lệ");
    }
}

console.log("----- BÁO CÁO -----");
console.log(`Tổng số sách đã kiểm kê: ${totalBooks} cuốn`);
console.log(`Số sách mất: ${lostBooks} cuốn`);
console.log(`Số sách hết hàng: ${outOfStockBooks} cuốn`);
