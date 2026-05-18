import { useState, useEffect } from 'react';

// Компонент принимает два пропса:
// onSubmit — функция из App.jsx, которая добавляет/обновляет данные в общий массив
// editData — объект сервера, если нажали кнопку "Изменить" (иначе null)
export default function AssetForm({ onSubmit, editData }) {
    // Храню данные формы в одном объекте. Так удобнее обновлять отдельные поля
    const [formData, setFormData] = useState({
        name: '', ip: '', role: '', env: 'prod', status: 'active'
    });

    // Срабатывает только когда меняется editData.
    // Если передали данные для редактирования — заполняю форму.
    // Если нажали "Отмена" или добавили новый — чищу поля.
    useEffect(() => {
        if (editData) setFormData(editData);
        else setFormData({ name: '', ip: '', role: '', env: 'prod', status: 'active' });
    }, [editData]); // Важно указать зависимость, иначе React не отследит изменение пропса

    const handleSubmit = (e) => {
        e.preventDefault(); // Предотвращаем перезагрузку страницы при отправке формы

        // Простейшая валидация: не отправляем, если пустые обязательные поля
        if (!formData.name || !formData.ip) return;

        onSubmit(formData); // Передаём собранные данные наверх в App.jsx

        // После добавления нового сервера очищаем форму.
        // При редактировании оставляем данные как есть, чтобы пользователь видел, что изменил.
        if (!editData) setFormData({ name: '', ip: '', role: '', env: 'prod', status: 'active' });
    };

    return (
        <form onSubmit={handleSubmit} style={{
            backgroundColor: 'white',
            padding: '25px',
            borderRadius: '20px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
            <h2 style={{marginTop: 0, color: '#059669', marginBottom: '20px', fontSize: '20px'}}>
                {editData ? '✏️ Редактировать' : ' Добавить сервер'}
            </h2>

            <div style={{display: 'flex', flexDirection: 'column', gap: '15px'}}>
                {/* Управляемые компоненты: значение поля = значение из стейта */}
                <div>
                    <label style={{display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151'}}>Название</label>
                    <input
                        value={formData.name}
                        // {...formData} копирует старые поля, меняем только name
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        style={{width: '100%', padding: '12px', border: '2px solid #e5e7eb', borderRadius: '12px', fontSize: '16px', boxSizing: 'border-box'}}
                        placeholder="web-server-01"
                        required // Атрибут HTML5: браузер сам не даст отправить пустое поле
                    />
                </div>

                <div>
                    <label style={{display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151'}}>IP Адрес</label>
                    <input
                        value={formData.ip}
                        onChange={e => setFormData({...formData, ip: e.target.value})}
                        style={{width: '100%', padding: '12px', border: '2px solid #e5e7eb', borderRadius: '12px', fontSize: '16px', boxSizing: 'border-box'}}
                        placeholder="192.168.1.1"
                        required
                    />
                </div>

                <div>
                    <label style={{display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151'}}>Роль</label>
                    <input
                        value={formData.role}
                        onChange={e => setFormData({...formData, role: e.target.value})}
                        style={{width: '100%', padding: '12px', border: '2px solid #e5e7eb', borderRadius: '12px', fontSize: '16px', boxSizing: 'border-box'}}
                        placeholder="Database, Cache..."
                    />
                </div>

                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px'}}>
                    <div>
                        <label style={{display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151'}}>Окружение</label>
                        <select
                            value={formData.env}
                            onChange={e => setFormData({...formData, env: e.target.value})}
                            style={{width: '100%', padding: '12px', border: '2px solid #e5e7eb', borderRadius: '12px', fontSize: '16px'}}
                        >
                            <option value="prod">Production</option>
                            <option value="stage">Staging</option>
                            <option value="dev">Development</option>
                        </select>
                    </div>
                    <div>
                        <label style={{display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151'}}>Статус</label>
                        <select
                            value={formData.status}
                            onChange={e => setFormData({...formData, status: e.target.value})}
                            style={{width: '100%', padding: '12px', border: '2px solid #e5e7eb', borderRadius: '12px', fontSize: '16px'}}
                        >
                            <option value="active">Active</option>
                            <option value="maintenance">Maintenance</option>
                            <option value="down">Down</option>
                        </select>
                    </div>
                </div>
            </div>

            <button type="submit" style={{
                width: '100%',
                marginTop: '25px',
                padding: '15px',
                backgroundColor: '#10b981',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '18px',
                fontWeight: 'bold',
                cursor: 'pointer'
            }}>
                {editData ? '💾 Сохранить' : ' Добавить'}
            </button>
        </form>
    );
}