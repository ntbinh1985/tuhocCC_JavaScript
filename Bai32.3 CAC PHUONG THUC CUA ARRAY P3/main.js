/*B. Các phương thức phần 2 (Bài 32.3)
8.indexOf()
9.lastIndexOf()
10.reverse()
11. join(separator)

*/

//8. indexOf(): Trả về vị trí index của phần tử xuất hiện lần đầu tiên trong mảng nếu tìm thấy.
//Trả về -1 nếu không tìm thấy.
let arr9 = [1,2,3,4,5,2,7,8,9];
let indexElement = arr9.indexOf(10);
console.log(indexElement);

//9. lastindexof(): Trả về vị trí index của phần tử xuất hiện lần cuối cùng trong mảng nếu tìm thấy.
//Trả về -1 nếu không tìm thấy.
let arr10 = [1,2,3,4,5,2,7,8,9];
let indexElement1 = arr9.lastIndexOf(2);
console.log(indexElement1);

//10. reverse(): Đảo ngược thứ tự của các phần tử trong mảng gốc
// Nó thay đổi mảng gốc và không tạo mảng mới
let arr11 = [1,3,5,7,9];
arr11.reverse();
console.log(arr11);
// Lưu ý: reverse làm thay đổi mảng gốc,
// Nếu muốn giữ nguyên bản gốc, hãy reverse trên bản sao
let arr12 = [1, 3, 5, 7, 9];
let arr13 = arr12.slice().reverse(); // sao chép arr12, sau đó đảo ngược mảng
console.log(arr12);
console.log(arr13);

/*11. array.join(separator);
Nối các phần tử trong mảng thành chuỗi, theo ký tự phân tách 'separator'
separator : Nếu bỏ trống sẽ mặc định là dấu ,
Phương thức này không thay đổi mảng gốc.
*/
// Không truyền separator
let arr14 = ["Nam","Trung",1,2,3];
let str = arr14.join();
console.log(str);

// Có truyền separator
let arr15 = ["Nam","Trung",1,2,3];
let str1 = arr15.join("+");
console.log(str1);