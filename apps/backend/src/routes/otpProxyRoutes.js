const express = require('express');
const router = express.Router();
const http = require('http');

const OTP_SERVICE_URL = process.env.OTP_SERVICE_URL || 'http://localhost:4001';

/**
 * Proxy requests to the OTP service
 * Frontend calls: POST /api/otp/send, POST /api/otp/verify, POST /api/otp/resend
 * Backend proxies to: POST http://localhost:4001/api/otp/send, etc.
 */
function proxyToOtpService(req, res) {
  const url = new URL(`/api/otp${req.path}`, OTP_SERVICE_URL);
  for (const [key, value] of Object.entries(req.query || {})) {
    url.searchParams.set(key, value);
  }

  const options = {
    hostname: url.hostname,
    port: url.port,
    path: `${url.pathname}${url.search}`,
    method: req.method,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const proxyReq = http.request(options, (proxyRes) => {
    let data = '';
    proxyRes.on('data', (chunk) => { data += chunk; });
    proxyRes.on('end', () => {
      try {
        const jsonData = JSON.parse(data);
        res.status(proxyRes.statusCode).json(jsonData);
      } catch {
        res.status(proxyRes.statusCode).send(data);
      }
    });
  });

  proxyReq.on('error', (err) => {
    console.error('OTP Service proxy error:', err.message);
    res.status(503).json({
      success: false,
      status: 'error',
      message: 'OTP service is unavailable',
    });
  });

  if (req.method !== 'GET') {
    proxyReq.write(JSON.stringify(req.body));
  }
  proxyReq.end();
}

router.post('/send', proxyToOtpService);
router.post('/verify', proxyToOtpService);
router.post('/resend', proxyToOtpService);
router.get('/status', proxyToOtpService);

module.exports = router;
