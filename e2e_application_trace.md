# End-to-End Application Network, Token & IP Trace

- **Captured At (UTC):** `2026-12-18T11:12:04.322Z`
- **Target URL:** `https://tataminiessay.com/?utm_source=youthinfluence&utm_medium=source17`
- **Entry ID Created:** `7982099`
- **Final Submit Outcome:** HTTP `200` — `{"success":true,"message":"Entry updated successfully","data":{"entry_id":"7982099","status":"complete"}}`
- **Total Network Events Captured:** `69`

## 1. Application Input Submitted

| Field | Value |
| :--- | :--- |
| `occupation` | `Doctor` |
| `gender` | `male` |
| `photoFile` | `test_photo.png (1x1 PNG)` |
| `pledge` | `I pledge to contribute to a healthier India.` |
| `phone` | `9006818211` |
| `termsAccepted` | `True` |

## 2. IP Address Analysis & Flagging

| Identity | IP Address | Sent to Backend / Database? | Explanation |
| :--- | :--- | :--- | :--- |
| **Device Local IP** (`Ethernet 3`) | `10.212.163.147` | **NO** | Private LAN/VPN adapter IP on your machine. Never routed over the public internet or included in HTTP headers/JS payloads. |
| **Connection / Public Egress IP** | `103.253.173.99` | **YES (at TCP/HTTPS layer)** | Your router/ISP/VPN public IP that establishes the TCP/TLS connection. Nginx/PHP on the backend receives this as `REMOTE_ADDR` on every request, including `POST /api/entry.php?action=submit`. |
| **Destination Backend Server** (`tataminiessay.com`) | `139.59.14.165:443` | *(Destination)* | `nginx/1.24.0 (Ubuntu)` directly handling TLS & PHP (no Cloudflare/CDN proxy headers observed). |

> **Key Takeaway:** No JavaScript (`token.js`, `validate.js`, `functions.js`) reads or sends your IP in JSON/FormData or custom headers. The IP recorded by the backend/database when you click **Submit** is **`103.253.173.99`** — your **connection (public egress) IP** at the TCP/HTTPS layer, **not** your device's local private IP (`10.212.163.147`).

## 3. Key First-Party & API Requests (Full Headers, Token & Payloads)

### #1 `[1_page_load]` `GET https://tataminiessay.com/?utm_source=youthinfluence&utm_medium=source17`
- **Status:** `200 OK` | **Protocol:** `http/1.1` | **Server IP:** `139.59.14.165:443`
- **IP Flag:** `ipSent=True` | `ipValue=103.253.173.99` | `ipType=connection_public_egress_ip` — TCP/HTTPS connection layer (Nginx access log / REMOTE_ADDR)

**Request Headers:**
```json
{
  "Upgrade-Insecure-Requests": "1",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/160.0.8195.19 Safari/537.36",
  "sec-ch-ua": "\"Chromium\";v=\"160\", \"HeadlessChrome\";v=\"160\", \"Not)A;Brand\";v=\"99\"",
  "sec-ch-ua-mobile": "?0",
  "sec-ch-ua-platform": "\"Windows\""
}
```
**Response Headers:**
```json
{
  "Connection": "keep-alive",
  "Content-Encoding": "gzip",
  "Content-Type": "text/html",
  "Date": "Fri, 18 Dec 2026 11:11:37 GMT",
  "ETag": "W/\"6b1ab7ef-88d1\"",
  "Last-Modified": "Thu, 10 Dec 2026 14:32:15 GMT",
  "Server": "nginx/1.24.0 (Ubuntu)",
  "Transfer-Encoding": "chunked"
}
```
**Response Body:**
```text
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tata Building India Digital Mini Essays - Share your pledge for the country!</title>

    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=GT-TX5XM7MN"></script>
    <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());

    gtag('config', 'GT-TX5XM7MN');
    </script>

    <!-- Meta Pixel Code -->
    <script>
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '759259267269286');
    fbq('track', 'PageView');
    </script>
    <noscript><img height="1" width="1" style="display:none"
    src="https://www.facebook.com/tr?id=759259267269286&ev=PageView&noscript=1"
    /></noscript>
    <!-- End Meta Pixel Code -->

<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5HX4XG33');</script>
<!-- End Google Tag Manager -->
    
    <link rel="stylesheet" href="mobile.css?v=20260925i">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap"
        rel="stylesheet">
    <link href="styles.css?v=20260925j" rel="stylesheet">
</head>

<body>
<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-5HX4XG33"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
    <div class="container">
        <!-- Header -->
        <div class="header">
            <div class="language-toggle">
                <div class="toggle-slider"></div>
                <div class="toggle-option active" data-lang="en">EN</div>
                <div class="toggle-option" data-lang="hi">हिं</div>
            </div>
            <div class="logo">
                <img src="images/logo.png" alt="Tata Building India - Digital Mini Essay">
            </div>

            <h1 class="main-title">Pledge for the country, and <strong><em>win* an iPad</em></strong></h1>
            <p class="subtitle">to power your learning journey, <strong><em>every month</em></strong>.</p>

            <button class="start-btn" onclick="showForm()">Pledge here</button>
        </div>

        <!-- Visual Section with Enhanced Form -->
        <div class="visual-section" id="visualSection">
            <!-- Left Side - Form -->
            <div class="form-container">
                <div id="form-content">
                    <h2 class="section-title">Sapno ko banaao iraade</h2>
                    <p class="section-subtitle">Get inspired by the future you. Your journey starts with a vision</p>
                    
                    <form id="mainForm" method="POST" enctype="multipart/form-data">
                        <div class="form-fields">
                            <div class="form-group">
                                <label class="form-label">What do you aspire to become?</label>
                                <select name="occupation" id="occupation" class="form-select" onchange="handleOccupationChange()">
                                    <option value="">Select your aspiration...</option>
                                </select>
                            </div>

                            <div class="form-group">
                                <label class="form-label">Select your gender</label>
                                <select name="gender" id="gender" class="form-select">
                                    <option value="">Choose your gender...</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                </select>
                            </div>

                            <div class="form-group">
                                <label class="form-label">Upload your photo</label>
                                <div class="upload-area" id="uploadArea">
                                    <svg class="upload-icon" fill="currentColor" viewBox="0 0 20 20">
                                        <path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd"></path>
                                    </svg>
                                    <h6>Upload photo</h6>
                                    <p>Click or drag & drop</p>
                                    <button type="button" id="takePhotoBtn" style="margin-top:10px;background:#fff;border:1px solid #cfd6e4;border-radius:20px;padding:7px 16px;font-size:13px;font-weight:600;color:#333;cursor:pointer;">📷 Take a photo</button>
                                    <input type="file" id="photo" name="photo" accept="image/*" style="display: none;">
                                </div>
                                <input type="file" id="photoCamera" accept="image/*" capture="user" style="display:none;">

                                <div class="ai-powered-text" style="text-align: left;">
    ...[TRUNCATED]
```

### #19 `[1_page_load]` `GET https://tataminiessay.com/api/token.php`
- **Status:** `200 OK` | **Protocol:** `http/1.1` | **Server IP:** `139.59.14.165:443`
- **IP Flag:** `ipSent=True` | `ipValue=103.253.173.99` | `ipType=connection_public_egress_ip` — TCP/HTTPS connection layer (server sees REMOTE_ADDR; not in JS payload/headers)

**Request Headers:**
```json
{
  "sec-ch-ua-platform": "\"Windows\"",
  "Referer": "https://tataminiessay.com/?utm_source=youthinfluence&utm_medium=source17",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/160.0.8195.19 Safari/537.36",
  "sec-ch-ua": "\"Chromium\";v=\"160\", \"HeadlessChrome\";v=\"160\", \"Not)A;Brand\";v=\"99\"",
  "sec-ch-ua-mobile": "?0"
}
```
**Response Headers:**
```json
{
  "Transfer-Encoding": "chunked",
  "Cache-Control": "no-store, max-age=0",
  "Date": "Fri, 18 Dec 2026 11:11:37 GMT",
  "Content-Type": "application/json",
  "Server": "nginx/1.24.0 (Ubuntu)",
  "Connection": "keep-alive"
}
```
**Response Body:**
```text
{"t":"1797592297:5df48050ed069c4e3542c0be:ee6f7de81f5296e5.52708fd33c8078d8daf06ba99e7f8c41"}
```

### #20 `[1_page_load]` `GET https://tataminiessay.com/api/entry.php?action=occupations`
- **Status:** `200 OK` | **Protocol:** `http/1.1` | **Server IP:** `139.59.14.165:443`
- **IP Flag:** `ipSent=True` | `ipValue=103.253.173.99` | `ipType=connection_public_egress_ip` — TCP/HTTPS connection layer (server sees REMOTE_ADDR; not in JS payload/headers)

**Request Headers:**
```json
{
  "sec-ch-ua-platform": "\"Windows\"",
  "Referer": "https://tataminiessay.com/?utm_source=youthinfluence&utm_medium=source17",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/160.0.8195.19 Safari/537.36",
  "sec-ch-ua": "\"Chromium\";v=\"160\", \"HeadlessChrome\";v=\"160\", \"Not)A;Brand\";v=\"99\"",
  "sec-ch-ua-mobile": "?0"
}
```
**Response Headers:**
```json
{
  "Transfer-Encoding": "chunked",
  "Connection": "keep-alive",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Origin": "*",
  "Date": "Fri, 18 Dec 2026 11:11:37 GMT",
  "Content-Type": "application/json",
  "Server": "nginx/1.24.0 (Ubuntu)",
  "Access-Control-Allow-Headers": "Content-Type, Authorization"
}
```
**Response Body:**
```text
{"success":true,"data":[{"id":1,"name":"Doctor","category":"Healthcare"},{"id":2,"name":"Lawyer","category":"Legal"},{"id":3,"name":"Astronaut","category":"Space"},{"id":4,"name":"AirForcePilot","category":"Aviation"},{"id":5,"name":"Teacher","category":"Education"},{"id":6,"name":"Farmer","category":"Agriculture"},{"id":7,"name":"IPSOfficer","category":"Public Service"},{"id":8,"name":"CricketerBatsman","category":"Sports"},{"id":27,"name":"CricketerBowler","category":"Sports"},{"id":9,"name":"VisualArtist","category":"Creative"},{"id":10,"name":"SocialWorker","category":"Social Service"},{"id":11,"name":"AiEngineer","category":"Technology"},{"id":12,"name":"E-sportAthelete","category":"Gaming"},{"id":13,"name":"Environmentalist","category":"Environmental"},{"id":14,"name":"EthicalHacker","category":"Cybersecurity"},{"id":15,"name":"Paratrooper","category":"Military"},{"id":16,"name":"DigitalContentCreator","category":"Media"},{"id":17,"name":"WildlifeConservationist","category":"Conservation"},{"id":18,"name":"MarineBiologist","category":"Science"},{"id":19,"name":"SocialEntrepreneur","category":"Business"},{"id":20,"name":"CivilEngineer","category":"Engineering"},{"id":21,"name":"RenewableEnergyScientist","category":"Energy"},{"id":22,"name":"IndustrialDesigner","category":"Design"},{"id":23,"name":"PolicyAdvisor","category":"Government"},{"id":24,"name":"Chef","category":"Culinary"},{"id":25,"name":"Vet","category":"Veterinary"},{"id":26,"name":"Inventor","category":"Innovation"}]}
```

### #23 `[1_page_load]` `POST https://analytics.google.com/g/collect?v=2&tid=G-MZHZBTZTXP&gtm=45Pe6cg1v9226337649za208zd9226337649xf1&_p=1797592296356&_gaz=1&gcd=13l3l3l3l1l1&npa=0&dma=0&_eu=AAAAAGAC&cid=864781460.1797592297&frm=0&pscdl=noapi&rcb=19&sr=1280x720&uaa=x86&uab=64&uafvl=Chromium%3B160.0.8195.19%7CHeadlessChrome%3B160.0.8195.19%7CNot)A%253BBrand%3B99.0.0.0&uam=&uamb=0&uap=Windows&uapv=19.0.0&uaw=0&ul=en-us&gaf=2&_s=1&tag_exp=115938466~115938468~120213116~120385422~124896445~125040403~125040411&sid=1797592297&sct=1&seg=0&dl=https%3A%2F%2Ftataminiessay.com%2F%3Futm_source%3Dyouthinfluence%26utm_medium%3Dsource17&dt=Tata%20Building%20India%20Digital%20Mini%20Essays%20-%20Share%20your%20pledge%20for%20the%20country!&en=page_view&_fv=1&_nsi=1&_ss=1&_ee=1&tfd=1155`
- **Status:** `204 ` | **Protocol:** `h2` | **Server IP:** `216.239.32.181:443`
- **IP Flag:** `ipSent=True` | `ipValue=103.253.173.99` | `ipType=connection_public_egress_ip` — TCP/HTTPS connection layer (Nginx access log / REMOTE_ADDR)

**Request Headers:**
```json
{
  "sec-ch-ua-platform": "\"Windows\"",
  "Referer": "https://tataminiessay.com/",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/160.0.8195.19 Safari/537.36",
  "sec-ch-ua": "\"Chromium\";v=\"160\", \"HeadlessChrome\";v=\"160\", \"Not)A;Brand\";v=\"99\"",
  "sec-ch-ua-mobile": "?0"
}
```
**Response Headers:**
```json
{
  "cache-control": "no-cache, no-store, must-revalidate",
  "pragma": "no-cache",
  "cross-origin-resource-policy": "cross-origin",
  "access-control-allow-credentials": "true",
  "content-security-policy-report-only": "script-src 'none'; form-action 'none'; frame-src 'none'; report-uri https://csp.withgoogle.com/csp/scaffolding/ascnsrsggc:212:0",
  "report-to": "{\"group\":\"ascnsrsggc:212:0\",\"max_age\":2592000,\"endpoints\":[{\"url\":\"https://csp.withgoogle.com/csp/report-to/scaffolding/ascnsrsggc:212:0\"}]}",
  "expires": "Fri, 01 Jan 1990 00:00:00 GMT",
  "access-control-allow-origin": "https://tataminiessay.com",
  "cross-origin-opener-policy-report-only": "same-origin; report-to=ascnsrsggc:212:0",
  "content-length": "0",
  "alt-svc": "h3=\":443\"; ma=2592000,h3-29=\":443\"; ma=2592000",
  "date": "Fri, 18 Dec 2026 11:11:38 GMT",
  "content-type": "text/plain",
  "server": "Golfe2"
}
```
**Response Body:**
```text

```

### #24 `[1_page_load]` `POST https://stats.g.doubleclick.net/g/collect?v=2&tid=G-MZHZBTZTXP&cid=864781460.1797592297&gtm=45Pe6cg1v9226337649za208zd9226337649xf1&rcb=19&aip=1&dma=0&gcd=13l3l3l3l1l1&npa=0&frm=0&tag_exp=115938466~115938468~120213116~120385422~124896445~125040403~125040411`
- **Status:** `204 ` | **Protocol:** `h2` | **Server IP:** `192.178.158.157:443`
- **IP Flag:** `ipSent=True` | `ipValue=103.253.173.99` | `ipType=connection_public_egress_ip` — Third-party TCP/HTTPS connection layer (analytics/ad pixel)

**Request Headers:**
```json
{
  "sec-ch-ua-platform": "\"Windows\"",
  "Referer": "https://tataminiessay.com/",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/160.0.8195.19 Safari/537.36",
  "sec-ch-ua": "\"Chromium\";v=\"160\", \"HeadlessChrome\";v=\"160\", \"Not)A;Brand\";v=\"99\"",
  "sec-ch-ua-mobile": "?0"
}
```
**Response Headers:**
```json
{
  "cache-control": "no-cache, no-store, must-revalidate",
  "pragma": "no-cache",
  "cross-origin-resource-policy": "cross-origin",
  "access-control-allow-credentials": "true",
  "content-security-policy-report-only": "script-src 'none'; form-action 'none'; frame-src 'none'; report-uri https://csp.withgoogle.com/csp/scaffolding/ascnsrsggc:181:0",
  "report-to": "{\"group\":\"ascnsrsggc:181:0\",\"max_age\":2592000,\"endpoints\":[{\"url\":\"https://csp.withgoogle.com/csp/report-to/scaffolding/ascnsrsggc:181:0\"}]}",
  "expires": "Fri, 01 Jan 1990 00:00:00 GMT",
  "access-control-allow-origin": "https://tataminiessay.com",
  "cross-origin-opener-policy-report-only": "same-origin; report-to=ascnsrsggc:181:0",
  "content-length": "0",
  "alt-svc": "h3=\":443\"; ma=2592000,h3-29=\":443\"; ma=2592000",
  "date": "Fri, 18 Dec 2026 11:11:38 GMT",
  "content-type": "text/plain",
  "server": "Golfe2"
}
```
**Response Body:**
```text

```

### #29 `[1_page_load]` `POST https://analytics.google.com/g/collect?v=2&tid=G-2SCL74VGF3&gtm=45be6cg1v9200148103za20ozb9226337649zd9226337649xf1&_p=1797592296356&_gaz=1&gcd=13l3l3l3l1l1&npa=0&dma=0&ecid=668567882&_eu=AAAIAGAC&cid=864781460.1797592297&ec_mode=a&frm=0&pscdl=noapi&rcb=7&sr=1280x720&uaa=x86&uab=64&uafvl=Chromium%3B160.0.8195.19%7CHeadlessChrome%3B160.0.8195.19%7CNot)A%253BBrand%3B99.0.0.0&uam=&uamb=0&uap=Windows&uapv=19.0.0&uaw=0&ul=en-us&gaf=2&_s=1&tag_exp=115616985~115938466~115938469~120213116~120385422~124411064~125040403~125040411&sid=1797592297&sct=1&seg=0&dl=https%3A%2F%2Ftataminiessay.com%2F%3Futm_source%3Dyouthinfluence%26utm_medium%3Dsource17&dt=Tata%20Building%20India%20Digital%20Mini%20Essays%20-%20Share%20your%20pledge%20for%20the%20country!&en=page_view&_fv=1&_ss=1&tfd=1860`
- **Status:** `204 ` | **Protocol:** `h2` | **Server IP:** `216.239.32.181:443`
- **IP Flag:** `ipSent=True` | `ipValue=103.253.173.99` | `ipType=connection_public_egress_ip` — TCP/HTTPS connection layer (Nginx access log / REMOTE_ADDR)

**Request Headers:**
```json
{
  "sec-ch-ua-platform": "\"Windows\"",
  "Referer": "https://tataminiessay.com/",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/160.0.8195.19 Safari/537.36",
  "sec-ch-ua": "\"Chromium\";v=\"160\", \"HeadlessChrome\";v=\"160\", \"Not)A;Brand\";v=\"99\"",
  "sec-ch-ua-mobile": "?0"
}
```
**Response Headers:**
```json
{
  "cache-control": "no-cache, no-store, must-revalidate",
  "pragma": "no-cache",
  "cross-origin-resource-policy": "cross-origin",
  "access-control-allow-credentials": "true",
  "content-security-policy-report-only": "script-src 'none'; form-action 'none'; frame-src 'none'; report-uri https://csp.withgoogle.com/csp/scaffolding/ascnsrsggc:212:0",
  "report-to": "{\"group\":\"ascnsrsggc:212:0\",\"max_age\":2592000,\"endpoints\":[{\"url\":\"https://csp.withgoogle.com/csp/report-to/scaffolding/ascnsrsggc:212:0\"}]}",
  "expires": "Fri, 01 Jan 1990 00:00:00 GMT",
  "access-control-allow-origin": "https://tataminiessay.com",
  "cross-origin-opener-policy-report-only": "same-origin; report-to=ascnsrsggc:212:0",
  "content-length": "0",
  "alt-svc": "h3=\":443\"; ma=2592000,h3-29=\":443\"; ma=2592000",
  "date": "Fri, 18 Dec 2026 11:11:38 GMT",
  "content-type": "text/plain",
  "server": "Golfe2"
}
```
**Response Body:**
```text

```

### #30 `[1_page_load]` `POST https://stats.g.doubleclick.net/g/collect?v=2&tid=G-2SCL74VGF3&cid=864781460.1797592297&gtm=45be6cg1v9200148103za20ozb9226337649zd9226337649xf1&rcb=7&aip=1&dma=0&gcd=13l3l3l3l1l1&npa=0&frm=0&tag_exp=115616985~115938466~115938469~120213116~120385422~124411064~125040403~125040411`
- **Status:** `204 ` | **Protocol:** `h2` | **Server IP:** `192.178.158.157:443`
- **IP Flag:** `ipSent=True` | `ipValue=103.253.173.99` | `ipType=connection_public_egress_ip` — Third-party TCP/HTTPS connection layer (analytics/ad pixel)

**Request Headers:**
```json
{
  "sec-ch-ua-platform": "\"Windows\"",
  "Referer": "https://tataminiessay.com/",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/160.0.8195.19 Safari/537.36",
  "sec-ch-ua": "\"Chromium\";v=\"160\", \"HeadlessChrome\";v=\"160\", \"Not)A;Brand\";v=\"99\"",
  "sec-ch-ua-mobile": "?0"
}
```
**Response Headers:**
```json
{
  "cache-control": "no-cache, no-store, must-revalidate",
  "pragma": "no-cache",
  "cross-origin-resource-policy": "cross-origin",
  "access-control-allow-credentials": "true",
  "content-security-policy-report-only": "script-src 'none'; form-action 'none'; frame-src 'none'; report-uri https://csp.withgoogle.com/csp/scaffolding/ascnsrsggc:181:0",
  "report-to": "{\"group\":\"ascnsrsggc:181:0\",\"max_age\":2592000,\"endpoints\":[{\"url\":\"https://csp.withgoogle.com/csp/report-to/scaffolding/ascnsrsggc:181:0\"}]}",
  "expires": "Fri, 01 Jan 1990 00:00:00 GMT",
  "access-control-allow-origin": "https://tataminiessay.com",
  "cross-origin-opener-policy-report-only": "same-origin; report-to=ascnsrsggc:181:0",
  "content-length": "0",
  "alt-svc": "h3=\":443\"; ma=2592000,h3-29=\":443\"; ma=2592000",
  "date": "Fri, 18 Dec 2026 11:11:38 GMT",
  "content-type": "text/plain",
  "server": "Golfe2"
}
```
**Response Body:**
```text

```

### #51 `[1_page_load]` `POST https://analytics.google.com/g/collect?v=2&tid=G-MZHZBTZTXP&gtm=45Pe6cg1v9226337649za200zd9226337649xf1&_p=1797592296356&gcd=13l3l3l3l1l1&npa=0&dma=0&_eu=AAAAAGQC&cid=864781460.1797592297&frm=0&pscdl=noapi&rcb=19&sr=1280x720&uaa=x86&uab=64&uafvl=Chromium%3B160.0.8195.19%7CHeadlessChrome%3B160.0.8195.19%7CNot)A%253BBrand%3B99.0.0.0&uam=&uamb=0&uap=Windows&uapv=19.0.0&uaw=0&ul=en-us&gaf=2&tag_exp=115938466~115938468~120213116~120385422~124896445~125040403~125040411&sid=1797592297&sct=1&seg=0&dl=https%3A%2F%2Ftataminiessay.com%2F%3Futm_source%3Dyouthinfluence%26utm_medium%3Dsource17&dt=Tata%20Building%20India%20Digital%20Mini%20Essays%20-%20Share%20your%20pledge%20for%20the%20country!&_s=2&tfd=6172`
- **Status:** `204 ` | **Protocol:** `h3` | **Server IP:** `216.239.32.181:443`
- **IP Flag:** `ipSent=True` | `ipValue=103.253.173.99` | `ipType=connection_public_egress_ip` — TCP/HTTPS connection layer (Nginx access log / REMOTE_ADDR)

**Request Headers:**
```json
{
  "sec-ch-ua-platform": "\"Windows\"",
  "Referer": "https://tataminiessay.com/",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/160.0.8195.19 Safari/537.36",
  "sec-ch-ua": "\"Chromium\";v=\"160\", \"HeadlessChrome\";v=\"160\", \"Not)A;Brand\";v=\"99\"",
  "Content-Type": "text/plain;charset=UTF-8",
  "sec-ch-ua-mobile": "?0"
}
```
**Request Body (`postData`):**
```text
en=utm_tracking&_ee=1&ep.event_category=marketing&ep.utm_source=youthinfluence&ep.utm_medium=source17&ep.utm_campaign=none&_et=12
en=utm_parameters_detected&_ee=1&ep.event_category=marketing&ep.utm_source=youthinfluence&ep.utm_medium=source17&ep.utm_campaign=building_india&_et=1
```
**Response Headers:**
```json
{
  "cache-control": "no-cache, no-store, must-revalidate",
  "pragma": "no-cache",
  "cross-origin-resource-policy": "cross-origin",
  "access-control-allow-credentials": "true",
  "content-security-policy-report-only": "script-src 'none'; form-action 'none'; frame-src 'none'; report-uri https://csp.withgoogle.com/csp/scaffolding/ascnsrsggc:212:0",
  "report-to": "{\"group\":\"ascnsrsggc:212:0\",\"max_age\":2592000,\"endpoints\":[{\"url\":\"https://csp.withgoogle.com/csp/report-to/scaffolding/ascnsrsggc:212:0\"}]}",
  "expires": "Fri, 01 Jan 1990 00:00:00 GMT",
  "access-control-allow-origin": "https://tataminiessay.com",
  "cross-origin-opener-policy-report-only": "same-origin; report-to=ascnsrsggc:212:0",
  "content-length": "0",
  "alt-svc": "h3=\":443\"; ma=2592000,h3-29=\":443\"; ma=2592000",
  "date": "Fri, 18 Dec 2026 11:11:43 GMT",
  "content-type": "text/plain",
  "server": "Golfe2"
}
```
**Response Body:**
```text

```

### #52 `[2_select_occupation_and_gender]` `POST https://analytics.google.com/g/collect?v=2&tid=G-2SCL74VGF3&gtm=45be6cg1v9200148103za20gzb9226337649zd9226337649xf1&_p=1797592296356&gcd=13l3l3l3l1l1&npa=0&dma=0&ecid=668567882&_eu=AAAIAGQC&cid=864781460.1797592297&frm=0&pscdl=noapi&rcb=7&sr=1280x720&uaa=x86&uab=64&uafvl=Chromium%3B160.0.8195.19%7CHeadlessChrome%3B160.0.8195.19%7CNot)A%253BBrand%3B99.0.0.0&uam=&uamb=0&uap=Windows&uapv=19.0.0&uaw=0&ul=en-us&gaf=2&tag_exp=115616985~115938466~115938469~120213116~120385422~124411064~125040403~125040411&sid=1797592297&sct=1&seg=0&dl=https%3A%2F%2Ftataminiessay.com%2F%3Futm_source%3Dyouthinfluence%26utm_medium%3Dsource17&dt=Tata%20Building%20India%20Digital%20Mini%20Essays%20-%20Share%20your%20pledge%20for%20the%20country!&_s=2&tfd=6433`
- **Status:** `204 ` | **Protocol:** `h3` | **Server IP:** `216.239.32.181:443`
- **IP Flag:** `ipSent=True` | `ipValue=103.253.173.99` | `ipType=connection_public_egress_ip` — TCP/HTTPS connection layer (Nginx access log / REMOTE_ADDR)

**Request Headers:**
```json
{
  "sec-ch-ua-platform": "\"Windows\"",
  "Referer": "https://tataminiessay.com/",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/160.0.8195.19 Safari/537.36",
  "sec-ch-ua": "\"Chromium\";v=\"160\", \"HeadlessChrome\";v=\"160\", \"Not)A;Brand\";v=\"99\"",
  "Content-Type": "text/plain;charset=UTF-8",
  "sec-ch-ua-mobile": "?0"
}
```
**Request Body (`postData`):**
```text
en=utm_tracking&_ee=1&ep.event_category=marketing&ep.utm_source=youthinfluence&ep.utm_medium=source17&ep.utm_campaign=none&_et=11
en=utm_parameters_detected&_ee=1&ep.event_category=marketing&ep.utm_source=youthinfluence&ep.utm_medium=source17&ep.utm_campaign=building_india&_et=2
```
**Response Headers:**
```json
{
  "cache-control": "no-cache, no-store, must-revalidate",
  "pragma": "no-cache",
  "cross-origin-resource-policy": "cross-origin",
  "access-control-allow-credentials": "true",
  "content-security-policy-report-only": "script-src 'none'; form-action 'none'; frame-src 'none'; report-uri https://csp.withgoogle.com/csp/scaffolding/ascnsrsggc:212:0",
  "report-to": "{\"group\":\"ascnsrsggc:212:0\",\"max_age\":2592000,\"endpoints\":[{\"url\":\"https://csp.withgoogle.com/csp/report-to/scaffolding/ascnsrsggc:212:0\"}]}",
  "expires": "Fri, 01 Jan 1990 00:00:00 GMT",
  "access-control-allow-origin": "https://tataminiessay.com",
  "cross-origin-opener-policy-report-only": "same-origin; report-to=ascnsrsggc:212:0",
  "content-length": "0",
  "alt-svc": "h3=\":443\"; ma=2592000,h3-29=\":443\"; ma=2592000",
  "date": "Fri, 18 Dec 2026 11:11:43 GMT",
  "content-type": "text/plain",
  "server": "Golfe2"
}
```
**Response Body:**
```text

```

### #53 `[2_select_occupation_and_gender]` `POST https://analytics.google.com/g/collect?v=2&tid=G-MZHZBTZTXP&gtm=45He6cg1v9264298531za208zd9264298531xf1&_p=1797592296356&gcd=13l3l3l3l1l1&npa=0&dma=0&_eu=AAAAAGQC&cid=864781460.1797592297&frm=0&pscdl=noapi&rcb=12&sr=1280x720&uaa=x86&uab=64&uafvl=Chromium%3B160.0.8195.19%7CHeadlessChrome%3B160.0.8195.19%7CNot)A%253BBrand%3B99.0.0.0&uam=&uamb=0&uap=Windows&uapv=19.0.0&uaw=0&ul=en-us&gaf=2&_s=1&tag_exp=115616985~115938466~115938469~120385422~121049589~124896446~125040403~125040411&sid=1797592297&sct=1&seg=1&dl=https%3A%2F%2Ftataminiessay.com%2F%3Futm_source%3Dyouthinfluence%26utm_medium%3Dsource17&dt=Tata%20Building%20India%20Digital%20Mini%20Essays%20-%20Share%20your%20pledge%20for%20the%20country!&en=page_view&tfd=6634`
- **Status:** `204 ` | **Protocol:** `h3` | **Server IP:** `216.239.32.181:443`
- **IP Flag:** `ipSent=True` | `ipValue=103.253.173.99` | `ipType=connection_public_egress_ip` — TCP/HTTPS connection layer (Nginx access log / REMOTE_ADDR)

**Request Headers:**
```json
{
  "sec-ch-ua-platform": "\"Windows\"",
  "Referer": "https://tataminiessay.com/",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/160.0.8195.19 Safari/537.36",
  "sec-ch-ua": "\"Chromium\";v=\"160\", \"HeadlessChrome\";v=\"160\", \"Not)A;Brand\";v=\"99\"",
  "sec-ch-ua-mobile": "?0"
}
```
**Response Headers:**
```json
{
  "cache-control": "no-cache, no-store, must-revalidate",
  "pragma": "no-cache",
  "cross-origin-resource-policy": "cross-origin",
  "access-control-allow-credentials": "true",
  "content-security-policy-report-only": "script-src 'none'; form-action 'none'; frame-src 'none'; report-uri https://csp.withgoogle.com/csp/scaffolding/ascnsrsggc:212:0",
  "report-to": "{\"group\":\"ascnsrsggc:212:0\",\"max_age\":2592000,\"endpoints\":[{\"url\":\"https://csp.withgoogle.com/csp/report-to/scaffolding/ascnsrsggc:212:0\"}]}",
  "expires": "Fri, 01 Jan 1990 00:00:00 GMT",
  "access-control-allow-origin": "https://tataminiessay.com",
  "cross-origin-opener-policy-report-only": "same-origin; report-to=ascnsrsggc:212:0",
  "content-length": "0",
  "alt-svc": "h3=\":443\"; ma=2592000,h3-29=\":443\"; ma=2592000",
  "date": "Fri, 18 Dec 2026 11:11:43 GMT",
  "content-type": "text/plain",
  "server": "Golfe2"
}
```
**Response Body:**
```text

```

### #55 `[3_upload_photo]` `POST https://analytics.google.com/g/collect?v=2&tid=G-MZHZBTZTXP&gtm=45Pe6cg1v9226337649za200zd9226337649xf1&_p=1797592296356&gcd=13l3l3l3l1l1&npa=0&dma=0&_eu=AEEAAGQC&ae=a&cid=864781460.1797592297&frm=0&pscdl=noapi&rcb=19&sr=1280x720&uaa=x86&uab=64&uafvl=Chromium%3B160.0.8195.19%7CHeadlessChrome%3B160.0.8195.19%7CNot)A%253BBrand%3B99.0.0.0&uam=&uamb=0&uap=Windows&uapv=19.0.0&uaw=0&ul=en-us&gaf=2&_s=3&tag_exp=115938466~115938468~120213116~120385422~124896445~125040403~125040411&sid=1797592297&sct=1&seg=1&dl=https%3A%2F%2Ftataminiessay.com%2F%3Futm_source%3Dyouthinfluence%26utm_medium%3Dsource17&dt=Tata%20Building%20India%20Digital%20Mini%20Essays%20-%20Share%20your%20pledge%20for%20the%20country!&en=form_start&ep.form_id=mainForm&ep.form_destination=https%3A%2F%2Ftataminiessay.com%2F%3Futm_source%3Dyouthinfluence%26utm_medium%3Dsource17&epn.form_length=16&ep.first_field_id=occupation&ep.first_field_name=occupation&epn.first_field_position=1&_et=5238&tfd=8144`
- **Status:** `204 ` | **Protocol:** `h3` | **Server IP:** `216.239.32.181:443`
- **IP Flag:** `ipSent=True` | `ipValue=103.253.173.99` | `ipType=connection_public_egress_ip` — TCP/HTTPS connection layer (Nginx access log / REMOTE_ADDR)

**Request Headers:**
```json
{
  "sec-ch-ua-platform": "\"Windows\"",
  "Referer": "https://tataminiessay.com/",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/160.0.8195.19 Safari/537.36",
  "sec-ch-ua": "\"Chromium\";v=\"160\", \"HeadlessChrome\";v=\"160\", \"Not)A;Brand\";v=\"99\"",
  "sec-ch-ua-mobile": "?0"
}
```
**Response Headers:**
```json
{
  "cache-control": "no-cache, no-store, must-revalidate",
  "pragma": "no-cache",
  "cross-origin-resource-policy": "cross-origin",
  "access-control-allow-credentials": "true",
  "content-security-policy-report-only": "script-src 'none'; form-action 'none'; frame-src 'none'; report-uri https://csp.withgoogle.com/csp/scaffolding/ascnsrsggc:212:0",
  "report-to": "{\"group\":\"ascnsrsggc:212:0\",\"max_age\":2592000,\"endpoints\":[{\"url\":\"https://csp.withgoogle.com/csp/report-to/scaffolding/ascnsrsggc:212:0\"}]}",
  "expires": "Fri, 01 Jan 1990 00:00:00 GMT",
  "access-control-allow-origin": "https://tataminiessay.com",
  "cross-origin-opener-policy-report-only": "same-origin; report-to=ascnsrsggc:212:0",
  "content-length": "0",
  "alt-svc": "h3=\":443\"; ma=2592000,h3-29=\":443\"; ma=2592000",
  "date": "Fri, 18 Dec 2026 11:11:44 GMT",
  "content-type": "text/plain",
  "server": "Golfe2"
}
```
**Response Body:**
```text

```

### #56 `[3_upload_photo]` `POST https://analytics.google.com/g/collect?v=2&tid=G-2SCL74VGF3&gtm=45be6cg1v9200148103za20gzb9226337649zd9226337649xf1&_p=1797592296356&gcd=13l3l3l3l1l1&npa=0&dma=0&ecid=668567882&_eu=AEEIAGQC&ae=a&cid=864781460.1797592297&frm=0&pscdl=noapi&rcb=7&sr=1280x720&uaa=x86&uab=64&uafvl=Chromium%3B160.0.8195.19%7CHeadlessChrome%3B160.0.8195.19%7CNot)A%253BBrand%3B99.0.0.0&uam=&uamb=0&uap=Windows&uapv=19.0.0&uaw=0&ul=en-us&gaf=2&_s=3&tag_exp=115616985~115938466~115938469~120213116~120385422~124411064~125040403~125040411&sid=1797592297&sct=1&seg=0&dl=https%3A%2F%2Ftataminiessay.com%2F%3Futm_source%3Dyouthinfluence%26utm_medium%3Dsource17&dt=Tata%20Building%20India%20Digital%20Mini%20Essays%20-%20Share%20your%20pledge%20for%20the%20country!&en=form_start&ep.form_id=mainForm&ep.form_destination=https%3A%2F%2Ftataminiessay.com%2F%3Futm_source%3Dyouthinfluence%26utm_medium%3Dsource17&epn.form_length=16&ep.first_field_id=occupation&ep.first_field_name=occupation&epn.first_field_position=1&_et=4546&tfd=8153`
- **Status:** `204 ` | **Protocol:** `h3` | **Server IP:** `216.239.32.181:443`
- **IP Flag:** `ipSent=True` | `ipValue=103.253.173.99` | `ipType=connection_public_egress_ip` — TCP/HTTPS connection layer (Nginx access log / REMOTE_ADDR)

**Request Headers:**
```json
{
  "sec-ch-ua-platform": "\"Windows\"",
  "Referer": "https://tataminiessay.com/",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/160.0.8195.19 Safari/537.36",
  "sec-ch-ua": "\"Chromium\";v=\"160\", \"HeadlessChrome\";v=\"160\", \"Not)A;Brand\";v=\"99\"",
  "sec-ch-ua-mobile": "?0"
}
```
**Response Headers:**
```json
{
  "cache-control": "no-cache, no-store, must-revalidate",
  "pragma": "no-cache",
  "cross-origin-resource-policy": "cross-origin",
  "access-control-allow-credentials": "true",
  "content-security-policy-report-only": "script-src 'none'; form-action 'none'; frame-src 'none'; report-uri https://csp.withgoogle.com/csp/scaffolding/ascnsrsggc:212:0",
  "report-to": "{\"group\":\"ascnsrsggc:212:0\",\"max_age\":2592000,\"endpoints\":[{\"url\":\"https://csp.withgoogle.com/csp/report-to/scaffolding/ascnsrsggc:212:0\"}]}",
  "expires": "Fri, 01 Jan 1990 00:00:00 GMT",
  "access-control-allow-origin": "https://tataminiessay.com",
  "cross-origin-opener-policy-report-only": "same-origin; report-to=ascnsrsggc:212:0",
  "content-length": "0",
  "alt-svc": "h3=\":443\"; ma=2592000,h3-29=\":443\"; ma=2592000",
  "date": "Fri, 18 Dec 2026 11:11:44 GMT",
  "content-type": "text/plain",
  "server": "Golfe2"
}
```
**Response Body:**
```text

```

### #57 `[3_upload_photo]` `POST https://tataminiessay.com/api/entry.php?action=submit`
- **Status:** `201 Created` | **Protocol:** `http/1.1` | **Server IP:** `139.59.14.165:443`
- **IP Flag:** `ipSent=True` | `ipValue=103.253.173.99` | `ipType=connection_public_egress_ip` — TCP/HTTPS connection layer (server sees REMOTE_ADDR; not in JS payload/headers)

**Request Headers:**
```json
{
  "sec-ch-ua-platform": "\"Windows\"",
  "x-entry-token": "1797592297:5df48050ed069c4e3542c0be:ee6f7de81f5296e5.52708fd33c8078d8daf06ba99e7f8c41",
  "Referer": "https://tataminiessay.com/?utm_source=youthinfluence&utm_medium=source17",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/160.0.8195.19 Safari/537.36",
  "sec-ch-ua": "\"Chromium\";v=\"160\", \"HeadlessChrome\";v=\"160\", \"Not)A;Brand\";v=\"99\"",
  "Content-Type": "multipart/form-data; boundary=----WebKitFormBoundaryR2SBPtqlmxMowvx6",
  "sec-ch-ua-mobile": "?0"
}
```
**Request Body (`postData`):**
```text
------WebKitFormBoundaryR2SBPtqlmxMowvx6
Content-Disposition: form-data; name="photo"; filename="test_photo.png"
Content-Type: image/png


------WebKitFormBoundaryR2SBPtqlmxMowvx6
Content-Disposition: form-data; name="occupation"

Doctor
------WebKitFormBoundaryR2SBPtqlmxMowvx6
Content-Disposition: form-data; name="gender"

male
------WebKitFormBoundaryR2SBPtqlmxMowvx6
Content-Disposition: form-data; name="pledge"

Image generation - pledge pending
------WebKitFormBoundaryR2SBPtqlmxMowvx6
Content-Disposition: form-data; name="utm_source"

youthinfluence
------WebKitFormBoundaryR2SBPtqlmxMowvx6
Content-Disposition: form-data; name="utm_medium"

source17
------WebKitFormBoundaryR2SBPtqlmxMowvx6
Content-Disposition: form-data; name="utm_campaign"

building_india
------WebKitFormBoundaryR2SBPtqlmxMowvx6
Content-Disposition: form-data; name="utm_term"


------WebKitFormBoundaryR2SBPtqlmxMowvx6
Content-Disposition: form-data; name="utm_content"


------WebKitFormBoundaryR2SBPtqlmxMowvx6
Content-Disposition: form-data; name="sub_utm"


------WebKitFormBoundaryR2SBPtqlmxMowvx6--

```
**Response Headers:**
```json
{
  "Transfer-Encoding": "chunked",
  "Connection": "keep-alive",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Origin": "*",
  "Date": "Fri, 18 Dec 2026 11:11:59 GMT",
  "Content-Type": "application/json",
  "Server": "nginx/1.24.0 (Ubuntu)",
  "Access-Control-Allow-Headers": "Content-Type, Authorization"
}
```
**Response Body:**
```text
{"success":true,"message":"Entry created for AI generation","data":{"entry_id":"7982099","submission_type":"image_generation","photo_uploaded":true,"face_swap_queued":false,"status":"incomplete"}}
```

### #59 `[3_upload_photo]` `POST https://analytics.google.com/g/collect?v=2&tid=G-MZHZBTZTXP&gtm=45Pe6cg1v9226337649za200zd9226337649xf1&_p=1797592296356&gcd=13l3l3l3l1l1&npa=0&dma=0&_eu=AAAAAGQC&cid=864781460.1797592297&frm=0&pscdl=noapi&rcb=19&sr=1280x720&uaa=x86&uab=64&uafvl=Chromium%3B160.0.8195.19%7CHeadlessChrome%3B160.0.8195.19%7CNot)A%253BBrand%3B99.0.0.0&uam=&uamb=0&uap=Windows&uapv=19.0.0&uaw=0&ul=en-us&gaf=2&_s=4&tag_exp=115938466~115938468~120213116~120385422~124896445~125040403~125040411&sid=1797592297&sct=1&seg=1&dl=https%3A%2F%2Ftataminiessay.com%2F%3Futm_source%3Dyouthinfluence%26utm_medium%3Dsource17&dt=Tata%20Building%20India%20Digital%20Mini%20Essays%20-%20Share%20your%20pledge%20for%20the%20country!&en=utm_parameters_detected&_ee=1&ep.event_category=marketing&ep.utm_source=youthinfluence&ep.utm_medium=source17&ep.utm_campaign=building_india&_et=1710&tfd=13145`
- **Status:** `204 ` | **Protocol:** `h3` | **Server IP:** `216.239.32.181:443`
- **IP Flag:** `ipSent=True` | `ipValue=103.253.173.99` | `ipType=connection_public_egress_ip` — TCP/HTTPS connection layer (Nginx access log / REMOTE_ADDR)

**Request Headers:**
```json
{
  "sec-ch-ua-platform": "\"Windows\"",
  "Referer": "https://tataminiessay.com/",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/160.0.8195.19 Safari/537.36",
  "sec-ch-ua": "\"Chromium\";v=\"160\", \"HeadlessChrome\";v=\"160\", \"Not)A;Brand\";v=\"99\"",
  "sec-ch-ua-mobile": "?0"
}
```
**Response Headers:**
```json
{
  "cache-control": "no-cache, no-store, must-revalidate",
  "pragma": "no-cache",
  "cross-origin-resource-policy": "cross-origin",
  "access-control-allow-credentials": "true",
  "content-security-policy-report-only": "script-src 'none'; form-action 'none'; frame-src 'none'; report-uri https://csp.withgoogle.com/csp/scaffolding/ascnsrsggc:212:0",
  "report-to": "{\"group\":\"ascnsrsggc:212:0\",\"max_age\":2592000,\"endpoints\":[{\"url\":\"https://csp.withgoogle.com/csp/report-to/scaffolding/ascnsrsggc:212:0\"}]}",
  "expires": "Fri, 01 Jan 1990 00:00:00 GMT",
  "access-control-allow-origin": "https://tataminiessay.com",
  "cross-origin-opener-policy-report-only": "same-origin; report-to=ascnsrsggc:212:0",
  "content-length": "0",
  "alt-svc": "h3=\":443\"; ma=2592000,h3-29=\":443\"; ma=2592000",
  "date": "Fri, 18 Dec 2026 11:11:49 GMT",
  "content-type": "text/plain",
  "server": "Golfe2"
}
```
**Response Body:**
```text

```

### #60 `[3_upload_photo]` `POST https://analytics.google.com/g/collect?v=2&tid=G-2SCL74VGF3&gtm=45be6cg1v9200148103za20gzb9226337649zd9226337649xf1&_p=1797592296356&gcd=13l3l3l3l1l1&npa=0&dma=0&ecid=668567882&_eu=AAAIAGQC&cid=864781460.1797592297&frm=0&pscdl=noapi&rcb=7&sr=1280x720&uaa=x86&uab=64&uafvl=Chromium%3B160.0.8195.19%7CHeadlessChrome%3B160.0.8195.19%7CNot)A%253BBrand%3B99.0.0.0&uam=&uamb=0&uap=Windows&uapv=19.0.0&uaw=0&ul=en-us&gaf=2&_s=4&tag_exp=115616985~115938466~115938469~120213116~120385422~124411064~125040403~125040411&sid=1797592297&sct=1&seg=0&dl=https%3A%2F%2Ftataminiessay.com%2F%3Futm_source%3Dyouthinfluence%26utm_medium%3Dsource17&dt=Tata%20Building%20India%20Digital%20Mini%20Essays%20-%20Share%20your%20pledge%20for%20the%20country!&en=utm_parameters_detected&_ee=1&ep.event_category=marketing&ep.utm_source=youthinfluence&ep.utm_medium=source17&ep.utm_campaign=building_india&_et=1714&tfd=13160`
- **Status:** `204 ` | **Protocol:** `h3` | **Server IP:** `216.239.32.181:443`
- **IP Flag:** `ipSent=True` | `ipValue=103.253.173.99` | `ipType=connection_public_egress_ip` — TCP/HTTPS connection layer (Nginx access log / REMOTE_ADDR)

**Request Headers:**
```json
{
  "sec-ch-ua-platform": "\"Windows\"",
  "Referer": "https://tataminiessay.com/",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/160.0.8195.19 Safari/537.36",
  "sec-ch-ua": "\"Chromium\";v=\"160\", \"HeadlessChrome\";v=\"160\", \"Not)A;Brand\";v=\"99\"",
  "sec-ch-ua-mobile": "?0"
}
```
**Response Headers:**
```json
{
  "cache-control": "no-cache, no-store, must-revalidate",
  "pragma": "no-cache",
  "cross-origin-resource-policy": "cross-origin",
  "access-control-allow-credentials": "true",
  "content-security-policy-report-only": "script-src 'none'; form-action 'none'; frame-src 'none'; report-uri https://csp.withgoogle.com/csp/scaffolding/ascnsrsggc:212:0",
  "report-to": "{\"group\":\"ascnsrsggc:212:0\",\"max_age\":2592000,\"endpoints\":[{\"url\":\"https://csp.withgoogle.com/csp/report-to/scaffolding/ascnsrsggc:212:0\"}]}",
  "expires": "Fri, 01 Jan 1990 00:00:00 GMT",
  "access-control-allow-origin": "https://tataminiessay.com",
  "cross-origin-opener-policy-report-only": "same-origin; report-to=ascnsrsggc:212:0",
  "content-length": "0",
  "alt-svc": "h3=\":443\"; ma=2592000,h3-29=\":443\"; ma=2592000",
  "date": "Fri, 18 Dec 2026 11:11:50 GMT",
  "content-type": "text/plain",
  "server": "Golfe2"
}
```
**Response Body:**
```text

```

### #61 `[5_submit_click]` `POST https://tataminiessay.com/api/entry.php?action=submit`
- **Status:** `200 OK` | **Protocol:** `http/1.1` | **Server IP:** `139.59.14.165:443`
- **IP Flag:** `ipSent=True` | `ipValue=103.253.173.99` | `ipType=connection_public_egress_ip` — TCP/HTTPS connection layer (server sees REMOTE_ADDR; not in JS payload/headers)

**Request Headers:**
```json
{
  "sec-ch-ua-platform": "\"Windows\"",
  "x-entry-token": "1797592297:5df48050ed069c4e3542c0be:ee6f7de81f5296e5.52708fd33c8078d8daf06ba99e7f8c41",
  "Referer": "https://tataminiessay.com/?utm_source=youthinfluence&utm_medium=source17",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/160.0.8195.19 Safari/537.36",
  "sec-ch-ua": "\"Chromium\";v=\"160\", \"HeadlessChrome\";v=\"160\", \"Not)A;Brand\";v=\"99\"",
  "Content-Type": "multipart/form-data; boundary=----WebKitFormBoundarysheKtJhjMJn9uu5m",
  "sec-ch-ua-mobile": "?0"
}
```
**Request Body (`postData`):**
```text
------WebKitFormBoundarysheKtJhjMJn9uu5m
Content-Disposition: form-data; name="pledge"

I pledge to contribute to a healthier India.
------WebKitFormBoundarysheKtJhjMJn9uu5m
Content-Disposition: form-data; name="phone"

9006818211
------WebKitFormBoundarysheKtJhjMJn9uu5m
Content-Disposition: form-data; name="entry_id"

7982099
------WebKitFormBoundarysheKtJhjMJn9uu5m
Content-Disposition: form-data; name="update_existing"

1
------WebKitFormBoundarysheKtJhjMJn9uu5m
Content-Disposition: form-data; name="utm_source"

youthinfluence
------WebKitFormBoundarysheKtJhjMJn9uu5m
Content-Disposition: form-data; name="utm_medium"

source17
------WebKitFormBoundarysheKtJhjMJn9uu5m
Content-Disposition: form-data; name="utm_campaign"

building_india
------WebKitFormBoundarysheKtJhjMJn9uu5m
Content-Disposition: form-data; name="utm_term"


------WebKitFormBoundarysheKtJhjMJn9uu5m
Content-Disposition: form-data; name="utm_content"


------WebKitFormBoundarysheKtJhjMJn9uu5m
Content-Disposition: form-data; name="sub_utm"


------WebKitFormBoundarysheKtJhjMJn9uu5m
Content-Disposition: form-data; name="referrer"


------WebKitFormBoundarysheKtJhjMJn9uu5m
Content-Disposition: form-data; name="user_agent"

Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/160.0.8195.19 Safari/537.36
------WebKitFormBoundarysheKtJhjMJn9uu5m
Content-Disposition: form-data; name="timestamp"

2026-12-18T11:12:01.586Z
------WebKitFormBoundarysheKtJhjMJn9uu5m--

```
**Response Headers:**
```json
{
  "Transfer-Encoding": "chunked",
  "Connection": "keep-alive",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Origin": "*",
  "Date": "Fri, 18 Dec 2026 11:12:02 GMT",
  "Content-Type": "application/json",
  "Server": "nginx/1.24.0 (Ubuntu)",
  "Access-Control-Allow-Headers": "Content-Type, Authorization"
}
```
**Response Body:**
```text
{"success":true,"message":"Entry updated successfully","data":{"entry_id":"7982099","status":"complete"}}
```

### #62 `[5_submit_click]` `POST https://www.google.com/measurement/conversion?random=1797592321691&cv=11&tid=G-MZHZBTZTXP&fst=1797592321691&fmt=8&en=pledge_submitted&gtm=45Pe6cg1v9226337649za200zd9226337649xecxf1&gcd=13l3l3l3l1l1&dma=0&tag_exp=115938466~115938468~118131808~119318177~120213116~120385422~123322203~124896445~125040403~125040411&u_w=1280&u_h=720&url=https%3A%2F%2Ftataminiessay.com%2F%3Futm_source%3Dyouthinfluence%26utm_medium%3Dsource17&gacid=864781460.1797592297&hn=www.googleadservices.com&frm=0&tiba=Tata%20Building%20India%20Digital%20Mini%20Essays%20-%20Share%20your%20pledge%20for%20the%20country!&npa=0&pscdl=noapi&auid=519436179.1797592322&gtm_ee=1&uaa=x86&uab=64&uafvl=Chromium%3B160.0.8195.19%7CHeadlessChrome%3B160.0.8195.19%7CNot)A%253BBrand%3B99.0.0.0&uamb=0&uam=&uap=Windows&uapv=19.0.0&uaw=0&rcb=19`
- **Status:** `None ` | **Protocol:** `None` | **Server IP:** `None:None`
- **IP Flag:** `ipSent=True` | `ipValue=103.253.173.99` | `ipType=connection_public_egress_ip` — TCP/HTTPS connection layer (Nginx access log / REMOTE_ADDR)

**Request Headers:**
```json
{
  "sec-ch-ua-platform": "\"Windows\"",
  "Referer": "https://tataminiessay.com/",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/160.0.8195.19 Safari/537.36",
  "sec-ch-ua": "\"Chromium\";v=\"160\", \"HeadlessChrome\";v=\"160\", \"Not)A;Brand\";v=\"99\"",
  "sec-ch-ua-mobile": "?0"
}
```
**Response Headers:**
```json
{}
```

### #63 `[5_submit_click]` `POST https://analytics.google.com/g/collect?v=2&tid=G-MZHZBTZTXP&gtm=45Pe6cg1v9226337649za200zd9226337649xf1&_p=1797592296356&gcd=13l3l3l3l1l1&npa=0&dma=0&_eu=AAAAAGQC&cid=864781460.1797592297&frm=0&pscdl=noapi&rcb=19&sr=1280x720&uaa=x86&uab=64&uafvl=Chromium%3B160.0.8195.19%7CHeadlessChrome%3B160.0.8195.19%7CNot)A%253BBrand%3B99.0.0.0&uam=&uamb=0&uap=Windows&uapv=19.0.0&uaw=0&ul=en-us&gaf=2&tag_exp=115938466~115938468~120213116~120385422~124896445~125040403~125040411&sid=1797592297&sct=1&seg=1&dl=https%3A%2F%2Ftataminiessay.com%2F%3Futm_source%3Dyouthinfluence%26utm_medium%3Dsource17&dt=Tata%20Building%20India%20Digital%20Mini%20Essays%20-%20Share%20your%20pledge%20for%20the%20country!&_s=5&tfd=25822`
- **Status:** `204 ` | **Protocol:** `h3` | **Server IP:** `216.239.32.181:443`
- **IP Flag:** `ipSent=True` | `ipValue=103.253.173.99` | `ipType=connection_public_egress_ip` — TCP/HTTPS connection layer (Nginx access log / REMOTE_ADDR)

**Request Headers:**
```json
{
  "sec-ch-ua-platform": "\"Windows\"",
  "Referer": "https://tataminiessay.com/",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/160.0.8195.19 Safari/537.36",
  "sec-ch-ua": "\"Chromium\";v=\"160\", \"HeadlessChrome\";v=\"160\", \"Not)A;Brand\";v=\"99\"",
  "Content-Type": "text/plain;charset=UTF-8",
  "sec-ch-ua-mobile": "?0"
}
```
**Request Body (`postData`):**
```text
en=form_field_interaction&_ee=1&ep.event_category=engagement&ep.event_label=pledge_text&ep.form_name=pledge_submission&_et=15828
en=form_start&_ee=1&ep.event_category=engagement&ep.event_label=pledge_form&ep.form_name=pledge_submission&_et=10
en=scroll&_ee=1&ep.event_category=engagement&ep.event_label=25%25&ep.scroll_depth=25&_et=10
en=form_field_interaction&_ee=1&ep.event_category=engagement&ep.event_label=phone_number&ep.form_name=pledge_submission&_et=19
en=form_field_interaction&_ee=1&ep.event_category=engagement&ep.event_label=terms_checkbox&ep.form_name=pledge_submission&_et=26
en=form_validation_attempt&_ee=1&ep.event_category=form_interaction&ep.event_label=validation_start&ep.has_pledge=true&ep.has_phone=true&ep.terms_accepted=true&_et=1580
en=form_validation_success&_ee=1&ep.event_category=form_interaction&ep.event_label=validation_passed&epn.pledge_length=44&ep.phone_provided=true&_et=9
en=form_submission_start&_ee=1&ep.event_category=conversion&ep.event_label=submission_initiated&_et=6
en=utm_parameters_detected&_ee=1&ep.event_category=marketing&ep.utm_source=youthinfluence&ep.utm_medium=source17&ep.utm_campaign=building_india&_et=6
en=conversion&_ee=1&ep.event_category=conversion&ep.event_label=pledge_submitted&epn.value=1&epn.pledge_length=44&ep.utm_source=youthinfluence&ep.utm_medium=source17&ep.utm_campaign=building_india&_et=85&cu=INR
en=generate_lead&_ee=1&ep.event_category=conversion&ep.event_label=pledge_lead_generated&epn.value=1&ep.lead_type=pledge_submission&_et=9
```
**Response Headers:**
```json
{
  "cache-control": "no-cache, no-store, must-revalidate",
  "pragma": "no-cache",
  "cross-origin-resource-policy": "cross-origin",
  "access-control-allow-credentials": "true",
  "content-security-policy-report-only": "script-src 'none'; form-action 'none'; frame-src 'none'; report-uri https://csp.withgoogle.com/csp/scaffolding/ascnsrsggc:212:0",
  "report-to": "{\"group\":\"ascnsrsggc:212:0\",\"max_age\":2592000,\"endpoints\":[{\"url\":\"https://csp.withgoogle.com/csp/report-to/scaffolding/ascnsrsggc:212:0\"}]}",
  "expires": "Fri, 01 Jan 1990 00:00:00 GMT",
  "access-control-allow-origin": "https://tataminiessay.com",
  "cross-origin-opener-policy-report-only": "same-origin; report-to=ascnsrsggc:212:0",
  "content-length": "0",
  "alt-svc": "h3=\":443\"; ma=2592000,h3-29=\":443\"; ma=2592000",
  "date": "Fri, 18 Dec 2026 11:12:02 GMT",
  "content-type": "text/plain",
  "server": "Golfe2"
}
```
**Response Body:**
```text

```

### #64 `[5_submit_click]` `POST https://analytics.google.com/g/collect?v=2&tid=G-MZHZBTZTXP&gtm=45Pe6cg1v9226337649za200zd9226337649xf1&_p=1797592296356&gcd=13l3l3l3l1l1&npa=0&dma=0&_eu=AAAAAGQC&_prs=ok&cid=864781460.1797592297&frm=0&pscdl=noapi&rcb=19&sr=1280x720&uaa=x86&uab=64&uafvl=Chromium%3B160.0.8195.19%7CHeadlessChrome%3B160.0.8195.19%7CNot)A%253BBrand%3B99.0.0.0&uam=&uamb=0&uap=Windows&uapv=19.0.0&uaw=0&ul=en-us&gaf=2&_s=6&tag_exp=115938466~115938468~118131808~119318177~120213116~120385422~123322203~124896445~125040403~125040411&sid=1797592297&sct=1&seg=1&dl=https%3A%2F%2Ftataminiessay.com%2F%3Futm_source%3Dyouthinfluence%26utm_medium%3Dsource17&dt=Tata%20Building%20India%20Digital%20Mini%20Essays%20-%20Share%20your%20pledge%20for%20the%20country!&en=pledge_submitted&_c=1&_ee=1&ep.event_category=engagement&ep.event_label=form_completion&epn.pledge_character_count=44&ep.submission_method=web_form&_et=8&tfd=25823`
- **Status:** `204 ` | **Protocol:** `h3` | **Server IP:** `216.239.32.181:443`
- **IP Flag:** `ipSent=True` | `ipValue=103.253.173.99` | `ipType=connection_public_egress_ip` — TCP/HTTPS connection layer (Nginx access log / REMOTE_ADDR)

**Request Headers:**
```json
{
  "sec-ch-ua-platform": "\"Windows\"",
  "Referer": "https://tataminiessay.com/",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/160.0.8195.19 Safari/537.36",
  "sec-ch-ua": "\"Chromium\";v=\"160\", \"HeadlessChrome\";v=\"160\", \"Not)A;Brand\";v=\"99\"",
  "sec-ch-ua-mobile": "?0"
}
```
**Response Headers:**
```json
{
  "cache-control": "no-cache, no-store, must-revalidate",
  "pragma": "no-cache",
  "cross-origin-resource-policy": "cross-origin",
  "access-control-allow-credentials": "true",
  "content-security-policy-report-only": "script-src 'none'; form-action 'none'; frame-src 'none'; report-uri https://csp.withgoogle.com/csp/scaffolding/ascnsrsggc:212:0",
  "report-to": "{\"group\":\"ascnsrsggc:212:0\",\"max_age\":2592000,\"endpoints\":[{\"url\":\"https://csp.withgoogle.com/csp/report-to/scaffolding/ascnsrsggc:212:0\"}]}",
  "expires": "Fri, 01 Jan 1990 00:00:00 GMT",
  "access-control-allow-origin": "https://tataminiessay.com",
  "cross-origin-opener-policy-report-only": "same-origin; report-to=ascnsrsggc:212:0",
  "content-length": "0",
  "alt-svc": "h3=\":443\"; ma=2592000,h3-29=\":443\"; ma=2592000",
  "date": "Fri, 18 Dec 2026 11:12:02 GMT",
  "content-type": "text/plain",
  "server": "Golfe2"
}
```
**Response Body:**
```text

```

## 4. Cookies Captured After Submission

```json
[
  {
    "name": "_ga",
    "value": "GA1.1.864781460.1797592297",
    "domain": ".tataminiessay.com",
    "path": "/",
    "expires": 1832152297.760456,
    "httpOnly": false,
    "secure": false,
    "sameSite": "Lax"
  },
  {
    "name": "_fbp",
    "value": "fb.1.1797592297906.322844397380881092",
    "domain": ".tataminiessay.com",
    "path": "/",
    "expires": 1805368321,
    "httpOnly": false,
    "secure": false,
    "sameSite": "Lax"
  },
  {
    "name": "__eConsent",
    "value": "1",
    "domain": ".eskimi.com",
    "path": "/",
    "expires": 1800184298.270224,
    "httpOnly": false,
    "secure": true,
    "sameSite": "None"
  },
  {
    "name": "__eDId",
    "value": "21e0867a-7d03-4799-b6d7-97dc75e03a35",
    "domain": ".eskimi.com",
    "path": "/",
    "expires": 1800184321.922686,
    "httpOnly": false,
    "secure": true,
    "sameSite": "None"
  },
  {
    "name": "__eP",
    "value": "1",
    "domain": ".eskimi.com",
    "path": "/",
    "expires": 1798801898.27034,
    "httpOnly": false,
    "secure": true,
    "sameSite": "None"
  },
  {
    "name": "i",
    "value": "827c8f25-2df3-41db-921d-bccae56fd847|1797592299",
    "domain": ".openx.net",
    "path": "/",
    "expires": 1829128298.441215,
    "httpOnly": false,
    "secure": true,
    "sameSite": "None"
  },
  {
    "name": "test_cookie",
    "value": "CheckForPermission",
    "domain": ".doubleclick.net",
    "path": "/",
    "expires": 1797593198.443464,
    "httpOnly": true,
    "secure": true,
    "sameSite": "None"
  },
  {
    "name": "CMID",
    "value": "ayUU624sB8sABABlIMnQcQAA",
    "domain": ".casalemedia.com",
    "path": "/",
    "expires": 1829128298.766518,
    "httpOnly": false,
    "secure": true,
    "sameSite": "None"
  },
  {
    "name": "CMPS",
    "value": "5927",
    "domain": ".casalemedia.com",
    "path": "/",
    "expires": 1805368298.538297,
    "httpOnly": false,
    "secure": true,
    "sameSite": "None"
  },
  {
    "name": "CMPRO",
    "value": "5927",
    "domain": ".casalemedia.com",
    "path": "/",
    "expires": 1805368298.766608,
    "httpOnly": false,
    "secure": true,
    "sameSite": "None"
  },
  {
    "name": "pid",
    "value": "3195842237693099969",
    "domain": ".smartadserver.com",
    "path": "/",
    "expires": 1805368298.567607,
    "httpOnly": false,
    "secure": true,
    "sameSite": "None"
  },
  {
    "name": "TestIfCookieP",
    "value": "ok",
    "domain": ".smartadserver.com",
    "path": "/",
    "expires": 1831806698.567722,
    "httpOnly": false,
    "secure": true,
    "sameSite": "None"
  },
  {
    "name": "csync",
    "value": "156:21e0867a-7d03-4799-b6d7-97dc75e03a35",
    "domain": ".smartadserver.com",
    "path": "/",
    "expires": 1800184298.567772,
    "httpOnly": false,
    "secure": true,
    "sameSite": "None"
  },
  {
    "name": "viewer_token",
    "value": "9b49509c-590c-4bc3-8513-178498ceb89a",
    "domain": ".csync.loopme.me",
    "path": "/",
    "expires": 1805368298.829543,
    "httpOnly": true,
    "secure": true,
    "sameSite": "None"
  },
  {
    "name": "audit_p",
    "value": "1|+0B50CQNC6AXtH3iLTv5BWvHjW1lxUOA+QH13O7BUkBLADX4dCnpRVo+xETBk4nY2Fb/nb0Q6J0wHTRO1/p4iIe7twcCuEuBHvJwuuKL1hzToyHj6dKnMReUM3bhtYMsn1YNso6mt+4pMMkRj2F9vh0zO+WIhhA0+D3jJrezRXlONuzF3FNDloRLWU/IEFNTQNfVMtfKwhwjG8qSyECT77Ne5MbTD10dAp5URmQMX+8=",
    "domain": ".rubiconproject.com",
    "path": "/",
    "expires": 1829128299.534849,
    "httpOnly": false,
    "secure": true,
    "sameSite": "None",
    "partitionKey": "https://tataminiessay.com",
    "_crHasCrossSiteAncestor": true
  },
  {
    "name": "khaos",
    "value": "MXSW1JZ8-1V-2TN5",
    "domain": ".rubiconproject.com",
    "path": "/",
    "expires": 1829128299.535337,
    "httpOnly": false,
    "secure": true,
    "sameSite": "None"
  },
  {
    "name": "khaos_p",
    "value": "MXSW1JZ8-1V-2TN5",
    "domain": ".rubiconproject.com",
    "path": "/",
    "expires": 1829128299.535829,
    "httpOnly": false,
    "secure": true,
    "sameSite": "None",
    "partitionKey": "https://tataminiessay.com",
    "_crHasCrossSiteAncestor": true
  },
  {
    "name": "audit",
    "value": "1|+0B50CQNC6AXtH3iLTv5BWvHjW1lxUOA+QH13O7BUkBLADX4dCnpRVo+xETBk4nY2Fb/nb0Q6J0wHTRO1/p4iIe7twcCuEuBHvJwuuKL1hzToyHj6dKnMReUM3bhtYMsn1YNso6mt+4pMMkRj2F9vh0zO+WIhhA0+D3jJrezRXlONuzF3FNDloRLWU/IEFNTQNfVMtfKwhwjG8qSyECT77Ne5MbTD10dAp5URmQMX+8=",
    "domain": ".rubiconproject.com",
    "path": "/",
    "expires": 1829128299.536096,
    "httpOnly": false,
    "secure": true,
    "sameSite": "None"
  },
  {
    "name": "receive-cookie-deprecation",
    "value": "1",
    "domain": ".rubiconproject.com",
    "path": "/",
    "expires": 1805368299.536306,
    "httpOnly": true,
    "secure": true,
    "sameSite": "None",
    "partitionKey": "https://tataminiessay.com",
    "_crHasCrossSiteAncestor": true
  },
  {
    "name": "tuuid",
    "value": "2997dcfa-5372-4a92-aa0b-b46f719291a6",
    "domain": ".bidswitch.net",
    "path": "/",
    "expires": 1829128300.210795,
    "httpOnly": false,
    "secure": true,
    "sameSite": "None"
  },
  {
    "name": "c",
    "value": "1797592300",
    "domain": ".bidswitch.net",
    "path": "/",
    "expires": 1829128300.046226,
    "httpOnly": false,
    "secure": true,
    "sameSite": "None"
  },
  {
    "name": "tuuid_lu",
    "value": "1797592301",
    "domain": ".bidswitch.net",
    "path": "/",
    "expires": 1829128300.211586,
    "httpOnly": false,
    "secure": true,
    "sameSite": "None"
  },
  {
    "name": "_gcl_au",
    "value": "1.1.519436179.1797592322",
    "domain": ".tataminiessay.com",
    "path": "/",
    "expires": 1805368321,
    "httpOnly": false,
    "secure": false,
    "sameSite": "Lax"
  },
  {
    "name": "_ga_2SCL74VGF3",
    "value": "GS2.1.s1797592297$o1$g1$t1797592321$j36$l0$h668567882",
    "domain": ".tataminiessay.com",
    "path": "/",
    "expires": 1832152321.755703,
    "httpOnly": false,
    "secure": false,
    "sameSite": "Lax"
  },
  {
    "name": "_ga_MZHZBTZTXP",
    "value": "GS2.1.s1797592297$o1$g1$t1797592321$j36$l0$h0",
    "domain": ".tataminiessay.com",
    "path": "/",
    "expires": 1832152321.760523,
    "httpOnly": false,
    "secure": false,
    "sameSite": "Lax"
  }
]
```

## 5. Complete Chronological Log (All 69 Requests)

| # | Phase | Method | Status | IP Flagged (`Connection IP`) | Server IP | URL |
|---:|---|---|---:|---|---|---|
| 1 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/?utm_source=youthinfluence&utm_medium=source17` |
| 2 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `142.251.155.11` | `https://www.googletagmanager.com/gtag/js?id=GT-TX5XM7MN` |
| 3 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/mobile.css?v=20260925i` |
| 4 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `142.250.193.138` | `https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap` |
| 5 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/styles.css?v=20260925j` |
| 6 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/images/logo.png` |
| 7 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/images/featured.png` |
| 8 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `172.253.118.139` | `https://img.youtube.com/vi/kOm4y6gG3zg/maxresdefault.jpg` |
| 9 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `172.253.118.139` | `https://img.youtube.com/vi/sayhM87I2A0/maxresdefault.jpg` |
| 10 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `172.253.118.139` | `https://img.youtube.com/vi/RBh-F6hKENc/maxresdefault.jpg` |
| 11 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/social-pill-black.gif` |
| 12 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/token.js?v=1` |
| 13 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/functions.js` |
| 14 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/validate.js?v=20260925h` |
| 15 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `57.144.48.128` | `https://connect.facebook.net/en_US/fbevents.js` |
| 16 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `142.251.155.11` | `https://www.googletagmanager.com/gtm.js?id=GTM-5HX4XG33` |
| 17 | `1_page_load` | `GET` | `206` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/images/featured.mp4` |
| 18 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `142.250.29.94` | `https://fonts.gstatic.com/s/montserrat/v31/JTUSjIg1_i6t8kCHKm459Wlhyw.woff2` |
| 19 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/api/token.php` |
| 20 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/api/entry.php?action=occupations` |
| 21 | `1_page_load` | `GET` | `206` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/images/featured.mp4` |
| 22 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `142.251.155.11` | `https://www.googletagmanager.com/gtag/js?id=AW-16576398314&cx=c&gtm=4e6cg1` |
| 23 | `1_page_load` | `POST` | `204` | YES (`103.253.173.99`) | `216.239.32.181` | `https://analytics.google.com/g/collect?v=2&tid=G-MZHZBTZTXP&gtm=45Pe6cg1v9226337649za208zd92263...` |
| 24 | `1_page_load` | `POST` | `204` | YES (`103.253.173.99`) | `192.178.158.157` | `https://stats.g.doubleclick.net/g/collect?v=2&tid=G-MZHZBTZTXP&cid=864781460.1797592297&gtm=45P...` |
| 25 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `142.250.182.35` | `https://www.google.co.in/ads/ga-audiences?v=1&t=sr&slf_rd=1&_r=4&tid=G-MZHZBTZTXP&cid=864781460...` |
| 26 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `103.180.115.10` | `https://dsp-media.eskimi.com/assets/js/e/gtr.min.js?_=0.0.0.6` |
| 27 | `1_page_load` | `GET` | `206` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/images/featured.mp4` |
| 28 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `57.144.48.128` | `https://connect.facebook.net/signals/config/759259267269286?v=2.9.451&r=stable&domain=tataminie...` |
| 29 | `1_page_load` | `POST` | `204` | YES (`103.253.173.99`) | `216.239.32.181` | `https://analytics.google.com/g/collect?v=2&tid=G-2SCL74VGF3&gtm=45be6cg1v9200148103za20ozb92263...` |
| 30 | `1_page_load` | `POST` | `204` | YES (`103.253.173.99`) | `192.178.158.157` | `https://stats.g.doubleclick.net/g/collect?v=2&tid=G-2SCL74VGF3&cid=864781460.1797592297&gtm=45b...` |
| 31 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `142.250.182.35` | `https://www.google.co.in/ads/ga-audiences?v=1&t=sr&slf_rd=1&_r=4&tid=G-2SCL74VGF3&cid=864781460...` |
| 32 | `1_page_load` | `GET` | `206` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/images/featured.mp4` |
| 33 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `152.233.15.83` | `https://dsp-trk.eskimi.com/tracking/cssession?tst&id=33363&url=https%3A%2F%2Ftataminiessay.com%...` |
| 34 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `152.233.15.81` | `https://dsp-ap.eskimi.com/v2/gtr?id=33363&url=https%3A%2F%2Ftataminiessay.com%2F%3Futm_source%3...` |
| 35 | `1_page_load` | `GET` | `206` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/images/featured.mp4` |
| 36 | `1_page_load` | `GET` | `None` | YES (`103.253.173.99`) | - | `https://dsum-sec.casalemedia.com/rum?cm_dsp_id=244&external_user_id=21e0867a-7d03-4799-b6d7-97d...` |
| 37 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `23.106.127.57` | `https://rtb-csync.smartadserver.com/redir/?partnerid=156&partneruserid=21e0867a-7d03-4799-b6d7-...` |
| 38 | `1_page_load` | `GET` | `None` | YES (`103.253.173.99`) | - | `https://cm.g.doubleclick.net/pixel?google_nid=eskimi&google_hm=21e0867a-7d03-4799-b6d7-97dc75e0...` |
| 39 | `1_page_load` | `GET` | `204` | YES (`103.253.173.99`) | `35.214.198.152` | `https://csync.loopme.me/?partner_id=324&uid=21e0867a-7d03-4799-b6d7-97dc75e03a35&gdpr=0&gdpr_co...` |
| 40 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `69.173.158.64` | `https://pixel.rubiconproject.com/tap.php?v=103804&nid=3846&put=21e0867a-7d03-4799-b6d7-97dc75e0...` |
| 41 | `1_page_load` | `GET` | `None` | YES (`103.253.173.99`) | - | `https://eu-u.openx.net/w/1.0/sd?id=539901412&val=21e0867a-7d03-4799-b6d7-97dc75e03a35&gdpr=0&gd...` |
| 42 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `4.243.157.157` | `https://ib.adnxs.com/setuid?entity=576&code=21e0867a-7d03-4799-b6d7-97dc75e03a35&gdpr=0&gdpr_co...` |
| 43 | `1_page_load` | `GET` | `None` | YES (`103.253.173.99`) | - | `https://x.bidswitch.net/sync?dsp_id=364&user_id=21e0867a-7d03-4799-b6d7-97dc75e03a35&expires=30...` |
| 44 | `1_page_load` | `GET` | `206` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/images/featured.mp4` |
| 45 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `34.98.64.218` | `https://eu-u.openx.net/w/1.0/sd?cc=1&id=539901412&val=21e0867a-7d03-4799-b6d7-97dc75e03a35&gdpr...` |
| 46 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `142.250.118.155` | `https://cm.g.doubleclick.net/pixel?google_nid=eskimi&google_hm=21e0867a-7d03-4799-b6d7-97dc75e0...` |
| 47 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `104.18.26.193` | `https://dsum-sec.casalemedia.com/rum?cm_dsp_id=244&external_user_id=21e0867a-7d03-4799-b6d7-97d...` |
| 48 | `1_page_load` | `GET` | `206` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/images/featured.mp4` |
| 49 | `1_page_load` | `GET` | `206` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/images/featured.mp4` |
| 50 | `1_page_load` | `GET` | `200` | YES (`103.253.173.99`) | `35.213.7.90` | `https://x.bidswitch.net/ul_cb/sync?dsp_id=364&user_id=21e0867a-7d03-4799-b6d7-97dc75e03a35&expi...` |
| 51 | `1_page_load` | `POST` | `204` | YES (`103.253.173.99`) | `216.239.32.181` | `https://analytics.google.com/g/collect?v=2&tid=G-MZHZBTZTXP&gtm=45Pe6cg1v9226337649za200zd92263...` |
| 52 | `2_select_occupation_and_gender` | `POST` | `204` | YES (`103.253.173.99`) | `216.239.32.181` | `https://analytics.google.com/g/collect?v=2&tid=G-2SCL74VGF3&gtm=45be6cg1v9200148103za20gzb92263...` |
| 53 | `2_select_occupation_and_gender` | `POST` | `204` | YES (`103.253.173.99`) | `216.239.32.181` | `https://analytics.google.com/g/collect?v=2&tid=G-MZHZBTZTXP&gtm=45He6cg1v9264298531za208zd92642...` |
| 54 | `3_upload_photo` | `GET` | `200` | NO | - | `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAW...` |
| 55 | `3_upload_photo` | `POST` | `204` | YES (`103.253.173.99`) | `216.239.32.181` | `https://analytics.google.com/g/collect?v=2&tid=G-MZHZBTZTXP&gtm=45Pe6cg1v9226337649za200zd92263...` |
| 56 | `3_upload_photo` | `POST` | `204` | YES (`103.253.173.99`) | `216.239.32.181` | `https://analytics.google.com/g/collect?v=2&tid=G-2SCL74VGF3&gtm=45be6cg1v9200148103za20gzb92263...` |
| 57 | `3_upload_photo` | `POST` | `201` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/api/entry.php?action=submit` |
| 58 | `3_upload_photo` | `GET` | `200` | YES (`103.253.173.99`) | `152.233.15.83` | `https://dsp-trk.eskimi.com/tracking/cssession?id=33363&url=https%3A%2F%2Ftataminiessay.com%2F%3...` |
| 59 | `3_upload_photo` | `POST` | `204` | YES (`103.253.173.99`) | `216.239.32.181` | `https://analytics.google.com/g/collect?v=2&tid=G-MZHZBTZTXP&gtm=45Pe6cg1v9226337649za200zd92263...` |
| 60 | `3_upload_photo` | `POST` | `204` | YES (`103.253.173.99`) | `216.239.32.181` | `https://analytics.google.com/g/collect?v=2&tid=G-2SCL74VGF3&gtm=45be6cg1v9200148103za20gzb92263...` |
| 61 | `5_submit_click` | `POST` | `200` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/api/entry.php?action=submit` |
| 62 | `5_submit_click` | `POST` | `None` | YES (`103.253.173.99`) | - | `https://www.google.com/measurement/conversion?random=1797592321691&cv=11&tid=G-MZHZBTZTXP&fst=1...` |
| 63 | `5_submit_click` | `POST` | `204` | YES (`103.253.173.99`) | `216.239.32.181` | `https://analytics.google.com/g/collect?v=2&tid=G-MZHZBTZTXP&gtm=45Pe6cg1v9226337649za200zd92263...` |
| 64 | `5_submit_click` | `POST` | `204` | YES (`103.253.173.99`) | `216.239.32.181` | `https://analytics.google.com/g/collect?v=2&tid=G-MZHZBTZTXP&gtm=45Pe6cg1v9226337649za200zd92263...` |
| 65 | `5_submit_click` | `GET` | `200` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/sdgs/3.png` |
| 66 | `5_submit_click` | `GET` | `200` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/images/sdgs.jpg` |
| 67 | `5_submit_click` | `GET` | `200` | YES (`103.253.173.99`) | `139.59.14.165` | `https://tataminiessay.com/images/jagteraho.jpg` |
| 68 | `5_submit_click` | `GET` | `200` | YES (`103.253.173.99`) | `152.233.15.81` | `https://dsp-ap.eskimi.com/v2/gtr?id=33363&np=1&url=https%3A%2F%2Ftataminiessay.com%2F%3Futm_sou...` |
| 69 | `5_submit_click` | `GET` | `200` | YES (`103.253.173.99`) | `142.251.154.119` | `https://www.google.com/measurement/1p-conversion/?random=1923645837&cv=11&tid=G-MZHZBTZTXP&fst=...` |
