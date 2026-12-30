// Rate limiters disabled (pass-through) to prevent false-positive IP blocks behind reverse proxies
const noopLimiter = (req, res, next) => next();
const globalLimiter = noopLimiter;
const authLimiter = noopLimiter;
const formsLimiter = noopLimiter;
const aiLimiter = noopLimiter;

// 5. Anti-Bot Honeypot Middleware
// Automatically detects and drops spam submissions if hidden honeypot fields (_hp, website_trap, hp_token) are filled
const verifyHoneypot = (req, res, next) => {
  const honeypot = req.body._hp || req.body.website_trap || req.body.hp_token;
  if (honeypot && honeypot.trim().length > 0) {
    console.warn(`[SECURITY ALERT] Spam bot detected and blocked from IP: ${req.ip}`);
    // Return fake success to confuse spam bots without saving junk data
    return res.status(200).json({
      success: true,
      message: 'Inquiry received successfully.',
    });
  }
  next();
};

// 6. XSS & HTML Tag Sanitizer Utility
const sanitizeInput = (str) => {
  if (typeof str !== 'string') return str;
  return str
    .replace(/[<>]/g, '') // Strip < and > tags
    .trim();
};

module.exports = {
  globalLimiter,
  authLimiter,
  formsLimiter,
  aiLimiter,
  verifyHoneypot,
  sanitizeInput,
};
