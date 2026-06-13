# GSO Tecnologia - Loja de Produtos Digitais

Uma plataforma de e-commerce para venda de cursos online e ebooks, construída com React e Vite.

## 📋 Estrutura do Projeto

### **App.jsx** - Componente Principal
Gerencia a renderização geral da aplicação com:
- **Dados dos produtos**: Array `productsData` com 4 produtos (ID, título, descrição, preço, imagem)
- **Renderização com map()**: Itera sobre os produtos e passa cada um para o componente `Produtos`
- **Layout de seções**: Hero, grid de produtos e footer

### **Componentes**

#### **Navbar.jsx**
Menu de navegação com:
- Logo "GSO Tecnologia"
- Links de navegação (Início, Cursos, Ebooks, Contato)

#### **Produtos.jsx**
Card reutilizável que exibe cada produto:
- Imagem do produto
- Tag de categoria (Curso Online/Ebook)
- Título e descrição
- Preço formatado em BRL com `toLocaleString()`
- Botão "Comprar" com alerta ao clicar

#### **Footer.jsx**
Rodapé da página

## 🎯 Conceitos React Utilizados

- **Componentes funcionais**: Todos os componentes são funções
- **Props**: Produtos recebem dados via destructuring `{product}`
- **Map para listas**: Renderização dinâmica de produtos
- **Event handlers**: Onclick no botão Comprar dispara alerta
- **Formatação de dados**: Função utilitária para converter preços em moeda BRL

## 🎨 Migração de HTML/CSS/JavaScript

O projeto foi estruturado de HTML simples com divs estáticas para componentes React reutilizáveis:
- Dados antes hardcoded em HTML agora em estado JavaScript
- Lógica de formatação encapsulada em funções
- Componentes dinâmicos via props ao invés de copiar HTML
