# Nexo · Radar de Nichos

Painel web da Nexo para priorizar a prospecção: os melhores **nichos** e **cidades** do Brasil
para vender site e sistema a quem ainda não tem presença digital. Fluxo guiado
**nicho → estado → melhores cidades** (capital + interior), com link direto de busca no Google Maps.

É um site **100% estático** (HTML/CSS/JS puro, sem build). A Vercel serve direto.

## Estrutura
```
index.html            Página do painel
assets/styles.css     Tema esmeralda + dourado, efeitos
assets/app.js         Lógica do fluxo (nicho → estado → cidades), foco do dia
assets/data-niches.js Ranking de nichos (atualizado por pesquisa de mercado)
assets/data-cities.js Cidades por estado (capital + interior), por porte de mercado
assets/logo*.png      Marca Nexo
```

## Rodar localmente
Abra o `index.html` no navegador, ou sirva a pasta:
```
npx serve .
```

## Publicar na Vercel
1. O repositório já está no GitHub.
2. Em vercel.com → **Add New… → Project** → importe este repositório.
3. Framework Preset: **Other** · Build Command: *(vazio)* · Output Directory: *(vazio / raiz)*.
4. **Deploy**. Pronto — a Vercel dá a URL (ex.: `radar-nichos.vercel.app`). Dá para ligar um domínio próprio em Settings → Domains.

## Atualizar o ranking
Os dados ficam em `assets/data-niches.js` e `assets/data-cities.js`. Para atualizar com uma pesquisa
nova, peça ao Nexo: **"atualiza o ranking de nichos"**, e faça commit/push das alterações.

> As notas são indicação de mercado por pesquisa pública (fontes no rodapé do painel), não medição automática.
