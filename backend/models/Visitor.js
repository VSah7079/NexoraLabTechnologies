const mongoose = require('mongoose');

const visitorSchema = new mongoose.Schema(
  {
    visitorId: { type: String, required: true, index: true },
    ip: { type: String, default: '' },
    country: { type: String, default: 'Unknown', index: true },
    countryCode: { type: String, default: '' },
    region: { type: String, default: 'Unknown', index: true }, // State / Province
    city: { type: String, default: 'Unknown' },
    timezone: { type: String, default: '' },
    isp: { type: String, default: '' },
    device: { type: String, default: 'Desktop' },
    os: { type: String, default: 'Unknown' },
    browser: { type: String, default: 'Unknown' },
    referrer: { type: String, default: 'Direct' },
    path: { type: String, default: '/' },
    pages: { type: [String], default: ['/'] },
    pageViews: { type: Number, default: 1 },
    userAgent: { type: String, default: '' },
    isLocal: { type: Boolean, default: false },
    firstSeenAt: { type: Date, default: Date.now },
    lastSeenAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Visitor', visitorSchema);
