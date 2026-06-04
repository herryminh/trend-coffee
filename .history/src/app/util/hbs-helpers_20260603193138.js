module.exports = {
    formatCurrency: function (value) {
        if (value === undefined || value === null) return '0 Đ';
        
        // Lấy giá trị tuyệt đối (bỏ dấu âm gốc nếu có để helper tự thêm dấu theo logic UI)
        const number = Math.abs(Number(value)); 
        
        // Định dạng số có dấu chấm phân cách (Ví dụ: 300000 -> 300.000)
        const formatted = number.toLocaleString('vi-VN');
        
        return `${formatted} Đ`;
    }
};