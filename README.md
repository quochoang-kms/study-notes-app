# 📚 Study Notes App

A modern, cross-platform study notes application built with React, Vite, and Capacitor. Organize your study materials by subjects and manage your notes efficiently.

## 📸 Screenshots

### Web View
- Subject Selection
- Notes List View/ Add/Edit Note

![](assets/20251113_090914_image.png)
![](assets/20251113_091227_image.png)

### Mobile View
- Subject Selection
- Notes List View/ Add/Edit Note

![](assets/20251113_091104_image.png)              ![](assets/20251113_091244_image.png)

✨ Features

- **📖 Multiple Subjects**: Pre-configured subjects including Math, Physics, Chemistry, English, Literature, Computer Science, History, and Geography
- **📝 Note Management**: Create, read, update, and delete notes for each subject
- **🎨 Beautiful UI**: Modern and intuitive user interface with subject-specific colors and icons
- **💾 Local Storage**: All notes are stored locally using Capacitor Preferences API
- **📱 Cross-Platform**: Works on web and can be built for Android/iOS using Capacitor
- **⚡ Fast Performance**: Built with Vite for lightning-fast development and build times
- **🔍 Subject Organization**: Notes are organized by subjects for easy access and management

## 🛠️ Technologies Used

- **Frontend Framework**: [React 19.2.0](https://react.dev/)
- **Build Tool**: [Vite 7.2.2](https://vite.dev/)
- **Cross-Platform**: [Capacitor 7.4.4](https://capacitorjs.com/)
- **Storage**: Capacitor Preferences API
- **Language**: JavaScript (ES6+)
- **Styling**: CSS3

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (version 16 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- For mobile development: [Android Studio](https://developer.android.com/studio) (for Android)

## 🚀 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd study-notes-app
   ```
2. **Install dependencies**

   ```bash
   npm install
   ```
3. **Run the development server**

   ```bash
   npm run dev
   ```
4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

## 📱 Building for Mobile

### Android

1. **Build the web assets**

   ```bash
   npm run build
   ```
2. **Sync with Capacitor**

   ```bash
   npx cap sync android
   ```
3. **Open in Android Studio**

   ```bash
   npx cap open android
   ```
4. **Run the app** from Android Studio on an emulator or physical device

## 📖 Usage

1. **Select a Subject**: Choose from the available subjects on the home screen
2. **View Notes**: See all notes for the selected subject
3. **Add a Note**: Click the "+" button to create a new note
4. **Edit a Note**: Click on any note to view and edit its details
5. **Delete a Note**: Use the delete button to remove unwanted notes
6. **Go Back**: Use the back button to return to the subject selection screen

## 📂 Project Structure

```
study-notes-app/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── SubjectList.jsx      # Subject selection component
│   │   ├── SubjectList.css      # Subject list styles
│   │   ├── NotesList.jsx        # Notes management component
│   │   └── NotesList.css        # Notes list styles
│   ├── services/        # Service layer
│   │   └── storageService.js    # Local storage operations
│   ├── App.jsx          # Main application component
│   ├── App.css          # Global styles
│   └── main.jsx         # Application entry point
├── capacitor.config.js  # Capacitor configuration
├── package.json         # Project dependencies
├── vite.config.js       # Vite configuration
└── README.md           # Project documentation
```

## 🎯 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the app for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## 🎨 Predefined Subjects


| Subject                     | Icon | Color     |
| ----------------------------- | ------ | ----------- |
| Math (Toán học)           | 🔢   | Green     |
| Physics (Vật lý)          | ⚛️ | Blue      |
| Chemistry (Hóa học)       | 🧪   | Orange    |
| English (Tiếng Anh)        | 🇬🇧 | Pink      |
| Literature (Ngữ văn)      | 📚   | Purple    |
| Computer Science (Tin học) | 💻   | Cyan      |
| History (Lịch sử)         | 🏛️ | Brown     |
| Geography (Địa lý)       | 🌍   | Blue Grey |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

Built with ❤️ for VKU Cross-Platform Development Course

---

**Note**: Don't forget to add your screenshots in the `screenshots/` directory to showcase your app's features!
