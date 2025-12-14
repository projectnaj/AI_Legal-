import pandas as pd
import os
from datetime import datetime
import shutil

# الحصول على مسار الملف الحالي
current_dir = os.path.dirname(os.path.abspath(__file__))
excel_file = os.path.join(current_dir, "Legal_Cases_20 (1).xlsx")

# إنشاء نسخة احتياطية
backup_file = os.path.join(current_dir, f"Legal_Cases_20 (1)_backup_{datetime.now().strftime('%Y%m%d_%H%M%S')}.xlsx")
if os.path.exists(excel_file):
    try:
        shutil.copy2(excel_file, backup_file)
        print(f"✅ تم إنشاء نسخة احتياطية: {backup_file}")
    except Exception as e:
        print(f"⚠️  تحذير: لم يتم إنشاء نسخة احتياطية: {e}")

print("جاري قراءة ملف Excel...")
try:
    df = pd.read_excel(excel_file, engine='openpyxl')
    print(f"✅ تم قراءة {len(df)} قضية من الملف")
    print(f"الأعمدة: {list(df.columns)}")
except Exception as e:
    print(f"❌ خطأ في قراءة الملف: {e}")
    exit(1)

# عدد القضايا قبل الحذف
original_count = len(df)
print(f"\n📊 عدد القضايا قبل حذف التكرارات: {original_count}")

# تنظيف البيانات: إزالة المسافات الزائدة وتحويل القيم الفارغة
for col in df.columns:
    if df[col].dtype == 'object':
        # حفظ القيم الأصلية قبل التحويل
        df[col] = df[col].astype(str)
        # إزالة المسافات الزائدة
        df[col] = df[col].str.strip()
        # تحويل القيم الفارغة إلى NA
        df[col] = df[col].replace(['nan', 'None', 'NaN', 'NaT', ''], pd.NA)

# حذف التكرارات بناءً على رقم القضية
if 'رقم القضية' in df.columns:
    print("\nجاري حذف التكرارات بناءً على رقم القضية...")
    before_count = len(df)
    # إزالة القيم الفارغة من رقم القضية قبل التحقق من التكرارات
    df_with_case_num = df[df['رقم القضية'].notna() & (df['رقم القضية'].astype(str).str.strip() != '')]
    df_without_case_num = df[df['رقم القضية'].isna() | (df['رقم القضية'].astype(str).str.strip() == '')]
    
    if len(df_with_case_num) > 0:
        df_unique_case = df_with_case_num.drop_duplicates(subset=['رقم القضية'], keep='first')
        duplicates_removed = len(df_with_case_num) - len(df_unique_case)
        print(f"✅ تم حذف {duplicates_removed} قضية مكررة بناءً على رقم القضية")
        df = pd.concat([df_unique_case, df_without_case_num], ignore_index=True)
    else:
        print("⚠️  لا توجد قضايا برقم قضية للتحقق من التكرارات")

# حذف التكرارات بناءً على النص القانوني (إذا كان موجوداً)
if 'نص القانون' in df.columns:
    print("\nجاري حذف التكرارات بناءً على النص القانوني...")
    before_count = len(df)
    # إزالة القيم الفارغة من النص القانوني
    df_with_legal_text = df[df['نص القانون'].notna() & (df['نص القانون'].astype(str).str.strip() != '')]
    df_without_legal_text = df[df['نص القانون'].isna() | (df['نص القانون'].astype(str).str.strip() == '')]
    
    if len(df_with_legal_text) > 0:
        df_unique_legal = df_with_legal_text.drop_duplicates(subset=['نص القانون'], keep='first')
        duplicates_removed = len(df_with_legal_text) - len(df_unique_legal)
        if duplicates_removed > 0:
            print(f"✅ تم حذف {duplicates_removed} قضية مكررة بناءً على النص القانوني")
        df = pd.concat([df_unique_legal, df_without_legal_text], ignore_index=True)

# حذف التكرارات الكاملة (جميع الأعمدة متطابقة)
print("\nجاري حذف التكرارات الكاملة...")
before_count = len(df)
df_unique = df.drop_duplicates(keep='first')
duplicates_removed = before_count - len(df_unique)
if duplicates_removed > 0:
    print(f"✅ تم حذف {duplicates_removed} قضية مكررة (تكرار كامل)")
else:
    print("✅ لا توجد تكرارات كاملة")

# إعادة ترقيم الصفوف
df_final = df_unique.reset_index(drop=True)

# حفظ الملف
print(f"\nجاري حفظ الملف...")
try:
    # محاولة حفظ في الملف الأصلي
    try:
        df_final.to_excel(excel_file, index=False, engine='openpyxl')
        print(f"✅ تم الحفظ في الملف الأصلي: {excel_file}")
    except PermissionError:
        # إذا فشل، احفظ في ملف جديد
        output_file = "Legal_Cases_No_Duplicates.xlsx"
        print(f"⚠️  الملف الأصلي مفتوح، سيتم الحفظ في ملف جديد...")
        df_final.to_excel(output_file, index=False, engine='openpyxl')
        print(f"✅ تم الحفظ في ملف جديد: {output_file}")
    
    print(f"\n📊 النتائج النهائية:")
    print(f"   - عدد القضايا قبل الحذف: {original_count}")
    print(f"   - عدد القضايا بعد الحذف: {len(df_final)}")
    print(f"   - عدد القضايا المحذوفة: {original_count - len(df_final)}")
    
    # إحصائيات
    if 'نوع القضية' in df_final.columns:
        print(f"\n📊 إحصائيات الأنواع بعد الحذف:")
        type_counts = df_final['نوع القضية'].value_counts()
        for case_type, count in type_counts.items():
            print(f"   {case_type}: {count}")
            
except Exception as e:
    print(f"❌ خطأ في حفظ الملف: {e}")
    print("تأكد من إغلاق ملف Excel قبل التشغيل!")

