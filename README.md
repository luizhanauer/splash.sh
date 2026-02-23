<div align="center">
  <img src="public/logo.svg" alt="Splash.sh Logo" width="120" height="120">
  
  # Splash.sh 💦
  
  **O Construtor Visual Definitivo para Terminal MOTD e BashBoards.**

  [![Vue.js](https://img.shields.io/badge/Vue.js-3.x-4FC08D?style=for-the-badge&logo=vue.js&logoColor=white)](https://vuejs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![Vitest](https://img.shields.io/badge/Vitest-Testing-729B1B?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)

  [Demonstração Ao Vivo](https://luizhanauer.github.io/splash.sh/) • [Reportar Bug](https://github.com/luizhanauer/splash.sh/issues) • [Contribuir](https://github.com/luizhanauer/splash.sh/pulls)
</div>

---

## 🚀 Sobre o Projeto

O **Splash.sh** é uma ferramenta web desenhada para Administradores de Sistemas, Engenheiros DevOps e entusiastas do Linux. Ele permite desenhar telas de boas-vindas épicas (Message of the Day) para servidores SSH diretamente no navegador, exportando um script `.sh` puro, limpo e sem dependências.

O que você vê na interface visual é **exatamente** o que será renderizado no terminal nativo.

### ✨ Principais Funcionalidades

* **🎨 Customização de Cores ANSI:** Defina cores granulares para títulos, bordas, chaves e valores.
* **📊 Tabelas Dinâmicas Inteligentes:** O motor de renderização usa `printf` no Bash para garantir que comandos dinâmicos (como `$(uptime)`) não quebrem o layout das bordas.
* **🖼️ Conversor de Imagem para ANSI Art:** Faça upload de qualquer imagem e converta-a instantaneamente para blocos *True Color Half-Block* (`▀`) renderizáveis no terminal.
* **✨ Paleta de Símbolos Unicode:** Um modal rápido para copiar ícones, blocos de sombreamento e caracteres geométricos com um clique.
* **🔗 Compartilhamento via URL (State Sync):** Toda a arquitetura do seu painel é codificada em Base64 na URL. Partilhe seus templates de servidor com a sua equipa apenas copiando o link!
* **🔄 Reordenação (Drag & Drop):** Suba, desça e exclua painéis facilmente.

---

## 🛠️ Como usar o Script Gerado no Servidor

Após criar o seu layout e clicar em **"Baixar .sh"**, você obterá o ficheiro `splash.sh`. Como ele executa comandos Bash em tempo real, **não o coloque no ficheiro estático `/etc/motd`**. 

Em vez disso, use uma das abordagens abaixo:

### Opção 1: Saudação Global (Para todos os utilizadores)
Coloque o script no diretório `profile.d`. Ele será executado toda vez que alguém fizer login.
```bash
# Copie o ficheiro para o servidor
scp splash.sh usuario@seu-servidor:/tmp/

# No servidor, mova para profile.d e dê permissão de execução
sudo mv /tmp/splash.sh /etc/profile.d/
sudo chmod +x /etc/profile.d/splash.sh

```

### Opção 2: Saudação Pessoal (Apenas para o seu utilizador)

Chame o script a partir do seu `.bashrc` ou `.zshrc`.

```bash
# Dê permissão de execução
chmod +x splash.sh

# Mova para uma pasta oculta
mv splash.sh ~/.splash.sh

# Adicione no final do seu bashrc
echo "~/.splash.sh" >> ~/.bashrc
source ~/.bashrc

```

---

## 💻 Desenvolvimento Local

O projeto foi construído seguindo rigorosos padrões de **Clean Code**, **Domain-Driven Design (DDD)** focado no Frontend, e **Object Calisthenics** (eliminação de `else`, encapsulamento de primitivos e uso de *Strategy Patterns* para os geradores Bash).

### Pré-requisitos

* Node.js (v18+)
* NPM ou Yarn

### Instalação

1. Clone o repositório:

```bash
git clone https://github.com/luizhanauer/splash.sh.git

cd splash.sh
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

### Executando os Testes Automatizados

O projeto utiliza **Vitest** para garantir a estabilidade do motor de geração Bash (Domain Logic) e gerenciamento de estado.

```bash
# Rodar os testes em modo Watch
npm run test
```

### Build para Produção

```bash
npm run build
```

---

## 📂 Arquitetura do Projeto

* `/src/composables/useMotd.ts`: O coração da aplicação. Contém a lógica de domínio, o padrão Strategy para conversão de componentes em Bash/HTML, e o State Sync da URL.
* `/src/components/`: Componentes Vue isolados, incluindo o construtor principal, o editor individual de itens e o modal de Unicode.
* `/src/types/motd.ts`: Contratos de tipagem estrita do TypeScript.

---

## 🤝 Contribuição

Contribuições são bem-vindas! Se você encontrar algum problema ou tiver sugestões para melhorar a aplicação, sinta-se à vontade para abrir uma issue ou enviar um pull request.

Se você gostou do meu trabalho e quer me agradecer, você pode me pagar um café :)

<a href="https://www.paypal.com/donate/?hosted_button_id=SFR785YEYHC4E" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" style="height: 40px !important;width: 150px !important;" ></a>

## Licença

Este projeto está licenciado sob a Licença MIT. Consulte o arquivo LICENSE para obter mais informações.

---

<div align="center">
Feito com 💻 e ☕ por <a href="https://github.com/luizhanauer">Luiz Hanauer</a>.
</div>

```
