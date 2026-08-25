/*
13. Toán tử spread [...] là một toán tử mới được thêm vào từ phiên bản ES6. 
Spread cho phép duyệt qua lần lượt các phần tử >Và qua đó ta có thể thực hiện :
a. Tạo bản sao (clone) của mảng:
b. Truyền đối số vào hàm:
c. Kết hợp mảng (nối mảng):
d. Tạo mảng mới với thêm phần tử:
e. Chuyển đổi iterable (có thể duyệt qua: string, arr) thành mảng:

*/
//13.1. Tạo bản sao (clone) của mảng:
//Tạo ra mảng mới nằm trên ô nhớ mới, có phần tử giống hệt mảng gốc
let M1 = [1,2,3];
let M2 = [...M1];
console.log(M2);
// Mảng M2 là clone của M1
// và thay đổi giá trị của M2 không liên quan đến M1
M2[0] = 5;
console.log(M1);
console.log(M2);

//13.2 Truyền đối số vào hàm
function sum(a,b,c){
    return a+b+c;
}

let numbers = [1,2,3];
let result = sum(...numbers);
console.log(result);

//13.3 kết hợp mảng
let arr1 = [1,2,3];
let arr2 = [4,5,6];
let combinedArr = [...arr1,...arr2];
console.log(combinedArr);

//13.4 tạo mảng mới với thêm phần tử
let M3 = [1,2,3];
let M4 = [...M3,4];
console.log(M4);

//13.5 chuyển đổi interiable thành mảng
let myName = "ABCXYZ";
let chars = [...myName];
console.log(chars);