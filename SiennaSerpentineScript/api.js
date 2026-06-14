
// Простой API для обработки контактной формы
// В реальном проекте замените на серверную логику

export async function handleContactForm(formData) {
    // Валидация данных
    if (!formData.name || !formData.phone) {
        throw new Error('Имя и телефон обязательны для заполнения');
    }

    // Здесь должна быть логика отправки данных
    // Например, отправка email, сохранение в базу данных, отправка в CRM
    
    console.log('Получены данные формы:', formData);
    
    // Симуляция задержки сети
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Возвращаем успешный результат
    return {
        success: true,
        message: 'Заявка успешно отправлена!'
    };
}

// Функция для отправки данных в Telegram Bot (опционально)
export async function sendToTelegram(formData) {
    const botToken = 'YOUR_BOT_TOKEN'; // Замените на ваш токен
    const chatId = 'YOUR_CHAT_ID'; // Замените на ваш chat ID
    
    const message = `
🆕 Новая заявка с сайта:
👤 Имя: ${formData.name}
📞 Телефон: ${formData.phone}
💬 Комментарий: ${formData.comment}
    `;
    
    try {
        const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                chat_id: chatId,
                text: message
            })
        });
        
        return response.json();
    } catch (error) {
        console.error('Ошибка отправки в Telegram:', error);
        throw error;
    }
}
