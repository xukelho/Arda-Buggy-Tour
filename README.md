# ArdaBuggyTour

Website bilingue da ArdaBuggyTour, uma experiência de passeios guiados de buggy 4x4 em Castelo de Paiva.

## Desenvolvimento local

```bash
npm install
npm run dev
```

O site fica disponível em `http://localhost:3000`.

## Build estático

```bash
npm run build
```

O resultado é gerado em `out/` e pode ser servido por qualquer alojamento estático.

## GitHub Pages

O workflow em `.github/workflows/pages.yml` compila e publica automaticamente o site quando existe um novo commit na branch `main`. Antes da primeira publicação, selecione **GitHub Actions** em **Settings → Pages → Build and deployment → Source**.
