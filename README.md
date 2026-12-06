# Online Course Platform — CEN227

An educational front-end demo for discovering courses, joining them and tracking learning progress. Course information and reviews are sample data. Enrollment and certificates are demonstrations, not official registrations or accredited certificates; there is no payment or server.

## Technologies and features

HTML5, CSS3 and vanilla JavaScript. No packages or build step are required. The four pages share course data from `js/courses.js`. Search, filters, sorting, favorites, enrollment, lesson completion, recent courses and progress use browser JavaScript; personal demo data is saved in localStorage on the current browser and origin.

## Files

```text
index.html          Catalog, personal courses, favorites, FAQ
detail.html         Course details, curriculum, demo certificate
form.html           Demo enrollment
table.html          Searchable and sortable course table
css/style.css       Shared responsive styling
js/courses.js       Shared course data
js/common.js        Shared navigation, cards and storage helpers
js/main.js          Catalog and personal sections
js/detail.js        Course details and progress
js/form.js          Form validation and enrollment
js/table.js         Course table
assets/images/      Optional local image assets
```

## Run with VS Code

1. Open this folder in VS Code.
2. Install the Live Server extension if it is not already installed.
3. Right-click `index.html` and choose **Open with Live Server**. Open all four pages through the site navigation.
4. In the catalog search for a course, filter it, open details, join with demo information, then mark lessons complete. Return to My courses to check progress. Test favorites and sorting in Course table. Reload to verify persistence.

The demo uses localStorage, which belongs to the specific browser and address. If you change browser or Live Server port, previously saved data may not be visible. Clear site data in your browser to reset the demo.

## Editing a course or button

Open `js/courses.js` and find the `courseSeeds` array. Each object represents a course and names its fields. Add another object with a unique `id`; existing IDs should not be changed, because saved enrollments, favorites and progress use them. `categoryIndex` refers to the `categories` array at the top of the file, starting from zero (for example, 4 is Web Development). The shared learning goals, requirements and curriculum are currently defined below the list and apply to every course.

To change the color of primary buttons, open `css/style.css` and search for `.button.primary`. Change its `background` property. This affects all buttons using the `primary` class. To change just one button, give it its own class in the appropriate HTML or JavaScript file and write a separate CSS rule.

## Group Members

1. Full Name: [Miraç Güner]  
   Student ID: [2024555045]
2. Full Name: [Emine Soykan]  
   Student ID: [2025555072]
3. Full Name: [Onur Başdoğan]  
   Student ID: [2022556010]
