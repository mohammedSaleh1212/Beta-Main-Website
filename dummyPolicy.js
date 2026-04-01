const mysql = require("mysql2");

// Create a connection to the database
const db = mysql.createConnection({
  host: "localhost", // Replace with your database host
  user: "root", // Replace with your database user
  password: "", // Replace with your database password
  database: "main_website", // Replace with your database name
});

const data = [
  {
    en_content: `
<h1>Privacy Policy of Beta Cortex</h1>
      <h2>
        <strong>Effective Date: October 1, 2024</strong>
      </h2>
      <p>At Beta Cortex, we prioritize your privacy and are committed to safeguarding any personal data you share with us. This Privacy Policy outlines how we collect, use, and protect your information when you interact with our website, mobile applications, and software solutions. By using our services, you agree to the practices described in this policy.</p>
      <h2>1. Who We Are</h2>
      <p>Beta Cortex is a software solutions company based in Syria, specializing in the development of mobile applications and websites. Our mission is to provide high-quality software products while ensuring the privacy and security of our users' data.</p>
      <h2>2. Information We Collect</h2>
      <p>We collect the following types of information to provide and improve our services:</p>
      <ul>
        <li>Personal Identification Information: This includes your name, email address, phone number, or any other information you voluntarily provide when you contact us, register for our services, or interact with our platform.</li>
        <li>Technical Data: This includes your IP address, browser type, device information, operating system, and usage statistics to help us analyze and improve our services.</li>
        <li>Cookies and Tracking Technologies: We use cookies to enhance your browsing experience, personalize content, and analyze usage patterns. You may adjust your cookie preferences in your browser settings.</li>
      </ul>
      <h2>3. How We Use Your Information</h2>
      <p>We use the collected data to:</p>
      <ul>
        <li>Provide, operate, and maintain our software solutions.</li>
        <li>Communicate with you regarding updates, promotions, and support.</li>
        <li>Improve user experience and optimize our services.</li>
      </ul>
      <h2>4. Sharing Your Information</h2>
      <p>Beta Cortex does not sell or share your personal information with third parties, except in the following cases:</p>
      <ul>
        <li>Service Providers: We may share information with trusted third-party service providers to assist in our business operations.</li>
        <li>Legal Requirements: We may disclose personal data if required by law, court order, or governmental regulation.</li>
      </ul>
      <h2>5. Security of Your Information</h2>
      <p>We implement industry-standard security measures to safeguard your personal data from unauthorized access, alteration, disclosure, or destruction.</p>
      <h2>6. Your Rights</h2>
      <p>You have the right to:</p>
      <ul>
        <li>Access the personal data we hold about you.</li>
        <li>Request correction or deletion of your data.</li>
        <li>Withdraw your consent at any time, where applicable.</li>
      </ul>
      <h2>7. Changes to This Privacy Policy</h2>
      <p>Beta Cortex reserves the right to update this Privacy Policy at any time.</p>
      <h2>8. Contact Us</h2>
      <p>If you have any questions, please contact us.</p>
      <ul>
        <li>Email: info@betacortex.net</li>
        <li>
          <p className="whitespace-nowrap">
            Phone :
          </p>
         <a href="tel:+963937094356">SY : +963 937094356</a>
         <br/>

          <a href="tel:+971508040246">UAE : +971 508040246</a>
        </li>
        <li>Address: Tartous - Al Majed Suburb - Maysaloon Street - Near ELC Center</li>
      </ul>
`,
    ar_content: `
<h1>سياسة الخصوصية لشركة بيتا كورتكس</h1>
      <h2>
        <strong>تاريخ النفاذ: 10 اكتوبر 2024</strong>
      </h2>
      <p>في شركة بيتا كورتكس، نولي خصوصيتك أهمية قصوى ونتعهد بحماية أي بيانات شخصية تشاركها معنا. توضح هذه السياسة كيفية جمع واستخدام وحماية معلوماتك عندما تتفاعل مع موقعنا الإلكتروني وتطبيقاتنا وخدماتنا. باستخدامك لخدماتنا، فإنك توافق على الممارسات الموضحة في هذه السياسة.</p>
      <h2>1 . من نحن</h2>
      <p>بيتا كورتكس هي شركة حلول برمجية مقرها سوريا، متخصصة في تطوير تطبيقات الهواتف الذكية وصفحات الويب. هدفنا هو تقديم منتجات برمجية عالية الجودة مع ضمان خصوصية وأمان بيانات مستخدمينا.</p>
      <h2>2. المعلومات التي نجمعها</h2>
      <p>نقوم بجمع المعلومات التالية من أجل تقديم خدماتنا وتحسينها:</p>
      <ul>
        <li>المعلومات الشخصية: مثل الاسم، عنوان البريد الإلكتروني، رقم الهاتف، أو أي معلومات أخرى تقدمها طوعًا عند التواصل معنا أو التسجيل في خدماتنا أو التفاعل مع منصاتنا.</li>
        <li>البيانات التقنية: تشمل عنوان IP الخاص بك، نوع المتصفح، معلومات الجهاز، نظام التشغيل، وإحصائيات الاستخدام لمساعدتنا في تحليل وتحسين وظائف خدماتنا.</li>
        <li>ملفات تعريف الارتباط وتقنيات التتبع: نستخدم ملفات تعريف الارتباط لتحسين تجربة التصفح، تخصيص المحتوى، وتحليل كيفية استخدام موقعنا.</li>
      </ul>
      <h2>3. كيفية استخدام المعلومات</h2>
      <p>نستخدم البيانات التي نجمعها من أجل:</p>
      <ul>
        <li>تقديم وتشغيل وصيانة حلولنا البرمجية.</li>
        <li>التواصل معك بشأن التحديثات، العروض الترويجية، والدعم الفني.</li>
        <li>تحسين تجربة المستخدم وتحسين خدماتنا.</li>
      </ul>
      <h2>4. مشاركة المعلومات</h2>
      <p>نحن لا نقوم ببيع أو تداول أو مشاركة معلوماتك الشخصية مع أطراف ثالثة، باستثناء الحالات التالية:</p>
      <ul>
        <li>مزودو الخدمات: قد نشارك معلوماتك مع مقدمي خدمات موثوقين لمساعدتنا في العمليات التجارية (مثل الاستضافة، التحليلات، الدعم الفني). هؤلاء المزودون ملزمون تعاقدياً بالحفاظ على سرية وأمن بياناتك.</li>
        <li>المتطلبات القانونية: قد نقوم بالإفصاح عن البيانات الشخصية إذا طُلب منا ذلك بموجب القانون أو أمر قضائي أو تنظيم حكومي، أو إذا كانت مثل هذه الإجراءات ضرورية لحماية حقوقنا القانونية.</li>
      </ul>
      <h2>5. أمان المعلومات</h2>
      <p>نطبق إجراءات أمان معيارية لحماية بياناتك الشخصية من الوصول غير المصرح به أو التعديل أو الكشف أو التدمير. ومع ذلك، لا توجد وسيلة نقل عبر الإنترنت أو تخزين إلكتروني آمنة بنسبة 100٪، وبالتالي لا يمكننا ضمان الأمان المطلق لمعلوماتك.</p>
      <h2>لديك الحق في:</h2>
      <p>الوصول إلى البيانات الشخصية التي نحتفظ بها عنك.</p>
      <ul>
        <li>6. حقوقك</li>
        <li>طلب تصحيح أو حذف بياناتك.</li>
        <li>الاعتراض على أو تقييد معالجة بياناتك.</li>
        <li>سحب موافقتك في أي وقت، حيثما ينطبق.</li>
      </ul>
      <h2>7. التغييرات في سياسة الخصوصية</h2>
      <p>تحتفظ شركة بيتا كورتكس بالحق في تحديث هذه السياسة في أي وقت. سيتم نشر أي تغييرات على هذه الصفحة، وسيتم تحديث \"تاريخ النفاذ\" وفقًا لذلك. ننصحك بمراجعة هذه السياسة بانتظام للبقاء على اطلاع بكيفية حماية معلوماتك.</p>
      <h2>8. اتصل بنا</h2>
      <p>إذا كانت لديك أي أسئلة حول سياسة الخصوصية هذه أو كيفية تعاملنا مع معلوماتك الشخصية، يمكنك الاتصال بنا على:</p>
      <ul>
        <li>البريد : info@betacortex.net</li>
        <li>
          <p className="whitespace-nowrap">
            رقم الهاتف:
          </p>
          <a href="tel:+963937094356">SY : +963 937094356</a>
          <br/>
          <a href="tel:+971508040246">UAE : +971 508040246</a>
  
        </li>
        <li>العنوان :طرطوس - ضاحية المجد - شارع ميسلون - بجانب مركز التعليم المبكر </li>
      </ul>`,
  },
];

const insertPolicy = async () => {
  try {
    for (const item of data) {
      const { en_content, ar_content } = item;

      // SQL query to insert the link
      const sql = `INSERT INTO privacy_policy (en_content, ar_content) VALUES (?, ?)`;

      // Execute the query with values
      await db.promise().query(sql, [en_content, ar_content]);
      console.log(`Inserted: data ******`);
    }

    console.log("All privacy policy have been inserted successfully.");
    db.end(); // Close the database connection
  } catch (error) {
    console.error("Error inserting privacy policy:", error);
    db.end(); // Close the database connection on error
  }
};

// Run the insertion
insertPolicy();
