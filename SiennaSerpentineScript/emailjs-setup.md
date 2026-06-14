
# Настройка EmailJS для отправки email уведомлений

## Шаг 1: Регистрация в EmailJS

1. Перейдите на https://www.emailjs.com/
2. Нажмите "Sign Up" и создайте аккаунт
3. Подтвердите email адрес

## Шаг 2: Создание Email Service

1. В панели управления EmailJS нажмите "Add New Service"
2. Выберите ваш email провайдер (Gmail, Outlook, Yahoo и т.д.)
3. Следуйте инструкциям для подключения вашего email
4. Скопируйте **Service ID**

## Шаг 3: Создание Email Template

1. Перейдите в раздел "Email Templates"
2. Нажмите "Create New Template"
3. Используйте следующий шаблон:

**Subject:** Новая заявка с сайта рольштор

**Content:**
```
Здравствуйте!

Получена новая заявка с сайта:

Имя клиента: {{from_name}}
Телефон: {{from_phone}}
Комментарий: {{message}}

Время получения: {{current_time}}

--
Автоматическое уведомление с сайта рольштор
```

4. Сохраните шаблон и скопируйте **Template ID**

## Шаг 4: Получение Public Key

1. Перейдите в раздел "Account" → "General"
2. Найдите "Public Key" и скопируйте его

## Шаг 5: Обновление кода

В файле `script.js` замените:

- `YOUR_PUBLIC_KEY` на ваш Public Key
- `YOUR_SERVICE_ID` на ваш Service ID  
- `YOUR_TEMPLATE_ID` на ваш Template ID

## Лимиты бесплатного плана

- 200 email в месяц
- Базовая поддержка
- Все основные функции

Этого достаточно для небольшого бизнеса по установке рольштор.

## Пример финального кода

```javascript
emailjs.init({
    publicKey: "your_actual_public_key_here",
});

const response = await emailjs.send(
    'service_gmail_123', // Ваш Service ID
    'template_abc456',   // Ваш Template ID
    templateParams
);
```

## Тестирование

После настройки заполните форму на сайте для проверки отправки email.
