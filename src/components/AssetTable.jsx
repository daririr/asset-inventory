// Компонент получает:
// assets — массив серверов из App.jsx
// onDelete, onEdit — функции-коллбэки для обработки кнопок
export default function AssetTable({ assets, onDelete, onEdit }) {

    // Вспомогательная функция: возвращает объект стилей в зависимости от статуса
    // Так не нужно писать длинные условия прямо в JSX
    const getStatusStyle = (status) => {
        if (status === 'active') return { backgroundColor: '#d1fae5', color: '#065f46' };
        if (status === 'down') return { backgroundColor: '#fee2e2', color: '#991b1b' };
        return { backgroundColor: '#fef3c7', color: '#92400e' }; // для maintenance
    };

    return (
        // Контейнер таблицы:
        // overflowX: 'auto' — включает горизонтальный скролл на мобильных
        // minWidth в table ниже не даёт колонкам сплющиваться
        <div style={{
            backgroundColor: 'white',
            borderRadius: '20px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
            overflow: 'hidden',
            overflowX: 'auto'
        }}>
            <table style={{
                width: '100%',
                minWidth: '700px', // Фиксируем мин. ширину — на телефоне появится скролл
                borderCollapse: 'collapse',
                textAlign: 'left'
            }}>
                <thead>
                <tr style={{ backgroundColor: '#f9fafb', borderBottom: '2px solid #e5e7eb' }}>
                    <th style={{ padding: '15px', color: '#6b7280', fontSize: '14px', fontWeight: '600' }}>Сервер</th>
                    <th style={{ padding: '15px', color: '#6b7280', fontSize: '14px', fontWeight: '600' }}>IP</th>
                    <th style={{ padding: '15px', color: '#6b7280', fontSize: '14px', fontWeight: '600' }}>Роль</th>
                    <th style={{ padding: '15px', color: '#6b7280', fontSize: '14px', fontWeight: '600' }}>Статус</th>
                    <th style={{ padding: '15px', color: '#6b7280', fontSize: '14px', fontWeight: '600', textAlign: 'right' }}>Действия</th>
                </tr>
                </thead>
                <tbody>
                {/* Рендерим список серверов через map */}
                {assets.map(a => (
                    // key обязателен для списка в React — помогает оптимизировать перерисовку
                    // Используем уникальный a.id, а не индекс массива
                    <tr key={a.id} style={{ borderBottom: '1px solid #f3f4f6' }}>

                        {/* Колонка "Сервер": название + окружение мелким шрифтом */}
                        <td style={{ padding: '15px', verticalAlign: 'middle' }}>
                            <div style={{ fontWeight: 'bold', color: '#111827', fontSize: '16px' }}>{a.name}</div>
                            <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '2px' }}>{a.env}</div>
                        </td>

                        {/* IP в моноширинном шрифте и сером фоне — так удобнее читать адреса */}
                        <td style={{ padding: '15px', verticalAlign: 'middle' }}>
                                <span style={{
                                    backgroundColor: '#f3f4f6',
                                    padding: '4px 8px',
                                    borderRadius: '6px',
                                    fontFamily: 'monospace',
                                    fontSize: '14px',
                                    color: '#374151'
                                }}>
                                    {a.ip}
                                </span>
                        </td>

                        {/* Роль: если пустая — показываем прочерк (оператор ||) */}
                        <td style={{ padding: '15px', color: '#4b5563', verticalAlign: 'middle' }}>
                            {a.role || '-'}
                        </td>

                        {/* Статус: применяем динамические стили из getStatusStyle */}
                        <td style={{ padding: '15px', verticalAlign: 'middle' }}>
                                <span style={{
                                    padding: '6px 12px',
                                    borderRadius: '20px',
                                    ...getStatusStyle(a.status), // Раскрываем объект стилей
                                    fontWeight: 'bold',
                                    fontSize: '14px',
                                    display: 'inline-block'
                                }}>
                                    {a.status}
                                </span>
                        </td>

                        {/* Кнопки: whiteSpace: 'nowrap' не даёт тексту переноситься */}
                        <td style={{ padding: '15px', textAlign: 'right', whiteSpace: 'nowrap', verticalAlign: 'middle' }}>
                            <button
                                onClick={() => onEdit(a)} // Передаём ВЕСЬ объект сервера наверх
                                style={{
                                    marginRight: '8px',
                                    padding: '8px 16px',
                                    backgroundColor: '#3b82f6',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    fontWeight: 'bold',
                                    fontSize: '14px'
                                }}
                            >
                                Изменить
                            </button>
                            <button
                                // Передаём только ID — этого достаточно для удаления
                                onClick={() => onDelete(a.id)}
                                style={{
                                    padding: '8px 16px',
                                    backgroundColor: '#ef4444',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    fontWeight: 'bold',
                                    fontSize: '14px'
                                }}
                            >
                                Удалить
                            </button>
                        </td>
                    </tr>
                ))}

                {/* Условный рендеринг: если массив пустой — показываем сообщение */}
                {assets.length === 0 && (
                    <tr>
                        <td colSpan="5" style={{ padding: '40px', textAlign: 'center', color: '#9ca3af' }}>
                            Список пуст
                        </td>
                    </tr>
                )}
                </tbody>
            </table>
        </div>
    );
}