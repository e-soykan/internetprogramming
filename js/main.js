document.addEventListener('DOMContentLoaded', function () {
    const icons = ['⌘', '✳', '⌁', '◈', '▧', '◉', '↗', '◫', '✺'];
    const hero = document.querySelector('.hero > div');
    const heroSearch = el('form', undefined, 'hero-search');
    heroSearch.style.display = 'flex';
    heroSearch.style.gap = '8px';
    heroSearch.style.marginTop = '18px';
    const heroInput = el('input');
    heroInput.type = 'search';
    heroInput.placeholder = 'What do you want to learn?';
    heroInput.setAttribute('aria-label', 'Search courses');
    const heroButton = el('button', 'Search', 'button primary');
    heroButton.type = 'submit';
    heroSearch.appendChild(heroInput);
    heroSearch.appendChild(heroButton);
    hero.insertBefore(heroSearch, hero.querySelector('.hero-stats'));
    heroSearch.addEventListener('submit', function (event) {
        event.preventDefault();
        document.querySelector('#search').value = heroInput.value;
        update();
        document.querySelector('#all-courses').scrollIntoView({ behavior: 'smooth' });
    });
    const categoryBox = document.querySelector('#categories');
    const categorySelect = document.querySelector('#category');
    categories.forEach(function (category, i) {
        const option = el('option', category);
        option.value = category;
        categorySelect.appendChild(option);
        const button = el('button', undefined, 'category');
        button.type = 'button';
        button.appendChild(el('span', icons[i], 'category-icon tone-' + i % 6));
        button.appendChild(el('strong', category));
        button.addEventListener('click', function () {
            categorySelect.value = category;
            update();
            document.querySelector('#all-courses').scrollIntoView({ behavior: 'smooth' });
        });
        categoryBox.appendChild(button);
    });

    function renderList(selector, list, empty) {
        const container = document.querySelector(selector);
        container.replaceChildren();
        if (!list.length)
            container.appendChild(el('p', empty || 'No courses found.', 'empty'));
        list.forEach(function (c) {
            container.appendChild(courseCard(c));
        });
    }

    renderList('#featured-list', courses.filter(function (c) {
        return c.featured;
    }));
    renderList('#popular-list', courses.slice().sort(function (a, b) {
        return b.studentCount - a.studentCount;
    }).slice(0, 3));
    renderList('#new-list', courses.filter(function (c) {
        return c.isNew;
    }));

    function update() {
        const query = document.querySelector('#search').value.trim().toLowerCase();
        const cat = categorySelect.value;
        const level = document.querySelector('#level').value;
        const cost = document.querySelector('#price').value;
        const duration = document.querySelector('#duration').value;
        const sort = document.querySelector('#sort').value;
        let list = courses.filter(function (c) {
            return (!query || (c.title + ' ' + c.instructor + ' ' + c.category).toLowerCase().includes(query))
                && (!cat || c.category === cat)
                && (!level || c.level === level)
                && (!cost || (cost === 'free' ? c.price === 0 : c.price > 0))
                && (!duration || (duration === 'short' ? c.duration < 15 : duration === 'medium' ? c.duration >= 15 && c.duration <= 25 : c.duration > 25));
        });
        if (sort === 'rating')
            list.sort(function (a, b) {
                return b.rating - a.rating;
            });
        if (sort === 'popular')
            list.sort(function (a, b) {
                return b.studentCount - a.studentCount;
            });
        document.querySelector('#results').textContent = list.length + ' courses found';
        renderList('#all-list', list, 'No courses match your filters. Try a different search.');
    }

    document.querySelectorAll('.filters input, .filters select').forEach(function (control) {
        control.addEventListener('input', update);
        control.addEventListener('change', update);
    });
    document.querySelector('#clear').addEventListener('click', function () {
        document.querySelectorAll('.filters input, .filters select').forEach(function (control) {
            control.value = '';
        });
        document.querySelector('#sort').value = 'default';
        update();
    });
    update();

    function personal() {
        const list = document.querySelector('#my-list');
        list.replaceChildren();
        const entries = read('enrollments', []);
        let count = 0;
        entries.forEach(function (entry) {
            const c = entry && getCourse(entry.id);
            if (!c)
                return;
            count++;
            const card = el('article', undefined, 'progress-card');
            const cover = el('div', c.icon, 'mini-cover tone-' + c.id % 6);
            if (c.image) {
                cover.textContent = '';
                cover.style.backgroundImage = "url('" + c.image + "')";
                cover.style.backgroundSize = 'cover';
                cover.style.backgroundPosition = 'center';
            }
            card.appendChild(cover);
            const body = el('div', undefined, 'card-body');
            body.appendChild(el('p', c.category, 'eyebrow'));
            body.appendChild(el('h3', c.title));
            body.appendChild(el('p', 'by ' + c.instructor, 'muted'));
            const completed = doneLessons(c.id).filter(function (n) {
                return Number.isInteger(n) && n >= 0 && n < lessonCount(c);
            }).length;
            const percent = Math.round(completed / lessonCount(c) * 100);
            body.appendChild(el('p', (percent === 0 ? 'Not Started' : percent === 100 ? 'Completed' : 'In Progress') + ' · ' + percent + '%', 'progress-label'));
            const track = el('div', undefined, 'progress-track');
            const bar = el('div', undefined, 'progress-bar');
            bar.style.width = percent + '%';
            track.appendChild(bar);
            body.appendChild(track);
            body.appendChild(el('p', completed + ' of ' + lessonCount(c) + ' lessons completed', 'small muted'));
            body.appendChild(link('Continue learning', 'detail.html?id=' + c.id + '#curriculum', 'button primary'));
            body.appendChild(link('View details', 'detail.html?id=' + c.id, 'text-link secondary-link'));
            card.appendChild(body);
            list.appendChild(card);
        });
        if (!count) {
            const empty = el('div', undefined, 'empty');
            empty.appendChild(el('p', "You haven't joined any courses yet."));
            empty.appendChild(link('Explore courses', '#all-courses', 'button outline'));
            list.appendChild(empty);
        }
        renderList('#favorites-list', courses.filter(function (c) {
            return read('favorites', []).includes(c.id);
        }), 'No favorites yet. Save a course using its heart icon.');
        const recent = read('recent', []).map(getCourse).filter(Boolean);
        renderList('#recent-list', recent, 'Courses you view will appear here.');
    }

    personal();
    document.addEventListener('favoritesChanged', personal);
    const faqs = [
        ['How can I join a course?', 'Open a course and choose Join course to complete the demo form.'],
        ['Where can I find my courses?', 'Your joined courses appear in My courses on this page.'],
        ['Can I track my learning progress?', 'Yes. Mark lessons complete in the curriculum and your progress is saved in this browser.'],
        ['Do courses include certificates?', 'A demo certificate appears when you complete all lessons. It is not an accredited certificate.'],
        ['Can I save courses for later?', 'Yes. Select the heart on any course card to add it to your favorites.']
    ];
    const faqList = document.querySelector('#faq-list');
    faqs.forEach(function (pair) {
        const row = el('div', undefined, 'faq-item');
        const button = el('button', pair[0] + ' +');
        button.type = 'button';
        button.setAttribute('aria-expanded', 'false');
        const answer = el('p', pair[1]);
        answer.hidden = true;
        button.addEventListener('click', function () {
            answer.hidden = !answer.hidden;
            button.setAttribute('aria-expanded', String(!answer.hidden));
        });
        row.appendChild(button);
        row.appendChild(answer);
        faqList.appendChild(row);
    });
});
