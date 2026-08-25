//dựa trên một hàm xử lý -> tính toán và trả về một giá trị duy nhất sau tính toán
/*
Syntax : reduce(function, [initialValue])
1. function: Một hàm để thực thi cho từng phần tử trong mảng
2. initialValue : Giá trị khởi tạo
*/

// Bài toán khi không dùng reduce()
/*
accumulator: giá trị tích lũy, được cập nhật sau mỗi lần gọi hàm
currentValue: giá trị hiện tại đang xử lý trong mảng
currentIndex: (Tùy chọn) Chỉ số của phần tử đang xử lý
array: (Tùy chọn) mảng đang đưuọc reduce
*/
let M1 = [3,2,3];
// Thực hiện tính tổng các phần từ trong mảng
//1. giá trị khởi tạo ban đầu
let sum = 0;
for (let element of M1){
    sum += element;
}
console.log("Tổng các phần tử trong mảng: " + sum);

// Bài toán sử dụng reduce()
/*
 1. Tham số thứ 2 : initialValue giá trị khởi tạo của accumulator ban đầu,
 2. Nếu bỏ trống initialvalue:
    a. accumulator: tích lũy sẽ lấy giá trị đầu tiên trong mảng làm giá trị khởi tạo,
        và sẽ bắt đầu thực hiện từ phần tử thứ 2
    b. Nếu mảng trống mà 0 có giá trị initialValue --> reduce() sẽ báo lỗi
 */
let sum2 = M1.reduce(
    // Tham số thứ 1 là 1 hàm
    (accumulator, currentValue, currentIndex, array) =>{
        return accumulator + currentValue;
    },
    // Tham số thứ 2 là initialValue
    0
);
console.log(sum2);

// rút gọn lại
let sum3 = M1.reduce((accumulator,currentValue) => accumulator + currentValue,0);
console.log(sum3);