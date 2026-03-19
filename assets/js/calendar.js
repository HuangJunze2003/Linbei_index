// 日历组件
function initCalendar() {
  const monthEl = document.getElementById('calendar-month');
  const gridEl = document.getElementById('calendar-grid');

  if (!monthEl || !gridEl) return;

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const today = now.getDate();

  // 月份名称
  const monthNames = ['一月', '二月', '三月', '四月', '五月', '六月',
                      '七月', '八月', '九月', '十月', '十一月', '十二月'];
  monthEl.textContent = `${year}年 ${monthNames[month]}`;

  // 星期标题
  const weekDays = ['一', '二', '三', '四', '五', '六', '日'];
  weekDays.forEach(day => {
    const dayEl = document.createElement('div');
    dayEl.className = 'calendar-day header';
    dayEl.textContent = day;
    gridEl.appendChild(dayEl);
  });

  // 计算第一天是星期几
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // 调整星期日为7
  const startDay = firstDay === 0 ? 6 : firstDay - 1;

  // 填充空白
  for (let i = 0; i < startDay; i++) {
    const emptyEl = document.createElement('div');
    emptyEl.className = 'calendar-day';
    gridEl.appendChild(emptyEl);
  }

  // 填充日期
  for (let day = 1; day <= daysInMonth; day++) {
    const dayEl = document.createElement('div');
    dayEl.className = 'calendar-day';
    if (day === today) {
      dayEl.classList.add('today');
    }
    dayEl.textContent = day;
    gridEl.appendChild(dayEl);
  }
}
