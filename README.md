# 🐾 Patinhas Felizes – Site de Petshop (Fase 2)

Projeto da disciplina **Fundamentos de Sistemas Web**.
**Autor:** Ramario L. Rodrigues

🔗 **Site publicado:** https://romaszw.github.io/petshop-patinhas-felizes/

Nesta fase o site da Fase 1 ganhou **Bootstrap 5**, **CSS próprio** (tema branco, azul e rosa), **JavaScript**, formulário de **cadastro de cliente e pet**, **agendamento** de banho e tosa e recursos de **acessibilidade**.

## Páginas e funcionalidades

| Página | Arquivo | O que faz |
|---|---|---|
| Início | `index.html` | Carrossel com 3 destaques, saudação conforme a hora (bom dia/tarde/noite) e cartões de atalho. |
| Produtos | `produtos.html` | 3 categorias com 2 produtos cada (foto, descrição e valor) e filtro por categoria. |
| Serviços | `servicos.html` | Banho e tosa com valor por porte e informação de tele-busca. |
| Agendar | `agendamento.html` | Cadastro do cliente e do pet, escolha do serviço, método (tele-busca ou entrega no local) e data/horário pelo calendário. |
| Contato | `contato.html` | Endereço, telefone, e-mail e horários. |

Em todas as páginas: relógio, aviso **Aberto/Fechado agora** (calculado pelo horário de funcionamento) e botões de acessibilidade.

## Estrutura de arquivos

```
├── index.html, produtos.html, servicos.html, agendamento.html, contato.html
├── css/estilo.css   # tema e ajustes sobre o Bootstrap
├── js/app.js        # todas as funções JavaScript (comentadas)
└── img/             # banners do carrossel e imagens dos produtos (SVG)
```

## Formulário e agendamento

- Campos: nome, CPF, data de nascimento, sexo (radio), telefone, e-mail, CEP, endereço; nome, espécie, raça, idade (number), porte do pet; checkboxes, textarea, serviço, método, data (calendário) e horário.
- Atributos usados: `required`, `placeholder`, `type` (email, tel, number, date), `min`/`max`, `maxlength`, `autocomplete`, `inputmode`.
- JavaScript: máscaras de CPF, telefone e CEP; validação do CPF; calendário que bloqueia domingos e dias passados; horários gerados conforme o dia (sábado até 17h; horários que já passaram não aparecem); valor estimado por serviço e porte; resumo do agendamento na tela.
- Não há servidor: os dados ficam apenas no navegador (`localStorage`).

## Acessibilidade (deficientes visuais)

- Atributo `alt` descritivo em todas as imagens, inclusive nos slides do carrossel.
- Link "Pular para o conteúdo principal" para teclado e leitores de tela.
- Todos os campos com `label`; mensagens com `aria-live`; resumo do agendamento anunciado ao ser exibido.
- Botões **A-** / **A+** (tamanho da letra) e **Alto contraste**, com a escolha lembrada no navegador.
- Foco visível, cores com bom contraste e idioma da página declarado (`lang="pt-BR"`).

## Como publicar

Envie todos os arquivos e pastas para o repositório e ative o GitHub Pages em **Settings → Pages** (branch `main`, pasta `/ (root)`).
