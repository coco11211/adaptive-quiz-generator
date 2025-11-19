# Adaptive Quiz Generator

A production-ready desktop application for Windows 11 that provides an intelligent, adaptive quiz-taking experience. Built with Electron, React, TypeScript, and modern web technologies.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Platform](https://img.shields.io/badge/platform-Windows%2011-blue.svg)

## Features

### 🎯 Adaptive Difficulty
- Questions automatically adjust difficulty based on your performance
- Smart algorithm analyzes your answers every 3 questions
- Personalized learning experience tailored to your skill level

### 📊 Comprehensive Statistics
- Track your progress over time
- View detailed performance analytics
- Category-wise performance breakdown
- Accuracy rates and improvement trends

### 🎓 Multiple Categories
- Programming (HTML, JavaScript, Python, Algorithms)
- Science (Physics, Biology, Chemistry)
- Mathematics (Algebra, Calculus, Geometry)
- History (World History, Major Events)
- Geography (Countries, Capitals, Rivers)
- General Knowledge
- Literature

### 💡 Learning-Focused
- Detailed explanations for every question
- Immediate feedback on answers
- Review incorrect answers to learn from mistakes
- Progress tracking to identify weak areas

### 🎨 Modern Windows 11 UI
- Native Windows 11 design language
- Smooth animations and transitions
- Responsive and accessible interface
- Dark/light theme support (coming soon)

## Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Desktop Framework**: Electron 28
- **Build Tool**: Vite 5
- **State Management**: Zustand
- **UI Styling**: Custom CSS with Windows 11 design system
- **Build System**: Electron Builder

## System Requirements

- **Operating System**: Windows 11 (64-bit)
- **RAM**: 4 GB minimum, 8 GB recommended
- **Disk Space**: 200 MB for installation
- **Display**: 1280x720 minimum resolution

## Installation

### For End Users

1. Download the latest installer from the [Releases](releases) page
2. Run the `.exe` installer
3. Follow the installation wizard
4. Launch "Adaptive Quiz Generator" from the Start Menu

### For Developers

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/adaptive-quiz-generator.git
   cd adaptive-quiz-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run in development mode**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build:win
   ```

## Development

### Project Structure

```
adaptive-quiz-generator/
├── electron/              # Electron main and preload scripts
│   ├── main.ts           # Main process
│   └── preload.ts        # Preload script for IPC
├── src/                   # React application source
│   ├── components/       # React components
│   │   ├── Home.tsx      # Home screen
│   │   ├── Quiz.tsx      # Quiz interface
│   │   ├── Results.tsx   # Results screen
│   │   └── Stats.tsx     # Statistics screen
│   ├── data/             # Data and question banks
│   │   └── questionBank.ts
│   ├── store/            # State management
│   │   └── quizStore.ts  # Zustand store
│   ├── types/            # TypeScript types
│   │   └── index.ts
│   ├── App.tsx           # Main app component
│   ├── App.css           # App styles
│   ├── main.tsx          # React entry point
│   └── index.css         # Global styles
├── build/                # Build resources (icons, etc.)
├── public/               # Public assets
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript config (renderer)
├── tsconfig.node.json    # TypeScript config (main)
└── vite.config.ts        # Vite configuration
```

### Available Scripts

- `npm run dev` - Start Vite development server
- `npm run build` - Build the complete application
- `npm run build:renderer` - Build React app only
- `npm run build:electron` - Compile Electron main process
- `npm run build:win` - Build Windows installer
- `npm run package` - Package app for Windows
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

### Adding New Questions

Edit `src/data/questionBank.ts` to add new questions:

```typescript
{
  id: 'unique-id',
  question: 'Your question here?',
  answers: [
    { id: 'a1', text: 'Option 1', isCorrect: false },
    { id: 'a2', text: 'Option 2', isCorrect: true },
    // ... more options
  ],
  category: 'Programming',
  difficulty: 'medium',
  explanation: 'Explanation of the correct answer'
}
```

## Building for Production

### Windows Installer

1. Install dependencies:
   ```bash
   npm install
   ```

2. Build the application:
   ```bash
   npm run build:win
   ```

3. Find the installer in `release/` directory:
   - `Adaptive Quiz Generator-1.0.0-x64.exe` - NSIS installer
   - `Adaptive Quiz Generator-1.0.0-x64.exe` - Portable version

### Build Configuration

The build is configured in `package.json` under the `build` key. Key settings:

- **App ID**: `com.adaptivequiz.generator`
- **Target**: NSIS installer and portable executable
- **Architecture**: x64
- **Output**: `release/` directory

## How It Works

### Adaptive Algorithm

The application uses a smart adaptive algorithm:

1. **Initial Assessment**: Starts with selected difficulty level
2. **Performance Tracking**: Monitors answers every 3 questions
3. **Difficulty Adjustment**:
   - 80%+ accuracy → Increase difficulty
   - <40% accuracy → Decrease difficulty
4. **Question Selection**: Dynamically selects next questions based on adjusted difficulty
5. **Learning Optimization**: Focuses on areas where user needs improvement

### Data Persistence

- User statistics are stored locally using Zustand persist middleware
- Data is saved to browser's localStorage
- No server connection required - fully offline capable
- Statistics include:
  - Total quizzes taken
  - Questions answered
  - Accuracy rates
  - Category performance
  - Recent quiz results

## Features in Detail

### Quiz Taking Experience

1. **Start Quiz**: Choose difficulty and number of questions
2. **Answer Questions**: Select from multiple-choice options
3. **Immediate Feedback**: See if your answer is correct
4. **Explanations**: Learn from detailed explanations
5. **Progress Tracking**: Monitor your score in real-time
6. **Review**: See all questions and answers at the end

### Statistics Dashboard

- **Overview Cards**: Quick stats (quizzes taken, accuracy, etc.)
- **Category Performance**: Visual breakdown by subject
- **Recent Results**: History of past quiz attempts
- **Recommendations**: Personalized suggestions for improvement

## Customization

### Styling

The app uses CSS custom properties for easy theming. Edit `src/index.css`:

```css
:root {
  --win11-accent: #0067c0;
  --win11-bg: #f3f3f3;
  --win11-surface: #ffffff;
  /* ... more variables */
}
```

### Question Categories

Add new categories in `src/types/index.ts`:

```typescript
export type QuestionCategory =
  | 'General Knowledge'
  | 'Science'
  | 'Your New Category';
```

## Troubleshooting

### Build Issues

**Problem**: Electron build fails
```bash
# Solution: Clear cache and rebuild
rm -rf node_modules dist dist-electron
npm install
npm run build:win
```

**Problem**: TypeScript errors
```bash
# Solution: Run type checking
npm run type-check
```

### Runtime Issues

**Problem**: App won't start
- Check Windows version (must be Windows 11)
- Ensure .NET Framework is installed
- Run as administrator

**Problem**: Stats not saving
- Check localStorage isn't full
- Try clearing browser cache
- Restart the application

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Write meaningful commit messages
- Add tests for new features (coming soon)
- Update documentation as needed
- Follow the existing code style

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Icons: Unicode emoji characters
- UI Design: Microsoft Windows 11 Fluent Design System
- Built with modern web technologies

## Roadmap

### Version 1.1 (Planned)
- [ ] Dark mode support
- [ ] Custom quiz creation
- [ ] Import/export question banks
- [ ] Timed quiz mode
- [ ] Achievement system

### Version 1.2 (Planned)
- [ ] Multi-language support
- [ ] Cloud sync for statistics
- [ ] Multiplayer quiz mode
- [ ] Custom themes

### Version 2.0 (Future)
- [ ] AI-generated questions
- [ ] Voice-based quiz mode
- [ ] Mobile companion app
- [ ] Learning path recommendations

## Support

For support, please:
- Open an issue on GitHub
- Check existing issues for solutions
- Review the documentation

## Authors

- Adaptive Quiz Generator Team

## Project Status

**Status**: Production Ready ✅

The application is fully functional and ready for production use on Windows 11 systems.

---

**Built with ❤️ for learners everywhere**
