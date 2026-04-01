const mysql = require('mysql2');

// Create a connection to the database
const db = mysql.createConnection({
  host: 'localhost',  // Replace with your database host
  user: 'root',       // Replace with your database user
  password: '',  // Replace with your database password
  database: 'main_website'  // Replace with your database name
});

// The job listings to insert
const jobListings = [
  {
    en_title: "React Native Developer",
    en_description:
      "Develop cross-platform mobile applications using React Native.",
    en_department: "Mobile Development",
    en_location: "Remote",
    en_type: "Full-Time",
    en_responsibilities: `
    <ul>
      <li>Design and build advanced applications for the iOS and Android platform</li>
      <li>Collaborate with cross-functional teams to define, design, and ship new features</li>
      <li>Unit-test code for robustness, including edge cases, usability, and general reliability</li>
      <li>Work on bug fixing and improving application performance</li>
      </ul>
    `,
    en_qualifications: `<ul>
      <li>3+ years of software development experience</li>
      <li>Strong proficiency in React Native and JavaScript</li>
      <li>Experience with native build tools, like XCode, Gradle, Android Studio</li>
      <li>Understanding of REST APIs, the document request model, and offline storage</li>
      </ul>
    `,
    en_preferredSkills: `<ul>
      <li>Experience with Redux</li>
      <li>Familiarity with CI/CD pipelines</li>
      <li>Knowledge of Agile methodologies</li>
      </ul>
    `,

    ar_title: "مطور React Native",
    ar_description:
      "تطوير تطبيقات الهاتف المحمول لأنظمة متعددة باستخدام React Native.",
    ar_department: "تطوير تطبيقات الهاتف المحمول",
    ar_location: "عن بعد",
    ar_type: "دوام كامل",
    ar_responsibilities: `<ul>
      <li>تصميم وبناء تطبيقات متقدمة لمنصة iOS وAndroid</li>
      <li>التعاون مع فرق متعددة الوظائف لتحديد وتصميم واطلاق ميزات جديدة</li>
      <li>اختبار وحدات الكود للتأكد من وثوقيتها، بما في ذلك الأمان، وسهولة الاستخدام، والموثوقية العامة</li>
      <li>العمل على إصلاح الأخطاء وتحسين أداء التطبيق</li>
      </ul>
    `,
    ar_qualifications: `<ul>
      <li>خبرة في تطوير البرمجيات لأكثر من 3 سنوات</li>
      <li>إتقان قوي لـ React Native وJavaScript</li>
      <li>خبرة في أدوات البناء الأصلية، مثل XCode وGradle وAndroid Studio</li>
      <li>فهم REST APIs ونموذج طلب المستندات والتخزين دون اتصال بالإنترنت</li>
      </ul>
    `,
    ar_preferredSkills: `<ul>
      <li>خبرة في استخدام Redux",
      <li>المعرفة ب CI/CD pipelines",
      <li>المعرفة بمنهجيات Agile",
      </ul>
    `,
  },
  {
    en_title: "Flutter Developer",
    en_description:
      "Create beautiful, fast, and native-quality apps using Flutter.",
    en_department: "Mobile Development",
    en_location: "Hybrid",
    en_type: "Full-Time",
    en_responsibilities: `<ul>
      <li>Develop high-quality mobile applications using Flutter</li>
      <li>Implement new features and optimize existing ones</li>
      <li>Identify and fix bugs and performance bottlenecks</li>
      <li>Participate in code reviews and maintain code quality</li>
      </ul>
    `,
    en_qualifications: `<ul>
      <li>2+ years of experience in mobile app development</li>
      <li>Strong proficiency in Dart and Flutter framework</li>
      <li>Experience with state management solutions (e.g., Provider, Bloc)</li>
      <li>Familiarity with RESTful APIs and JSON</li>
      </ul>
    `,
    en_preferredSkills: `<ul>
      <li>Experience with native Android or iOS development</li>
      <li>Knowledge of Firebase services</li>
      <li>Understanding of material design principles</li>
      </ul>
    `,

    ar_title: "مطور Flutter",
    ar_description:
      "قم بإنشاء تطبيقات جميلة وسريعة وذات جودة عالية باستخدام Flutter.",
    ar_department: "تطوير الهاتف المحمول",
    ar_location: "جزئي في المكتب",
    ar_type: "دوام كامل",
    ar_responsibilities: `<ul>
      <li>تطوير تطبيقات جوال عالية الجودة باستخدام Flutter</li>
      <li>تنفيذ ميزات جديدة وتحسين الميزات الموجودة</li>
      <li>تحديد الأخطاء وأسباب ضعف الأداء وإصلاحها</li>
      <li>المشاركة في مراجعات الكود والحفاظ على جودة الكود</li>
      </ul>
    `,
    ar_qualifications: `<ul>
      <li>خبرة لا تقل عن عامين في تطوير تطبيقات الأجهزة المحمولة</li>
      <li>إتقان قوي لإطار عمل Dart وFlutter</li>
      <li>خبرة في حلول إدارة الحالة (على سبيل المثال، المزود، Bloc)</li>
      <li>المعرفة بواجهات برمجة التطبيقات RESTful وJSON</li>
      </ul>
    `,
    ar_preferredSkills: `<ul>
      <li>خبرة في تطوير Android أو iOS الأصلي</li>
      <li>معرفة خدمات Firebase</li>
      <li>فهم مبادئ التصميم المادي</li>
      </ul>
    `,
  },
  {
    en_title: "AI Developer",
    en_description: "Develop and implement AI and machine learning solutions.",
    en_department: "Artificial Intelligence",
    en_location: "On-site",
    en_type: "Full-Time",
    en_responsibilities: `<ul>
      <li>Design and implement AI models and algorithms</li>
      <li>Develop machine learning pipelines and infrastructure</li>
      <li>Collaborate with data scientists and engineers to integrate AI solutions</li>
      <li>Optimize AI models for performance and scalability</li>
      </ul>
    `,
    en_qualifications:`<ul>
      <li>Master's or PhD in Computer Science, AI, or related field</li>
      <li>Strong programming skills in Python</li>
      <li>Experience with machine learning frameworks (e.g., TensorFlow, PyTorch)</li>
      <li>Knowledge of deep learning, NLP, and computer vision techniques</li>
      </ul>
    `,
    en_preferredSkills: `<ul>
      <li>Experience with cloud platforms (AWS, GCP, or Azure)</li>
      <li>Familiarity with big data technologies (e.g., Spark, Hadoop)</li>
      <li>Publications in AI/ML conferences or journals</li>
      </ul>
    `,

    ar_title: "مطور AI",
    ar_description: "تطوير وتنفيذ حلول الذكاء الاصطناعي والتعلم الآلي.",
    ar_department: "الذكاء الاصطناعي",
    ar_location: "في المكتب",
    ar_type: "دوام كامل",
    ar_responsibilities: `<ul>
      <li>تصميم وتنفيذ نماذج وخوارزميات الذكاء الاصطناعي</li>
      <li>تطوير pipelines وبنية أساسية للتعلم الآلي</li>
      <li>التعاون مع مختصي البيانات والمهندسين لدمج حلول الذكاء الاصطناعي</li>
      <li>تحسين نماذج الذكاء الاصطناعي من أجل الأداء وقابلية التوسع</li>
      </ul>
    `,
    ar_qualifications: `<ul>
      <li>ماجستير أو دكتوراه في علوم الكمبيوتر أو الذكاء الاصطناعي أو مجال ذي صلة</li>
      <li>مهارات برمجة قوية في Python</li>
      <li>خبرة في أطر التعلم الآلي (على سبيل المثال، TensorFlow وPyTorch)</li>
      <li>معرفة التعلم العميق ومعالجة اللغة الطبيعية وتقنيات الرؤية الحاسوبية</li>
      </ul>
    `,
    ar_preferredSkills: `<ul>
      <li>خبرة في التعامل مع منصات الحوسبة السحابية (AWS، أو GCP، أو Azure)</li>
      <li>المعرفة بتقنيات البيانات الضخمة (على سبيل المثال، Spark، أو Hadoop)</li>
      <li>المنشورات في مؤتمرات أو مجلات الذكاء الاصطناعي/التعلم الآلي</li>
      </ul>
    `,
  },
  {
    en_title: "Blockchain Developer",
    en_description:
      "Build and maintain blockchain-based applications and smart contracts.",
    en_department: "Blockchain",
    en_location: "Remote",
    en_type: "Full-Time",
    en_responsibilities: `<ul>
      <li>Design and implement blockchain architecture and protocols</li>
      <li>Develop and deploy smart contracts</li>
      <li>Integrate blockchain solutions with existing systems</li>
      <li>Ensure security and efficiency of blockchain implementations</li>
      </ul>
    `,
    en_qualifications: `<ul>
      <li>3+ years of experience in blockchain development</li>
      <li>Strong proficiency in Solidity and Ethereum ecosystem</li>
      <li>Experience with web3.js or ethers.js</li>
      <li>Understanding of cryptography and consensus algorithms</li>
      </ul>
    `,
    en_preferredSkills: `<ul>
      <li>Experience with other blockchain platforms (e.g., Hyperledger, Corda)</li>
      <li>Knowledge of DeFi protocols and standards</li>
      <li>Familiarity with front-end frameworks (React, Vue.js)</li>
      </ul>
    `,

    ar_title: "مطور Blockchain",
    ar_description:
      "إنشاء وصيانة التطبيقات المعتمدة على تقنية blockchain والعقود الذكية.",
    ar_department: "بلوكشين",
    ar_location: "عن بعد",
    ar_type: "دوام كامل",
    ar_responsibilities: `<ul>
      <li>تصميم وتنفيذ بنية وبروتوكولات blockchain</li>
      <li>تطوير ونشر العقود الذكية</li>
      <li>دمج حلول blockchain مع الأنظمة الحالية</li>
      <li>ضمان أمن وكفاءة تنفيذات blockchain</li>
      </ul>
    `,
    ar_qualifications: `<ul>
      <li>خبرة تزيد عن 3 سنوات في تطوير blockchain</li>
      <li>إتقان قوي لنظام Solidity ونظام Ethereum البيئي</li>
      <li>خبرة في web3.js أو ethers.js</li>
      <li>فهم التشفير وخوارزميات الإجماع</li>
      </ul>
    `,
    ar_preferredSkills: `<ul>
      <li>الخبرة في التعامل مع منصات blockchain الأخرى (على سبيل المثال، Hyperledger، Corda)</li>
      <li>المعرفة ببروتوكولات ومعايير DeFi</li>
      <li>المعرفة بأطر العمل الأمامية (React، Vue.js)</li>
      </ul>
    `,
  },
];

// Insert job listings into the database
const insertJobListings = async () => {
  try {
    for (const job of jobListings) {
      const { en_title, en_description, en_department, en_location, en_type, en_responsibilities, en_qualifications, en_preferredSkills, ar_title, ar_description, ar_department, ar_location, ar_type, ar_responsibilities, ar_qualifications, ar_preferredSkills } = job;

      // SQL query to insert the job listing
      const sql = `INSERT INTO open_positions (en_title, en_description, en_department, en_location, en_type, en_responsibilities, en_qualifications, en_preferredSkills, ar_title, ar_description, ar_department, ar_location, ar_type, ar_responsibilities, ar_qualifications, ar_preferredSkills)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

      // Execute the query with values
      await db.promise().query(sql, [
        en_title, en_description, en_department, en_location, en_type,
        en_responsibilities, en_qualifications, en_preferredSkills,
        ar_title, ar_description, ar_department, ar_location, ar_type,
        ar_responsibilities, ar_qualifications, ar_preferredSkills
      ]);
      console.log(`Inserted: ${en_title}`);
    }

    console.log('All job listings have been inserted successfully.');
    db.end(); // Close the database connection

  } catch (error) {
    console.error('Error inserting job listings:', error);
    db.end(); // Close the database connection on error
  }
};

// Run the insertion
insertJobListings();
