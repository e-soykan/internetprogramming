document.addEventListener('DOMContentLoaded', function () {
    const root = document.querySelector('#detail');
    const id = new URLSearchParams(location.search).get('id');
    const c = getCourse(id);
    if (!c) {
        const box = el('section', undefined, 'empty detail-empty');
        box.appendChild(el('h1', id ? 'Course not found' : 'Choose a course to get started'));
        box.appendChild(el('p', id ? 'This course link is invalid or the course is unavailable.' : 'Explore the catalog and select a course to see its details.'));
        box.appendChild(link('Explore courses', 'index.html#all-courses', 'button primary'));
        root.appendChild(box);
        return;
    }
    let recent = read('recent', []).filter(function (value) {
        return Number(value) !== c.id && getCourse(value);
    });
    recent.unshift(c.id);
    save('recent', recent.slice(0, 6));
    const hero = el('section', undefined, 'detail-hero');
    const intro = el('div');
    intro.appendChild(link('← Back to courses', 'index.html#all-courses', 'back-link'));
    intro.appendChild(el('p', c.category.toUpperCase(), 'eyebrow'));
    intro.appendChild(el('h1', c.title));
    intro.appendChild(el('p', c.description, 'lead'));
    intro.appendChild(el('p', '★ ' + c.rating + ' (' + c.reviewCount.toLocaleString() + ' reviews) · ' + c.studentCount.toLocaleString() + ' students'));
    intro.appendChild(el('p', 'Created by ' + c.instructor + ' · Updated ' + c.updatedDate + ' · ' + c.language, 'muted'));
    intro.appendChild(el('p', c.duration + ' hours · ' + c.level + ' · ' + price(c), 'detail-meta'));
    intro.appendChild(
        enrolled(c.id)
            ? link('View in My courses', 'index.html#my-courses', 'button primary')
            : link('Join course', 'form.html?courseId=' + c.id, 'button primary')
    );
    hero.appendChild(intro);
    const art = el('div', c.icon, 'detail-art tone-' + c.id % 6);
    if (c.image) {
        art.textContent = '';
        art.style.backgroundImage = "url('" + c.image + "')";
        art.style.backgroundSize = 'cover';
        art.style.backgroundPosition = 'center';
    }
hero.appendChild(art);
root.appendChild(hero);
    hero.appendChild(art);
    root.appendChild(hero);
    const layout = el('div', undefined, 'detail-layout');
    const content = el('div');

    function section(title) {
        const s = el('section', undefined, 'detail-section');
        s.appendChild(el('h2', title));
        content.appendChild(s);
        return s;
    }

    let about = section('About this course');
    about.appendChild(el('p', c.description + ' Follow a guided curriculum, practice the essentials, and build confidence at your own pace. Whether you are exploring a new interest or building on existing knowledge, this course offers a clear place to start.'));

    function bulletSection(title, items) {
        const s = section(title);
        const ul = el('ul');
        items.forEach(function (item) {
            ul.appendChild(el('li', item));
        });
        s.appendChild(ul);
    }

    bulletSection('What you will learn', c.learningGoals);
    bulletSection('Requirements', c.requirements);
    const curriculum = section('Course curriculum');
    curriculum.id = 'curriculum';
    const summary = el('p', '', 'muted');
    curriculum.appendChild(summary);
    curriculum.appendChild(el('p', 'Complete lessons in order. To undo progress, uncheck the most recently completed lesson first.', 'small muted'));
    let index = 0;
    const completed = doneLessons(c.id);
    const canEdit = enrolled(c.id);
    const checks = [];
    const certificateArea = el('div');

    function refresh() {
        // Existing progress is preserved, including lessons completed out of order before this rule.
        const firstIncomplete = checks.findIndex(function (check) {
            return !check.checked;
        });
        const lastCompleted = checks.reduce(function (last, check, lessonIndex) {
            return check.checked ? lessonIndex : last;
        }, -1);
        checks.forEach(function (check, lessonIndex) {
            // Only the next unfinished lesson or the last completed lesson can be changed.
            check.disabled = !canEdit || (check.checked ? lessonIndex !== lastCompleted : lessonIndex !== firstIncomplete);
            check.title = !canEdit
                ? 'Join this course to track progress.'
                : check.disabled
                    ? (check.checked ? 'Undo later lessons first.' : 'Complete earlier lessons first.')
                    : '';
        });
        const valid = checks.filter(function (check) {
            return check.checked;
        }).length;
        summary.textContent = valid + ' of ' + lessonCount(c) + ' lessons completed' + (canEdit ? '' : ' · Join this course to track progress');
        certificateArea.replaceChildren();
        if (canEdit && valid === lessonCount(c)) {
            const button = el('button', 'View certificate', 'button outline');
            button.type = 'button';
            button.addEventListener('click', function () {
                const dialog = document.querySelector('#certificate');
                const entry = read('enrollments', []).find(function (e) {
                    return e && Number(e.id) === c.id;
                });
                dialog.querySelector('#certificate-name').textContent = entry && typeof entry.name === 'string' ? entry.name : 'Learner';
                dialog.querySelector('#certificate-course').textContent = c.title;
                dialog.querySelector('#certificate-date').textContent = 'Created ' + new Date().toLocaleDateString();
                dialog.showModal();
            });
            certificateArea.appendChild(button);
        }
    }

    c.modules.forEach(function (module, moduleIndex) {
        const details = el('details', undefined, 'module');
        if (moduleIndex === 0)
            details.open = true;
        const label = el('summary', module.title + ' · ' + module.lessons.length + ' lessons');
        details.appendChild(label);
        module.lessons.forEach(function (lesson) {
            const lessonIndex = index++;
            const row = el('label', undefined, 'lesson');
            const check = el('input');
            check.type = 'checkbox';
            check.disabled = !canEdit;
            check.checked = completed.includes(lessonIndex);
            check.addEventListener('change', function () {
                const progress = read('progress', {});
                progress[c.id] = checks.filter(function (item) {
                    return item.checked;
                }).map(function (item) {
                    return Number(item.dataset.index);
                });
                if (!save('progress', progress))
                    check.checked = !check.checked;
                refresh();
            });
            check.dataset.index = lessonIndex;
            checks.push(check);
            row.appendChild(check);
            row.appendChild(el('span', lesson));
            details.appendChild(row);
        });
        curriculum.appendChild(details);
    });
    curriculum.appendChild(certificateArea);
    refresh();
    const instructor = section('Your instructor');
    instructor.appendChild(el('h3', c.instructor));
    instructor.appendChild(el('p', c.instructorBio));
    const reviews = section('Reviews and ratings');
    reviews.appendChild(el('p', '★★★★★  “Clear explanations and helpful exercises.” — Jordan'));
    reviews.appendChild(el('p', '★★★★★  “A great way to build confidence at my own pace.” — Taylor'));
    layout.appendChild(content);
    const aside = el('aside', undefined, 'detail-aside');
    aside.appendChild(el('p', 'COURSE AT A GLANCE', 'eyebrow'));
    aside.appendChild(el('h2', price(c)));
    aside.appendChild(el('p', c.duration + ' hours of learning'));
    aside.appendChild(el('p', lessonCount(c) + ' lessons'));
    aside.appendChild(el('p', c.level + ' level'));
    aside.appendChild(el('p', c.language));
    aside.appendChild(
        enrolled(c.id)
            ? link('My courses', 'index.html#my-courses', 'button primary')
            : link('Join course', 'form.html?courseId=' + c.id, 'button primary')
    );
    layout.appendChild(aside);
    root.appendChild(layout);
    const related = el('section');
    related.appendChild(el('p', 'KEEP EXPLORING', 'eyebrow'));
    related.appendChild(el('h2', 'Related courses'));
    const cards = el('div', undefined, 'cards');
    const matches = courses.filter(function (item) {
        return item.category === c.category && item.id !== c.id;
    });
    if (!matches.length)
        cards.appendChild(el('p', 'More courses in this category are coming soon.', 'empty'));
    matches.slice(0, 3).forEach(function (item) {
        cards.appendChild(courseCard(item));
    });
    related.appendChild(cards);
    root.appendChild(related);
    const dialog = el('dialog');
    dialog.id = 'certificate';
    dialog.className = 'certificate';
    dialog.appendChild(el('p', 'CERTIFICATE', 'eyebrow'));
    dialog.appendChild(el('h2', 'A moment worth celebrating.'));
    dialog.appendChild(el('p', 'This acknowledges that'));
    const name = el('h3');
    name.id = 'certificate-name';
    dialog.appendChild(name);
    dialog.appendChild(el('p', 'completed the course'));
    const title = el('strong');
    title.id = 'certificate-course';
    dialog.appendChild(title);
    const date = el('p');
    date.id = 'certificate-date';
    dialog.appendChild(date);
    const close = el('button', 'Close', 'button primary');
    close.type = 'button';
    close.addEventListener('click', function () {
        dialog.close();
    });
    dialog.appendChild(close);
    root.appendChild(dialog);
});
