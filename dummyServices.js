const mysql = require('mysql2');

// Create a connection to the database
const db = mysql.createConnection({
  host: 'localhost',  // Replace with your database host
  user: 'root',       // Replace with your database user
  password: '',  // Replace with your database password
  database: 'main_website'  // Replace with your database name
});

// The services list to insert
const servicesList = [
  {
    en_title: "Stunning Website Development",
    ar_title: "تطوير مواقع الويب المذهلة",
    en_description:
      "In the digital age, a captivating and effective website is essential for any business's success. We offer you bespoke website development services that align with your needs and achieve your goals. Kickstart your project today and thrive in the online world with our expert team's creativity!",
    ar_description:
      "في عصر الرقمية، وجود موقع ويب جذاب وفعّال لا غنى عنه لنجاح أي عمل. نقدم لك خدمات تطوير مواقع الويب المخصصة التي تتناسب مع احتياجاتك وتحقق أهدافك. انطلق بمشروعك اليوم وازدهر في عالم الإنترنت بخبرة فريقنا المبدع!",
    icons: [
      { icon_name: "FaDesktop", en_title: "Design", ar_title: "تصميم" },
      { icon_name: "FaTachometerAlt", en_title: "Speed", ar_title: "سرعة" },
      { icon_name: "FaLock", en_title: "Security", ar_title: "أمان" }
    ]
  },
  {
    en_title: "Launch Your App",
    ar_title: "انطلق بتطبيقك",
    en_description:
      "We believe in the importance of innovation and adapting to the fast-changing landscape of information technology. That's why we use the latest tools and techniques to ensure the development of applications that meet the highest quality standards. By creating a seamless user experience, your users are empowered to easily discover your products or services, encouraging them to return time and again.",
    ar_description:
      "نحن نؤمن بأهمية الابتكار والتكيف مع المتغيرات السريعة في تكنولوجيا المعلومات. لذلك، نستخدم أحدث الأدوات والتقنيات لضمان تطوير تطبيقات تلبي أعلى معايير الجودة. من خلال خلق تجربة مستخدم سلسة، تتاح لمستخدميك القدرة على التعرف على منتجاتك أو خدماتك بسهولة، مما يجعلهم يعودون مرارًا وتكرارًا.",
    icons: [
      { icon_name: "FaLightbulb", en_title: "Innovation", ar_title: "ابتكار" },
      { icon_name: "FaUserFriends", en_title: "User Experience", ar_title: "تجربة مستخدم" },
      { icon_name: "FaShieldAlt", en_title: "Quality", ar_title: "جودة" }
    ]
  },
  {
    en_title: "Elevate Your Brand",
    ar_title: "ارتقِ بعلامتك التجارية",
    en_description:
      "Our design team specializes in creating visually captivating and user-centric interfaces that embody your brand's essence. From web design to mobile UI/UX, we seamlessly blend creativity with strategy to craft unforgettable user experiences. Partner with us to transform your ideas into stunning visuals that leave a lasting impression.",
    ar_description:
      "يتميز فريق التصميم لدينا بقدرته على خلق واجهات مذهلة بصريًا وتركز على المستخدم تعكس جوهر علامتك التجارية. من تصميم الويب إلى تصميم واجهة التطبيقات، نجمع بين الإبداع والاستراتيجية لصياغة تجارب مستخدم لا تُنسى. تواصل معنا لتحويل أفكارك إلى تصاميم رائعة تترك انطباعًا يدوم!",
    icons: [
      { icon_name: "FaPaintBrush", en_title: "Design", ar_title: "تصميم" },
      { icon_name: "FaSitemap", en_title: "Strategy", ar_title: "استراتيجية" },
      { icon_name: "FaThumbtack", en_title: "Impression", ar_title: "انطباع" }
    ]
  },
  {
    en_title: "Innovative Marketing Strategies",
    ar_title: "استراتيجيات تسويق مبتكرة",
    en_description:
      "In today’s digital landscape, standing out is essential. We offer a wide array of marketing services designed to elevate your brand. Our digital marketing expertise encompasses consulting and management tailored to various online marketing strategies, including social media.",
    ar_description:
      "في عالم الرقميات اليوم، يعتبر التميز أمرًا أساسيًا. نقدم مجموعة متنوعة من خدمات التسويق المصممة لرفع مستوى علامتك التجارية. تشمل خبرتنا في التسويق الرقمي الاستشارات والإدارة المخصصة للاستراتيجيات التسويقية عبر الإنترنت، بما في ذلك وسائل التواصل الاجتماعي.",
    icons: [
      { icon_name: "FaBullhorn", en_title: "Marketing", ar_title: "تسويق" },
      { icon_name: "FaShareAlt", en_title: "Social Media", ar_title: "تواصل اجتماعي" },
      { icon_name: "FaRocket", en_title: "Innovation", ar_title: "ابتكار" }
    ]
  },
  {
    en_title: "Security and Reliability Testing",
    ar_title: "اختبار الأمان والموثوقية",
    en_description:
      "Protect your web and mobile applications with our Security and Reliability Testing Service. We discover vulnerabilities and evaluate performance to guarantee that your systems are secure and reliable. Our skilled team conducts rigorous penetration testing and vulnerability assessments, delivering actionable insights to improve your application's security and reliability.",
    ar_description:
      "احمِ تطبيقاتك على الويب والموبايل مع خدمة اختبار الأمان والموثوقية الخاصة بنا. نحن نكتشف الثغرات ونقيّم الأداء لضمان أن أنظمتك آمنة وموثوقة. يقوم فريقنا المتمرس بإجراء اختبارات اختراق شاملة وتقييمات للثغرات، مما يوفر رؤى قابلة للتنفيذ لتحسين أمان تطبيقك وموثوقيته.",
    icons: [
      { icon_name: "FaShieldVirus", en_title: "Security", ar_title: "أمان" },
      { icon_name: "FaShieldAlt", en_title: "Testing", ar_title: "اختبار" },
      { icon_name: "FaCheck", en_title: "Reliability", ar_title: "موثوقية" }
    ]
  }
];

// Insert services data into the database
const insertServices = async () => {
  try {
    for (const service of servicesList) {
      const { en_title, ar_title, en_description, ar_description, icons } = service;
      
      // SQL query to insert the service
      const serviceSql = `INSERT INTO services (en_title, ar_title, en_description, ar_description) VALUES (?, ?, ?, ?)`;
      
      // Execute the query to insert the service
      const [serviceResult] = await db.promise().query(serviceSql, [en_title, ar_title, en_description, ar_description]);
      console.log(`Inserted Service: ${en_title}`);

      // Insert icons associated with the service
      for (const icon of icons) {
        const { icon_name, en_title, ar_title } = icon;

        // SQL query to insert the icon
        const iconSql = `INSERT INTO service_icons (service_id, icon_name, en_title, ar_title) VALUES (?, ?, ?, ?)`;

        // Execute the query to insert the icon
        await db.promise().query(iconSql, [serviceResult.insertId, icon_name, en_title, ar_title]);
        console.log(`Inserted Icon: ${icon.en_title}`);
      }
    }

    console.log('All services and icons have been inserted successfully.');
    db.end(); // Close the database connection

  } catch (error) {
    console.error('Error inserting services and icons:', error);
    db.end(); // Close the database connection on error
  }
};

// Run the insertion
insertServices();
