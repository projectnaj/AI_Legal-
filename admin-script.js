// Admin Panel JavaScript

// Sample Data
let legalContentData = [
    {
        id: 1,
        caseNumber: "1432/2023",
        type: "case",
        domain: "labor",
        legalText: "المادة 80: يحق لصاحب العمل إنهاء عقد العمل في الحالات المنصوص عليها في هذا النظام...",
        caseSummary: "قضية تتعلق بإنهاء عقد عمل بدون إشعار مسبق",
        judgment: "قررت المحكمة أن الإنهاء غير قانوني",
        rightsObligations: "الموظف له الحق في التعويض والمستحقات"
    },
    {
        id: 2,
        caseNumber: "المادة 80",
        type: "article",
        domain: "labor",
        legalText: "يحق لصاحب العمل إنهاء عقد العمل في الحالات المنصوص عليها في هذا النظام، مع مراعاة إشعار العامل قبل الإنهاء وفقاً للمدد المحددة في المادة 75 من هذا النظام.",
        caseSummary: "",
        judgment: "",
        rightsObligations: "يجب إشعار العامل قبل الإنهاء بفترة لا تقل عن 30 يوماً"
    },
    {
        id: 3,
        caseNumber: "المادة 75",
        type: "article",
        domain: "labor",
        legalText: "يجب على صاحب العمل إشعار العامل قبل إنهاء العقد بفترة لا تقل عن 30 يوماً في حالة العقد غير المحدد المدة، و 15 يوماً في حالة العقد المحدد المدة.",
        caseSummary: "",
        judgment: "",
        rightsObligations: "حق العامل في الحصول على إشعار مسبق"
    }
];

let lawyersData = [
    {
        id: 1,
        name: "أ. محمد أحمد العلي",
        specialty: "labor",
        city: "الرياض",
        phone: "0501234567",
        email: "mohammed@lawyer.com",
        office: "مكتب العلي للمحاماة",
        status: "active"
    },
    {
        id: 2,
        name: "أ. فاطمة سالم",
        specialty: "labor",
        city: "جدة",
        phone: "0507654321",
        email: "fatima@lawyer.com",
        office: "مكتب سالم القانوني",
        status: "active"
    },
    {
        id: 3,
        name: "أ. خالد عبدالله",
        specialty: "rental",
        city: "الرياض",
        phone: "0501111111",
        email: "khalid@lawyer.com",
        office: "مكتب عبدالله للمحاماة",
        status: "active"
    }
];

let systemLogs = [
    {
        id: 1,
        level: "info",
        message: "تم إضافة محتوى قانوني جديد",
        details: "المادة 80 - قانون العمل",
        timestamp: new Date().toLocaleString('ar-SA')
    },
    {
        id: 2,
        level: "info",
        message: "تم تحديث بيانات محامي",
        details: "أ. محمد أحمد العلي",
        timestamp: new Date(Date.now() - 3600000).toLocaleString('ar-SA')
    },
    {
        id: 3,
        level: "warning",
        message: "انخفاض في درجة الملاءمة",
        details: "استعلام: إنهاء عقد - درجة الملاءمة: 65%",
        timestamp: new Date(Date.now() - 7200000).toLocaleString('ar-SA')
    }
];

// Domain and Type Mappings
const domainMap = {
    labor: "قانون العمل",
    rental: "قانون الإيجار",
    corporate: "قانون الشركات",
    personal: "قانون الأحوال الشخصية"
};

const typeMap = {
    article: "مادة قانونية",
    case: "قضية قضائية",
    regulation: "تنظيم"
};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    setupSidebarNavigation();
    loadLegalContent();
    loadLawyers();
    loadSystemLogs();
    updateStatistics();
});

// Sidebar Navigation
function setupSidebarNavigation() {
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = this.getAttribute('data-section');
            
            // Remove active class from all links and sections
            sidebarLinks.forEach(l => l.classList.remove('active'));
            document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked link and corresponding section
            this.classList.add('active');
            document.getElementById(targetSection).classList.add('active');
        });
    });
}

// Legal Content Management
function loadLegalContent() {
    const tbody = document.getElementById('legalContentTableBody');
    tbody.innerHTML = '';
    
    legalContentData.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.caseNumber}</td>
            <td>${typeMap[item.type]}</td>
            <td>${domainMap[item.domain]}</td>
            <td class="text-truncate">${item.legalText.substring(0, 100)}...</td>
            <td class="text-truncate">${item.caseSummary || '-'}</td>
            <td class="text-truncate">${item.rightsObligations || '-'}</td>
            <td>
                <div class="action-buttons-cell">
                    <button class="action-btn-small btn-view" onclick="viewLegalContent(${item.id})">
                        <i class="fas fa-eye"></i> عرض
                    </button>
                    <button class="action-btn-small btn-edit" onclick="editLegalContent(${item.id})">
                        <i class="fas fa-edit"></i> تعديل
                    </button>
                    <button class="action-btn-small btn-delete" onclick="deleteLegalContent(${item.id})">
                        <i class="fas fa-trash"></i> حذف
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function filterLegalContent() {
    const searchTerm = document.getElementById('legalSearch').value.toLowerCase();
    const domainFilter = document.getElementById('legalDomainFilter').value;
    const typeFilter = document.getElementById('legalTypeFilter').value;
    
    const filtered = legalContentData.filter(item => {
        const matchesSearch = !searchTerm || 
            item.caseNumber.toLowerCase().includes(searchTerm) ||
            item.legalText.toLowerCase().includes(searchTerm) ||
            (item.caseSummary && item.caseSummary.toLowerCase().includes(searchTerm));
        
        const matchesDomain = !domainFilter || item.domain === domainFilter;
        const matchesType = !typeFilter || item.type === typeFilter;
        
        return matchesSearch && matchesDomain && matchesType;
    });
    
    const tbody = document.getElementById('legalContentTableBody');
    tbody.innerHTML = '';
    
    filtered.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.caseNumber}</td>
            <td>${typeMap[item.type]}</td>
            <td>${domainMap[item.domain]}</td>
            <td class="text-truncate">${item.legalText.substring(0, 100)}...</td>
            <td class="text-truncate">${item.caseSummary || '-'}</td>
            <td class="text-truncate">${item.rightsObligations || '-'}</td>
            <td>
                <div class="action-buttons-cell">
                    <button class="action-btn-small btn-view" onclick="viewLegalContent(${item.id})">
                        <i class="fas fa-eye"></i> عرض
                    </button>
                    <button class="action-btn-small btn-edit" onclick="editLegalContent(${item.id})">
                        <i class="fas fa-edit"></i> تعديل
                    </button>
                    <button class="action-btn-small btn-delete" onclick="deleteLegalContent(${item.id})">
                        <i class="fas fa-trash"></i> حذف
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function showAddLegalContentModal() {
    document.getElementById('addLegalContentForm').reset();
    document.getElementById('addLegalContentModal').classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function handleAddLegalContent(e) {
    e.preventDefault();
    
    const newContent = {
        id: legalContentData.length + 1,
        caseNumber: document.getElementById('legalCaseNumber').value,
        type: document.getElementById('legalContentType').value,
        domain: document.getElementById('legalContentDomain').value,
        legalText: document.getElementById('legalText').value,
        caseSummary: document.getElementById('caseSummary').value,
        judgment: document.getElementById('judgment').value,
        rightsObligations: document.getElementById('rightsObligations').value
    };
    
    legalContentData.push(newContent);
    loadLegalContent();
    closeModal('addLegalContentModal');
    addLog('info', 'تم إضافة محتوى قانوني جديد', newContent.caseNumber);
    updateStatistics();
    
    alert('تم إضافة المحتوى القانوني بنجاح');
}

function editLegalContent(id) {
    const item = legalContentData.find(d => d.id === id);
    if (!item) return;
    
    document.getElementById('editLegalId').value = item.id;
    document.getElementById('editLegalCaseNumber').value = item.caseNumber;
    document.getElementById('editLegalContentType').value = item.type;
    document.getElementById('editLegalContentDomain').value = item.domain;
    document.getElementById('editLegalText').value = item.legalText;
    document.getElementById('editCaseSummary').value = item.caseSummary || '';
    document.getElementById('editJudgment').value = item.judgment || '';
    document.getElementById('editRightsObligations').value = item.rightsObligations || '';
    
    document.getElementById('editLegalContentModal').classList.add('active');
}

function handleEditLegalContent(e) {
    e.preventDefault();
    
    const id = parseInt(document.getElementById('editLegalId').value);
    const index = legalContentData.findIndex(d => d.id === id);
    
    if (index !== -1) {
        legalContentData[index] = {
            ...legalContentData[index],
            caseNumber: document.getElementById('editLegalCaseNumber').value,
            type: document.getElementById('editLegalContentType').value,
            domain: document.getElementById('editLegalContentDomain').value,
            legalText: document.getElementById('editLegalText').value,
            caseSummary: document.getElementById('editCaseSummary').value,
            judgment: document.getElementById('editJudgment').value,
            rightsObligations: document.getElementById('editRightsObligations').value
        };
        
        loadLegalContent();
        closeModal('editLegalContentModal');
        addLog('info', 'تم تحديث محتوى قانوني', legalContentData[index].caseNumber);
        alert('تم تحديث المحتوى القانوني بنجاح');
    }
}

function deleteLegalContent(id) {
    if (!confirm('هل أنت متأكد من حذف هذا المحتوى القانوني؟')) return;
    
    const item = legalContentData.find(d => d.id === id);
    legalContentData = legalContentData.filter(d => d.id !== id);
    loadLegalContent();
    addLog('warning', 'تم حذف محتوى قانوني', item?.caseNumber || '');
    updateStatistics();
    alert('تم حذف المحتوى القانوني بنجاح');
}

function viewLegalContent(id) {
    const item = legalContentData.find(d => d.id === id);
    if (!item) return;
    
    const message = `
        رقم الحالة/المادة: ${item.caseNumber}
        النوع: ${typeMap[item.type]}
        المجال: ${domainMap[item.domain]}
        
        النص القانوني:
        ${item.legalText}
        
        ${item.caseSummary ? `ملخص القضية:\n${item.caseSummary}\n` : ''}
        ${item.judgment ? `الحكم/القرار:\n${item.judgment}\n` : ''}
        ${item.rightsObligations ? `الحقوق والالتزامات:\n${item.rightsObligations}` : ''}
    `;
    
    alert(message);
}

// Lawyers Management
function loadLawyers() {
    const tbody = document.getElementById('lawyersTableBody');
    tbody.innerHTML = '';
    
    lawyersData.forEach(lawyer => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${lawyer.name}</td>
            <td>${domainMap[lawyer.specialty]}</td>
            <td>${lawyer.city}</td>
            <td>${lawyer.phone}</td>
            <td>${lawyer.email || '-'}</td>
            <td>
                <span class="status-badge ${lawyer.status === 'active' ? 'status-active' : 'status-inactive'}">
                    ${lawyer.status === 'active' ? 'نشط' : 'غير نشط'}
                </span>
            </td>
            <td>
                <div class="action-buttons-cell">
                    <button class="action-btn-small btn-edit" onclick="editLawyer(${lawyer.id})">
                        <i class="fas fa-edit"></i> تعديل
                    </button>
                    <button class="action-btn-small btn-delete" onclick="deleteLawyer(${lawyer.id})">
                        <i class="fas fa-trash"></i> حذف
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function showAddLawyerModal() {
    document.getElementById('addLawyerForm').reset();
    document.getElementById('addLawyerModal').classList.add('active');
}

function handleAddLawyer(e) {
    e.preventDefault();
    
    const newLawyer = {
        id: lawyersData.length + 1,
        name: document.getElementById('lawyerName').value,
        specialty: document.getElementById('lawyerSpecialty').value,
        city: document.getElementById('lawyerCity').value,
        phone: document.getElementById('lawyerPhone').value,
        email: document.getElementById('lawyerEmail').value || '',
        office: document.getElementById('lawyerOffice').value || '',
        status: 'active'
    };
    
    lawyersData.push(newLawyer);
    loadLawyers();
    closeModal('addLawyerModal');
    addLog('info', 'تم إضافة محامي جديد', newLawyer.name);
    updateStatistics();
    
    alert('تم إضافة المحامي بنجاح');
}

function editLawyer(id) {
    const lawyer = lawyersData.find(l => l.id === id);
    if (!lawyer) return;
    
    document.getElementById('editLawyerId').value = lawyer.id;
    document.getElementById('editLawyerName').value = lawyer.name;
    document.getElementById('editLawyerSpecialty').value = lawyer.specialty;
    document.getElementById('editLawyerCity').value = lawyer.city;
    document.getElementById('editLawyerPhone').value = lawyer.phone;
    document.getElementById('editLawyerEmail').value = lawyer.email || '';
    document.getElementById('editLawyerOffice').value = lawyer.office || '';
    
    document.getElementById('editLawyerModal').classList.add('active');
}

function handleEditLawyer(e) {
    e.preventDefault();
    
    const id = parseInt(document.getElementById('editLawyerId').value);
    const index = lawyersData.findIndex(l => l.id === id);
    
    if (index !== -1) {
        lawyersData[index] = {
            ...lawyersData[index],
            name: document.getElementById('editLawyerName').value,
            specialty: document.getElementById('editLawyerSpecialty').value,
            city: document.getElementById('editLawyerCity').value,
            phone: document.getElementById('editLawyerPhone').value,
            email: document.getElementById('editLawyerEmail').value,
            office: document.getElementById('editLawyerOffice').value
        };
        
        loadLawyers();
        closeModal('editLawyerModal');
        addLog('info', 'تم تحديث بيانات محامي', lawyersData[index].name);
        alert('تم تحديث بيانات المحامي بنجاح');
    }
}

function deleteLawyer(id) {
    if (!confirm('هل أنت متأكد من حذف هذا المحامي؟')) return;
    
    const lawyer = lawyersData.find(l => l.id === id);
    lawyersData = lawyersData.filter(l => l.id !== id);
    loadLawyers();
    addLog('warning', 'تم حذف محامي', lawyer?.name || '');
    updateStatistics();
    alert('تم حذف المحامي بنجاح');
}

// System Logs
function loadSystemLogs() {
    const container = document.getElementById('logsContainer');
    container.innerHTML = '';
    
    systemLogs.forEach(log => {
        const logItem = document.createElement('div');
        logItem.className = 'log-item';
        logItem.innerHTML = `
            <div class="log-icon ${log.level}">
                <i class="fas fa-${log.level === 'error' ? 'exclamation-circle' : log.level === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
            </div>
            <div class="log-content">
                <div class="log-message">${log.message}</div>
                <div class="log-details">${log.details}</div>
            </div>
            <div class="log-time">${log.timestamp}</div>
        `;
        container.appendChild(logItem);
    });
}

function filterLogs() {
    const levelFilter = document.getElementById('logLevelFilter').value;
    const dateFilter = document.getElementById('logDateFilter').value;
    
    let filtered = systemLogs;
    
    if (levelFilter) {
        filtered = filtered.filter(log => log.level === levelFilter);
    }
    
    if (dateFilter) {
        const filterDate = new Date(dateFilter);
        filtered = filtered.filter(log => {
            const logDate = new Date(log.timestamp);
            return logDate.toDateString() === filterDate.toDateString();
        });
    }
    
    const container = document.getElementById('logsContainer');
    container.innerHTML = '';
    
    filtered.forEach(log => {
        const logItem = document.createElement('div');
        logItem.className = 'log-item';
        logItem.innerHTML = `
            <div class="log-icon ${log.level}">
                <i class="fas fa-${log.level === 'error' ? 'exclamation-circle' : log.level === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
            </div>
            <div class="log-content">
                <div class="log-message">${log.message}</div>
                <div class="log-details">${log.details}</div>
            </div>
            <div class="log-time">${log.timestamp}</div>
        `;
        container.appendChild(logItem);
    });
}

function exportLogs() {
    const logsText = systemLogs.map(log => 
        `[${log.timestamp}] [${log.level.toUpperCase()}] ${log.message} - ${log.details}`
    ).join('\n');
    
    const blob = new Blob([logsText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `system_logs_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    addLog('info', 'تم تصدير سجلات النظام', '');
}

function clearLogs() {
    if (!confirm('هل أنت متأكد من مسح جميع السجلات؟')) return;
    
    systemLogs = [];
    loadSystemLogs();
    addLog('warning', 'تم مسح جميع السجلات', '');
}

function addLog(level, message, details) {
    const newLog = {
        id: systemLogs.length + 1,
        level: level,
        message: message,
        details: details,
        timestamp: new Date().toLocaleString('ar-SA')
    };
    
    systemLogs.unshift(newLog);
    if (systemLogs.length > 100) {
        systemLogs = systemLogs.slice(0, 100);
    }
    
    loadSystemLogs();
}

// Statistics
function updateStatistics() {
    document.getElementById('totalLegalContent').textContent = legalContentData.length;
    document.getElementById('totalLawyers').textContent = lawyersData.length;
    document.getElementById('totalQueries').textContent = '1250'; // Sample data
    document.getElementById('totalUsers').textContent = '342'; // Sample data
}

// Settings
function rebuildIndex() {
    if (!confirm('هل تريد إعادة فهرسة جميع البيانات؟ قد تستغرق هذه العملية بعض الوقت.')) return;
    
    // Simulate rebuilding
    const btn = event.target;
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري إعادة الفهرسة...';
    btn.disabled = true;
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
        addLog('info', 'تم إعادة فهرسة البيانات بنجاح', '');
        alert('تم إعادة فهرسة البيانات بنجاح');
    }, 3000);
}

function importData() {
    alert('وظيفة استيراد البيانات - سيتم ربطها بالخلفية لاحقاً');
}

function exportData() {
    const data = {
        legalContent: legalContentData,
        lawyers: lawyersData
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `legal_data_export_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    addLog('info', 'تم تصدير البيانات', '');
}

// Pagination
function changePage(direction) {
    // Placeholder for pagination logic
    console.log('Change page:', direction);
}

// Logout
function handleLogout() {
    if (confirm('هل تريد تسجيل الخروج؟')) {
        window.location.href = 'index.html';
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});


