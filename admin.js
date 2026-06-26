import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyB5PqELUJ-k41TUoJQsB-o8OFgPWB4qc24",
    authDomain: "forms-top.firebaseapp.com",
    projectId: "forms-top",
    storageBucket: "forms-top.firebasestorage.app",
    messagingSenderId: "891792332366",
    appId: "1:891792332366:web:9a252918fb4954bac7951f",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

let allDataText = "";
let allStudentsData = [];

async function fetchRecords() {
    const tableBody = document.getElementById('tableBody');
    const copyBtn = document.getElementById('copyBtn');
    
    try {
        const querySnapshot = await getDocs(collection(db, "students_registrations"));
        tableBody.innerHTML = "";
        allDataText = "🏆 تقرير تسجيلات عباقرة توب سوروبان 🏆\n\n";
        allStudentsData = [];
        
        if (querySnapshot.empty) {
            tableBody.innerHTML = "<tr><td colspan='11' style='text-align: center;'>لا يوجد بيانات مسجلة حتى الآن</td></tr>";
            allDataText = "لا يوجد بيانات مسجلة حتى الآن.";
            return;
        }

        let counter = 1;
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            allStudentsData.push(data);
            
            allDataText += `👤 العبقري رقم (${counter}) - الاسم: ${data.studentName}\n`;
            allDataText += `📱 هاتف ولي الأمر: ${data.parentPhone}\n`;
            allDataText += `🎂 تاريخ الميلاد: ${data.birthDate} (العمر: ${data.childAge} سنوات)\n`;
            allDataText += `⚧ النوع: ${data.gender}\n`;
            allDataText += `🔢 لغة الأرقام: ${data.language}\n`;
            allDataText += `👨‍🏫 المدرب: ${data.coachName}\n`;
            allDataText += `👕 مقاس التيشيرت: ${data.tshirtSize}\n`;
            allDataText += `📈 المستوى: ${data.courseLevel}\n`;
            allDataText += `💰 الاشتراك: ${data.subscriptionFee}\n`;
            allDataText += `💳 السداد: ${data.paymentStatus}\n`;
            allDataText += `-----------------------------------\n\n`;

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${data.studentName}</td>
                <td dir="ltr" style="text-align: right;">${data.parentPhone}</td>
                <td dir="ltr" style="text-align: right;">${data.birthDate}</td>
                <td>${data.childAge}</td>
                <td>${data.gender}</td>
                <td>${data.language}</td>
                <td>${data.coachName}</td>
                <td>${data.tshirtSize}</td>
                <td>${data.courseLevel}</td>
                <td>${data.subscriptionFee}</td>
                <td>${data.paymentStatus}</td>
            `;
            tableBody.appendChild(row);
            counter++;
        });

        copyBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(allDataText).then(() => {
                const originalText = copyBtn.innerHTML;
                copyBtn.innerHTML = "✅ تم النسخ بنجاح!";
                copyBtn.style.background = "#22c55e";
                copyBtn.style.color = "#ffffff";
                
                setTimeout(() => {
                    copyBtn.innerHTML = originalText;
                    copyBtn.style.background = "linear-gradient(135deg, #c5a880 0%, #b09060 100%)";
                    copyBtn.style.color = "#0d253f";
                }, 3000);
            }).catch(err => {
                alert("حدث خطأ أثناء النسخ، تأكد من صلاحيات المتصفح.");
            });
        });

    } catch (error) {
        tableBody.innerHTML = "<tr><td colspan='11' style='text-align: center; color: red;'>حدث خطأ في جلب البيانات. تأكد من تفعيل Firestore.</td></tr>";
    }
}

fetchRecords();

document.getElementById('exportWordBtn').addEventListener('click', () => {
    if (allStudentsData.length === 0) {
        alert("لا يوجد بيانات لتصديرها.");
        return;
    }

    let tableHtml = `
        <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
        <head>
            <meta charset="utf-8">
            <style>
                @page Section1 {
                    size: 841.95pt 595.35pt;
                    mso-page-orientation: landscape;
                    margin: 1cm 1cm 1cm 1cm;
                }
                div.Section1 {
                    page: Section1;
                    direction: rtl;
                }
                table {
                    border-collapse: collapse;
                    width: 100%;
                    font-family: 'Arial', sans-serif;
                }
                th, td {
                    border: 1pt solid #000000;
                    padding: 8px;
                    text-align: center;
                    vertical-align: middle;
                    font-size: 14px;
                }
                th {
                    background-color: #d9e2f3;
                    font-weight: bold;
                    color: #000000;
                }
                p.title {
                    text-align: center;
                    font-family: 'Arial', sans-serif;
                    font-size: 24px;
                    font-weight: bold;
                    color: #0d253f;
                    margin-bottom: 20px;
                }
            </style>
        </head>
        <body dir="rtl">
            <div class="Section1">
                <p class="title">كشف عباقرة المدربة منى البحيري</p>
                <table dir="rtl">
                    <thead>
                        <tr>
                            <th style="width: 4%;">م</th>
                            <th style="width: 18%;">الاسم</th>
                            <th style="width: 12%;">هاتف ولي الأمر</th>
                            <th style="width: 10%;">الميلاد</th>
                            <th style="width: 6%;">العمر</th>
                            <th style="width: 6%;">النوع</th>
                            <th style="width: 8%;">اللغة</th>
                            <th style="width: 10%;">المدرب</th>
                            <th style="width: 6%;">المقاس</th>
                            <th style="width: 8%;">المستوى</th>
                            <th style="width: 6%;">الاشتراك</th>
                            <th style="width: 6%;">السداد</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${allStudentsData.map((data, index) => `
                            <tr>
                                <td>${index + 1}</td>
                                <td>${data.studentName}</td>
                                <td dir="ltr">${data.parentPhone}</td>
                                <td dir="ltr">${data.birthDate}</td>
                                <td>${data.childAge}</td>
                                <td>${data.gender}</td>
                                <td>${data.language}</td>
                                <td>${data.coachName}</td>
                                <td>${data.tshirtSize}</td>
                                <td>${data.courseLevel}</td>
                                <td>${data.subscriptionFee}</td>
                                <td>${data.paymentStatus}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </body>
        </html>
    `;

    const blob = new Blob(['\ufeff', tableHtml], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'كشف_عباقرة_المدربة_منى_البحيري.doc';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
});
