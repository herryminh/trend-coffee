module.exports = {
    // 1. Helper tính tổng
    sum: (a, b) => a + b,
    
    // 2. Helper so sánh bằng
    eq: (a, b) => a === b,
    
    // 3. Helper so sánh lớn hơn hoặc bằng
    gte: (a, b) => a >= b,
    
    // 4. Helper ép kiểu chuỗi
    toString: (v) => v ? v.toString() : '',
    
    // 5. Helper định dạng tiền tệ mới (300.000 đ)
    formatCurrency: function (value) {
        if (value === undefined || value === null) return '0 đ';
        const number = Math.abs(Number(value)); 
        const formatted = number.toLocaleString('vi-VN');
        return `${formatted} Đ`;
    }
};