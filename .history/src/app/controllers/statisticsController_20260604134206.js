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

        // Mốc thời gian để lấy dữ liệu biểu đồ (Từ 5 tháng trước tới nay)
        const now = new Date();
        const fiveMonthsAgo = new Date();
        fiveMonthsAgo.setMonth(fiveMonthsAgo.getMonth() - 4);
        fiveMonthsAgo.setDate(1);
        fiveMonthsAgo.setHours(0, 0, 0, 0);

        // ---------------------------------------------------------
        // BƯỚC 2: TRUY VẤN DATABASE
        // ---------------------------------------------------------
        Promise.all([
            Transaction.find(listQuery).populate('category').sort({ date: -1 }),
            Transaction.find({ date: { $gte: fiveMonthsAgo } })
        ])
        .then(([tableTransactions, chartTransactions]) => {

            // Xử lý dữ liệu cho bảng hiển thị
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
            // BƯỚC 3: LOGIC TÍNH TOÁN BIỂU ĐỒ 1: THU CHI CÁC TUẦN TRONG THÁNG
            // ---------------------------------------------------------
            const labelsWeeks = [];
            const dataWeeksIncome = [];
            const dataWeeksExpense = [];

            // Tìm ngày đầu tiên và ngày cuối cùng của tháng này
            const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
            const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

            let currentPointer = new Date(startOfMonth);
            let weekCount = 1;

            // Vòng lặp chia tháng thành các tuần (Mỗi tuần bắt đầu từ Thứ 2 hoặc ngày đầu tháng, kết thúc vào Chủ Nhật hoặc ngày cuối tháng)
            while (currentPointer <= endOfMonth) {
                let startOfThisWeek = new Date(currentPointer);
                
                // Tìm ngày Chủ Nhật tiếp theo hoặc ngày cuối tháng
                let endOfThisWeek = new Date(currentPointer);
                let currentDay = currentPointer.getDay(); // 0: Chủ nhật, 1-6: T2-T7
                let daysToSunday = currentDay === 0 ? 0 : 7 - currentDay;
                
                endOfThisWeek.setDate(currentPointer.getDate() + daysToSunday);
                endOfThisWeek.setHours(23, 59, 59, 999);

                // Nếu ngày Chủ Nhật vượt quá ngày cuối tháng, bóp nó lại về ngày cuối tháng
                if (endOfThisWeek > endOfMonth) {
                    endOfThisWeek = new Date(endOfMonth);
                }

                labelsWeeks.push(`Tuần ${weekCount}`);

                // Lọc các giao dịch thuộc tuần này
                const weekTx = chartTransactions.filter(t => {
                    const tDate = new Date(t.date);
                    return tDate >= startOfThisWeek && tDate <= endOfThisWeek;
                });

                let wIncome = 0, wExpense = 0;
                weekTx.forEach(t => {
                    if (t.type === 'income') wIncome += Number(t.amount) || 0;
                    else wExpense += Number(t.amount) || 0;
                });

                dataWeeksIncome.push(wIncome);
                dataWeeksExpense.push(wExpense);

                // Nhảy con trỏ sang ngày tiếp theo của tuần sau (Thứ 2 tuần sau)
                currentPointer = new Date(endOfThisWeek);
                currentPointer.setDate(endOfThisWeek.getDate() + 1);
                currentPointer.setHours(0, 0, 0, 0);
                weekCount++;
            }

            // === BIỂU ĐỒ 2: TỶ TRỌNG TUẦN NÀY (Reset vào Thứ 2 đầu tuần) ===
            const currentDay = now.getDay(); 
            const distanceToMonday = currentDay === 0 ? 6 : currentDay - 1; 
            const startOfWeek = new Date(now);
            startOfWeek.setDate(now.getDate() - distanceToMonday);
            startOfWeek.setHours(0, 0, 0, 0);
            const endOfWeek = new Date(startOfWeek);
            endOfWeek.setDate(startOfWeek.getDate() + 6);
            endOfWeek.setHours(23, 59, 59, 999);

            const currentWeekTx = chartTransactions.filter(t => {
                const tDate = new Date(t.date);
                return tDate >= startOfWeek && tDate <= endOfWeek;
            });

            let currentWeekIncome = 0, currentWeekExpense = 0;
            currentWeekTx.forEach(t => {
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
            // BƯỚC 4: RENDER VIEW HBS
            // ---------------------------------------------------------
            res.render('dashboard', {
                transactions: tableData,
                income,
                expense,
                profit,
                isProfitPositive: profit >= 0,
                fromDate,
                toDate,

                // Ép chuỗi dữ liệu gửi qua View
                labelsWeeks: JSON.stringify(labelsWeeks),
                dataWeeksIncome: JSON.stringify(dataWeeksIncome),
                dataWeeksExpense: JSON.stringify(dataWeeksExpense),
                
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