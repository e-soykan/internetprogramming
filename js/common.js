// Shared DOM and storage helpers. All user-facing text uses textContent.
function el(tag, text, className) { const node = document.createElement(tag); if (text !== undefined)
    node.textContent = text; if (className)
    node.className = className; return node; }
function link(text, href, className) { const a = el('a', text, className); a.href = href; return a; }
function read(key, fallback) { try {
    const value = JSON.parse(localStorage.getItem('courseDemo_' + key));
    return value === null || typeof value !== typeof fallback || Array.isArray(value) !== Array.isArray(fallback) ? fallback : value;
}
catch (error) {
    return fallback;
} }
function save(key, value) { try {
    localStorage.setItem('courseDemo_' + key, JSON.stringify(value));
    return true;
}
catch (error) {
    alert('Browser storage is unavailable. Your changes may not be saved.');
    return false;
} }
function getCourse(id) { return courses.find(function (c) { return c.id === Number(id); }); }
function enrolled(id) { return read('enrollments', []).some(function (e) { return e && Number(e.id) === Number(id); }); }
function lessonCount(c) { return c.modules.reduce(function (n, m) { return n + m.lessons.length; }, 0); }
function doneLessons(id) { const progress = read('progress', {}); return Array.isArray(progress[id]) ? progress[id] : []; }
function price(c) { return c.price === 0 ? 'Free' : '$' + c.price; }
function setupNavigation() {
    const nav = document.querySelector('#navigation');
    const items = [['◈', 'Discover', 'index.html'], ['▣', 'My courses', 'index.html#my-courses'], ['♡', 'Favorites', 'index.html#favorites'], ['▤', 'Course details', 'detail.html'], ['✎', 'Join a course', 'form.html'], ['▦', 'Course table', 'table.html']];
    const logo = link('', 'index.html', 'logo');
    const homeIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    homeIcon.setAttribute('viewBox', '0 0 24 24');
    homeIcon.setAttribute('width', '30');
    homeIcon.setAttribute('height', '30');
    homeIcon.setAttribute('aria-hidden', 'true');
    const homeShape = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    homeShape.setAttribute('fill', 'currentColor');
    homeShape.setAttribute('d', 'M12 2 1 11.1l1.6 1.8L4 11.7V22h6v-6h4v6h6V11.7l1.4 1.2 1.6-1.8-3-2.5V4h-3v2.1L12 2z');
    homeIcon.appendChild(homeShape);
    logo.appendChild(homeIcon);
    logo.setAttribute('aria-label', 'Home');
    nav.appendChild(logo);
    nav.appendChild(el('p', 'LEARNING SPACE', 'nav-caption'));
    items.forEach(function (item) { const a = link(item[0] + '  ' + item[1], item[2]); const current = location.pathname.split('/').pop() || 'index.html'; if (item[2].split('#')[0] === current && !item[2].includes('#'))
        a.classList.add('active'); nav.appendChild(a); });
    nav.appendChild(el('p', 'Course platform demo', 'nav-note'));
}
function courseCard(c) {
    const card = el('article', undefined, 'course-card');
    const cover = el('div', undefined, 'cover tone-' + (c.id % 6));
    // The illustration sheet has five columns and three rows, ordered by course ID.
    const illustrationIndex = c.id - 101;
    if (illustrationIndex > 0 && illustrationIndex < 15) {
        const column = illustrationIndex % 5;
        const row = Math.floor(illustrationIndex / 5);
        cover.style.backgroundImage = "url('assets/images/course-illustrations.png')";
        cover.style.backgroundSize = '500% 300%';
        cover.style.backgroundPosition = (column * 25) + '% ' + (row * 50) + '%';
    }
    else {
        // Python and new courses without an illustration keep their existing icon.
        cover.appendChild(el('span', c.icon, 'cover-icon'));
    }
    cover.appendChild(el('span', c.category, 'cover-label'));
    const favorite = el('button', read('favorites', []).includes(c.id) ? '♥' : '♡', 'favorite');
    favorite.type = 'button';
    favorite.dataset.courseId = c.id;
    favorite.setAttribute('aria-label', 'Toggle favorite for ' + c.title);
    favorite.addEventListener('click', function () { let list = read('favorites', []); list = list.includes(c.id) ? list.filter(function (id) { return id !== c.id; }) : list.concat(c.id); if (save('favorites', list)) {
        document.querySelectorAll('.favorite').forEach(function (button) { button.textContent = list.includes(Number(button.dataset.courseId)) ? '♥' : '♡'; });
        document.dispatchEvent(new Event('favoritesChanged'));
    } });
    cover.appendChild(favorite);
    card.appendChild(cover);
    const body = el('div', undefined, 'card-body');
    body.appendChild(el('div', c.category + (c.isNew ? '  ·  NEW' : ''), 'eyebrow'));
    body.appendChild(el('h3', c.title));
    body.appendChild(el('p', 'by ' + c.instructor, 'muted'));
    body.appendChild(el('p', c.description, 'card-description'));
    body.appendChild(el('p', '★ ' + c.rating + '  (' + c.reviewCount.toLocaleString() + ')  ·  ' + c.studentCount.toLocaleString() + ' students', 'small'));
    body.appendChild(el('p', c.duration + ' hours  ·  ' + c.level, 'small muted'));
    const bottom = el('div', undefined, 'card-bottom');
    bottom.appendChild(el('strong', price(c)));
    bottom.appendChild(link('View details', 'detail.html?id=' + c.id, 'text-link'));
    body.appendChild(bottom);
    card.appendChild(body);
    return card;
}
document.addEventListener('DOMContentLoaded', setupNavigation);
