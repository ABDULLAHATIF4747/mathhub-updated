document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Hamburger Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle hamburger icon between ☰ and ✕
            if (navLinks.classList.contains('active')) {
                hamburger.innerHTML = '✕';
            } else {
                hamburger.innerHTML = '☰';
            }
        });
    }

    // Hero Carousel Logic
    const slides = document.querySelectorAll('.slide');
    if (slides.length > 0) {
        let currentSlide = 0;
        const slideInterval = 6000; // 6 seconds

        const nextSlide = () => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        };

        setInterval(nextSlide, slideInterval);
    }
});

// Channel Accordion Toggle Function
function toggleChannel(element) {
    // Check if element is an event or the element itself (for inline onclick compatibility)
    const header = element.currentTarget || element;
    const group = header.closest('.channel-group');
    group.classList.toggle('active');
}

// Tab Switching Function
function switchTab(btn, targetId) {
    const contentArea = btn.closest('.channel-content');
    
    // Deactivate all buttons and contents in this group
    contentArea.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    contentArea.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    
    // Activate target
    btn.classList.add('active');
    document.getElementById(targetId).classList.add('active');
}

// --- Global Search Logic ---
let searchIndex = [];

function buildSearchIndex() {
    searchIndex = [];
    const links = document.querySelectorAll('.chapter-link, .notes-link');
    
    // Determine if we are on a specific class page
    const pageH1 = document.querySelector('h1')?.innerText || '';
    let globalClassContext = "";
    if (pageH1.includes('Class 9')) globalClassContext = "Class 9";
    if (pageH1.includes('Class 10')) globalClassContext = "Class 10";
    if (pageH1.includes('Class 11')) globalClassContext = "Class 11";
    if (pageH1.includes('Class 12')) globalClassContext = "Class 12";

    links.forEach(link => {
        // Skip placeholders
        if (link.innerText.includes('Uploaded soon') || link.innerText.includes('Links will be added soon') || link.href === '#' || link.href.includes('javascript:')) return;
        
        let title = link.innerText.trim();
        let url = link.href;
        
        // Find contexts
        let cardContext = "";
        const card = link.closest('.card');
        if (card) {
            const cardH3 = card.querySelector('h3');
            if (cardH3) cardContext = cardH3.innerText.trim();
        }

        let groupContext = "";
        const group = link.closest('.channel-group');
        if (group) {
            const groupH3 = group.querySelector('.channel-header h3');
            if (groupH3) groupContext = groupH3.innerText.trim();
        }
        
        let tabContext = "";
        const tab = link.closest('.tab-content');
        if (tab && tab.id) {
            if (tab.id.includes('9')) tabContext = "Class 9";
            if (tab.id.includes('10')) tabContext = "Class 10";
            if (tab.id.includes('11')) tabContext = "Class 11";
            if (tab.id.includes('12')) tabContext = "Class 12";
        }
        
        // Resolve final class context
        let finalClass = tabContext || globalClassContext || "All Classes";
        
        // Build subtitle / context string for display
        let contextParts = [];
        if (finalClass !== "All Classes") contextParts.push(finalClass);
        if (groupContext) contextParts.push(groupContext);
        if (cardContext) contextParts.push(cardContext);
        
        let displayContext = contextParts.filter(p => p).join(' - ');
        
        // Search searchable string (everything combined, lowercase)
        let searchable = (title + " " + displayContext).toLowerCase();
        searchable += " " + searchable.replace(/exercise/g, "ex"); // map "exercise" to "ex"

        searchIndex.push({
            title: title,
            context: displayContext,
            url: url,
            searchable: searchable
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('globalSearch');
    const searchResults = document.getElementById('searchResults');

    if (searchInput && searchResults) {
        buildSearchIndex();

        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            searchResults.innerHTML = '';
            
            if (query.length < 2) {
                searchResults.classList.remove('active');
                return;
            }

            // Filter results (all query words must match)
            const queryWords = query.split(' ').filter(w => w.length > 0);
            const results = searchIndex.filter(item => {
                return queryWords.every(term => item.searchable.includes(term));
            });

            if (results.length > 0) {
                // limit to 15 results
                const topResults = results.slice(0, 15);
                topResults.forEach(res => {
                    const a = document.createElement('a');
                    a.href = res.url;
                    a.target = "_blank";
                    a.className = 'search-item';
                    
                    const titleSpan = document.createElement('span');
                    titleSpan.className = 'search-item-title';
                    titleSpan.innerText = res.title;
                    
                    const contextSpan = document.createElement('span');
                    contextSpan.className = 'search-item-context';
                    contextSpan.innerText = res.context;
                    
                    a.appendChild(titleSpan);
                    a.appendChild(contextSpan);
                    searchResults.appendChild(a);
                });
            } else {
                const div = document.createElement('div');
                div.className = 'no-results';
                div.innerText = 'No results found for "' + e.target.value + '"';
                searchResults.appendChild(div);
            }
            
            searchResults.classList.add('active');
        });

        // Hide results on outside click
        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
                searchResults.classList.remove('active');
            }
        });
        
        // Show results on focus
        searchInput.addEventListener('focus', () => {
            if (searchInput.value.trim().length >= 2) {
                searchResults.classList.add('active');
            }
        });
    }

    // AI Tutor Modal Logic
    const tutorBtns = document.querySelectorAll('.ai-tutor-btn');
    if (tutorBtns.length > 0) {
        // Create modal HTML
        const modalHtml = `
            <div class="ai-modal-overlay" id="aiModal">
                <div class="ai-modal-content">
                    <div class="ai-modal-header">
                        <h3>🤖 MathHub AI Tutor</h3>
                        <button class="ai-modal-close" id="closeAiModal">&times;</button>
                    </div>
                    <div class="ai-modal-body">
                        <iframe src="https://app.fastbots.ai/embed/cmpjhinfm00cnqs1pchtf7rjb" allow="microphone"></iframe>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHtml);

        const modal = document.getElementById('aiModal');
        const closeBtn = document.getElementById('closeAiModal');

        tutorBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                modal.classList.add('active');
            });
        });

        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });

        // Close on outside click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }
});
