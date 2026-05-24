import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Navbar
content = content.replace(
    '<li><a href="class9.html">Class 9</a></li>\n            <li><a href="class10.html">Class 10</a></li>',
    '<li><a href="class9.html">Class 9</a></li>\n            <li><a href="class10.html">Class 10</a></li>\n            <li><a href="class11.html">Class 11</a></li>\n            <li><a href="class12.html">Class 12</a></li>'
)

# Footer
content = content.replace(
    '<li><a href="class9.html">Class 9 Mathematics</a></li>\n                    <li><a href="class10.html">Class 10 Mathematics</a></li>',
    '<li><a href="class9.html">Class 9 Mathematics</a></li>\n                    <li><a href="class10.html">Class 10 Mathematics</a></li>\n                    <li><a href="class11.html">Class 11 Mathematics</a></li>\n                    <li><a href="class12.html">Class 12 Mathematics</a></li>'
)

# 2. The Educational Hub
edhub_tabs_old = '<button class="tab-btn active" onclick="switchTab(this, \'edhub-9\')">Class 9</button>\n                    <button class="tab-btn" onclick="switchTab(this, \'edhub-10\')">Class 10</button>'
edhub_tabs_new = '<button class="tab-btn active" onclick="switchTab(this, \'edhub-9\')">Class 9</button>\n                    <button class="tab-btn" onclick="switchTab(this, \'edhub-10\')">Class 10</button>\n                    <button class="tab-btn" onclick="switchTab(this, \'edhub-11\')">Class 11</button>'
content = content.replace(edhub_tabs_old, edhub_tabs_new, 1)

edhub_11 = """
                <!-- Class 11 EdHub -->
                <div class="tab-content" id="edhub-11">
                    <div class="chapter-links">
                        <a href="https://www.youtube.com/watch?v=aa-lx5uIyLY&list=PLRJsedOlgURH1jxDIw0jF4vecRYqLNDJa" target="_blank" class="chapter-link">Chapter 1</a>
                        <a href="https://www.youtube.com/watch?v=_EZ5g82Z8e4&list=PLRJsedOlgURGMVdrg7MytAElwcapQQnpy" target="_blank" class="chapter-link">Chapter 2</a>
                        <a href="https://www.youtube.com/watch?v=oJQSj9TZo1w&list=PLRJsedOlgURGulPx0EaxxnoSC_jQbGUO7" target="_blank" class="chapter-link">Chapter 3</a>
                        <a href="#" class="chapter-link" style="color: var(--text-secondary); pointer-events: none;">Chapter 4 (Uploaded soon)</a>
                        <a href="#" class="chapter-link" style="color: var(--text-secondary); pointer-events: none;">Chapter 5 (Uploaded soon)</a>
                        <a href="#" class="chapter-link" style="color: var(--text-secondary); pointer-events: none;">Chapter 6 (Uploaded soon)</a>
                        <a href="#" class="chapter-link" style="color: var(--text-secondary); pointer-events: none;">Chapter 7 (Uploaded soon)</a>
                        <a href="#" class="chapter-link" style="color: var(--text-secondary); pointer-events: none;">Chapter 8 (Uploaded soon)</a>
                        <a href="#" class="chapter-link" style="color: var(--text-secondary); pointer-events: none;">Chapter 9 (Uploaded soon)</a>
                        <a href="#" class="chapter-link" style="color: var(--text-secondary); pointer-events: none;">Chapter 10 (Uploaded soon)</a>
                        <a href="#" class="chapter-link" style="color: var(--text-secondary); pointer-events: none;">Chapter 11 (Uploaded soon)</a>
                        <a href="#" class="chapter-link" style="color: var(--text-secondary); pointer-events: none;">Chapter 12 (Uploaded soon)</a>
                        <a href="#" class="chapter-link" style="color: var(--text-secondary); pointer-events: none;">Chapter 13 (Uploaded soon)</a>
                    </div>
                </div>
            </div>"""
content = re.sub(r'(<!-- Class 10 EdHub -->.*?</div>\n                </div>\n            </div>)', r'\1' + edhub_11, content, flags=re.DOTALL)


# 3. ME English Center
me_tabs_old = '<button class="tab-btn active" onclick="switchTab(this, \'me-9\')">Class 9</button>\n                    <button class="tab-btn" onclick="switchTab(this, \'me-10\')">Class 10</button>'
me_tabs_new = '<button class="tab-btn active" onclick="switchTab(this, \'me-9\')">Class 9</button>\n                    <button class="tab-btn" onclick="switchTab(this, \'me-10\')">Class 10</button>\n                    <button class="tab-btn" onclick="switchTab(this, \'me-11\')">Class 11</button>\n                    <button class="tab-btn" onclick="switchTab(this, \'me-12\')">Class 12</button>'
content = content.replace(me_tabs_old, me_tabs_new, 1)

me_11_12 = """
                <!-- Class 11 ME English -->
                <div class="tab-content" id="me-11">
                    <div class="chapter-links">
                        <a href="https://www.youtube.com/watch?v=h_JWkGqm-uk&list=PLw-N3BrmIFx66vgy_PlKb69O2_Z2gCOYN" target="_blank" class="chapter-link">Chapter 1</a>
                        <a href="https://www.youtube.com/watch?v=It9JQGdEVyE&list=PLw-N3BrmIFx7wY7Dvg3rNeb2Dp9MF3voM" target="_blank" class="chapter-link">Chapter 2</a>
                        <a href="https://www.youtube.com/watch?v=0Coy3xLqE34&list=PLw-N3BrmIFx4uUVAuSyPznjdptCRQZI9N" target="_blank" class="chapter-link">Chapter 3</a>
                        <a href="https://www.youtube.com/watch?v=90EBN_P8Qc4&list=PLw-N3BrmIFx5_53MKGD-y6NrjX83Prb0-" target="_blank" class="chapter-link">Chapter 4</a>
                        <a href="https://www.youtube.com/watch?v=IgGu9qFngto&list=PLw-N3BrmIFx47kP0c8iTcDR6uM9Gp2rxO" target="_blank" class="chapter-link">Chapter 5</a>
                        <a href="https://www.youtube.com/watch?v=atjUbBKd4Wc&list=PLw-N3BrmIFx45xawt2VjyQJdgHpopHYvk" target="_blank" class="chapter-link">Chapter 6</a>
                        <a href="https://www.youtube.com/watch?v=PpxNWeC0cSA&list=PLw-N3BrmIFx4jk-IzaPOP68ZEGshG027v&pp=0gcJCdAEOCosWNin" target="_blank" class="chapter-link">Chapter 7</a>
                        <a href="https://www.youtube.com/watch?v=FkSMFhXq0Sk&list=PLw- N3BrmIFx73RthooQb0wAHMqBl91CZZ" target="_blank" class="chapter-link">Chapter 8</a>
                        <a href="https://www.youtube.com/watch?v=GY5DTgTlC9w&list=PLw-N3BrmIFx5yg_2ZnW_azVETvXLOHbOW" target="_blank" class="chapter-link">Chapter 9</a>
                        <a href="https://www.youtube.com/watch?v=UZB1LLcHkGQ&list=PLw-N3BrmIFx7x-9ha1MgseKpLJc_NS98O&pp=0gcJCdAEOCosWNin" target="_blank" class="chapter-link">Chapter 10</a>
                        <a href="https://www.youtube.com/watch?v=1PREBCyI1f0&list=PLw-N3BrmIFx7kvXRfJxVccE6beQDTqJsp" target="_blank" class="chapter-link">Chapter 11</a>
                        <a href="https://www.youtube.com/watch?v=3K5yuZt-dVM&list=PLw-N3BrmIFx5GLDqPWNfHr5YPKnEdOS0n" target="_blank" class="chapter-link">Chapter 12</a>
                    </div>
                </div>

                <!-- Class 12 ME English -->
                <div class="tab-content" id="me-12">
                    <div class="chapter-links">
                        <a href="https://www.youtube.com/watch?v=DKZDM5pDCY0&list=PLw-N3BrmIFx4Zb7p7dKUen3nifWwmTqZ0" target="_blank" class="chapter-link">Chapter 2</a>
                        <a href="https://www.youtube.com/watch?v=i6klARSezCU&list=PLw-N3BrmIFx4bp65TyZ4vljFX7j53Bzte" target="_blank" class="chapter-link">Chapter 3</a>
                        <a href="https://www.youtube.com/watch?v=5n_muG87DnM&list=PLw-N3BrmIFx6CclJrumaz-eWHMNTEnHt3" target="_blank" class="chapter-link">Chapter 4</a>
                        <a href="https://www.youtube.com/watch?v=DYsFgdliLzY&list=PLw-N3BrmIFx5lqGagFHYFCYXaxQIiODHw" target="_blank" class="chapter-link">Chapter 5</a>
                        <a href="https://www.youtube.com/watch?v=roJf5JNB_Uw&list=PLw-N3BrmIFx5PrGQ9NCSIJWqCKsDrkFo8" target="_blank" class="chapter-link">Chapter 6</a>
                    </div>
                </div>
            </div>"""
content = re.sub(r'(<!-- Class 10 ME English -->.*?</div>\n                </div>\n            </div>)', r'\1' + me_11_12, content, flags=re.DOTALL)


# 4. Adamjee Past Papers
past_papers = """
        <!-- Adamjee Past Papers -->
        <div class="channel-group">
            <div class="channel-header" onclick="toggleChannel(this)">
                <h3>Adamjee Past Year Papers</h3>
                <span class="channel-icon">▼</span>
            </div>
            <div class="channel-content">
                <div class="tabs">
                    <button class="tab-btn active" onclick="switchTab(this, 'past-9')">Class 9</button>
                    <button class="tab-btn" onclick="switchTab(this, 'past-10')">Class 10</button>
                    <button class="tab-btn" onclick="switchTab(this, 'past-11')">Class 11</button>
                    <button class="tab-btn" onclick="switchTab(this, 'past-12')">Class 12</button>
                </div>
                
                <div class="tab-content active" id="past-9">
                    <div class="chapter-links">
                        <p style="color: var(--text-secondary); text-align: center; width: 100%; padding: 1rem;">Links will be added soon.</p>
                    </div>
                </div>
                <div class="tab-content" id="past-10">
                    <div class="chapter-links">
                        <p style="color: var(--text-secondary); text-align: center; width: 100%; padding: 1rem;">Links will be added soon.</p>
                    </div>
                </div>
                <div class="tab-content" id="past-11">
                    <div class="chapter-links">
                        <p style="color: var(--text-secondary); text-align: center; width: 100%; padding: 1rem;">Links will be added soon.</p>
                    </div>
                </div>
                <div class="tab-content" id="past-12">
                    <div class="chapter-links">
                        <p style="color: var(--text-secondary); text-align: center; width: 100%; padding: 1rem;">Links will be added soon.</p>
                    </div>
                </div>
            </div>
        </div>"""

content = re.sub(r'(<!-- Class 10 Adamjee -->.*?</div>\n            </div>\n        </div>)', r'\1\n' + past_papers, content, flags=re.DOTALL)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Done")
