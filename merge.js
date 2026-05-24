const fs = require('fs');
const c9 = fs.readFileSync('class9.html', 'utf8');
const c10 = fs.readFileSync('class10.html', 'utf8');

function extract(html, header) {
    const startPattern = `<h3>${header}</h3>`;
    const startIndex = html.indexOf(startPattern);
    if (startIndex === -1) return '';
    const contentStart = html.indexOf('<div class="channel-content">', startIndex) + '<div class="channel-content">'.length;
    const endStr = '\n            </div>\n        </div>';
    const endIndex = html.indexOf(endStr, contentStart);
    return html.substring(contentStart, endIndex).trim();
}

const c9_edhub = extract(c9, 'The Educational Hub');
const c10_edhub = extract(c10, 'The Educational Hub');

const c9_me = extract(c9, 'ME English Center');
const c10_me = extract(c10, 'ME English Center');

const c9_adamjee = extract(c9, 'Adamjee Class 9 All Chapter Notes');
const c10_adamjee = extract(c10, 'Adamjee Class 10 All Chapter Notes');

const template = `
    <!-- Courses Section -->
    <section class="section" id="courses" style="padding-top: 0;">
        
        <!-- The Educational Hub -->
        <div class="channel-group">
            <div class="channel-header" onclick="toggleChannel(this)">
                <h3>The Educational Hub</h3>
                <span class="channel-icon">▼</span>
            </div>
            <div class="channel-content">
                <div class="tabs">
                    <button class="tab-btn active" onclick="switchTab(this, 'edhub-9')">Class 9</button>
                    <button class="tab-btn" onclick="switchTab(this, 'edhub-10')">Class 10</button>
                </div>
                <div class="tab-content active" id="edhub-9">
                    ${c9_edhub}
                </div>
                <div class="tab-content" id="edhub-10">
                    ${c10_edhub}
                </div>
            </div>
        </div>

        <!-- ME English Center -->
        <div class="channel-group">
            <div class="channel-header" onclick="toggleChannel(this)">
                <h3>ME English Center</h3>
                <span class="channel-icon">▼</span>
            </div>
            <div class="channel-content">
                <div class="tabs">
                    <button class="tab-btn active" onclick="switchTab(this, 'me-9')">Class 9</button>
                    <button class="tab-btn" onclick="switchTab(this, 'me-10')">Class 10</button>
                </div>
                <div class="tab-content active" id="me-9">
                    ${c9_me}
                </div>
                <div class="tab-content" id="me-10">
                    ${c10_me}
                </div>
            </div>
        </div>

        <!-- Adamjee Notes -->
        <div class="channel-group">
            <div class="channel-header" onclick="toggleChannel(this)">
                <h3>Adamjee Notes</h3>
                <span class="channel-icon">▼</span>
            </div>
            <div class="channel-content">
                <div class="tabs">
                    <button class="tab-btn active" onclick="switchTab(this, 'adamjee-9')">Class 9</button>
                    <button class="tab-btn" onclick="switchTab(this, 'adamjee-10')">Class 10</button>
                </div>
                <div class="tab-content active" id="adamjee-9">
                    ${c9_adamjee}
                </div>
                <div class="tab-content" id="adamjee-10">
                    ${c10_adamjee}
                </div>
            </div>
        </div>
    </section>
`;

let index = fs.readFileSync('index.html', 'utf8');

const heroEnd = '</section>';
const idx = index.indexOf(heroEnd);
if (idx !== -1) {
    index = index.substring(0, idx + heroEnd.length) + template + index.substring(idx + heroEnd.length);
}

const img_html = `
        <div style="display: flex; gap: 2rem; justify-content: center; margin-bottom: 3rem; flex-wrap: wrap; margin-top: 2rem;">
            <img src="assets/mobile.png" alt="Mobile View" style="max-width: 250px; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
            <img src="assets/laptop.png" alt="Laptop View" style="max-width: 450px; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.5); object-fit: cover;">
            <img src="assets/devices.png" alt="Both Devices" style="max-width: 450px; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.5); object-fit: cover;">
        </div>
`;
const aboutH2 = '<h2 class="text-center">Why Choose MathHub?</h2>';
const idx2 = index.indexOf(aboutH2);
if (idx2 !== -1) {
    index = index.substring(0, idx2 + aboutH2.length) + img_html + index.substring(idx2 + aboutH2.length);
}

fs.writeFileSync('index.html', index);
console.log('Merged using Node');
