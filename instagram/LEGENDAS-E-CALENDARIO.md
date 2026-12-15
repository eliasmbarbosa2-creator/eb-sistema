# Instagram da EB Energia: legendas, hashtags e calendário

Nada aqui menciona CFT ou TRT: isso só entra depois do registro no CRT-MG.

- Posts (1080×1350): `instagram/posts/`
- Capas dos destaques (1080×1920): `instagram/destaques/`
- Logo e fotos de perfil: `instagram/marca/`
  - `perfil-fundo-escuro.png` e `perfil-fundo-claro.png`: foto de perfil (a logo cabe inteira no círculo)
  - `logo-eb-energia-clara.png` (para fundo escuro) e `logo-eb-energia-escura.png` (para fundo claro): sem fundo, para adesivo, ícone etc.
  - `logo-eb-energia-clara-subtitulo.png` e `logo-eb-energia-escura-subtitulo.png`: com "Projetos e Instalações Elétricas", para cartão, uniforme, fachada e documentos

Para mudar um texto das artes: edite `instagram/gerar/conteudo.mjs` e rode `node instagram/gerar/gerar.mjs` (a logo: `node instagram/gerar/logo.mjs`).

## Arrumar o perfil

1. **Nome de usuário:** `@ebenergia` ✅
2. **Nome:** `EB Energia | Eletricista BH` (máx. 30 caracteres). O campo nome entra na busca, e "eletricista BH" é o que o cliente digita. O subtítulo vai na 1ª linha da bio.
3. **Categoria:** *Eletricista* ou *Serviço de eletricidade*. Tire o "Perfil gerado por IA", se foi marcado.
4. **Foto de perfil:** `marca/perfil-fundo-escuro.png` (combina com as artes) ou `marca/perfil-fundo-claro.png`.
5. **Bio** (até 150 caracteres):
   ```
   ⚡ Projetos e Instalações Elétricas
   👷 Elias Barbosa · Técnico em Eletrotécnica
   🏠 Residencial · Comercial · Industrial
   📍 BH e região · Orçamento 👇
   ```
6. **Link:** `https://ebenergia.vercel.app` (título: *Site e orçamento*) e botão de contato **WhatsApp**.
7. **Endereço:** não mostre endereço; a bio já diz "Belo Horizonte e região".
8. **Destaques:** poste cada capa (`destaques/destaque-*.png`) como story, adicione ao destaque e escolha a capa. Nomes: *Trabalhos*, *Quadros*, *Dicas*, *Orçamento*.
9. Apague ou arquive o post antigo com a logo "Instalações Elétricas".
10. No sistema: **Dados da empresa** → Nome `EB Energia`, Instagram com o @ novo → Salvar.

Hashtags locais usadas nas legendas: #EletricistaBH #BeloHorizonte #BHeRegiao. Em post de trabalho feito em outra cidade, acrescente a cidade (ex.: #Contagem, #SantaLuziaMG, #Betim).

---

## Post 1 · Apresentação (carrossel, 3 artes) — `posts/01-apresentacao`

```
EB Energia: projetos e instalações elétricas em BH e região ⚡

Sou o Elias Barbosa, técnico em eletrotécnica. Tenho experiência na manutenção elétrica da UFMG, nas equipes técnica e de execução, e em obras residenciais, prediais, industriais e galpões: a prática de quem conhece a norma e sabe aplicá-la.

Trabalho com:
🔹 Projetos elétricos: quadro de cargas e divisão de circuitos
🔹 Quadros de comando e partida de motores
🔹 Instalações e reformas: troca de quadro, tomadas, chuveiros e iluminação

Atendo residências, comércios e indústrias, sempre seguindo a NBR 5410, com quadro identificado e orçamento por escrito.

Por aqui vou mostrar trabalhos reais e dicas para deixar a sua instalação mais segura. Siga o perfil e ative as notificações!

📲 Orçamento pelo WhatsApp ou pelo site: link na bio.

#EletricistaBH #BeloHorizonte #BHeRegiao #InstalacoesEletricas #Eletricista #ProjetoEletrico #QuadroDeComando #Eletrotecnica #SegurancaEletrica
```

## Post 2 · Como funciona o atendimento (carrossel, 6 artes) — `posts/02-como-funciona-o-atendimento`

```
Como funciona o atendimento da EB? Simples, em 4 etapas 👇

1️⃣ Pedido: você conta o que precisa pelo WhatsApp, pelo site ou por direct. Fotos ajudam muito!
2️⃣ Visita técnica: avalio a instalação e o local no dia combinado. Em serviços simples, dá para orçar só pelas fotos.
3️⃣ Orçamento: você recebe a proposta em PDF com materiais, mão de obra, prazo e pagamento, e pode aprovar online.
4️⃣ Execução: serviço conforme a NBR 5410, quadro identificado, teste final e local limpo. Com garantia do serviço.

Peça o seu orçamento pelo link na bio 📲

#EletricistaBH #BeloHorizonte #BHeRegiao #OrcamentoEletrico #Eletricista #InstalacaoEletrica #ReformaEletrica
```

## Post 3 · Dica: DR no quadro (carrossel, 7 artes) — `posts/03-dicas-dr-no-quadro`

```
O seu quadro tem DR? 🤔

O DR (Dispositivo Diferencial Residual) é o equipamento que protege as PESSOAS contra choque elétrico. Ele percebe quando uma parte da corrente "escapa" e desliga o circuito em milésimos de segundo.

⚠️ Disjuntor e DR são coisas diferentes: o disjuntor protege os cabos, o DR protege você.

✅ A NBR 5410 exige DR de 30 mA nos circuitos de banheiros, cozinhas, lavanderias, áreas externas e áreas molhadas.
✅ Teste todo mês: aperte o botão "T". Ele tem que desarmar na hora.
❌ O DR desarma sozinho? Nunca retire! Ele está avisando que tem fuga de corrente. O certo é achar a causa.

Salve este post 🔖 e mande para quem precisa ver.
Seu quadro não tem DR? Chama no WhatsApp: link na bio.

#DR #DispositivoDR #NBR5410 #SegurancaEletrica #ChoqueEletrico #QuadroDeDistribuicao #EletricistaBH #BeloHorizonte #BHeRegiao #DicaDeEletricista
```

## Post 4 · Dica: instalação sobrecarregada (carrossel, 6 artes) — `posts/04-dicas-instalacao-sobrecarregada`

```
6 sinais de que a sua instalação elétrica está sobrecarregada ⚠️

01. Disjuntor desarmando com frequência
02. Tomada, plugue ou espelho quente ou escurecido
03. Cheiro de queimado ou de plástico derretido
04. Luz que pisca ou enfraquece ao ligar um aparelho
05. Benjamim (adaptador de tomadas) e extensão como solução fixa
06. Cabos quentes, ressecados ou cheios de emendas

🚫 E o erro mais comum: trocar o disjuntor por um maior. O disjuntor protege o cabo. Se o cabo continua o mesmo, ele vai esquentar e o disjuntor não desarma mais.

Reconheceu algum sinal? Faça uma avaliação antes que vire problema. Link na bio 📲

#SobrecargaEletrica #SegurancaEletrica #Disjuntor #InstalacaoEletrica #CurtoCircuito #EletricistaBH #BeloHorizonte #BHeRegiao #DicaDeEletricista
```

## Post 5 · Dica: o que é TRT — **SÓ DEPOIS DO REGISTRO NO CRT-MG**

A arte não é gerada por enquanto (está em `POSTS_DEPOIS_DO_REGISTRO`, no `gerar/conteudo.mjs`).

```
Você sabe o que é TRT? 📄

TRT é o Termo de Responsabilidade Técnica: o documento em que o técnico registrado no CFT assume oficialmente a responsabilidade pelo projeto ou serviço. Fica registrado quem fez, o quê e onde.

É como a ART dos engenheiros, só que emitida pelo técnico industrial, no Sistema CFT/CRTs.

Quando faz diferença:
🔹 Projetos elétricos: quadro de cargas e divisão de circuitos
🔹 Montagem de quadros e painéis de comando
🔹 Laudos, vistorias e manutenções
🔹 Quando a concessionária, a prefeitura, o condomínio ou a seguradora pedem

Na EB, os serviços saem com TRT. Você sabe exatamente quem responde pelo trabalho.

#TRT #CFT #TecnicoEmEletrotecnica #ProjetoEletrico #ResponsabilidadeTecnica #EletricistaBH #BeloHorizonte #BHeRegiao
```

## Post 6 · Antes e depois (modelo) — `posts/06-modelo-antes-e-depois`

As artes 02 e 03 estão com o espaço da foto vazio. Duas formas de usar:
- **Mais fácil:** me mande as fotos do antes e do depois (em pé, de preferência) e eu gero as artes prontas.
- **Sozinho, no Canva:** crie um design 1080×1350, coloque a foto, e por cima a moldura `posts/07-molduras-antes-e-depois/01.png` (antes) ou `02.png` (depois). A área da foto é transparente.

Dica de foto: mesmo ângulo e mesma distância no antes e no depois, celular em pé, quadro inteiro aparecendo, sem flash estourado.

```
Antes e depois ⚡ Troca de quadro em [bairro], [cidade].

Como estava: [cabos soltos, sem DR, sem identificação…]
Como ficou: quadro novo, organizado, com DR, DPS e cada circuito identificado.

✅ Substituição do quadro de distribuição
✅ Instalação de DR e DPS
✅ Divisão e identificação dos circuitos
✅ Teste final de todos os circuitos

Arraste para ver o resultado 👉
Quer o mesmo na sua casa ou empresa? Orçamento pelo link da bio.

#AntesEDepois #QuadroDeDistribuicao #QuadroEletrico #EletricistaBH #BeloHorizonte #BHeRegiao #InstalacoesEletricas
```

Peça licença ao cliente antes de postar e não mostre número da casa, placa de carro ou rosto.

---

## Calendário do primeiro mês (17/12/2026 a 14/01/2027)

Ritmo: **2 posts por semana (terça e quinta, por volta das 19h)** + stories 3 vezes por semana. É melhor manter esse ritmo o mês inteiro do que postar muito na primeira semana e parar.

| Data | O que postar | Observação |
|---|---|---|
| até 16/12 | Arrumar o perfil (nome, @, foto, bio, link, destaques) | Ver "Arrumar o perfil" |
| **Qui 17/12** | **Post 1 Apresentação** + **Post 2 Como funciona** | Os dois no mesmo dia: quem entrar no perfil já entende o que você faz. Story: "Chegamos no Instagram!" |
| Sex 18/12 | Story | Divulgue o @ no status do WhatsApp e nos grupos do bairro |
| **Ter 22/12** | **Dica de Natal: pisca-pisca e extensões** | Foto de um benjamim (adaptador de tomadas) cheio ou reels. Legenda abaixo |
| Qui 24/12 | Story de boas festas | Sem post no feed |
| **Ter 29/12** | **Post 3 DR no quadro** | Story com enquete: "Seu quadro tem DR? Sim / Não sei" |
| Qui 31/12 | Story de feliz ano novo + "agenda de janeiro aberta" | Link para o orçamento |
| **Ter 05/01** | **Antes e depois nº 1** | Com fotos reais de um trabalho seu |
| **Qui 07/01** | **Post 4 Sobrecarga** | Verão = ar-condicionado e ventilador ligados: tema certo na hora certa. Story: caixa de perguntas |
| Sáb 09/01 | Story | Responder as perguntas da caixinha → destaque *Dicas* |
| **Ter 12/01** | **Reels curto (15–30 s):** apertando o botão "T" do DR | Celular em pé. Legenda: "Você testa o DR da sua casa? Deveria, todo mês." |
| **Qui 14/01** | **Antes e depois nº 2** (de preferência um quadro de comando) | Story: bastidores → destaque *Quadros* |

Legenda da dica de Natal (22/12):
```
Pisca-pisca, árvore e luzes na varanda? 🎄 Cuidado com a sobrecarga!

🔹 Não ligue vários enfeites no mesmo benjamim (adaptador de tomadas)
🔹 Use extensão com cabo de bitola adequada, sem emendas, e desenrole toda
🔹 Na área externa, só produto próprio para uso externo, em tomada protegida por DR
🔹 Desligue os enfeites ao sair de casa e na hora de dormir
🔹 Tomada ou plugue esquentando? Desligue na hora

Boas festas com segurança! ⚡

#NatalSeguro #PiscaPisca #SegurancaEletrica #EletricistaBH #BeloHorizonte #BHeRegiao
```

### Rotina rápida
- **Responda todo comentário e direct no mesmo dia.** Pedido de orçamento que chegar pelo direct: cadastre em **Clientes** no sistema, como os outros.
- **Toda semana, guarde 2 ou 3 fotos** dos serviços (antes, durante e depois). É o conteúdo que mais gera cliente.
- **No fim do mês**, veja em *Painel profissional → Insights* quais posts tiveram mais salvamentos e compartilhamentos e faça mais daquele tipo.
