// helmetConfig.js
const helmet = require('helmet');

const helmetConfig = (isProduction) => {
  if (isProduction) {
    return helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", 'https://trusted-styles.com'],
          scriptSrc: ["'self'", 'https://trusted-scripts.com']
        }
      },
      referrerPolicy: { policy: 'no-referrer' },
      frameguard: { action: 'deny' },
      hsts: {
        maxAge: 31536000, // 1 year
        includeSubDomains: true,
        preload: true
      },
      noSniff: true,
      xssFilter: true,
      hidePoweredBy: true
    });
  } else {
    return helmet({
      contentSecurityPolicy: false, // Disable CSP in development
      hsts: false, // Disable HSTS in development
      noSniff: false, // Disable X-Content-Type-Options in development
      xssFilter: false, // Disable X-XSS-Protection in development
      hidePoweredBy: false // Show X-Powered-By header in development
    });
  }
};

module.exports = helmetConfig;
