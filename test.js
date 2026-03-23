fetch('https://campusbite-api.onrender.com/api/auth/send-otp', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'test@example.com', role: 'guest' })
}).then(r => r.json().then(data => console.log({ status: r.status, data }))).catch(console.error);
