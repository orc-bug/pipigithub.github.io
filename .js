// ========== 全局数据模拟 ==========
// 任务数据
let taskList = [{
		id: 1,
		title: "完成项目需求文档",
		status: "doing",
		statusText: "进行中",
		priority: "high",
		priorityText: "高优先级",
		priorityColor: "danger",
		deadline: "2025-12-15 18:00",
		tag: "工作",
		remark: "备注：需包含数据模型、接口设计、前端原型"
	},
	{
		id: 2,
		title: "学习Vue3源码",
		status: "todo",
		statusText: "待办",
		priority: "medium",
		priorityText: "中优先级",
		priorityColor: "warning",
		deadline: "2025-12-20 22:00",
		tag: "学习",
		remark: "备注：重点学习响应式原理和组件通信"
	}
];
// 在原有JS文件中添加以下代码

// ========== 扩展全局数据模型 ==========
// 专注记录数据
let focusRecords = [{
	id: 1,
	taskId: 1,
	taskTitle: "完成项目需求文档",
	startTime: "2025-12-08 09:30",
	endTime: "2025-12-08 11:15",
	duration: 105, // 分钟
	animationType: 1
}];

// 勋章数据
let medals = [{
		id: 1,
		name: "专注达人",
		description: "累计专注100小时解锁",
		icon: "fa-award",
		required: 6000, // 分钟
		current: 105,
		unlocked: false
	},
	{
		id: 2,
		name: "任务先锋",
		description: "完成50个任务已解锁",
		icon: "fa-trophy",
		required: 50, // 任务数
		current: 18,
		unlocked: false
	},
	{
		id: 3,
		name: "坚持不懈",
		description: "连续7天有专注记录",
		icon: "fa-fire",
		required: 7, // 天
		current: 1,
		unlocked: false
	},
	{
		id: 4,
		name: "反馈能手",
		description: "提交5条有效反馈",
		icon: "fa-comment-check",
		required: 5, // 反馈数
		current: 1,
		unlocked: false
	}
];

// 积分商品数据
let products = [{
		id: 1,
		name: "会员月卡",
		image: "https://picsum.photos/100/80?random=1",
		points: 200,
		description: "解锁高级专注动画和数据导出功能"
	},
	{
		id: 2,
		name: "标签扩容",
		image: "https://picsum.photos/100/80?random=2",
		points: 50,
		description: "增加10个标签容量上限"
	},
	{
		id: 3,
		name: "任务备份",
		image: "https://picsum.photos/100/80?random=3",
		points: 80,
		description: "云端备份任务数据一次"
	}
];

// 用户数据
let userData = {
	points: 128,
	consecutiveDays: 1,
	totalFocusMinutes: 105,
	completedTasks: 18,
	feedbackCount: 1
};

// 数据统计
let statData = {
	weeklyFocus: [60, 0, 45, 0, 0, 0, 105], // 一周内每天的专注分钟数
	monthlyCompletedTasks: [5, 3, 2, 8], // 近4个月完成的任务数
	taskDistribution: {
		工作: 12,
		学习: 8,
		生活: 3,
		无: 2
	}
};

// ========== 专注记录功能实现 ==========
// 渲染专注记录
function renderFocusRecords() {
	const container = document.getElementById('focus');
	container.innerHTML = `
        <h2 class="text-xl font-bold mb-6">专注记录</h2>
        <div class="flex flex-wrap gap-3 mb-6">
            <select id="focusTaskFilter" class="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary">
                <option value="">全部任务</option>
                ${taskList.map(task => `<option value="${task.id}">${task.title}</option>`).join('')}
            </select>
            <select id="focusDateFilter" class="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary">
                <option value="all">全部时间</option>
                <option value="week">本周</option>
                <option value="month">本月</option>
                <option value="year">今年</option>
            </select>
        </div>
        <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
                <thead>
                    <tr>
                        <th class="px-4 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">任务名称</th>
                        <th class="px-4 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">开始时间</th>
                        <th class="px-4 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">结束时间</th>
                        <th class="px-4 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">时长</th>
                        <th class="px-4 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
                    </tr>
                </thead>
                <tbody id="focusRecordsTable" class="bg-white divide-y divide-gray-200">
                </tbody>
            </table>
        </div>
    `;

	// 填充表格数据
	const tableBody = document.getElementById('focusRecordsTable');
	if (focusRecords.length === 0) {
		tableBody.innerHTML = `
            <tr>
                <td colspan="5" class="px-4 py-8 text-center text-gray-500">暂无专注记录，快去开始专注吧！</td>
            </tr>
        `;
		return;
	}

	focusRecords.forEach(record => {
		const row = document.createElement('tr');
		row.innerHTML = `
            <td class="px-4 py-3 whitespace-nowrap">${record.taskTitle}</td>
            <td class="px-4 py-3 whitespace-nowrap text-sm text-gray-500">${record.startTime}</td>
            <td class="px-4 py-3 whitespace-nowrap text-sm text-gray-500">${record.endTime}</td>
            <td class="px-4 py-3 whitespace-nowrap text-sm text-gray-500">${Math.floor(record.duration / 60)}小时${record.duration % 60}分钟</td>
            <td class="px-4 py-3 whitespace-nowrap text-sm">
                <button class="text-primary hover:text-primary/80 viewFocusDetail">查看详情</button>
            </td>
        `;
		tableBody.appendChild(row);
	});

	// 绑定筛选事件
	document.getElementById('focusTaskFilter').addEventListener('change', filterFocusRecords);
	document.getElementById('focusDateFilter').addEventListener('change', filterFocusRecords);
}

// 筛选专注记录
function filterFocusRecords() {
	const taskFilter = document.getElementById('focusTaskFilter').value;
	const dateFilter = document.getElementById('focusDateFilter').value;
	let filteredRecords = [...focusRecords];

	// 按任务筛选
	if (taskFilter) {
		filteredRecords = filteredRecords.filter(record => record.taskId == taskFilter);
	}

	// 按日期筛选
	const today = new Date();
	const weekStart = new Date(today);
	weekStart.setDate(today.getDate() - 7);

	const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
	const yearStart = new Date(today.getFullYear(), 0, 1);

	if (dateFilter === 'week') {
		filteredRecords = filteredRecords.filter(record => {
			const recordDate = new Date(record.startTime);
			return recordDate >= weekStart;
		});
	} else if (dateFilter === 'month') {
		filteredRecords = filteredRecords.filter(record => {
			const recordDate = new Date(record.startTime);
			return recordDate >= monthStart;
		});
	} else if (dateFilter === 'year') {
		filteredRecords = filteredRecords.filter(record => {
			const recordDate = new Date(record.startTime);
			return recordDate >= yearStart;
		});
	}

	// 更新表格
	const tableBody = document.getElementById('focusRecordsTable');
	tableBody.innerHTML = '';

	if (filteredRecords.length === 0) {
		tableBody.innerHTML = `
            <tr>
                <td colspan="5" class="px-4 py-8 text-center text-gray-500">没有符合条件的专注记录</td>
            </tr>
        `;
		return;
	}

	filteredRecords.forEach(record => {
		const row = document.createElement('tr');
		row.innerHTML = `
            <td class="px-4 py-3 whitespace-nowrap">${record.taskTitle}</td>
            <td class="px-4 py-3 whitespace-nowrap text-sm text-gray-500">${record.startTime}</td>
            <td class="px-4 py-3 whitespace-nowrap text-sm text-gray-500">${record.endTime}</td>
            <td class="px-4 py-3 whitespace-nowrap text-sm text-gray-500">${Math.floor(record.duration / 60)}小时${record.duration % 60}分钟</td>
            <td class="px-4 py-3 whitespace-nowrap text-sm">
                <button class="text-primary hover:text-primary/80 viewFocusDetail">查看详情</button>
            </td>
        `;
		tableBody.appendChild(row);
	});
}

// 保存专注记录
function saveFocusRecord(taskId, taskTitle, duration, animationType) {
	const now = new Date();
	const endTime = now.toLocaleString('zh-CN', {
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit'
	}).replace(/\//g, '-');

	const startTime = new Date(now.getTime() - duration * 60000);
	const startFormatted = startTime.toLocaleString('zh-CN', {
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit'
	}).replace(/\//g, '-');

	const newRecord = {
		id: Date.now(),
		taskId,
		taskTitle,
		startTime: startFormatted,
		endTime,
		duration, // 分钟
		animationType
	};

	focusRecords.push(newRecord);

	// 更新用户数据
	userData.totalFocusMinutes += duration;
	userData.points += duration;

	// 更新积分显示
	document.querySelector('.text-gray-600').textContent = userData.points;

	// 检查勋章解锁
	checkMedals();

	// 刷新相关列表
	renderFocusRecords();
	renderMedalCenter();
	renderStatistic();
}

// ========== 勋章中心功能实现 ==========
// 检查勋章解锁
function checkMedals() {
	// 专注达人：累计专注100小时(6000分钟)
	if (userData.totalFocusMinutes >= 6000 && !medals[0].unlocked) {
		medals[0].unlocked = true;
		showMedalUnlockedAlert(medals[0]);
	}
	medals[0].current = userData.totalFocusMinutes;

	// 任务先锋：完成50个任务
	if (userData.completedTasks >= 50 && !medals[1].unlocked) {
		medals[1].unlocked = true;
		showMedalUnlockedAlert(medals[1]);
	}
	medals[1].current = userData.completedTasks;

	// 坚持不懈：连续7天有专注记录
	if (userData.consecutiveDays >= 7 && !medals[2].unlocked) {
		medals[2].unlocked = true;
		showMedalUnlockedAlert(medals[2]);
	}
	medals[2].current = userData.consecutiveDays;

	// 反馈能手：提交5条有效反馈
	if (userData.feedbackCount >= 5 && !medals[3].unlocked) {
		medals[3].unlocked = true;
		showMedalUnlockedAlert(medals[3]);
	}
	medals[3].current = userData.feedbackCount;
}

// 显示勋章解锁提示
function showMedalUnlockedAlert(medal) {
	alert(`恭喜！你获得了新勋章：${medal.name}\n${medal.description}`);
}

// 渲染勋章中心
function renderMedalCenter() {
	const container = document.getElementById('medal');
	container.innerHTML = `
        <h2 class="text-xl font-bold mb-6">勋章中心</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            ${medals.map(medal => `
                <div class="border border-gray-200 rounded-lg p-4 text-center ${medal.unlocked ? '' : 'opacity-50'}">
                    <i class="fa-solid ${medal.icon} text-3xl ${medal.unlocked ? 'text-warning' : 'text-gray-400'} mb-2"></i>
                    <h3 class="text-sm font-medium">${medal.name}</h3>
                    <p class="text-xs text-gray-500 mb-2">${medal.description}</p>
                    <div class="w-full bg-gray-200 rounded-full h-1.5">
                        <div class="bg-primary h-1.5 rounded-full" style="width: ${Math.min(100, (medal.current / medal.required) * 100)}%"></div>
                    </div>
                    <p class="text-xs text-gray-500 mt-1">
                        ${medal.unlocked ? '已解锁' : `${medal.current}/${medal.required}`}
                    </p>
                </div>
            `).join('')}
        </div>
    `;
}

// ========== 积分兑换功能实现 ==========
// 渲染积分兑换
function renderExchangeCenter() {
	const container = document.getElementById('exchange');
	container.innerHTML = `
        <h2 class="text-xl font-bold mb-6">积分兑换</h2>
        <div class="mb-6 p-4 bg-gray-50 rounded-lg">
            <p class="text-gray-600">当前可用积分：<span class="text-warning font-medium">${userData.points}</span></p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            ${products.map(product => `
                <div class="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-40 object-cover">
                    <div class="p-4">
                        <h3 class="text-sm font-medium mb-2">${product.name}</h3>
                        <p class="text-xs text-gray-500 mb-3">${product.description}</p>
                        <div class="flex justify-between items-center">
                            <span class="text-warning text-sm">${product.points}积分</span>
                            <button class="exchangeBtn bg-primary text-white rounded-md px-3 py-1 text-xs hover:bg-primary/90 transition-colors ${userData.points >= product.points ? '' : 'opacity-50 cursor-not-allowed'}" 
                                    data-product-id="${product.id}"
                                    ${userData.points >= product.points ? '' : 'disabled'}>
                                立即兑换
                            </button>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;

	// 绑定兑换事件
	document.querySelectorAll('.exchangeBtn').forEach(btn => {
		btn.addEventListener('click', function() {
			const productId = this.getAttribute('data-product-id');
			const product = products.find(p => p.id == productId);

			if (!product) return;

			if (confirm(`确认使用${product.points}积分兑换${product.name}吗？`)) {
				userData.points -= product.points;
				// 更新积分显示
				document.querySelector('.text-gray-600').textContent = userData.points;
				renderExchangeCenter();
				alert(`兑换成功！已获得${product.name}`);
			}
		});
	});
}

// ========== 反馈中心功能完善 ==========
// 完善反馈列表渲染
function renderFeedbackList() {
	const container = document.getElementById('feedbackListContainer');
	const submitBtn = document.createElement('button');
	submitBtn.className =
		'bg-primary text-white rounded-md px-4 py-2 flex items-center gap-2 mb-4 hover:bg-primary/90 transition-colors';
	submitBtn.innerHTML = '<i class="fa-solid fa-plus"></i><span>提交反馈</span>';
	submitBtn.addEventListener('click', openFeedbackModal);

	container.innerHTML = '';
	container.appendChild(submitBtn);

	if (feedbackList.length === 0) {
		container.innerHTML += '<p class="text-gray-500 text-center py-8">暂无反馈记录</p>';
		return;
	}

	// 按创建时间倒序排列
	const sortedFeedbacks = [...feedbackList].sort((a, b) => new Date(b.createTime) - new Date(a.createTime));

	sortedFeedbacks.forEach(feedback => {
		const feedbackCard = document.createElement('div');
		feedbackCard.className = 'border border-gray-200 rounded-lg p-4 mt-4 hover:shadow-sm transition-shadow';
		feedbackCard.innerHTML = `
            <div class="flex justify-between mb-2">
                <h3 class="text-sm font-medium">任务：${feedback.taskTitle}</h3>
                <span class="px-2 py-1 bg-${feedback.handleStatusColor}/20 text-${feedback.handleStatusColor} text-xs rounded-full">${feedback.handleStatus}</span>
            </div>
            <div class="mb-2">
                <p class="text-xs text-gray-500 mb-1">原始方案：${feedback.originalPlan}</p>
                <p class="text-xs text-gray-600">修改方案：${feedback.modifyPlan}</p>
            </div>
            <div class="flex justify-between items-center">
                <span class="text-xs text-gray-500">${feedback.createTime}</span>
                ${feedback.handleStatus === '未处理' ? `
                    <button class="text-primary text-xs hover:text-primary/80 editFeedbackBtn" data-feedback-id="${feedback.id}">编辑</button>
                ` : ''}
            </div>
        `;
		container.appendChild(feedbackCard);
	});

	// 绑定编辑反馈事件
	document.querySelectorAll('.editFeedbackBtn').forEach(btn => {
		btn.addEventListener('click', function() {
			const feedbackId = this.getAttribute('data-feedback-id');
			const feedback = feedbackList.find(f => f.id == feedbackId);
			if (feedback) {
				editFeedback(feedback);
			}
		});
	});
}

// 打开反馈模态框
function openFeedbackModal() {
	const feedbackModal = document.getElementById('feedbackModal');
	const feedbackForm = feedbackModal.querySelector('.feedbackForm');

	// 重置表单
	feedbackForm.reset();
	feedbackForm.setAttribute('data-feedback-id', '');
	feedbackForm.querySelector('[name="taskId"]').value = '';
	feedbackForm.querySelector('[name="taskTitle"]').value = '';

	// 显示任务选择下拉框
	const taskTitleInput = feedbackForm.querySelector('[name="taskTitle"]');
	taskTitleInput.readOnly = false;
	taskTitleInput.outerHTML = `
        <select name="taskId" class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary">
            <option value="">请选择关联任务</option>
            ${taskList.map(task => `<option value="${task.id}">${task.title}</option>`).join('')}
        </select>
    `;

	feedbackModal.classList.remove('hidden');
}

// 编辑反馈
function editFeedback(feedback) {
	const feedbackModal = document.getElementById('feedbackModal');
	const feedbackForm = feedbackModal.querySelector('.feedbackForm');

	// 填充表单
	feedbackForm.setAttribute('data-feedback-id', feedback.id);
	feedbackForm.querySelector('[name="taskId"]').value = feedback.taskId;
	feedbackForm.querySelector('[name="taskTitle"]').value = feedback.taskTitle;
	feedbackForm.querySelector('[name="originalPlan"]').value = feedback.originalPlan;
	feedbackForm.querySelector('[name="modifyPlan"]').value = feedback.modifyPlan;

	feedbackModal.classList.remove('hidden');
}

// 扩展反馈表单提交处理
document.querySelector('.feedbackForm').addEventListener('submit', function(e) {
	e.preventDefault();
	const feedbackId = this.getAttribute('data-feedback-id');
	const taskId = this.querySelector('[name="taskId"]').value;
	const task = taskList.find(t => t.id == taskId);
	if (!task) {
		alert('请选择有效的关联任务');
		return;
	}

	const originalPlan = this.querySelector('[name="originalPlan"]').value.trim();
	const modifyPlan = this.querySelector('[name="modifyPlan"]').value.trim();

	if (!originalPlan || !modifyPlan) {
		alert('原始方案和修改方案不能为空！');
		return;
	}

	if (feedbackId) {
		// 编辑反馈
		const index = feedbackList.findIndex(f => f.id == feedbackId);
		if (index !== -1) {
			feedbackList[index] = {
				...feedbackList[index],
				originalPlan,
				modifyPlan
			};
			alert('反馈更新成功！');
		}
	} else {
		// 新增反馈
		const newFeedback = {
			id: Date.now(),
			taskId: taskId,
			taskTitle: task.title,
			createTime: new Date().toLocaleString('zh-CN', {
				year: 'numeric',
				month: '2-digit',
				day: '2-digit',
				hour: '2-digit',
				minute: '2-digit'
			}).replace(/\//g, '-'),
			originalPlan: originalPlan,
			modifyPlan: modifyPlan,
			handleStatus: '未处理',
			handleStatusColor: 'gray'
		};

		feedbackList.push(newFeedback);
		userData.feedbackCount++;
		checkMedals();
		renderMedalCenter();
		alert('反馈提交成功！请等待处理');
	}

	document.getElementById('feedbackModal').classList.add('hidden');
	renderFeedbackList();
});

// ========== 数据统计功能实现 ==========
// 渲染数据统计
function renderStatistic() {
	const container = document.getElementById('stat');
	container.innerHTML = `
        <h2 class="text-xl font-bold mb-6">数据统计</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div class="border border-gray-200 rounded-lg p-4">
                <h3 class="text-sm font-medium mb-2">本月专注时长</h3>
                <p class="text-2xl font-bold text-primary">${(userData.totalFocusMinutes / 60).toFixed(1)}小时</p>
            </div>
            <div class="border border-gray-200 rounded-lg p-4">
                <h3 class="text-sm font-medium mb-2">本月完成任务</h3>
                <p class="text-2xl font-bold text-success">${userData.completedTasks}个</p>
            </div>
            <div class="border border-gray-200 rounded-lg p-4">
                <h3 class="text-sm font-medium mb-2">连续专注天数</h3>
                <p class="text-2xl font-bold text-warning">${userData.consecutiveDays}天</p>
            </div>
            <div class="border border-gray-200 rounded-lg p-4">
                <h3 class="text-sm font-medium mb-2">累计获得积分</h3>
                <p class="text-2xl font-bold text-gray-600">${userData.points}分</p>
            </div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div class="border border-gray-200 rounded-lg p-4">
                <h3 class="text-sm font-medium mb-4">本周专注时长趋势</h3>
                <div id="weeklyFocusChart" class="h-64">
                    <div class="grid grid-cols-7 gap-1 h-full">
                        ${statData.weeklyFocus.map((value, index) => {
                            const height = Math.max(10, (value / Math.max(...statData.weeklyFocus)) * 80);
                            const days = ['一', '二', '三', '四', '五', '六', '日'];
                            return `
                                <div class="flex flex-col items-center justify-end">
                                    <div class="w-full bg-primary/20 rounded-t" style="height: ${height}%"></div>
                                    <span class="text-xs mt-1">周${days[index]}</span>
                                    <span class="text-xs text-gray-500">${value}m</span>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            </div>
            
            <div class="border border-gray-200 rounded-lg p-4">
                <h3 class="text-sm font-medium mb-4">任务标签分布</h3>
                <div id="taskDistributionChart" class="h-64 flex flex-col justify-center">
                    <div class="space-y-3">
                        ${Object.entries(statData.taskDistribution).map(([tag, count], index) => {
                            const colors = ['primary', 'success', 'warning', 'danger'];
                            const total = Object.values(statData.taskDistribution).reduce((a, b) => a + b, 0);
                            const percentage = Math.round((count / total) * 100);
                            return `
                                <div>
                                    <div class="flex justify-between text-sm mb-1">
                                        <span>${tag}</span>
                                        <span>${count}个 (${percentage}%)</span>
                                    </div>
                                    <div class="w-full bg-gray-200 rounded-full h-2">
                                        <div class="bg-${colors[index % colors.length]} rounded-full h-2" style="width: ${percentage}%"></div>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            </div>
        </div>
        
        <div class="border border-gray-200 rounded-lg p-4">
            <h3 class="text-sm font-medium mb-4">近4个月完成任务数</h3>
            <div id="monthlyTasksChart" class="h-64">
                <div class="grid grid-cols-4 gap-4 h-full">
                    ${statData.monthlyCompletedTasks.map((value, index) => {
                        const height = Math.max(10, (value / Math.max(...statData.monthlyCompletedTasks)) * 80);
                        const months = ['9月', '10月', '11月', '12月'];
                        return `
                            <div class="flex flex-col items-center justify-end">
                                <div class="w-10 bg-success/20 rounded-t" style="height: ${height}%"></div>
                                <span class="text-xs mt-1">${months[index]}</span>
                                <span class="text-xs text-gray-500">${value}个</span>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        </div>
    `;
}

// ========== 修改原有专注结束逻辑，添加记录保存 ==========
document.getElementById('endFocusBtn').addEventListener('click', function() {
	const duration = Math.floor(seconds / 60); // 转换为分钟
	const taskTitle = document.getElementById('focusTaskTitle').textContent;
	const task = taskList.find(t => t.title === taskTitle);
	const animationType = parseInt(document.querySelector('select[name="专注动画"]').value);

	// 保存专注记录
	if (task) {
		saveFocusRecord(task.id, taskTitle, duration, animationType);
	}

	// 重置计时器
	clearInterval(timer);
	timer = null;
	seconds = 0;
	focusTime.textContent = '00:00:00';
	startFocusBtn.classList.remove('hidden');
	pauseFocusBtn.classList.add('hidden');
	endFocusBtn.classList.add('hidden');

	// 关闭模态框并提示
	document.getElementById('focusModal').classList.add('hidden');
	alert(`专注结束！本次专注时长：${Math.floor(duration / 60)}小时${duration % 60}分钟，获得${duration}积分`);
});

// ========== 在初始化函数中添加新功能渲染 ==========
// 在原有的DOMContentLoaded事件监听器末尾添加：
renderFocusRecords(); // 初始化专注记录
renderMedalCenter(); // 初始化勋章中心
renderExchangeCenter(); // 初始化积分兑换
renderStatistic(); // 初始化数据统计

// ========== 修改任务完成逻辑，更新用户数据 ==========
// 在任务渲染后绑定状态变更事件
function bindTaskStatusEvent() {
	const taskCards = document.querySelectorAll('.task-card-hover');
	taskCards.forEach(card => {
		const statusBadge = card.querySelector('.rounded-full');
		statusBadge.addEventListener('click', function() {
			const taskId = card.getAttribute('data-task-id');
			const task = taskList.find(t => t.id == taskId);

			if (!task) return;

			// 切换任务状态
			if (task.status === 'todo') {
				task.status = 'doing';
				task.statusText = '进行中';
			} else if (task.status === 'doing') {
				task.status = 'done';
				task.statusText = '已完成';
				userData.completedTasks++; // 增加已完成任务数
				checkMedals();
				renderMedalCenter();
				renderStatistic();
			} else {
				task.status = 'todo';
				task.statusText = '待办';
				userData.completedTasks--; // 减少已完成任务数
				checkMedals();
				renderMedalCenter();
				renderStatistic();
			}

			renderTaskList();
		});
	});
}

// 在原有的renderTaskList函数末尾添加：
bindTaskStatusEvent(); // 绑定任务状态变更事件
// 反馈数据
let feedbackList = [{
	id: 1,
	taskId: 1,
	taskTitle: "完成项目需求文档",
	createTime: "2025-12-08 10:20",
	originalPlan: "仅完成文档编写",
	modifyPlan: "增加文档评审环节，邀请团队成员提意见",
	handleStatus: "已采纳",
	handleStatusColor: "success"
}];

// 标签数据（核心：新增标签数据模型）
let tagList = [{
		id: 1,
		tagName: "工作",
		color: "#3b82f6",
		userId: 1
	},
	{
		id: 2,
		tagName: "学习",
		color: "#22c55e",
		userId: 1
	},
	{
		id: 3,
		tagName: "生活",
		color: "#ec4899",
		userId: 1
	}
];

// ========== DOM加载完成后初始化 ==========
document.addEventListener('DOMContentLoaded', function() {
	// ========== 1. 基础功能：侧边栏切换 ==========
	const menuItems = document.querySelectorAll('aside a');
	const contentBlocks = document.querySelectorAll('section > div');

	menuItems.forEach(item => {
		item.addEventListener('click', (e) => {
			e.preventDefault();
			menuItems.forEach(menu => menu.classList.remove('sidebar-active'));
			item.classList.add('sidebar-active');
			contentBlocks.forEach(block => block.classList.add('hidden'));
			const targetId = item.getAttribute('href').slice(1);
			document.getElementById(targetId).classList.remove('hidden');
		});
	});

	// ========== 2. 标签管理核心功能 ==========
	// 2.1 渲染标签列表
	function renderTagList() {
		const container = document.getElementById('tagListContainer');
		container.innerHTML = '';

		if (tagList.length === 0) {
			container.innerHTML = '<p class="text-gray-500 text-center col-span-3 py-8">暂无标签，快去创建吧！</p>';
			return;
		}

		tagList.forEach(tag => {
			const tagCard = document.createElement('div');
			tagCard.className =
				'border border-gray-200 rounded-lg p-3 flex justify-between items-center';
			tagCard.setAttribute('data-tag-id', tag.id);
			tagCard.innerHTML = `
                        <div class="flex items-center gap-2">
                            <div class="w-3 h-3 rounded-full" style="background-color: ${tag.color}"></div>
                            <span>${tag.tagName}</span>
                        </div>
                        <div class="flex gap-2">
                            <button class="text-primary text-xs editTagBtn"><i class="fa-solid fa-pen"></i></button>
                            <button class="text-danger text-xs deleteTagBtn"><i class="fa-solid fa-trash"></i></button>
                        </div>
                    `;
			container.appendChild(tagCard);
		});

		// 绑定标签编辑/删除事件
		bindTagEditEvent();
		bindTagDeleteEvent();
	}

	// 2.2 渲染任务表单中的标签选择框
	function renderTaskTagOptions() {
		// 任务筛选栏的标签筛选
		const taskTagFilter = document.getElementById('taskTagFilter');
		taskTagFilter.innerHTML = '<option value="">全部标签</option>';

		// 任务表单中的标签选择框
		const taskTagContainer = document.getElementById('taskTagContainer');
		taskTagContainer.innerHTML = '';

		tagList.forEach(tag => {
			// 渲染筛选栏标签
			const filterOption = document.createElement('option');
			filterOption.value = tag.id;
			filterOption.textContent = tag.tagName;
			taskTagFilter.appendChild(filterOption);

			// 渲染任务表单标签复选框
			const tagCheckbox = document.createElement('label');
			tagCheckbox.className =
				'flex items-center gap-1 border border-gray-300 rounded-md px-2 py-1 cursor-pointer';
			tagCheckbox.innerHTML = `
                        <input type="checkbox" name="tag" value="${tag.tagName}" class="accent-primary">
                        <span class="text-sm">${tag.tagName}</span>
                    `;
			taskTagContainer.appendChild(tagCheckbox);
		});
	}

	// 2.3 打开标签模态框（新增/编辑）
	const addTagBtn = document.getElementById('addTagBtn');
	const tagModal = document.getElementById('tagModal');
	const tagModalTitle = document.getElementById('tagModalTitle');
	const closeTagModal = tagModal.querySelector('.closeTagModal');
	const cancelTagBtn = tagModal.querySelector('.cancelTagBtn');
	const tagForm = document.getElementById('tagForm');

	// 新增标签
	addTagBtn.addEventListener('click', () => {
		tagForm.reset();
		tagForm.querySelector('[name="tagId"]').value = '';
		tagModalTitle.textContent = '新增标签';
		tagModal.classList.remove('hidden');
	});

	// 关闭标签模态框
	[closeTagModal, cancelTagBtn].forEach(btn => {
		btn.addEventListener('click', () => {
			tagModal.classList.add('hidden');
		});
	});

	// 2.4 绑定标签编辑事件
	function bindTagEditEvent() {
		const editTagBtns = document.querySelectorAll('.editTagBtn');
		editTagBtns.forEach(btn => {
			btn.addEventListener('click', function() {
				const tagCard = this.closest('[data-tag-id]');
				const tagId = tagCard.getAttribute('data-tag-id');
				const tag = tagList.find(item => item.id == tagId);

				if (!tag) return;

				// 填充表单
				tagForm.querySelector('[name="tagId"]').value = tag.id;
				tagForm.querySelector('[name="tagName"]').value = tag.tagName;
				tagForm.querySelector('[name="tagColor"]').value = tag.color;

				// 切换模态框标题
				tagModalTitle.textContent = '编辑标签';
				tagModal.classList.remove('hidden');
			});
		});
	}

	// 2.5 绑定标签删除事件
	function bindTagDeleteEvent() {
		const deleteTagBtns = document.querySelectorAll('.deleteTagBtn');
		deleteTagBtns.forEach(btn => {
			btn.addEventListener('click', function() {
				const tagCard = this.closest('[data-tag-id]');
				const tagId = tagCard.getAttribute('data-tag-id');
				const tag = tagList.find(item => item.id == tagId);

				if (!tag) return;

				// 检查是否有任务关联该标签
				const hasRelatedTask = taskList.some(task => task.tag.includes(tag.tagName));
				if (hasRelatedTask) {
					if (!confirm(`标签「${tag.tagName}」已关联任务，删除后任务的该标签会变为"无"，确认删除吗？`)) {
						return;
					}
					// 清空关联任务的标签
					taskList.forEach(task => {
						if (task.tag.includes(tag.tagName)) {
							task.tag = '无';
						}
					});
					renderTaskList(); // 刷新任务列表
				} else {
					if (!confirm(`确认删除标签「${tag.tagName}」吗？`)) {
						return;
					}
				}

				// 删除标签
				tagList = tagList.filter(item => item.id != tagId);
				// 刷新标签列表和任务标签选项
				renderTagList();
				renderTaskTagOptions();
				alert('标签删除成功！');
			});
		});
	}

	// 2.6 提交标签（新增/编辑）
	tagForm.addEventListener('submit', function(e) {
		e.preventDefault();
		const tagId = this.querySelector('[name="tagId"]').value;
		const tagName = this.querySelector('[name="tagName"]').value.trim();
		const tagColor = this.querySelector('[name="tagColor"]').value;

		// 校验
		if (!tagName) {
			alert('标签名称不能为空！');
			this.querySelector('[name="tagName"]').focus();
			return;
		}

		// 检查标签名称是否重复
		const isDuplicate = tagList.some(tag => tag.tagName === tagName && tag.id != tagId);
		if (isDuplicate) {
			alert('该标签名称已存在！');
			return;
		}

		if (tagId) {
			// 编辑标签
			const index = tagList.findIndex(item => item.id == tagId);
			if (index !== -1) {
				// 更新标签名称和颜色
				const oldTagName = tagList[index].tagName;
				tagList[index] = {
					...tagList[index],
					tagName,
					color: tagColor
				};

				// 更新关联任务的标签名称
				taskList.forEach(task => {
					if (task.tag === oldTagName) {
						task.tag = tagName;
					}
				});

				alert('标签编辑成功！');
			}
		} else {
			// 新增标签
			const newTag = {
				id: Date.now(), // 时间戳作为唯一ID
				tagName,
				color: tagColor,
				userId: 1 // 当前用户ID
			};
			tagList.push(newTag);
			alert('标签新增成功！');
		}

		// 关闭模态框并刷新
		tagModal.classList.add('hidden');
		renderTagList();
		renderTaskTagOptions();
		renderTaskList(); // 刷新任务列表（同步标签名称）
	});

	// ========== 3. 任务管理功能 ==========
	// 3.1 任务模态框逻辑
	const addTaskBtn = document.getElementById('addTaskBtn');
	const taskModal = document.getElementById('taskModal');
	const closeModalBtn = document.getElementById('closeModalBtn');
	const cancelBtn = document.getElementById('cancelBtn');
	const taskForm = document.getElementById('taskForm');
	const taskModalTitle = taskModal.querySelector('h3');

	// 打开新增任务模态框
	addTaskBtn.addEventListener('click', () => {
		taskForm.reset();
		taskForm.setAttribute('data-task-id', '');
		taskModalTitle.textContent = '新增任务';
		renderTaskTagOptions(); // 确保标签选项最新
		taskModal.classList.remove('hidden');
	});

	// 关闭任务模态框
	[closeModalBtn, cancelBtn].forEach(btn => {
		btn.addEventListener('click', () => {
			taskModal.classList.add('hidden');
		});
	});

	// 3.2 提交任务（新增/编辑）
	taskForm.addEventListener('submit', function(e) {
		e.preventDefault();
		const taskId = this.getAttribute('data-task-id');
		const titleInput = this.querySelector('input[name="title"]');
		const prioritySelect = this.querySelector('select[name="priority"]');
		const statusSelect = this.querySelector('select[name="status"]');
		const deadlineInput = this.querySelector('input[name="deadline"]');
		const remarkTextarea = this.querySelector('textarea[name="remark"]');
		const tagCheckboxes = this.querySelectorAll('input[name="tag"]:checked');

		// 基础校验
		if (!titleInput.value.trim()) {
			alert('任务标题不能为空！');
			titleInput.focus();
			return;
		}

		// 组装表单数据
		const selectedTags = Array.from(tagCheckboxes).map(cb => cb.value);
		const formData = {
			title: titleInput.value.trim(),
			priority: prioritySelect.value,
			priorityText: prioritySelect.options[prioritySelect.selectedIndex].text + '优先级',
			priorityColor: prioritySelect.value === 'high' ? 'danger' : (prioritySelect.value ===
				'medium' ? 'warning' : 'gray'),
			status: statusSelect.value,
			statusText: statusSelect.options[statusSelect.selectedIndex].text,
			deadline: deadlineInput.value ? deadlineInput.value.replace('T', ' ') : '无',
			tag: selectedTags.length > 0 ? selectedTags.join(',') : '无',
			remark: remarkTextarea.value.trim() ? '备注：' + remarkTextarea.value.trim() : '无备注'
		};

		// 编辑/新增逻辑
		if (taskId) {
			// 编辑任务
			const index = taskList.findIndex(item => item.id == taskId);
			if (index !== -1) {
				taskList[index] = {
					...taskList[index],
					...formData
				};
				alert('任务编辑成功！');
			}
		} else {
			// 新增任务
			const newTask = {
				id: Date.now(), // 时间戳作为唯一ID
				...formData
			};
			taskList.push(newTask);
			alert('任务新增成功！');
		}

		// 关闭模态框并刷新列表
		taskModal.classList.add('hidden');
		renderTaskList();
	});

	// 3.3 编辑任务逻辑
	function bindEditEvent() {
		const editBtns = document.querySelectorAll('.text-primary:has(.fa-pen-to-square)');
		editBtns.forEach(btn => {
			btn.addEventListener('click', function() {
				const taskCard = this.closest('.task-card-hover');
				const taskId = taskCard.getAttribute('data-task-id');
				const task = taskList.find(item => item.id == taskId);

				if (!task) return;

				// 填充表单
				taskForm.querySelector('input[name="title"]').value = task.title;
				taskForm.querySelector('select[name="priority"]').value = task.priority;
				taskForm.querySelector('select[name="status"]').value = task.status;
				taskForm.querySelector('input[name="deadline"]').value = task.deadline.replace(
					' ', 'T');
				taskForm.querySelector('textarea[name="remark"]').value = task.remark.replace(
					'备注：', '');

				// 重新渲染标签选项并选中当前任务的标签
				renderTaskTagOptions();
				const taskTags = task.tag.split(',');
				const tagCheckboxes = taskForm.querySelectorAll('input[name="tag"]');
				tagCheckboxes.forEach(cb => {
					cb.checked = taskTags.includes(cb.value);
				});

				// 设置编辑标识
				taskForm.setAttribute('data-task-id', taskId);
				taskModalTitle.textContent = '编辑任务';
				taskModal.classList.remove('hidden');
			});
		});
	}

	// 3.4 删除任务逻辑
	function bindDeleteEvent() {
		const deleteBtns = document.querySelectorAll('.text-danger:has(.fa-trash)');
		deleteBtns.forEach(btn => {
			btn.addEventListener('click', function() {
				const taskCard = this.closest('.task-card-hover');
				const taskId = taskCard.getAttribute('data-task-id');
				const taskTitle = taskCard.querySelector('h3').textContent;

				if (confirm(`确认删除任务「${taskTitle}」吗？删除后不可恢复！`)) {
					// 删除任务数据
					taskList = taskList.filter(item => item.id != taskId);
					// 删除关联反馈
					feedbackList = feedbackList.filter(item => item.taskId != taskId);
					// 刷新列表
					renderTaskList();
					renderFeedbackList();
					alert('任务删除成功！');
				}
			});
		});
	}

	// 3.5 渲染任务列表
	function renderTaskList() {
		const container = document.getElementById('taskListContainer');
		container.innerHTML = '';

		if (taskList.length === 0) {
			container.innerHTML = '<p class="text-gray-500 text-center py-8">暂无任务，快去创建吧！</p>';
			return;
		}

		taskList.forEach(task => {
			const taskCard = document.createElement('div');
			taskCard.className = 'border border-gray-200 rounded-lg p-4 task-card-hover';
			taskCard.setAttribute('data-task-id', task.id);
			taskCard.innerHTML = `
                        <div class="flex justify-between items-start mb-2">
                            <h3 class="text-lg font-medium text-gray-700">${task.title}</h3>
                            <span class="px-2 py-1 bg-${task.status === 'doing' ? 'warning' : (task.status === 'done' ? 'success' : 'gray')}/20 text-${task.status === 'doing' ? 'warning' : (task.status === 'done' ? 'success' : 'gray')} text-xs rounded-full">${task.statusText}</span>
                        </div>
                        <div class="flex gap-4 mb-3 text-sm text-gray-500 flex-wrap">
                            <span><i class="fa-solid fa-flag text-${task.priorityColor} mr-1"></i>${task.priorityText}</span>
                            <span><i class="fa-solid fa-clock mr-1"></i>截止：${task.deadline}</span>
                            <span><i class="fa-solid fa-tags mr-1"></i>${task.tag}</span>
                        </div>
                        <p class="text-sm text-gray-500 mb-3">${task.remark}</p>
                        <div class="flex justify-end gap-3">
                            <button class="text-primary text-sm hover:text-primary/80"><i class="fa-solid fa-pen-to-square mr-1"></i>编辑</button>
                            <button class="text-success text-sm hover:text-success/80"><i class="fa-solid fa-play mr-1"></i>开始专注</button>
                            <button class="text-danger text-sm hover:text-danger/80"><i class="fa-solid fa-trash mr-1"></i>删除</button>
                            <button class="text-gray-500 text-sm hover:text-gray-600"><i class="fa-solid fa-comment-dots mr-1"></i>反馈</button>
                        </div>
                    `;
			container.appendChild(taskCard);
		});

		// 重新绑定事件
		bindEditEvent();
		bindDeleteEvent();
		bindFeedbackEvent();
		bindFocusEvent();
	}

	// ========== 4. 反馈功能 ==========
	function bindFeedbackEvent() {
		const feedbackBtns = document.querySelectorAll('.text-gray-500:has(.fa-comment-dots)');
		const feedbackModal = document.getElementById('feedbackModal');
		const closeFeedbackModal = feedbackModal.querySelector('.closeFeedbackModal');
		const cancelFeedbackBtn = feedbackModal.querySelector('.cancelFeedbackBtn');
		const feedbackForm = feedbackModal.querySelector('.feedbackForm');

		// 打开反馈模态框
		feedbackBtns.forEach(btn => {
			btn.addEventListener('click', function() {
				const taskCard = this.closest('.task-card-hover');
				const taskId = taskCard.getAttribute('data-task-id');
				const taskTitle = taskCard.querySelector('h3').textContent;

				// 填充反馈表单
				feedbackForm.querySelector('[name="taskId"]').value = taskId;
				feedbackForm.querySelector('[name="taskTitle"]').value = taskTitle;
				feedbackForm.reset(); // 重置但保留任务信息

				feedbackModal.classList.remove('hidden');
			});
		});

		// 关闭反馈模态框
		[closeFeedbackModal, cancelFeedbackBtn].forEach(btn => {
			btn.addEventListener('click', () => {
				feedbackModal.classList.add('hidden');
			});
		});

		// 提交反馈
		feedbackForm.addEventListener('submit', function(e) {
			e.preventDefault();
			const taskId = this.querySelector('[name="taskId"]').value;
			const taskTitle = this.querySelector('[name="taskTitle"]').value;
			const originalPlan = this.querySelector('[name="originalPlan"]').value.trim();
			const modifyPlan = this.querySelector('[name="modifyPlan"]').value.trim();

			if (!originalPlan || !modifyPlan) {
				alert('原始方案和修改方案不能为空！');
				return;
			}

			// 新增反馈
			const newFeedback = {
				id: Date.now(),
				taskId: taskId,
				taskTitle: taskTitle,
				createTime: new Date().toLocaleString('zh-CN', {
					year: 'numeric',
					month: '2-digit',
					day: '2-digit',
					hour: '2-digit',
					minute: '2-digit'
				}).replace(/\//g, '-'),
				originalPlan: originalPlan,
				modifyPlan: modifyPlan,
				handleStatus: '未处理',
				handleStatusColor: 'gray'
			};

			feedbackList.push(newFeedback);
			feedbackModal.classList.add('hidden');
			renderFeedbackList();
			alert('反馈提交成功！请等待处理');
		});
	}

	// 渲染反馈列表
	function renderFeedbackList() {
		const container = document.getElementById('feedbackListContainer');
		const submitBtn = container.querySelector('button');
		container.innerHTML = '';
		container.appendChild(submitBtn);

		if (feedbackList.length === 0) {
			container.innerHTML += '<p class="text-gray-500 text-center py-8">暂无反馈记录</p>';
			return;
		}

		feedbackList.forEach(feedback => {
			const feedbackCard = document.createElement('div');
			feedbackCard.className = 'border border-gray-200 rounded-lg p-4 mt-4';
			feedbackCard.innerHTML = `
                        <div class="flex justify-between mb-2">
                            <h3 class="text-sm font-medium">任务：${feedback.taskTitle}</h3>
                            <span class="text-xs text-gray-500">${feedback.createTime}</span>
                        </div>
                        <div class="mb-2">
                            <p class="text-xs text-gray-500 mb-1">原始方案：${feedback.originalPlan}</p>
                            <p class="text-xs text-gray-600">修改方案：${feedback.modifyPlan}</p>
                        </div>
                        <span class="px-2 py-1 bg-${feedback.handleStatusColor}/20 text-${feedback.handleStatusColor} text-xs rounded-full">${feedback.handleStatus}</span>
                    `;
			container.appendChild(feedbackCard);
		});
	}

	// ========== 5. 专注打卡功能 ==========
	function bindFocusEvent() {
		const focusBtns = document.querySelectorAll('.text-success:has(.fa-play)');
		const focusModal = document.getElementById('focusModal');
		const closeFocusModal = document.querySelector('.closeFocusModal');
		const startFocusBtn = document.getElementById('startFocusBtn');
		const pauseFocusBtn = document.getElementById('pauseFocusBtn');
		const endFocusBtn = document.getElementById('endFocusBtn');
		const focusTime = document.getElementById('focusTime');
		const focusTaskTitle = document.getElementById('focusTaskTitle');

		let timer = null;
		let seconds = 0;

		// 格式化时间
		function formatTime(sec) {
			const h = Math.floor(sec / 3600).toString().padStart(2, '0');
			const m = Math.floor((sec % 3600) / 60).toString().padStart(2, '0');
			const s = (sec % 60).toString().padStart(2, '0');
			return `${h}:${m}:${s}`;
		}

		// 重置计时器
		function resetFocusTimer() {
			clearInterval(timer);
			timer = null;
			seconds = 0;
			focusTime.textContent = '00:00:00';
			startFocusBtn.classList.remove('hidden');
			pauseFocusBtn.classList.add('hidden');
			endFocusBtn.classList.add('hidden');
		}

		// 绑定专注按钮点击事件
		focusBtns.forEach(btn => {
			btn.addEventListener('click', function() {
				const taskTitle = this.closest('.task-card-hover').querySelector('h3')
					.textContent;
				focusTaskTitle.textContent = taskTitle;
				resetFocusTimer();
				focusModal.classList.remove('hidden');
			});
		});

		// 关闭专注模态框
		closeFocusModal.addEventListener('click', () => {
			focusModal.classList.add('hidden');
			resetFocusTimer();
		});

		// 开始专注
		startFocusBtn.addEventListener('click', () => {
			startFocusBtn.classList.add('hidden');
			pauseFocusBtn.classList.remove('hidden');
			endFocusBtn.classList.remove('hidden');

			timer = setInterval(() => {
				seconds++;
				focusTime.textContent = formatTime(seconds);
			}, 1000);
		});

		// 暂停专注
		pauseFocusBtn.addEventListener('click', () => {
			clearInterval(timer);
			timer = null;
			pauseFocusBtn.classList.add('hidden');
			startFocusBtn.classList.remove('hidden');
		});

		// 结束专注
		endFocusBtn.addEventListener('click', () => {
			const duration = formatTime(seconds);
			const points = Math.floor(seconds / 60);
			resetFocusTimer();
			focusModal.classList.add('hidden');
			alert(`专注结束！本次专注时长：${duration}，获得${points}积分`);
		});
	}

	// ========== 6. 全局模态框点击外部关闭 ==========
	window.addEventListener('click', (e) => {
		if (e.target === taskModal) taskModal.classList.add('hidden');
		if (e.target === focusModal) {
			focusModal.classList.add('hidden');
			const startFocusBtn = document.getElementById('startFocusBtn');
			const pauseFocusBtn = document.getElementById('pauseFocusBtn');
			const endFocusBtn = document.getElementById('endFocusBtn');
			const focusTime = document.getElementById('focusTime');
			clearInterval(window.focusTimer);
			window.focusTimer = null;
			seconds = 0;
			focusTime.textContent = '00:00:00';
			startFocusBtn.classList.remove('hidden');
			pauseFocusBtn.classList.add('hidden');
			endFocusBtn.classList.add('hidden');
		}
		if (e.target === document.getElementById('feedbackModal')) {
			document.getElementById('feedbackModal').classList.add('hidden');
		}
		if (e.target === document.getElementById('tagModal')) {
			document.getElementById('tagModal').classList.add('hidden');
		}
	});

	// ========== 初始化所有列表 ==========
	renderTagList(); // 初始化标签列表
	renderTaskTagOptions(); // 初始化任务标签选项
	renderTaskList(); // 初始化任务列表
	renderFeedbackList(); // 初始化反馈列表
});