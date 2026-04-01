require('dotenv').config(); // Load environment variables

const express = require('express');
const multer = require('multer');
const nodemailer = require('nodemailer');
const fs = require('fs');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const helmetConfig = require('./config/helmet')
const rateLimit = require('express-rate-limit')


const userRoutes = require('./routes/userRoutes')
const socialLinksRoutes = require('./routes/socialLinksRoutes')
const openPositionsRoute = require('./routes/openPositionsRoute')
const termOfUseRouter = require('./routes/termOfUseRoutes')
const policyRouter = require('./routes/policyRoutes')
const serviceRoutes = require('./routes/serviceRoute')


if(!process.env.JWT_SECRET) {
    console.log('FATAL ERROR : jwt private key is not defined')
    process.exit(1)
    }
const isProduction = process.env.NODE_ENV === 'production'; // Check if running in production

const app = express();
app.use(cookieParser())

//security middleware
app.use(helmetConfig(isProduction))
app.disable('x-powered-by');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many login attempts from this IP, please try again after 15 minutes'
});

app.use(limiter);


    
app.use(express.json());
// app.use(cors());
const allowedOrigins = ['http://localhost:5173', 'http://localhost:3000', 'https://panel.betacortex.net.com'];

const corsOptions = {
  origin: (origin, callback) => {
    // Check if the origin is in the allowedOrigins list or if it’s undefined (like for some tools or servers)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true, // Allow credentials (cookies) to be sent
};

app.use(cors(corsOptions));

app.use(express.urlencoded({ extended: true }));

// إعداد multer للتعامل مع الملفات
const upload = multer({ dest: 'uploads/' });

// إعداد transporter للبريد الإلكتروني
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'loayalimahmoud@gmail.com', // استبدل بعنوان بريدك الإلكتروني
        pass: 'tyci uqzn kyty kals',       // كلمة مرور البريد الإلكتروني (يفضل استخدام app-specific password)
    },
});

// نموذج بيانات التوظيف
app.post('/api/send-job-application', upload.single('attachment'), (req, res) => {
    const { name, phone, email, coverLetter, linkedin, position } = req.body;
    const resumePath = req.file ? req.file.path : null;
    const resumeFilename = req.file ? req.file.originalname : null;

    // إنشاء نص البريد الإلكتروني باستخدام HTML
    let emailHtml = `
        <div style="font-family: Arial, sans-serif;">
            <h2 style="color: #6d8658;">BETA CORTEX</h2>
            <p>You have received a new job application from <strong>${name || 'N/A'}</strong>:</p>

            <h3 style="color: #555;"><i>Application Details:</i></h3>
            <p style="color:#6d8658"><strong style="color:black">Name:</strong> ${name || 'N/A'}</p>
            <p style="color:#6d8658"><strong style="color:black">Phone:</strong> ${phone || 'N/A'}</p>
            <p style="color:#6d8658"><strong style="color:black">Email:</strong> ${email || 'N/A'}</p>
            <p style="color:#6d8658"><strong style="color:black">LinkedIn:</strong> ${linkedin || 'N/A'}</p>
            <p style="color:#6d8658"><strong style="color:black">Position:</strong> ${position || 'N/A'}</p>

            <h3 style="color: #555;">Cover Letter:</h3>
            <p style="color:#6d8658">${coverLetter || 'N/A'}</p>

            <br>
            <p>Best Wishes,</p>
            <p><strong>BETA CORTEX</strong> Technical Team</p>
        </div>
    `;

    // إعداد خيارات البريد الإلكتروني
    const mailOptions = {
        from: `BETA CORTEX Job <loayalimahmoud@gmail.com>`, // البريد الإلكتروني مع اسم الشركة
        to: 'info@betacortex.net', // البريد الإلكتروني للمستلم
        subject: 'New Job Application',
        html: emailHtml, // استخدام HTML هنا بدلاً من النص العادي
        attachments: resumePath ? [
            {
                filename: resumeFilename,
                path: resumePath,
            },
        ] : [],
    };

    // إرسال البريد الإلكتروني
    transporter.sendMail(mailOptions, (error, info) => {
        // حذف الملف بعد الإرسال إذا تم تحميل ملف
        if (resumePath) {
            fs.unlinkSync(resumePath);
        }

        if (error) {
            console.error(error);
            return res.status(500).json({ message: 'Failed to send job application email' });
        }
        res.json({ message: 'Job application email sent successfully!' });
    });
});


// نموذج تواصل معنا
// نموذج تواصل معنا
app.post('/api/contact-us',upload.none(), (req, res) => {
    const { name, email, phone, details, subject } = req.body;

    // إنشاء نص البريد الإلكتروني بناءً على القالب مع استخدام HTML
    let emailHtml = `
        <div style="font-family: Arial, sans-serif;">
            <h2 style="color: #6d8658;">BETA CORTEX</h2>
            <p>You received a new message from <strong>${name || 'N/A'}</strong>:</p>

            <h3 style="color: #555;"><i>Message Details:</i></h3>
            <p style="color:#6d8658"><strong style="color:black">Name:</strong> ${name || 'N/A'}</p>
            <p style="color:#6d8658"><strong style="color:black">Mobile:</strong> ${phone || 'N/A'}</p>
            <p style="color:#6d8658"><strong style="color:black">Email:</strong> ${email || 'N/A'}</p>
            <p style="color:#6d8658"><strong style="color:black">Subject:</strong> ${subject || 'N/A'}</p>

            <h3 style="color: #555;">Details:</h3>
            <p style="color:#6d8658">${details || 'N/A'}</p>

            <br>
            <p>Best Wishes,</p>
            <p><strong>BETA CORTEX</strong> Technical Team</p>
        </div>
    `;

    // إعداد خيارات البريد الإلكتروني
    const mailOptions = {
        from: `BETA CORTEX Support <loayalimahmoud@gmail.com>`, // البريد الإلكتروني مع اسم الشركة
        to: 'info@betacortex.net', // البريد الإلكتروني للمستلم
        subject: subject || 'New Contact Message',
        html: emailHtml, // استخدام HTML هنا بدلاً من النص العادي
        replyTo: email, // لتعيين عنوان الرد
    };

    // إرسال البريد الإلكتروني
    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error(error);
            return res.status(500).json({ message: 'Failed to send contact email' });
        }
        res.json({ message: 'Contact email sent successfully!' });
    });
});


app.use('/api/users',userRoutes)
app.use('/api/social',socialLinksRoutes)
app.use('/api/position',openPositionsRoute)
app.use('/api/terms',termOfUseRouter)
app.use('/api/policy',policyRouter)
app.use('/api/services',serviceRoutes)



app.listen(3000, () => {
    console.log('Server running on port 3000');
});
