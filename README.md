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

## GitHub

Create an empty repository on GitHub. In the VS Code terminal opened in this folder, run the following, replacing the URL with your repository URL:

```bash
git init
git add .
git commit -m "Add course platform project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Sign in to GitHub if prompted. Do not include real credentials or private student data in the repository. You can optionally enable GitHub Pages in the repository settings and select the `main` branch and root folder.

## Group Members

1. Full Name: [Ad Soyad]  
   Student ID: [Okul Numarası]
2. Full Name: [Ad Soyad]  
   Student ID: [Okul Numarası]
3. Full Name: [Ad Soyad]  
   Student ID: [Okul Numarası]

## 3–5 minute presentation

1. Introduce the four-page front-end demo and browse the catalog (30 sec).
2. Search by title or instructor, select a category and clear filters (30 sec).
3. Open a course, explain URL parameters and expand its curriculum (30 sec).
4. Submit a demo enrollment and show the course under My courses (45 sec).
5. Mark lessons complete, refresh, and show the updated progress (45 sec).
6. Add a favorite, then open the course table and sort by rating (30 sec).
7. Explain that localStorage is browser-local and no real account or payment exists (30 sec).

## Possible questions

- **What is semantic HTML?** Elements such as `nav`, `main`, `section` and `table` describe the role of content.
- **How is the layout responsive?** CSS Grid, flexible sizing and media queries rearrange content for smaller screens.
- **What are CSS variables?** Reusable values declared in `:root`, such as the palette colors.
- **How does the detail page know the course?** `URLSearchParams` reads its `id` from the URL, and JavaScript finds it in the shared array.
- **How are cards created?** JavaScript loops through course objects and builds elements with `createElement` and `textContent`.
- **What is localStorage?** Browser storage that persists strings between reloads; objects are serialized as JSON.
- **How is progress calculated?** Completed lessons are divided by total lessons and multiplied by 100.
- **Is this a real enrollment?** No. It is a front-end demo stored in the browser.
