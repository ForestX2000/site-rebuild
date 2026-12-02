# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

## Деплой на Google Pages (статический хостинг)

### Причина ошибки MIME `application/octet-stream`

В продакшене загружался исходный `index.html` из корня проекта, который ссылался на `/src/main.tsx`. Статический хостинг отдаёт `.tsx` как `application/octet-stream`, браузер блокирует такие ES-модули.

**Локально всё работает**, потому что Vite dev-сервер компилирует `.tsx` в JS на лету и отдаёт с правильным MIME-типом.

### Правильный деплой

1. Соберите проект:
   ```bash
   npm run build
   ```
   Это создаст папку `dist/` с готовыми статическими файлами (`index.html`, хешированные `.js`/`.css` в `assets/`).

2. **Деплойте содержимое папки `dist/` в корень сайта**, а не сам репозиторий.
   - На Google Pages / хостинге загружайте файлы из `dist/` напрямую в корень домена `forestinc.ru`.
   - Не загружайте папку `src/`, не загружайте корневой `index.html` из репозитория — в `dist/` уже лежит правильный.

3. Убедитесь, что CNAME = `forestinc.ru` (файл `CNAME` в корне репозитория).

После деплоя браузер будет загружать `/assets/index-<hash>.js` с правильным MIME-типом `application/javascript`, и ошибка исчезнет.
