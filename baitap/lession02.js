let returnBook = prompt("Hôm nay có bao nhiêu lượt trả sách?");
let count = 0; // đếm số lượt trả

for (let i = 1; i <= returnBook; i++) {
    console.log("Lượt trả", i);

    let returnNmae = prompt("Nhập tên người trả");
    let nameBook = prompt("Nhập tên sách");
    let dayReturn = prompt(" Nhập số ngày đã mượn thực tế (người dùng nhập số nguyên từ 1 trở lên)");
    if (dayReturn < 1) {
        console.log("Số ngày không hợp lệ, bỏ qua lượt trả này!");
    } else if (dayReturn <= 14) {
        console.log("Trả đúng hạn");

    } else if (dayReturn > 14 || dayReturn < 21) {
        console.log("Trả muộn nhẹ" + "Phạt nhắc nhở");
        count++;
    } else {
        console.log("Quá hạn nghiêm trọng" + "Cần ghi biên bản phạt");
        count++;
    }

}
console.log("Tổng số lượt trả sách", returnBook);
console.log("Số lượt trả muộn (≥ 15 ngày)", count);


