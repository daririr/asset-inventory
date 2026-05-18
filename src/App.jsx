import { useState, useEffect } from 'react';
import { initialAssets } from './data/mockData';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import AssetTable from './components/AssetTable';
import AssetForm from './components/AssetForm';

function App() {
    /*
     * ГЛАВНОЕ СОСТОЯНИЕ ПРИЛОЖЕНИЯ
     * Храню весь список серверов в одном стейте.
     * Ленивая инициализация: функция в useState срабатывает ТОЛЬКО при первом рендере.
     * Сначала пробую достать данные из localStorage, если пусто — беру демо-данные.
     */
    const [assets, setAssets] = useState(() => {
        const stored = localStorage.getItem("infra_assets");
        return stored ? JSON.parse(stored) : initialAssets;
    });

    // Стейты для поиска и фильтрации (управляют отображением, но не меняют исходные данные)
    const [search, setSearch] = useState('');
    const [filterEnv, setFilterEnv] = useState('all');

    // ID сервера, который сейчас редактируем. Если null — форма в режиме "добавления"
    const [editingId, setEditingId] = useState(null);

    /*
     * SIDE-EFFECT: Сохранение данных
     * Срабатывает КАЖДЫЙ раз, когда меняется массив assets.
     * Благодаря зависимости [assets] в useEffect, данные в localStorage всегда актуальны.
     */
    useEffect(() => {
        localStorage.setItem("infra_assets", JSON.stringify(assets));
    }, [assets]);

    /*
     * ОБРАБОТКА ДОБАВЛЕНИЯ ИЛИ ОБНОВЛЕНИЯ (Create / Update)
     * Принимает объект с данными формы.
     * Если editingId есть — редактируем существующий (map).
     * Если editingId null — добавляем новый (spread + Date.now() для уникального ID).
     */
    const handleAddOrUpdate = (data) => {
        if (editingId) {
            // Редактирование: проходим по массиву и заменяем элемент с нужным ID
            setAssets(prev => prev.map(a => a.id === editingId ? { ...data, id: editingId } : a));
            setEditingId(null); // Сбрасываем режим редактирования
        } else {
            // Добавление: создаём новый объект с уникальным ID (timestamp) и добавляем в конец
            setAssets(prev => [...prev, { ...data, id: Date.now() }]);
        }
    };

    /*
     * ОБРАБОТКА УДАЛЕНИЯ (Delete)
     * Фильтруем массив, оставляя все элементы, кроме того, чей ID совпал.
     * confirm() — простая защита от случайного удаления.
     */
    const handleDelete = (id) => {
        if (window.confirm('Удалить этот ресурс?')) {
            setAssets(prev => prev.filter(a => a.id !== id));
        }
    };

    /*
     * ФИЛЬТРАЦИЯ ДАННЫХ (Read с условиями)
     * НЕ меняет исходный массив assets, а создаёт новый отфильтрованный для отображения.
     * Проверяем: совпадает ли поиск с именем или IP + совпадает ли выбранное окружение.
     */
    const filtered = assets.filter(a => {
        const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.ip.includes(search);
        return matchSearch && (filterEnv === 'all' || a.env === filterEnv);
    });

    return (
        // Глобальные стили страницы: фон, отступы, минимальная высота
        <div style={{minHeight: '100vh', backgroundColor: '#f0f9ff', padding: '20px'}}>
            {/* Центрируем контент и ограничиваем максимальную ширину */}
            <div style={{maxWidth: '1200px', margin: '0 auto'}}>
                <Header />

                {/*
                 * АДАПТИВНАЯ СЕТКА (Grid)
                 * repeat(auto-fit, minmax(300px, 1fr)) — магия адаптивности:
                 * - Если места много: две колонки (форма слева, таблица справа)
                 * - Если места мало (телефон): колонки становятся одна под другой
                 */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '20px',
                    marginTop: '20px'
                }}>
                    {/* Левая колонка: Форма добавления/редактирования */}
                    <div>
                        <AssetForm
                            onSubmit={handleAddOrUpdate}
                            // Если редактируем — находим данные по ID и передаём в форму
                            editData={editingId ? assets.find(a => a.id === editingId) : null}
                        />
                    </div>

                    {/* Правая колонка: Поиск + Таблица */}
                    <div>
                        <SearchBar
                            search={search} setSearch={setSearch}
                            filterEnv={filterEnv} setFilterEnv={setFilterEnv}
                        />
                        <AssetTable
                            // Передаём ОТФИЛЬТРОВАННЫЙ массив, а не исходный
                            assets={filtered}
                            onDelete={handleDelete}
                            // При клике на "Изменить": запоминаем ID и плавно скроллим к форме
                            onEdit={(a) => { setEditingId(a.id); window.scrollTo({top:0, behavior:'smooth'}); }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;