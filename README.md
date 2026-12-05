# letsgetit

Подготовка к ЕНТ и изучение английского. Интерфейс: русский, қазақша, English.
Тестовая версия: вопросы учебные, не официальные.

## Запуск
Откройте `index.html` в браузере. Установка не нужна.

## Публикация на GitHub Pages
1. Создайте репозиторий `letsgetit` (Public).
2. Add file → Upload files: загрузите все файлы в корень репозитория и нажмите Commit changes.
3. Settings → Pages → Source: Deploy from a branch → `main`, `/ (root)` → Save.
4. Через несколько минут сайт появится по адресу `https://ВАШ-ЛОГИН.github.io/letsgetit/`.

## Аккаунты (Supabase)
Вход по логину и паролю с любого устройства.

1. Зарегистрируйтесь на https://supabase.com и создайте проект.
2. SQL Editor → вставьте содержимое `supabase.sql` → Run.
3. Authentication → Sign In / Providers → Email → выключите **Confirm email** → Save.
4. Скопируйте Project URL и publishable (anon) ключ в `config.js`.

Не добавляйте в сайт `service_role` / secret ключ.
Supabase требует адрес почты, поэтому сайт составляет технический из логина. Письма на него не отправляются.
Забытый пароль сбрасывает только владелец проекта.

## Карточки слов
`words.js`: 5000 частых английских слов, уровни по 500. Переводы из Wiktionary через [wiktionary-dict](https://github.com/open-dsl-dict/wiktionary-dict) (CC BY-SA), транскрипции из [ipa-dict](https://github.com/open-dict-data/ipa-dict) (MIT), частотность из [wordfreq](https://github.com/rspeer/wordfreq). Переводы отобраны автоматически, возможны неточности. Произношение озвучивает браузер.

## Как добавить вопросы
Редактируйте `data.js`. `a` — номер правильного ответа, считая с 0.
