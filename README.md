# 📱 IT Divulgações — App v2.0

App completo para Android e iOS com:
- 🎵 **Player de música** — ouve faixas MP3 direto no app
- 🌐 **WebPlayer** — usa o player original do site via WebView
- ⬇️ **Download real** — baixa o CD completo com barra de progresso
- 🔔 **Notificações push** — avisa de novos CDs todo dia às 9h
- 📂 **Gerenciador de downloads** — lista e exclui arquivos baixados
- 🔄 **Feed em tempo real** — CDs buscados direto do site

---

## ✅ RODAR NO CELULAR — Passo a Passo

### 1. Instale o Node.js
https://nodejs.org → versão **LTS**

### 2. Instale o Expo Go no celular
- **Android**: https://play.google.com/store/apps/details?id=host.exp.exponent
- **iPhone**: https://apps.apple.com/app/expo-go/id982107779

### 3. Extraia o ZIP e abra o terminal na pasta

```bash
cd itdivulgacoes-v2
```

### 4. Instale as dependências

```bash
npm install
```

### 5. Inicie o app

```bash
npx expo start
```

### 6. Escaneie o QR Code
- **Android**: Abra o Expo Go → "Scan QR Code"
- **iPhone**: Câmera nativa → aponte para o QR

> ⚠️ Celular e computador precisam estar na **mesma rede Wi-Fi**

---

## 📲 Como funciona o Player

O app tem **dois modos** de reprodução:

### Modo 1 — Player nativo (expo-av)
Quando o site expõe links MP3 diretamente na página, o app os extrai e monta uma playlist nativa com:
- Play / Pause / Próxima / Anterior / Stop
- Barra de progresso com seek
- Reprodução em background (tela desligada)

### Modo 2 — WebPlayer (fallback automático)
Quando os MP3s não são encontrados diretamente (o site usa proteção via JavaScript), o app abre o player original do site dentro de um WebView com:
- CSS injetado para remover cabeçalho/rodapé/anúncios
- Fundo escuro igual ao design do app
- O player do site funciona 100% (jPlayer original)

---

## 📦 Gerar APK para distribuição

Para distribuir o app (.apk) sem precisar do Expo Go:

```bash
# Instale o EAS CLI
npm install -g eas-cli

# Crie uma conta grátis em https://expo.dev e faça login
eas login

# Configure (só na primeira vez)
eas build:configure

# Gere o APK (Android)
eas build --platform android --profile preview
```

Você receberá um link para baixar o `.apk` após alguns minutos.

---

## 🗂 Estrutura do Projeto

```
itdivulgacoes-v2/
├── App.js                        ← Navegação principal
├── app.json                      ← Config Expo
├── package.json
└── src/
    ├── components/
    │   └── ITLogo.js             ← Logo SVG fiel ao site
    ├── screens/
    │   ├── HomeScreen.js         ← Feed de CDs do site (real-time)
    │   ├── AlbumDetailScreen.js  ← Detalhe + Player nativo + Download
    │   ├── WebPlayerScreen.js    ← Player WebView do site original
    │   ├── DownloadsScreen.js    ← Gerenciador de downloads
    │   └── NotificationsScreen.js ← Notificações + toggle push
    └── services/
        ├── siteService.js        ← Scraping do site (CDs + faixas MP3)
        └── notifService.js       ← Downloads + notificações push
```

---

## ❓ Problemas Comuns

**`command not found: expo`**
```bash
npm install -g expo-cli
```

**QR Code não conecta**
→ Verifique se o celular e PC estão na **mesma rede Wi-Fi**
→ Tente usar modo "Tunnel": `npx expo start --tunnel`

**Faixas não aparecem no player**
→ O site usa JS dinâmico; o app vai para o WebPlayer automaticamente
→ No WebPlayer o player original do site funciona normalmente

**Download falha**
→ O app oferece abrir a página no navegador automaticamente

---

© IT Divulgações — https://www.itdivulgacoes.com.br
