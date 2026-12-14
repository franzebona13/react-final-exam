# BlueGlass — Student Management System

A modern, responsive Student Information Web Application built with **React JS**. The interface uses a blue glassmorphism visual style with translucent panels, soft gradients, subtle shadows, and smooth transitions.

## Features

- **Add students** with a full name, student ID, and course/program.
- **Display student records** in a searchable directory and a recent-records dashboard.
- **Delete an individual student** after a confirmation step.
- **Clear all student records** after a confirmation step.
- **Search** records by student name, student ID, or course.
- **Prevent duplicate student IDs** (case-insensitive check).
- **Browser persistence:** records are saved in `localStorage` and remain after a page refresh in the same browser.
- **Responsive layout** for desktop, tablet, and mobile screens.
- **Animated interface** with modal transitions, row entrance effects, hover states, progress bars, and toast notifications.

## Technologies used

- React 18
- Vite
- JavaScript (ES6+)
- JSX
- React `useState`, `useEffect`, and `useMemo` hooks
- Props and event handling
- CSS3
- Lucide React icons
- Browser `localStorage`

## Requirements

Install [Node.js](https://nodejs.org/) (which includes npm). A current LTS version is recommended.

## How to run the application

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code or a terminal.
3. Install the project dependencies:

   ```bash
   npm install
   ```

4. Start the local development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed in the terminal (Vite normally uses `http://localhost:5173`).

## How to use

1. Open the **Overview** page and select **Add student**.
2. Enter the student's full name, student ID, and course/program.
3. Select **Save student**. All fields are required, and student IDs must be unique.
4. Open **Students** to view all saved records.
5. Use the search field to find a student by name, ID, or course.
6. Use the trash icon beside a record to delete that student. Confirm the action in the dialog.
7. Select **Clear all** to remove every student record. Confirm the action in the dialog.

> Student records are stored in this browser's local storage. They are not uploaded to a server or shared between different browsers/devices. Clearing this website's browser storage will also remove saved records.

## Project structure

```text
react-final-exam/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    └── components/
        ├── Sidebar.jsx
        ├── MetricCard.jsx
        ├── StudentTable.jsx
        ├── StudentModal.jsx
        ├── ConfirmDialog.jsx
        └── Toast.jsx
```

## Create the GitHub repository and push the project

Create a new **public or private** repository on GitHub named `react-final-exam`. Do not initialize it with a second README if you are pushing this existing project folder.

Then run these commands from the project folder (replace the URL with your own GitHub repository URL):

```bash
git init
git add .
git commit -m "Initial commit: BlueGlass student management app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/react-final-exam.git
git push -u origin main
```

For future changes:

```bash
git add .
git commit -m "Describe your update"
git push
```

## Create a production build

To check that the project can be built for production:

```bash
npm run build
```

The generated production files are placed in the `dist/` folder.
