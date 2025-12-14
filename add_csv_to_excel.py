import pandas as pd
import csv

# قراءة ملف CSV
csv_file = "Legal_Cases_300.csv"
excel_file = "Legal_Cases_20 (1).xlsx"

print("جاري قراءة ملف CSV...")
try:
    # قراءة CSV بترميزات مختلفة
    try:
        df_csv = pd.read_csv(csv_file, encoding='utf-8-sig')
    except:
        try:
            df_csv = pd.read_csv(csv_file, encoding='utf-8')
        except:
            df_csv = pd.read_csv(csv_file, encoding='windows-1256')
    
    print(f"✅ تم قراءة {len(df_csv)} قضية من ملف CSV")
    print(f"الأعمدة: {list(df_csv.columns)}")
    
except Exception as e:
    print(f"❌ خطأ في قراءة CSV: {e}")
    exit(1)

# قراءة ملف Excel الموجود
print("\nجاري قراءة ملف Excel...")
try:
    df_excel = pd.read_excel(excel_file, engine='openpyxl')
    print(f"✅ تم قراءة {len(df_excel)} قضية موجودة من ملف Excel")
    print(f"الأعمدة: {list(df_excel.columns)}")
except Exception as e:
    print(f"⚠️  ملف Excel جديد أو فارغ: {e}")
    # إنشاء DataFrame فارغ بنفس أعمدة CSV
    df_excel = pd.DataFrame(columns=df_csv.columns)

# التأكد من تطابق الأعمدة
print("\nجاري التحقق من الأعمدة...")
if list(df_csv.columns) != list(df_excel.columns):
    print("⚠️  الأعمدة مختلفة، سيتم محاولة المطابقة...")
    print(f"أعمدة CSV: {list(df_csv.columns)}")
    print(f"أعمدة Excel: {list(df_excel.columns)}")
    
    # إنشاء mapping بين الأعمدة
    column_mapping = {
        'رقم الحالة/المادة': 'رقم القضية',
        'النوع': 'نوع القضية',
        'المجال': 'نوع القضية',  # سيتم دمجه مع النوع
        'النص القانوني': 'نص القانون',
        'ملخص القضية': 'ملخص القضية',
        'الحكم/القرار': 'الحكم / القرار',
        'الحقوق والالتزامات': 'الحقوق والواجبات'
    }
    
    # إنشاء DataFrame جديد بأعمدة Excel
    df_csv_mapped = pd.DataFrame()
    
    # مطابقة الأعمدة
    if 'رقم القضية' in df_excel.columns:
        if 'رقم الحالة/المادة' in df_csv.columns:
            df_csv_mapped['رقم القضية'] = df_csv['رقم الحالة/المادة']
        elif 'ID' in df_csv.columns:
            df_csv_mapped['رقم القضية'] = df_csv['ID'].astype(str)
        else:
            df_csv_mapped['رقم القضية'] = ''
    
    if 'نوع القضية' in df_excel.columns:
        # دمج النوع والمجال
        type_col = df_csv.get('النوع', pd.Series([''] * len(df_csv)))
        domain_col = df_csv.get('المجال', pd.Series([''] * len(df_csv)))
        df_csv_mapped['نوع القضية'] = type_col.astype(str) + ' - ' + domain_col.astype(str)
        df_csv_mapped['نوع القضية'] = df_csv_mapped['نوع القضية'].str.replace(' - $', '', regex=True)
    
    if 'نص القانون' in df_excel.columns:
        if 'النص القانوني' in df_csv.columns:
            df_csv_mapped['نص القانون'] = df_csv['النص القانوني']
        else:
            df_csv_mapped['نص القانون'] = ''
    
    if 'ملخص القضية' in df_excel.columns:
        if 'ملخص القضية' in df_csv.columns:
            df_csv_mapped['ملخص القضية'] = df_csv['ملخص القضية']
        else:
            df_csv_mapped['ملخص القضية'] = ''
    
    if 'الحكم / القرار' in df_excel.columns:
        if 'الحكم/القرار' in df_csv.columns:
            df_csv_mapped['الحكم / القرار'] = df_csv['الحكم/القرار']
        else:
            df_csv_mapped['الحكم / القرار'] = ''
    
    if 'الحقوق والواجبات' in df_excel.columns:
        if 'الحقوق والالتزامات' in df_csv.columns:
            df_csv_mapped['الحقوق والواجبات'] = df_csv['الحقوق والالتزامات']
        else:
            df_csv_mapped['الحقوق والواجبات'] = ''
    
    df_csv = df_csv_mapped
    print("✅ تم تطابق الأعمدة بنجاح")

# دمج البيانات
print("\nجاري دمج البيانات...")
df_combined = pd.concat([df_excel, df_csv], ignore_index=True)

# تحديث IDs إذا لزم الأمر
if 'ID' in df_combined.columns:
    df_combined['ID'] = range(1, len(df_combined) + 1)

# حفظ الملف
print(f"\nجاري حفظ الملف...")
try:
    df_combined.to_excel(excel_file, index=False, engine='openpyxl')
    print(f"✅ تم حفظ الملف بنجاح!")
    print(f"📊 إجمالي القضايا في الملف: {len(df_combined)}")
    print(f"   - القضايا القديمة: {len(df_excel)}")
    print(f"   - القضايا المضافة: {len(df_csv)}")
    
    # إحصائيات
    if 'المجال' in df_combined.columns:
        print(f"\n📊 إحصائيات المجالات:")
        domain_counts = df_combined['المجال'].value_counts()
        for domain, count in domain_counts.items():
            print(f"   {domain}: {count} قضية")
    
    if 'النوع' in df_combined.columns:
        print(f"\n📊 إحصائيات الأنواع:")
        type_counts = df_combined['النوع'].value_counts()
        for case_type, count in type_counts.items():
            print(f"   {case_type}: {count}")
            
except Exception as e:
    print(f"❌ خطأ في حفظ الملف: {e}")
    print("تأكد من إغلاق ملف Excel قبل التشغيل!")

