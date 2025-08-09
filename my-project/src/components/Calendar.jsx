import React from 'react';
import { Calendar, Badge } from 'antd';
import moment from 'moment';
import 'moment/locale/pt-br'; // Ajusta para português

// Defina aqui seu mapa de eventos, chave em formato YYYY-MM-DD
const eventsMap = {
  '2025-07-20': [
    { type: 'warning', content: 'Prova de matemática' },
    { type: 'success', content: 'Teatro' },
    { type: 'processing', content: 'Curso de guitarra' },
  ],
  '2025-07-21': [
    { type: 'success', content: 'Viagem para São Paulo' },
  ],
  // adicione mais datas conforme necessário
};

// Retorna lista de eventos para uma data
function getListData(value) {
  const dateKey = value.format('YYYY-MM-DD');
  return eventsMap[dateKey] || [];
}

// Renderiza badges nas células do calendário
function dateCellRender(value) {
  const listData = getListData(value);
  return (
    <ul className="events" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
      {listData.map((item, idx) => (
        <li key={idx} style={{ marginBottom: 4 }}>
          <Badge status={item.type} text={item.content} />
        </li>
      ))}
    </ul>
  );
}

const NoticeCalendar = () => {
  return (
    <div style={{ width: 1000, margin: '0 auto', padding: 20 }}>
      <Calendar
        mode="month"
        dateCellRender={dateCellRender}
        // para lidar com seleção, adicionar value e onSelect se desejar
      />
    </div>
  );
};

export default NoticeCalendar;
