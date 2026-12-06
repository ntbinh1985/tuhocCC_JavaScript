//36.2 DOM - innerHTML - getElement-ByID - ByTagname
//3 getElementsByTagName
console.log('getElementsByTagName');
let li_item = document.getElementsByTagName('li');
console.log(li_item); // trả về mảng các phần tử li
//Kiểm tra xem mảng có bao nhiêu phần tử
console.log(li_item.length);
//truy xuất và thay đổi phần tử theo vị trí index
li_item[1].innerHTML ='Phần từ li có vị trí index 1 đã thay đổi';

//4
console.log('getElementsByClassName');
let li_class_item = document.getElementsByClassName('list');
console.log(li_class_item);
li_class_item[1].innerHTML='Phần từ li có vị trí index 1 đã thay đổi lần 2';

//5
console.log('getElementById');
let el = document.getElementById('list_about');
console.log(el);

el.innerHTML = 'Somthing about me';