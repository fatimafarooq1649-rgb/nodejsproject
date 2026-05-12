const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html'});

    if(req.url === '/'){
        res.end(`
        <html>
        <body style="background:#1a0533;color:white;font-family:Georgia;margin:0;padding:0">

        <!-- Navbar -->
        <nav style="background:#ff69b4;padding:15px 30px;display:flex;justify-content:space-between">
          <span style="font-size:24px;font-weight:bold;color:#1a0533">Fatima Node App</span>
          <span style="color:#1a0533">
            <a href="/" style="color:#1a0533;text-decoration:none;margin:0 10px">Home</a>
            <a href="/about" style="color:#1a0533;text-decoration:none;margin:0 10px">About</a>
            <a href="/skills" style="color:#1a0533;text-decoration:none;margin:0 10px">Skills</a>
          </span>
        </nav>

        <!-- Hero -->
        <div style="text-align:center;margin-top:60px">
          <h1 style="color:#ff69b4;font-size:50px">Fatima Node Server 🟢</h1>
          <p style="font-size:20px">Built with NodeJS | Running in Docker Container</p>
          <hr style="border:1px solid #ff69b4;width:50%">
        </div>

        <!-- Cards -->
        <div style="display:flex;justify-content:center;gap:20px;margin-top:40px;flex-wrap:wrap">
          <div style="background:#2d0a4e;padding:25px;border-radius:10px;width:180px;border:1px solid #ff69b4;text-align:center">
            <h2 style="color:#ff69b4">🟢</h2>
            <h3 style="color:#ff69b4">NodeJS v18</h3>
            <p>Runtime</p>
          </div>
          <div style="background:#2d0a4e;padding:25px;border-radius:10px;width:180px;border:1px solid #ff69b4;text-align:center">
            <h2 style="color:#ff69b4">🐳</h2>
            <h3 style="color:#ff69b4">Docker</h3>
            <p>Containerized</p>
          </div>
          <div style="background:#2d0a4e;padding:25px;border-radius:10px;width:180px;border:1px solid #ff69b4;text-align:center">
            <h2 style="color:#ff69b4">🌐</h2>
            <h3 style="color:#ff69b4">Port 3000</h3>
            <p>Live Server</p>
          </div>
          <div style="background:#2d0a4e;padding:25px;border-radius:10px;width:180px;border:1px solid #ff69b4;text-align:center">
            <h2 style="color:#ff69b4">👩‍💻</h2>
            <h3 style="color:#ff69b4">Fatima</h3>
            <p>Developer</p>
          </div>
        </div>

        <!-- Routes Table -->
        <div style="text-align:center;margin-top:40px;padding:20px">
          <h2 style="color:#ff69b4">Available Routes</h2>
          <table style="margin:auto;border-collapse:collapse;width:50%">
            <tr style="background:#ff69b4;color:#1a0533">
              <th style="padding:10px">Route</th>
              <th style="padding:10px">Description</th>
            </tr>
            <tr><td style="padding:10px;border:1px solid #ff69b4">/</td>
            <td style="padding:10px;border:1px solid #ff69b4">Home Page</td></tr>
            <tr><td style="padding:10px;border:1px solid #ff69b4">/about</td>
            <td style="padding:10px;border:1px solid #ff69b4">About Fatima</td></tr>
            <tr><td style="padding:10px;border:1px solid #ff69b4">/skills</td>
            <td style="padding:10px;border:1px solid #ff69b4">Skills Page</td></tr>
          </table>
        </div>

        <!-- Footer -->
        <div style="background:#ff69b4;text-align:center;padding:15px;margin-top:40px">
          <p style="color:#1a0533;margin:0">© 2024 Fatima Farooq | fatima.farooq1649@gmail.com</p>
        </div>

        </body>
        </html>`);

    } else if(req.url === '/about'){
        res.end(`
        <html>
        <body style="background:#1a0533;color:white;font-family:Georgia;text-align:center;margin:0">
        <nav style="background:#ff69b4;padding:15px;text-align:center">
          <span style="font-size:24px;font-weight:bold;color:#1a0533">Fatima Node App</span>
        </nav>
        <h1 style="color:#ff69b4;margin-top:60px">About Fatima 🌸</h1>
        <p style="font-size:18px;max-width:600px;margin:auto">
          I am Fatima Farooq, a Computer Science student passionate about
          NodeJS, Docker, and cloud technologies.
        </p>
        <a href="/" style="color:#ff69b4;font-size:18px;margin-top:30px;display:block">← Back Home</a>
        </body>
        </html>`);

    } else if(req.url === '/skills'){
        res.end(`
        <html>
        <body style="background:#1a0533;color:white;font-family:Georgia;text-align:center;margin:0">
        <nav style="background:#ff69b4;padding:15px;text-align:center">
          <span style="font-size:24px;font-weight:bold;color:#1a0533">Fatima Node App</span>
        </nav>
        <h1 style="color:#ff69b4;margin-top:60px">My Skills 💻</h1>
        <ul style="list-style:none;font-size:18px">
          <li style="color:#ff69b4;margin:10px">✔ NodeJS</li>
          <li style="color:#ff69b4;margin:10px">✔ Docker</li>
          <li style="color:#ff69b4;margin:10px">✔ Linux</li>
          <li style="color:#ff69b4;margin:10px">✔ Python</li>
          <li style="color:#ff69b4;margin:10px">✔ PHP</li>
        </ul>
        <a href="/" style="color:#ff69b4;font-size:18px;margin-top:30px;display:block">← Back Home</a>
        </body>
        </html>`);
    }
});

server.listen(3000, () => {
    console.log('Fatima Node Server running on port 3000');
});
