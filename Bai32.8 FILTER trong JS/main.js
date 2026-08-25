/**
cú pháp: array.filter(function)
function(currentValue,[currentIndex],[array])
Hàm được gọi với nhũng đối số sau:
currentValue: Giá trị hiện tjai đang xử lý trong mảng
currentIndex: (tùy chọn) chỉ số của phần tử đang xử lý
array: (tùy chọn) mảng đang được duyệt 

 */
let numbers = [1,2,3,4,5,6];
// Tìm những số chẵn trong mảng
let evenNumbers = numbers.filter(
    // Function
    (value, index, array) => value % 2 === 0
);
console.log(evenNumbers);