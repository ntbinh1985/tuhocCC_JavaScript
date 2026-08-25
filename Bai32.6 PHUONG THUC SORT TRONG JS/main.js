//14 PHương thức sort 
//14.1  khi không truyền compareFunction
let M1 = ['b','a','c'];
// Để xem giá trị unicode dùng charCodeAt()
console.log('b'.charCodeAt());
// duyệt mảng để xem
for (let element of M1){
    //console.log(element);
    console.log(`${element} có mã user code là ${element.charCodeAt()}`);
}

let sortedM1 = M1.sort();
console.log(sortedM1);

/*
Trường hợp 2: phần tử có nhiều ký tự: So sánh các ký tự đầu để xếp
Nếu ký tự giống nhau, so tiếp đến ký tự phía sau,
mã unicode thấp hơn xếp trước
*/
let M2 = ["baa",'a','c'];
let sortedM2 = M2.sort();
console.log(sortedM2);

// 14.2 so sánh với hàm so sánh Compare Function
/*
Hàm So sánh (Compare Function):
Nếu compareFunction(a, b) trả về một giá trị < 0, a sẽ được đặt trước b.
Nếu compareFunction(a, b) trả về 0, thứ tự giữa a và b không thay đổi.
Nếu compareFunction(a, b) trả về một giá trị > 0, b sẽ được đặt trước a.
*/
let M4 = [9,3,5,4];
//Trước khi sắp xếp
console.log(M4);
// sắp xếp tăng dần
let sortedM4 = M4.sort((a,b) => a-b);
console.log(sortedM4);
// Sắp xếp giảm dần
let sortedM5 = M4.sort((a,b) => b-a);
console.log(sortedM5);