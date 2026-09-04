//1. Khai báo đối tượng, literal syntax
let studen = {
    //key + value
    //thuộc tính
    fullName : "Nguyễn Văn A",
    birthYear : 2005,
    address: {
        city : "Hà Nội",
        country : "Việt Nam",
    },
    scores: [8,9,10],
    // phương thức
    getAge: function () {
        return 2026 - this.birthYear;
    },
    diemTrungBinh : function () {
        //tinh tổng điểm
        sumScores = this.scores.reduce((a,b) => a+b,0);
        // trả về điểm tb
        return sumScores /3;
    },
}