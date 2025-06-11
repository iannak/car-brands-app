# Car Brands App

A React Native application that displays car brands and their models, with user authentication.

## Features

- 🔐 User authentication
- 🚗 List of car brands
- 🏎️ Detailed view of car models for each brand
- 🎨 Modern and clean UI
- 📱 Responsive design
- ⚡ Fast and efficient

## Technologies Used

- [Expo](https://expo.dev/) - React Native framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [React Navigation](https://reactnavigation.org/) - Navigation
- [Styled Components](https://styled-components.com/) - Styling
- [React Hook Form](https://react-hook-form.com/) - Form handling
- [Axios](https://axios-http.com/) - API requests
- [Async Storage](https://react-native-async-storage.github.io/async-storage/) - Local storage

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI

### Installation

1. Clone the repository:
```bash
git clone [repository-url]
cd car-brands-app
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm start
# or
yarn start
```

4. Run on your device:
- Scan the QR code with Expo Go (Android) or Camera app (iOS)
- Press 'a' to run on Android emulator
- Press 'i' to run on iOS simulator

## API Endpoints

### Authentication
- URL: `https://test-api-y04b.onrender.com/signIn`
- Method: POST
- Body: `{ user: string, password: string }`
- Test credentials: 
  - Username: `teste`
  - Password: `123`

### Car Brands
- URL: `https://parallelum.com.br/fipe/api/v1/carros/marcas`
- Method: GET

### Car Models
- URL: `https://parallelum.com.br/fipe/api/v1/carros/marcas/{código da marca}/modelos`
- Method: GET

## Project Structure

```
src/
├── components/     # Reusable components
├── config/         # Configuration files
├── context/        # React Context
├── navigation/     # Navigation setup
├── screens/        # Screen components
├── services/       # API services
├── styles/         # Styled components
└── types/          # TypeScript types
```

## Features in Detail

### Authentication
- Login screen with form validation
- Secure token storage
- Automatic login persistence
- Logout functionality

### Car Brands List
- Displays all available car brands
- Clean and organized list view
- Loading and error states
- Pull to refresh functionality

### Car Models
- Shows all models for selected brand
- Detailed view with model information
- Easy navigation back to brands list
- Loading and error handling

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'feat: Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
