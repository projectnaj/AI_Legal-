// Sample data for demonstration
const sampleResults = {
    domain: "قانون الإيجار",
    confidence: 89,
    entities: ["عقد إيجار", "زيادة الإيجار", "حق المستأجر", "المدة المحددة"],
    sources: [
        {
            type: "قضية قضائية",
            title: "قضية رقم 2156/2024 - زيادة الإيجار خلال مدة العقد",
            articleNumber: "قضية 2156/2024",
            domain: "قانون الإيجار",
            preview: "قضية تتعلق بمحاولة المؤجر زيادة قيمة الإيجار خلال مدة العقد المحددة. قررت المحكمة أن الزيادة غير قانونية لأن العقد محدد المدة ولا يجوز تعديل شروطه إلا بموافقة الطرفين...",
            similarity: 94,
            fullText: "قضية رقم 2156/2024: قضية تتعلق بمحاولة المؤجر زيادة قيمة الإيجار خلال مدة العقد المحددة لمدة سنتين. قررت المحكمة أن الزيادة غير قانونية لأن العقد محدد المدة ولا يجوز تعديل شروطه إلا بموافقة الطرفين كتابياً. كما قررت المحكمة أن المستأجر له الحق في البقاء في العقار بنفس قيمة الإيجار المتفق عليها حتى انتهاء مدة العقد، وأن أي محاولة لزيادة الإيجار خلال المدة المحددة تعتبر مخالفة للقانون."
        },
        {
            type: "مادة قانونية",
            title: "المادة 8 من نظام الإيجار السعودي",
            articleNumber: "المادة 8",
            domain: "قانون الإيجار",
            preview: "لا يجوز للمؤجر تعديل شروط عقد الإيجار أو زيادة قيمة الإيجار خلال مدة العقد المحددة إلا بموافقة المستأجر كتابياً...",
            similarity: 91,
            fullText: "المادة 8: لا يجوز للمؤجر تعديل شروط عقد الإيجار أو زيادة قيمة الإيجار خلال مدة العقد المحددة إلا بموافقة المستأجر كتابياً. في حالة العقد غير المحدد المدة، يجوز للمؤجر زيادة الإيجار بشرط إشعار المستأجر بثلاثة أشهر على الأقل."
        },
        {
            type: "مادة قانونية",
            title: "المادة 12 من نظام الإيجار السعودي",
            articleNumber: "المادة 12",
            domain: "قانون الإيجار",
            preview: "للمستأجر الحق في البقاء في العقار المؤجر طوال مدة العقد المحددة، ولا يجوز للمؤجر إنهاء العقد قبل انتهاء المدة المتفق عليها...",
            similarity: 87,
            fullText: "المادة 12: للمستأجر الحق في البقاء في العقار المؤجر طوال مدة العقد المحددة، ولا يجوز للمؤجر إنهاء العقد قبل انتهاء المدة المتفق عليها إلا في الحالات المنصوص عليها في هذا النظام. في حالة محاولة المؤجر إنهاء العقد بشكل غير قانوني، يحق للمستأجر المطالبة بالتعويض."
        }
    ],
    explanation: {
        rights: [
            "حقك في البقاء في العقار بنفس قيمة الإيجار المتفق عليها حتى انتهاء مدة العقد المحددة",
            "حقك في رفض أي زيادة في الإيجار خلال مدة العقد المحددة دون موافقتك الكتابية",
            "حقك في المطالبة بالتعويض في حالة محاولة المؤجر إنهاء العقد بشكل غير قانوني",
            "حقك في تقديم شكوى إلى لجنة الإيجار في حالة وجود نزاع مع المؤجر"
        ],
        obligations: [
            "الالتزام بدفع قيمة الإيجار المتفق عليها في المواعيد المحددة",
            "الاحتفاظ بنسخة من عقد الإيجار وجميع المراسلات مع المؤجر",
            "إشعار المؤجر كتابياً برفض أي تعديلات على شروط العقد"
        ],
        recommendations: [
            "الاحتفاظ بنسخة موثقة من عقد الإيجار الأصلي",
            "توثيق جميع محاولات المؤجر لتعديل شروط العقد أو زيادة الإيجار",
            "تقديم شكوى رسمية إلى لجنة الإيجار في حالة استمرار النزاع",
            "الاستعانة بمحامٍ متخصص في قانون الإيجار لمراجعة العقد والنزاع",
            "إعداد جميع المستندات المطلوبة (عقد الإيجار، المراسلات، إيصالات الدفع)"
        ]
    }
};

// DOM Elements
const queryForm = document.getElementById('queryForm');
const legalQuery = document.getElementById('legalQuery');
const legalDomain = document.getElementById('legalDomain');
const resultsSection = document.getElementById('resultsSection');
const loadingOverlay = document.getElementById('loadingOverlay');
const sourcesList = document.getElementById('sourcesList');
const historyList = document.getElementById('historyList');
const downloadReportBtn = document.getElementById('downloadReportBtn');
const requestLawyerBtn = document.getElementById('requestLawyerBtn');

// Query History
let queryHistory = [];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadHistory();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    queryForm.addEventListener('submit', handleQuerySubmit);
    downloadReportBtn?.addEventListener('click', handleDownloadReport);
    requestLawyerBtn?.addEventListener('click', handleRequestLawyer);
}

// Handle Query Submit
function handleQuerySubmit(e) {
    e.preventDefault();
    
    const query = legalQuery.value.trim();
    if (!query) {
        alert('يرجى إدخال استعلام قانوني');
        return;
    }
    
    // Show loading
    loadingOverlay.style.display = 'flex';
    
    // Simulate API call
    setTimeout(() => {
        processQuery(query);
        loadingOverlay.style.display = 'none';
    }, 2000);
}

// Process Query
function processQuery(query) {
    // Add to history
    addToHistory(query);
    
    // Display results
    displayResults(query);
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Display Results
function displayResults(query) {
    // Show results section
    resultsSection.style.display = 'block';
    
    // Update domain and confidence
    document.getElementById('predictedDomain').textContent = sampleResults.domain;
    const confidenceEl = document.getElementById('confidenceLevel');
    confidenceEl.textContent = sampleResults.confidence + '%';
    confidenceEl.className = 'confidence-value ' + 
        (sampleResults.confidence >= 90 ? 'high' : 
         sampleResults.confidence >= 70 ? 'medium' : 'low');
    
    // Update entities
    const entitiesTags = document.querySelector('.entities-tags');
    entitiesTags.innerHTML = '';
    sampleResults.entities.forEach(entity => {
        const tag = document.createElement('span');
        tag.className = 'entity-tag';
        tag.textContent = entity;
        entitiesTags.appendChild(tag);
    });
    
    // Display sources
    displaySources();
    
    // Display explanation
    displayExplanation();
}

// Display Sources
function displaySources() {
    sourcesList.innerHTML = '';
    
    sampleResults.sources.forEach((source, index) => {
        const sourceItem = document.createElement('div');
        sourceItem.className = 'source-item';
        sourceItem.innerHTML = `
            <div class="source-header">
                <div class="source-title">
                    <i class="fas ${source.type === 'مادة قانونية' ? 'fa-file-contract' : 'fa-gavel'}"></i>
                    ${source.title}
                </div>
                <span class="similarity-score">${source.similarity}% ملاءمة</span>
            </div>
            <div class="source-meta">
                <span class="meta-badge">
                    <i class="fas fa-hashtag"></i> ${source.articleNumber}
                </span>
                <span class="meta-badge">
                    <i class="fas fa-tag"></i> ${source.domain}
                </span>
                <span class="meta-badge">
                    <i class="fas fa-file-alt"></i> ${source.type}
                </span>
            </div>
            <div class="source-preview">
                ${source.preview}
            </div>
            <div class="source-actions">
                <button class="source-btn" onclick="showFullText(${index})">
                    <i class="fas fa-eye"></i> عرض النص الكامل
                </button>
                <button class="source-btn" onclick="copySource(${index})">
                    <i class="fas fa-copy"></i> نسخ المرجع
                </button>
            </div>
        `;
        sourcesList.appendChild(sourceItem);
    });
}

// Display Explanation
function displayExplanation() {
    const rightsContent = document.getElementById('rightsContent');
    const recommendationsContent = document.getElementById('recommendationsContent');
    
    // Rights and Obligations
    let rightsHTML = '<ul>';
    sampleResults.explanation.rights.forEach(right => {
        rightsHTML += `<li>${right}</li>`;
    });
    rightsHTML += '</ul>';
    
    if (sampleResults.explanation.obligations.length > 0) {
        rightsHTML += '<h4 style="margin-top: 1.5rem; color: var(--text-primary);">الالتزامات:</h4><ul>';
        sampleResults.explanation.obligations.forEach(obligation => {
            rightsHTML += `<li>${obligation}</li>`;
        });
        rightsHTML += '</ul>';
    }
    
    rightsContent.innerHTML = rightsHTML;
    
    // Recommendations
    let recommendationsHTML = '<ul>';
    sampleResults.explanation.recommendations.forEach(rec => {
        recommendationsHTML += `<li>${rec}</li>`;
    });
    recommendationsHTML += '</ul>';
    
    recommendationsContent.innerHTML = recommendationsHTML;
}

// Show Full Text
function showFullText(index) {
    const source = sampleResults.sources[index];
    alert(`النص الكامل:\n\n${source.fullText}`);
}

// Copy Source
function copySource(index) {
    const source = sampleResults.sources[index];
    const textToCopy = `${source.title}\n${source.articleNumber}\n${source.fullText}`;
    
    navigator.clipboard.writeText(textToCopy).then(() => {
        alert('تم نسخ المرجع بنجاح');
    }).catch(() => {
        alert('حدث خطأ في النسخ');
    });
}

// Add to History
function addToHistory(query) {
    const historyItem = {
        query: query,
        domain: sampleResults.domain,
        timestamp: new Date().toLocaleString('ar-SA'),
        id: Date.now()
    };
    
    queryHistory.unshift(historyItem);
    if (queryHistory.length > 10) {
        queryHistory = queryHistory.slice(0, 10);
    }
    
    saveHistory();
    displayHistory();
}

// Display History
function displayHistory() {
    const clearBtn = document.getElementById('clearHistoryBtn');
    
    if (queryHistory.length === 0) {
        historyList.innerHTML = '<p class="empty-state">لا توجد استعلامات سابقة في هذه الجلسة</p>';
        if (clearBtn) clearBtn.style.display = 'none';
        return;
    }
    
    if (clearBtn) clearBtn.style.display = 'inline-flex';
    
    historyList.innerHTML = '';
    queryHistory.forEach((item, index) => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        historyItem.innerHTML = `
            <div class="history-content">
                <div class="history-query">${item.query}</div>
                <div class="history-meta">
                    <span><i class="fas fa-tag"></i> ${item.domain}</span>
                    <span><i class="fas fa-clock"></i> ${item.timestamp}</span>
                </div>
            </div>
            <button class="btn-delete-item" onclick="deleteHistoryItem(${index})" title="حذف">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        const historyContent = historyItem.querySelector('.history-content');
        historyContent.addEventListener('click', () => {
            legalQuery.value = item.query;
            handleQuerySubmit(new Event('submit'));
        });
        
        historyList.appendChild(historyItem);
    });
}

// Delete single history item
function deleteHistoryItem(index) {
    if (confirm('هل تريد حذف هذا الاستعلام من السجل؟')) {
        queryHistory.splice(index, 1);
        saveHistory();
        displayHistory();
    }
}

// Clear all history
function clearAllHistory() {
    if (confirm('هل تريد حذف جميع الاستعلامات من السجل؟')) {
        queryHistory = [];
        localStorage.removeItem('legalQueryHistory');
        displayHistory();
    }
}

// Save History
function saveHistory() {
    localStorage.setItem('legalQueryHistory', JSON.stringify(queryHistory));
}

// Load History
function loadHistory() {
    const saved = localStorage.getItem('legalQueryHistory');
    if (saved) {
        queryHistory = JSON.parse(saved);
        displayHistory();
    }
}

// Download Report
function handleDownloadReport() {
    const report = generateReport();
    const blob = new Blob([report], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `تقرير_قانوني_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Generate Report
function generateReport() {
    const latestQuery = queryHistory[0];
    let report = '='.repeat(50) + '\n';
    report += 'تقرير المساعد القانوني الذكي\n';
    report += '='.repeat(50) + '\n\n';
    report += `الاستعلام: ${latestQuery?.query || legalQuery.value}\n`;
    report += `المجال القانوني: ${sampleResults.domain}\n`;
    report += `مستوى الثقة: ${sampleResults.confidence}%\n\n`;
    report += '-'.repeat(50) + '\n';
    report += 'المصادر القانونية:\n';
    report += '-'.repeat(50) + '\n\n';
    
    sampleResults.sources.forEach((source, index) => {
        report += `${index + 1}. ${source.title}\n`;
        report += `   ${source.articleNumber} - ${source.domain}\n`;
        report += `   ${source.fullText}\n\n`;
    });
    
    report += '-'.repeat(50) + '\n';
    report += 'الحقوق والالتزامات:\n';
    report += '-'.repeat(50) + '\n\n';
    sampleResults.explanation.rights.forEach(right => {
        report += `• ${right}\n`;
    });
    report += '\nالالتزامات:\n';
    sampleResults.explanation.obligations.forEach(obligation => {
        report += `• ${obligation}\n`;
    });
    
    report += '\n' + '-'.repeat(50) + '\n';
    report += 'التوصيات:\n';
    report += '-'.repeat(50) + '\n\n';
    sampleResults.explanation.recommendations.forEach(rec => {
        report += `• ${rec}\n`;
    });
    
    report += '\n' + '='.repeat(50) + '\n';
    report += 'تنبيه: هذه المعلومات هي إرشادات أولية فقط ولا تعتبر استشارة قانونية رسمية.\n';
    report += '='.repeat(50) + '\n';
    
    return report;
}

// Request Lawyer
function handleRequestLawyer() {
    const domain = sampleResults.domain;
    const lawyers = {
        'قانون العمل': [
            { name: 'أ. محمد أحمد العلي', specialty: 'قانون العمل', phone: '0501234567', city: 'الرياض' },
            { name: 'أ. فاطمة سالم', specialty: 'قانون العمل', phone: '0507654321', city: 'جدة' }
        ],
        'قانون الإيجار': [
            { name: 'أ. خالد عبدالله', specialty: 'قانون الإيجار', phone: '0501111111', city: 'الرياض' }
        ],
        'قانون الشركات': [
            { name: 'أ. سارة محمد', specialty: 'قانون الشركات', phone: '0502222222', city: 'الرياض' }
        ],
        'قانون الأحوال الشخصية': [
            { name: 'أ. عبدالرحمن علي', specialty: 'قانون الأحوال الشخصية', phone: '0503333333', city: 'الرياض' }
        ]
    };
    
    const availableLawyers = lawyers[domain] || lawyers['قانون العمل'];
    const lawyer = availableLawyers[0];
    
    const message = `معلومات المحامي المقترح:\n\n` +
                   `الاسم: ${lawyer.name}\n` +
                   `التخصص: ${lawyer.specialty}\n` +
                   `المدينة: ${lawyer.city}\n` +
                   `الهاتف: ${lawyer.phone}\n\n` +
                   `ملاحظة: يرجى التواصل مباشرة مع المحامي للحصول على استشارة قانونية رسمية.`;
    
    alert(message);
}

