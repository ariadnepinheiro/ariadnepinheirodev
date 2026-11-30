# ariadnepinheiro.dev

Repositório oficial do site institucional e portfólio profissional de **Ariadne Pinheiro** — **Engenheira de Software Sênior & Forward Deployed AI Engineer**.

🌐 **Site em produção:** [https://ariadnepinheiro.dev](https://ariadnepinheiro.dev) *(Português & Inglês)*

---

## Sobre

Com mais de **19 anos de experiência** no ciclo completo de engenharia de software para ambientes de missão crítica, este projeto reúne minha apresentação executiva, modelos de atuação em consultoria **B2B** e credenciais técnicas em:

- **Inteligência Artificial Aplicada:** Arquitetura e implantação de soluções de IA Generativa, fluxos customizados com LLMs e pipelines de RAG em produção sob conformidade com a LGPD/GDPR.
- **Engenharia de Software & Modernização:** Sistemas sob medida, portais de alta demanda, plataformas **CMS/LMS** e evolução sem parada de monolitos legados em **C#, .NET 10, PHP (Laravel, WordPress, Joomla) e Python**, aplicando *Clean Architecture*, *DDD*, *Arquitetura Hexagonal* e *TDD/BDD*.
- **Dados, Cloud & Governança:** Otimização de bancos relacionais e analíticos (*Oracle SQL, SQL Server, BigQuery*), conteinerização (*Docker/Kubernetes*), automação *CI/CD* (*AWS / Microsoft Azure*), governança de TI (*MBA UFRJ*) e cibersegurança.

---

## Decisões de Engenharia deste Projeto

O site foi projetado intencionalmente sob o princípio de **engenharia enxuta (*zero-bloat*)**, priorizando performance máxima, segurança, acessibilidade e longevidade de manutenção:

- **Zero dependências de runtime:** Construído em **HTML5 semântico**, **CSS3 moderno** e **JavaScript puro**, eliminando *bundle overhead*, vulnerabilidades de cadeia de suprimentos (`node_modules`) e obsolescência de frameworks.
- **Design System com CSS Custom Properties:** Escala tipográfica fluida com `clamp()`, tokens semânticos de cor/espaçamento e suporte nativo a **Modo Claro e Escuro** (sincronizado inicialmente com `prefers-color-scheme` e alternável pelo usuário).
- **Internacionalização (PT-BR / EN):** Detecção automática do idioma do navegador no primeiro acesso com persistência de preferência em `localStorage`, mantendo páginas dedicadas (`index.html` e `en.html`) para indexação limpa por mecanismos de busca (SEO) e ferramentas ATS.
- **Acessibilidade & Progressive Enhancement:** Link de salto para conteúdo principal (`skip-link`), atributos `ARIA` dinâmicos, suporte a navegação por teclado (`Esc` e foco controlado), respeito a `prefers-reduced-motion` e animações de rolagem (`IntersectionObserver`) que mantêm 100% do conteúdo legível mesmo sem JavaScript.
- **Deploy Contínuo (GitOps Simplificado):** Publicação automatizada via **Git Webhook** direto da branch `main` para o servidor de produção, acompanhada de versionamento explícito de ativos estáticos (*cache-busting*) para atualização imediata em CDNs e dispositivos móveis.

---

## Estrutura do Repositório

```text
.
├── .htaccess                # Cabeçalhos HTTP de segurança (CSP, HSTS, COOP/CORP, X-Robots-Tag)
├── .well-known/security.txt # Canal oficial de divulgação responsável (RFC 9116)
├── robots.txt               # Controle de indexação (protege PDFs de busca direta)
├── index.html               # Versão principal em Português (PT-BR)
├── en.html                  # Versão internacional em Inglês (EN)
├── style.css                # Design tokens, fontes locais, layout responsivo e temas
├── app.js                   # Tema, idioma, menu mobile acessível e formulário bilíngue
├── assets/                  # Ilustrações (.webp claro/escuro), favicon (.svg) e CVs (.pdf)
└── fonts/                   # Tipografia auto-hospedada em WOFF2 (Cabinet Grotesk & Satoshi)
```

---

## Execução Local

Por não exigir etapa de *build*, basta servir o diretório raiz com qualquer servidor HTTP estático:

```bash
python3 -m http.server 8000
```

Em seguida, acesse `http://localhost:8000` no navegador.

---

## English Summary

Official source repository for **[ariadnepinheiro.dev](https://ariadnepinheiro.dev)**, the professional website and B2B consulting portfolio of **Ariadne Pinheiro** (*Senior Software Engineer & Forward Deployed AI Engineer*).

Engineered with **zero external runtime dependencies** (semantic HTML5, modern CSS custom properties, and vanilla JavaScript), featuring native **PT/EN localization**, **light/dark themes**, **WCAG-minded accessibility**, and **automated Git webhook deployment** from `main`.

---

## Contato & Links

- **Website:** [ariadnepinheiro.dev](https://ariadnepinheiro.dev)
- **LinkedIn:** [linkedin.com/in/ariadnepinheiro](https://linkedin.com/in/ariadnepinheiro)
- **GitHub:** [github.com/ariadnepinheiro](https://github.com/ariadnepinheiro)
- **ORCID:** [orcid.org/0000-0002-3213-1617](https://orcid.org/0000-0002-3213-1617)
- **E-mail:** [ariadne.pinheiro@gmail.com](mailto:ariadne.pinheiro@gmail.com)

---

© **Corsa Dourada Soluções Digitais** · Ariadne Pinheiro. Todos os direitos reservados sobre identidade visual, textos institucionais e documentos curriculares em `assets/`.
