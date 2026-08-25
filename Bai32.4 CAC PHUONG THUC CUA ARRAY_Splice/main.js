/*
12. splice() là một công cụ mạnh mẽ cho việc thay đổi cấu trúc của mảng
array.splice(start, deleteCount, item1, item2, ... );
start: Chỉ định vị tri bắt đầu thay đổi mảng. Nếu là một số âm, nó sẽ được tinh từ cuối mảng.
deleteCount: Số nguyên chỉ dịnh số lượng phần tử sẽ bị loai bỏ từ mảng, bắt đầu từ vị tri
start. (Nêu deleteCount là 0, không có phần tử nào bị loại bỏ.)
V item1, item2, ...: Các phần tử mới sẽ được thêm vào mảng từ vị trí start
*/
//12.1 Loại bỏ phần từ khỏi mảng
let arr11 =[1,2,3,4,5];
//arr11.splice(2,2);//xóa từ vị trí index 2, xóa 2 phần tử
arr11.splice(-2,2);//xóa từ vị trí index 2, xóa 2 phần tử
console.log(arr11);

//12.2 Thay thế phần tử trong mảng
let arr12 = [1,2,3,4,5];
arr12.splice(2,1,6); // xóa từ vị trí index 2, xóa 1 ký tự, sau đó thêm item1 vào vị trí mới xóa
console.log(arr12);

//12.3 Thêm phần từ vào mảng nhưng không xóa
let arr13 = [1,2,3,4,5];
arr13.splice(2,0,6,7,8,9); // thêm phần tử 6,7,8,9 tử vào vị trí index 2
console.log(arr13)