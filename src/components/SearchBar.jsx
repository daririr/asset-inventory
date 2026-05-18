// SearchBar получает 4 пропса от родителя (App.jsx):
// search / filterEnv — текущие значения полей (строка поиска и выбранное окружение)
// setSearch / setFilterEnv — функции для обновления этих значений в общем стейте
// Это пример "поднятия состояния": форма не хранит данные у себя, а управляет ими через родителя
export default function SearchBar({ search, setSearch, filterEnv, setFilterEnv }) {
    return (
        // Контейнер с поиском и фильтром:
        // display: 'flex' + gap — выстраивает элементы в ряд с отступами
        // flexWrap: 'wrap' — на узких экранах поля перенесутся на новую строку (адаптив)
        <div style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '16px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            marginBottom: '20px',
            display: 'flex',
            gap: '10px',
            flexWrap: 'wrap'
        }}>
            {/* Поле поиска: управляемый компонент */}
            <input
                type="text"
                placeholder="🔍 Поиск..."
                // value привязан к стейту родителя — React контролирует значение
                value={search}
                // При вводе вызываем функцию из App.jsx, передавая новое значение
                onChange={(e) => setSearch(e.target.value)}
                style={{
                    flex: '1',        // Поле растягивается на всё доступное место
                    minWidth: '200px', // Но не сжимается меньше 200px (удобно на мобильных)
                    padding: '12px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '12px',
                    fontSize: '16px'
                }}
            />

            {/* Фильтр по окружению: тоже управляемый компонент */}
            <select
                // value привязан к стейту filterEnv из App.jsx
                value={filterEnv}
                // При смене опции обновляем стейт через пропс-коллбэк
                onChange={(e) => setFilterEnv(e.target.value)}
                style={{
                    padding: '12px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '12px',
                    fontSize: '16px'
                    // minWidth не указываем — контент сам задаст ширину
                }}
            >
                <option value="all">Все среды</option>
                <option value="prod">Production</option>
                <option value="stage">Staging</option>
                <option value="dev">Development</option>
            </select>
        </div>
    );
}