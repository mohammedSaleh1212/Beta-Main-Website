const mysql = require('mysql2');

// Create a connection to the database
const db = mysql.createConnection({
  host: 'localhost',  // Replace with your database host
  user: 'root',       // Replace with your database user
  password: '',       // Replace with your database password
  database: 'main_website'  // Replace with your database name
});

const data = [
  {
    en_content: `
<h1>Terms of Use for Beta Cortex</h1>
      <h2>Effective Date: October 1, 2024</h2>
      <h2>1. Acceptance of Terms</h2>
      <p>By accessing or using Beta Cortex's services, including our website, mobile applications, and software, you agree to be bound by these terms. If you do not agree with any part of these terms, you must not use our services.</p>
      <h2>2. Services Provided</h2>
      <p>Beta Cortex provides software solutions, including mobile applications and web-based platforms. These services are subject to change without prior notice, and Beta Cortex reserves the right to modify or discontinue any service at any time.</p>
      <h2>3. User Responsibilities</h2>
      <p>You agree to use the services for lawful purposes only. You must not attempt to gain unauthorized access to any part of our systems or data. You are responsible for ensuring that your use of our services complies with all applicable laws and regulations.</p>
      <h2>4. Intellectual Property</h2>
      <p>All content, software, and materials provided by Beta Cortex, including but not limited to logos, graphics, and text, are protected by copyright and other intellectual property laws. You may not reproduce, distribute, or otherwise exploit these materials without prior written consent from Beta Cortex.</p>
      <h2>5. User-Generated Content</h2>
      <p>You retain ownership of any content you upload or post on Beta Cortex’s services. However, by posting content, you grant Beta Cortex a worldwide, non-exclusive, royalty-free license to use, modify, distribute, and display such content.</p>
      <h2>6. Limitation of Liability</h2>
      <p>Beta Cortex will not be liable for any damages, including but not limited to loss of data, business interruption, or loss of profits, arising from the use or inability to use our services.</p>
      <h2>7. Termination of Access</h2>
      <p>We reserve the right to terminate or suspend your access to our services without prior notice for any violation of these terms.</p>
      <h2>8. Governing Law</h2>
      <p>These terms will be governed by and construed in accordance with the laws of the Syrian Arab Republic.</p>
      <h2>9. Changes to Terms</h2>
      <p>Beta Cortex reserves the right to update these terms at any time. Changes will be posted on this page with an updated 'Effective Date.'</p>
      <h2>10. Contact Information</h2>
      <p>If you have any questions regarding these terms, please contact us:</p>
      <ul>
        <li>Email: info@betacortex.net</li>
        <li>Phone: +963937094356</li>
        <li>Address: Tartous - Al Majed Suburb - Maysaloon Street - Near ELC Center</li>
      </ul>
`,
    ar_content: `
<h1>شروط الاستخدام لخدمة بيتا كورتيكس</h1>
      <h2>تاريخ النفاذ: 10 اكتوبر 2024</h2>
      <h2>1. قبول الشروط</h2>
      <p>من خلال الوصول إلى خدمات بيتا كورتيكس أو استخدامها، بما في ذلك موقعنا الإلكتروني وتطبيقات الهاتف المحمول وبرامجنا، فإنك توافق على الالتزام بهذه الشروط. إذا كنت لا توافق على أي جزء من هذه الشروط، يجب عليك عدم استخدام خدماتنا.</p>
      <h2>2. الخدمات المقدمة</h2>
      <p>توفر بيتا كورتيكس حلول برمجية، بما في ذلك تطبيقات الهاتف المحمول والمنصات الإلكترونية. هذه الخدمات قد تخضع للتغيير دون إشعار مسبق، وتحتفظ بيتا كورتيكس بالحق في تعديل أو إيقاف أي خدمة في أي وقت.</p>
      <h2>3. مسؤوليات المستخدم</h2>
      <p>توافق على استخدام الخدمات لأغراض قانونية فقط. يجب ألا تحاول الوصول بشكل غير مصرح به إلى أي جزء من أنظمتنا أو بياناتنا. تتحمل مسؤولية التأكد من أن استخدامك لخدماتنا يتوافق مع جميع القوانين واللوائح المعمول بها.</p>
      <h2>4. حقوق الملكية الفكرية</h2>
      <p>جميع المحتويات والبرمجيات والمواد التي تقدمها بيتا كورتيكس، بما في ذلك على سبيل المثال لا الحصر، الشعارات والرسومات والنصوص، محمية بقوانين حقوق النشر والملكية الفكرية الأخرى. لا يجوز لك إعادة إنتاج أو توزيع أو استغلال هذه المواد بأي شكل من الأشكال دون إذن كتابي مسبق من بيتا كورتيكس.</p>
      <h2>5. المحتوى الذي ينشئه المستخدم</h2>
      <p>تحتفظ بملكية أي محتوى تقوم بتحميله أو نشره عبر خدمات بيتا كورتيكس. ومع ذلك، فإنك بمنحك هذا المحتوى تمنح بيتا كورتيكس ترخيصًا عالميًا غير حصري وخاليًا من الحقوق لاستخدامه وتعديله وتوزيعه وعرضه.</p>
      <h2>6. تحديد المسؤولية</h2>
      <p>لن تكون بيتا كورتيكس مسؤولة عن أي أضرار، بما في ذلك على سبيل المثال لا الحصر، فقدان البيانات أو انقطاع الأعمال أو خسائر الأرباح، الناشئة عن استخدام أو عدم القدرة على استخدام خدماتنا.</p>
      <h2>7. إنهاء الوصول</h2>
      <p>نحتفظ بالحق في إنهاء أو تعليق وصولك إلى خدماتنا دون إشعار مسبق إذا انتهكت أيًا من هذه الشروط.</p>
      <h2>8. القانون المعمول به</h2>
      <p>تخضع هذه الشروط وتفسر وفقًا لقوانين الجمهورية العربية السورية.</p>
      <h2>9. التغييرات على الشروط</h2>
      <p>تحتفظ بيتا كورتيكس بالحق في تحديث هذه الشروط في أي وقت. سيتم نشر التغييرات في هذه الصفحة مع تحديث \"تاريخ النفاذ\".</p>
      <h2>10. معلومات الاتصال</h2>
      <p>إذا كان لديك أي أسئلة بخصوص هذه الشروط، يرجى التواصل معنا: البريد الإلكتروني: الهاتف:</p>
      <ul>
        <li>البريد : info@betacortex.net</li>
        <li>الرقم : +963937094356</li>
        <li>العنوان :طرطوس - ضاحية المجد - شارع ميسلون - بجانب مركز التعليم المبكر </li>
      </ul>
`,
  },
];


const insertTerms = async () => {
  try {
    for (const item of data) {
      const { en_content, ar_content } = item;
      
      // SQL query to insert the link
      const sql = `INSERT INTO terms_of_use (en_content, ar_content) VALUES (?, ?)`;
      
      // Execute the query with values
      await db.promise().query(sql, [en_content, ar_content]);
      console.log(`Inserted: data ******`);
    }

    console.log('All Terms of use have been inserted successfully.');
    db.end(); // Close the database connection

  } catch (error) {
    console.error('Error inserting Terms of use:', error);
    db.end(); // Close the database connection on error
  }
};


insertTerms();
