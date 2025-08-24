# WiFi Captive Portal Back-end (Professional)

A professional Node.js back-end for a WiFi Captive Portal system with enhanced security and features.

## Features
- Secure, complex codes
- Rate limiting for login attempts
- One-time device binding
- Data usage tracking (1 GB limit per card)
- Card expiration after 2 hours
- Modular, maintainable code
- Environment variables support

## Example
```http
POST /api/generate
Response: { "card": { "code": "abcdef123456", "validUntil": "...", "dataLimit": 1024 } }

POST /api/login
Body: { "code": "abcdef123456", "deviceId": "device123", "dataUsed": 100 }
Response: { "message": "Access granted", "remainingData": 924 }
```