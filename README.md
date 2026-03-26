# 🐾 PetShop Scheduler 

Um sistema de agendamento inteligente para pet shops 🐶✂️  
Desenvolvido para organizar atendimentos de forma simples, visual e eficiente.

---

## 🎯 Sobre o projeto

O **Hair Day** é uma aplicação web que permite gerenciar agendamentos de serviços para pets, como banho, tosa e cuidados gerais.

O sistema organiza automaticamente os horários por período do dia, evita conflitos de agenda e melhora a experiência de uso com regras inteligentes de disponibilidade.

---

## ✨ Funcionalidades

- 📅 Visualização de agenda por data
- 🐶 Cadastro de atendimento (tutor + pet + serviço)
- ⏰ Organização automática por período:
  - 🌅 Manhã (09h - 12h)
  - 🌞 Tarde (13h - 18h)
  - 🌙 Noite (19h - 21h)
- 🚫 Bloqueio de horários já ocupados
- ⏳ Restrição de horários em tempo real
- ❌ Cancelamento de agendamentos
- 🧠 Validação completa dos dados

---

## ⚙️ Regras de negócio

- Apenas horários entre **09:00 e 21:00** são permitidos
- Não é possível agendar horários já ocupados
- Para o dia atual:
  - Apenas horários futuros são liberados
- Para dias futuros:
  - Todos os horários estão disponíveis

---

## 🛠️ Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript (ES Modules)
- Day.js
- JSON Server (API fake)

---

---

## 🔄 Fluxo da aplicação

1. A página carrega com os agendamentos do dia atual
2. O usuário pode trocar a data da agenda
3. Ao criar um agendamento:
   - Os dados são validados
   - O sistema verifica conflitos de horário
   - O agendamento é salvo na API
4. A interface é atualizada automaticamente
5. O usuário pode cancelar um agendamento a qualquer momento

---

## 🚀 Como rodar o projeto

### 📥 Clonar repositório
```bash
git clone https://github.com/seu-usuario/seu-repo.git
```
```bash
npm install
```
```bash
npx json-server server-json
```
```bash
npm run dev
```

## 🧠 Aprendizados

### Este projeto envolve conceitos importantes de desenvolvimento front-end:

- Manipulação de DOM
- Estruturação com módulos
- Consumo de API (fetch)
- Tratamento de datas com Day.js
- Eventos e interações
- Regras de negócio no front-end
- Renderização dinâmica de listas

## 👨‍💻 Autor

- Desenvolvido por Artur Ribeiro 🚀
