import React, { useState, useEffect } from 'react';

const NotificationToggle = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('notificationsEnabled');
    if (saved !== null) {
      setNotificationsEnabled(JSON.parse(saved));
    }
  }, []);

  const toggleNotifications = () => {
    const newState = !notificationsEnabled;
    setNotificationsEnabled(newState);
    localStorage.setItem('notificationsEnabled', JSON.stringify(newState));
  };

  return (
    <div className="fixed bottom-4 left-4 z-50">
      <button
        onClick={toggleNotifications}
        className={`px-4 py-2 rounded-lg shadow-lg text-white font-medium ${
          notificationsEnabled 
            ? 'bg-green-600 hover:bg-green-700' 
            : 'bg-red-600 hover:bg-red-700'
        }`}
        title={notificationsEnabled ? 'Désactiver les notifications' : 'Activer les notifications'}
        style={{ zIndex: 9999 }}
      >
        {notificationsEnabled ? '🔔 ON' : '🔕 OFF'}
      </button>
    </div>
  );
};

export default NotificationToggle;