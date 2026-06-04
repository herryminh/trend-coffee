const Transaction = require('../models/transaction');
const { multipleMongooseToObject } = require('../util/mongoose');

class StatisticsController {
    index(req, res, next) {
        Transaction.find({})
            .populate('category') // ⭐ quan trọng
            .then(transactions => {
                const data = multipleMongooseToObject(transactions).map(t => ({
                    ...t,
                    date: new Date(t.date).toLocaleDateString('vi-VN')
                }));

                res.render('statistics', {
                    transactions: data
                });
            })
            .catch(next);
    }
    // 💰 THU NHẬP
    revenue(req, res, next) {
        Transaction.find({ type: 'income' })
            .populate('category')
            .then(transactions => {
                const data = multipleMongooseToObject(transactions).map(t => ({
                    ...t,
                    date: new Date(t.date).toLocaleDateString('vi-VN')
                }));

                res.render('revenue', {
                    transactions: data
                });
            })
            .catch(next);
    }

    // 💸 CHI TIÊU
    expenses(req, res, next) {
        Transaction.find({ type: 'expense' })
            .populate('category')
            .then(transactions => {
                const data = multipleMongooseToObject(transactions).map(t => ({
                    ...t,
                    date: new Date(t.date).toLocaleDateString('vi-VN')
                }));

                res.render('expenses', {
                    transactions: data
                });
            })
            .catch(next);
    }
    dashboard(req, res, next) {
        const { fromDate, toDate } = req.query;

        // ---------------------------------------------------------
        // BƯỚC 1: XỬ LÝ BỘ LỌC CHO BẢNG DANH SÁCH CHI TIẾT
        // ---------------------------------------------------------
        let listQuery = {};
        if (fromDate || toDate) {
            listQuery.date = {};
            if (fromDate) {
                const start = new Date(fromDate);
                start.setHours(0, 0, 0, 0);
                listQuery.date.$gte = start;
            }
            if (toDate) {
                const end = new Date(toDate);
                end.setHours(23, 59, 59, 999);
                listQuery.date.$lte = end;
            }
        }

        // Mốc thời gian để lấy dữ liệu làm biểu đồ (Từ 5 tháng trước tới hết ngày hôm nay)
        const fiveMonthsAgo = new Date();
        fiveMonthsAgo.setMonth(fiveMonthsAgo.getMonth() - 4); // Lùi lại 4 tháng + tháng hiện tại = 5 tháng
        fiveMonthsAgo.setDate(1);
        fiveMonthsAgo.setHours(0, 0, 0, 0);

        // ---------------------------------------------------------
        // BƯỚC 2: CHẠY SONG SONG 2 TRUY VẤN (Tối ưu hiệu năng bằng Promise.all)
        // ---------------------------------------------------------
        Promise.all([
            // Truy vấn lấy danh sách hiển thị ở bảng (Có áp dụng bộ lọc ngày)
            Transaction.find(listQuery).populate('category').sort({ date: -1 }),
            // Truy vấn lấy dữ liệu làm biểu đồ (Không bị ảnh hưởng bởi bộ lọc ngày của người dùng)
            Transaction.find({ date: { $gte: fiveMonthsAgo } })
        ])
        .then(([tableTransactions, chartTransactions]) => {

            // 1. Xử lý dữ liệu hiển thị cho Bảng danh sách chi tiết
            const tableData = tableTransactions.map(t => ({
                ...t.toObject(),
                date: t.date ? new Date(t.date).toLocaleDateString('vi-VN') : ''
            }));

            let income = 0;
            let expense = 0;
            tableData.forEach(t => {
                const amount = Number(t.amount) || 0;
                if (t.type === 'income') income += amount;
                else expense += amount;
            });
            const profit = income - expense;


            // ---------------------------------------------------------
            // BƯỚC 3: LOGIC TÍNH TOÁN DATA THẬT CHO BIỂU ĐỒ
            // ---------------------------------------------------------
            const now = new Date();

            // === BIỂU ĐỒ 1: LỢI NHUẬN 7 NGÀY QUA ===
            const labels7Days = [];
            const dataProfit7Days = [];

            for (let i = 6; i >= 0; i--) {
                const d = new Date();
                d.setDate(now.getDate() - i);
                
                // Định dạng label ngày dạng DD/MM
                const dayStr = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
                labels7Days.push(dayStr);

                // Lọc giao dịch trong ngày d này
                const dayTx = chartTransactions.filter(t => {
                    const tDate = new Date(t.date);
                    return tDate.getDate() === d.getDate() &&
                           tDate.getMonth() === d.getMonth() &&
                           tDate.getFullYear() === d.getFullYear();
                });

                let dayIncome = 0, dayExpense = 0;
                dayTx.forEach(t => {
                    if (t.type === 'income') dayIncome += Number(t.amount) || 0;
                    else dayExpense += Number(t.amount) || 0;
                });
                dataProfit7Days.push(dayIncome - dayExpense);
            }

            // === BIỂU ĐỒ 2: TỶ TRỌNG TUẦN NÀY (Reset vào Thứ 2 đầu tuần) ===
            // Tìm ngày Thứ 2 của tuần hiện tại
            const currentDay = now.getDay(); 
            const distanceToMonday = currentDay === 0 ? 6 : currentDay - 1; // Nếu là CN (0) thì lùi 6 ngày, ngược lại
            
            const startOfWeek = new Date(now);
            startOfWeek.setDate(now.getDate() - distanceToMonday);
            startOfWeek.setHours(0, 0, 0, 0);

            const endOfWeek = new Date(startOfWeek);
            endOfWeek.setDate(startOfWeek.getDate() + 6);
            endOfWeek.setHours(23, 59, 59, 999);

            // Lọc các giao dịch nằm trong tuần này
            const weekTx = chartTransactions.filter(t => {
                const tDate = new Date(t.date);
                return tDate >= startOfWeek && tDate <= endOfWeek;
            });

            let currentWeekIncome = 0;
            let currentWeekExpense = 0;
            weekTx.forEach(t => {
                if (t.type === 'income') currentWeekIncome += Number(t.amount) || 0;
                else currentWeekExpense += Number(t.amount) || 0;
            });

            // === BIỂU ĐỒ 3: SO SÁNH 5 THÁNG GẦN NHẤT ===
            const labels5Months = [];
            const dataProfit5Months = [];

            for (let i = 4; i >= 0; i--) {
                const m = new Date();
                m.setMonth(now.getMonth() - i);

                labels5Months.push(`Tháng ${m.getMonth() + 1}`);

                // Lọc giao dịch thuộc tháng m và năm m
                const monthTx = chartTransactions.filter(t => {
                    const tDate = new Date(t.date);
                    return tDate.getMonth() === m.getMonth() && tDate.getFullYear() === m.getFullYear();
                });

                let mIncome = 0, mExpense = 0;
                monthTx.forEach(t => {
                    if (t.type === 'income') mIncome += Number(t.amount) || 0;
                    else mExpense += Number(t.amount) || 0;
                });
                dataProfit5Months.push(mIncome - mExpense);
            }


            // ---------------------------------------------------------
            // BƯỚC 4: TRẢ DATA THẬT VỀ VIEW HBS
            // ---------------------------------------------------------
            res.render('dashboard', {
                transactions: tableData,
                income,
                expense,
                profit,
                isProfitPositive: profit >= 0,
                fromDate,
                toDate,

                // Dữ liệu biểu đồ (Chuyển mảng thành string JSON để Frontend hốt được luôn)
                labels7Days: JSON.stringify(labels7Days),
                dataProfit7Days: JSON.stringify(dataProfit7Days),
                currentWeekIncome,
                currentWeekExpense,
                labels5Months: JSON.stringify(labels5Months),
                dataProfit5Months: JSON.stringify(dataProfit5Months)
            });
        })
        .catch(next);
    }
}

module.exports = new StatisticsController();