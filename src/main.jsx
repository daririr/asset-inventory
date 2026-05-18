// Точка входа в приложение
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' // Подключаем глобальные стили
import App from './App.jsx' // Главный компонент

// Находим в index.html элемент с id="root" и рендерим туда наше приложение
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>,
)