document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('#join-form');
    const select = document.querySelector('#course');
    courses.forEach(function (c) { const option = el('option', c.title + ' · ' + price(c)); option.value = c.id; select.appendChild(option); });
    const selected = new URLSearchParams(location.search).get('courseId');
    if (getCourse(selected))
        select.value = selected;
    form.addEventListener('submit', function (event) { event.preventDefault(); const name = document.querySelector('#name').value.trim(); const email = document.querySelector('#email').value.trim(); const level = document.querySelector('#education').value; const c = getCourse(select.value); const error = document.querySelector('#error'); if (!name || !email || !c || !level) {
        error.textContent = 'Please complete your name, email, course and education level.';
        return;
    } if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        error.textContent = 'Please enter a valid email address.';
        return;
    } if (enrolled(c.id)) {
        error.textContent = 'You have already joined this course. Find it in My courses.';
        return;
    } const list = read('enrollments', []); list.push({ id: c.id, name: name }); if (!save('enrollments', list))
        return; error.textContent = ''; form.hidden = true; const success = document.querySelector('#success'); success.hidden = false; success.appendChild(el('div', '✓', 'success-icon')); success.appendChild(el('h2', "You're in!")); success.appendChild(el('p', c.title + ' has been added to My courses. This is a demo enrollment.')); success.appendChild(link('View my courses', 'index.html#my-courses', 'button primary')); success.appendChild(link('Back to course details', 'detail.html?id=' + c.id, 'text-link secondary-link')); });
});
