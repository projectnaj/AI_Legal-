const fs = require('fs');
const XLSX = require('xlsx');

// قراءة الملف الموجود
const inputFile = 'Legal_Cases_20 (1).xlsx';
let existingData = [];

try {
    const workbook = XLSX.readFile(inputFile);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    existingData = XLSX.utils.sheet_to_json(worksheet);
    console.log(`تم قراءة ${existingData.length} قضية موجودة`);
} catch (e) {
    console.log('ملف جديد - سيتم إنشاء ملف جديد');
}

// توليد 300 قضية جديدة
const newCases = generateCases(300, existingData.length + 1);

// دمج البيانات
const allCases = [...existingData, ...newCases];

// إنشاء workbook جديد
const wb = XLSX.utils.book_new();
const ws = XLSX.utils.json_to_sheet(allCases);
XLSX.utils.book_append_sheet(wb, ws, 'Legal Cases');

// حفظ الملف
XLSX.writeFile(wb, inputFile);

console.log(`✅ تم إضافة ${newCases.length} قضية جديدة بنجاح!`);
console.log(`📊 إجمالي القضايا: ${allCases.length}`);

function generateCases(count, startId) {
    const cases = [];
    // ... (نفس الكود من Python)
    return cases;
}


