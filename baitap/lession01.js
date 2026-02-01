let borrowBook = parseInt(prompt("Hôm nay có bao nhiêu lượt mượn sách?"));
let count = 0; // đếm số lượt mượn

for (let i = 1; i <= borrowBook; i++) {
    console.log("Lượt mượn thứ", i);

    let nameBorrow = prompt("Nhập tên người mượn");
    let nameBook = prompt("Nhập tên sách");
    let dayBorrow = prompt("Nhập số ngày mượn(1 - 30 ngày)");

    if (dayBorrow < 1 || dayBorrow > 30) {
        console.log("Số ngày mượn không hợp lệ");
        continue;
    } else if (dayBorrow > 14) {
        console.log("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");

    } else {
        console.log("Mượn thành công");

    }
    count++; // tăng lượt mượn
}
console.log("Tổng số lượt mượn", count);
