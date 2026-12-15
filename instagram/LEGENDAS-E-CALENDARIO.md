# Instagram da EB: legendas, hashtags e calendário

> **Atenção:** o nome da empresa e o calendário serão refeitos quando o nome novo for escolhido. Nada aqui menciona CFT ou TRT até o registro no CRT-MG sair.

As artes estão em `instagram/posts/` (posts 1080×1350) e `instagram/destaques/` (capas 1080×1920 e foto de perfil).
Para mudar um texto das artes: edite `instagram/gerar/conteudo.mjs` e rode `node instagram/gerar/gerar.mjs`.

> Troque **#SuaCidade** pelo nome da sua cidade sem espaço e sem acento (ex.: #SaoJose, #Campinas). Hashtag com a cidade é a que mais traz cliente de verdade.

## Antes do primeiro post

**Sugestões de @** (escolha a que estiver livre): `@eb.instalacoeseletricas` · `@ebinstalacoes` · `@eb.eletrica` · `@ebinstalacoes.eletricas`

1. Crie a conta e mude para **Conta profissional → Empresa** (Configurações → Tipo de conta). Categoria: *Eletricista* ou *Serviço de eletricidade*.
2. **Foto de perfil:** `destaques/foto-de-perfil.png`.
3. **Nome:** `EB Instalações Elétricas | Eletricista` (o campo nome também entra na busca).
4. **Bio** (até 150 caracteres):
   ```
   ⚡ Projetos elétricos, quadros de comando e instalações
   🏠 Residencial · 🏪 Comercial · 🏭 Industrial
   📍 Santa Luzia – MG · Atendo todo o estado
   👇 Peça seu orçamento
   ```
5. **Link:** `https://eb-instalacoes-eletrica.vercel.app` e botão de contato **WhatsApp**.
6. **Destaques:** poste cada capa (`destaques/destaque-*.png`) como story, adicione ao destaque e escolha a capa. Nomes: *Trabalhos*, *Quadros*, *Dicas*, *Orçamento* (nomes curtos aparecem inteiros).
7. No sistema: **Dados da empresa → Instagram** → escreva o @ e salve. Pronto, aparece no site.

---

## Post 1 · Apresentação (carrossel, 3 artes) — `posts/01-apresentacao`

```
Prazer, somos a EB Instalações Elétricas! ⚡

Sou técnico em eletrotécnica e trabalho com:
🔹 Projetos elétricos e aumento de carga
🔹 Quadros de comando e partida de motores
🔹 Instalações e reformas: troca de quadro, tomadas, chuveiros e iluminação

Atendo residências, comércios e indústrias, sempre seguindo a NBR 5410, com quadro identificado e orçamento por escrito.

Por aqui vou mostrar trabalhos reais e dicas para deixar a sua instalação mais segura. Siga o perfil e ative as notificações!

📲 Orçamento pelo WhatsApp ou pelo site: link na bio.

#EletricistaSuaCidade #SuaCidade #InstalacoesEletricas #Eletricista #ProjetoEletrico #QuadroDeComando #Eletrotecnica #SegurancaEletrica
```

## Post 2 · Como funciona o atendimento (carrossel, 6 artes) — `posts/02-como-funciona-o-atendimento`

```
Como funciona o atendimento da EB? Simples, em 4 etapas 👇

1️⃣ Pedido: você conta o que precisa pelo WhatsApp, pelo site ou por direct. Fotos ajudam muito!
2️⃣ Visita técnica: avalio a instalação e o local no dia combinado. Em serviços simples, dá para orçar só pelas fotos.
3️⃣ Orçamento: você recebe a proposta em PDF com materiais, mão de obra, prazo e pagamento, e pode aprovar online.
4️⃣ Execução: serviço conforme a NBR 5410, quadro identificado, teste final e local limpo. Com garantia do serviço.

Retorno em até 1 dia útil. Link na bio 📲

#EletricistaSuaCidade #SuaCidade #OrcamentoEletrico #Eletricista #InstalacaoEletrica #ReformaEletrica
```

## Post 3 · Dica: DR no quadro (carrossel, 7 artes) — `posts/03-dicas-dr-no-quadro`

```
O seu quadro tem DR? 🤔

O DR (Dispositivo Diferencial Residual) é o equipamento que protege as PESSOAS contra choque elétrico. Ele percebe quando uma parte da corrente "escapa" e desliga o circuito em milésimos de segundo.

⚠️ Disjuntor e DR são coisas diferentes: o disjuntor protege os fios, o DR protege você.

✅ A NBR 5410 exige DR de 30 mA nos circuitos de banheiros, cozinhas, lavanderias, áreas externas e áreas molhadas.
✅ Teste todo mês: aperte o botão "T". Ele tem que desarmar na hora.
❌ O DR desarma sozinho? Nunca retire! Ele está avisando que tem fuga de corrente. O certo é achar a causa.

Salve este post 🔖 e mande para quem precisa ver.
Seu quadro não tem DR? Chama no WhatsApp: link na bio.

#DR #DispositivoDR #NBR5410 #SegurancaEletrica #ChoqueEletrico #QuadroDeDistribuicao #EletricistaSuaCidade #SuaCidade #DicaDeEletricista
```

## Post 4 · Dica: instalação sobrecarregada (carrossel, 6 artes) — `posts/04-dicas-instalacao-sobrecarregada`

```
6 sinais de que a sua instalação elétrica está sobrecarregada ⚠️

01. Disjuntor desarmando com frequência
02. Tomada, plugue ou espelho quente ou escurecido
03. Cheiro de queimado ou de plástico derretido
04. Luz que pisca ou enfraquece ao ligar um aparelho
05. Benjamim e extensão como solução fixa
06. Fios quentes, ressecados ou cheios de emendas

🚫 E o erro mais comum: trocar o disjuntor por um maior. O disjuntor protege o fio. Se o fio continua o mesmo, ele vai esquentar e o disjuntor não desarma mais.

Reconheceu algum sinal? Faça uma avaliação antes que vire problema. Link na bio 📲

#SobrecargaEletrica #SegurancaEletrica #Disjuntor #InstalacaoEletrica #CurtoCircuito #EletricistaSuaCidade #SuaCidade #DicaDeEletricista
```

## Post 5 · Dica: o que é TRT — **SÓ DEPOIS DO REGISTRO NO CRT-MG**

A arte não é gerada por enquanto (está em `POSTS_DEPOIS_DO_REGISTRO`, no `gerar/conteudo.mjs`).

```
Você sabe o que é TRT? 📄

TRT é o Termo de Responsabilidade Técnica: o documento em que o técnico registrado no CFT assume oficialmente a responsabilidade pelo projeto ou serviço. Fica registrado quem fez, o quê e onde.

É como a ART dos engenheiros, só que emitida pelo técnico industrial, no Sistema CFT/CRTs.

Quando faz diferença:
🔹 Projetos elétricos e aumento de carga
🔹 Montagem de quadros e painéis de comando
🔹 Laudos, vistorias e manutenções
🔹 Quando a concessionária, a prefeitura, o condomínio ou a seguradora pedem

Na EB, os serviços saem com TRT. Você sabe exatamente quem responde pelo trabalho.

#TRT #CFT #TecnicoEmEletrotecnica #ProjetoEletrico #ResponsabilidadeTecnica #EletricistaSuaCidade #SuaCidade
```

## Post 6 · Antes e depois (modelo) — `posts/06-modelo-antes-e-depois`

As artes 02 e 03 estão com o espaço da foto vazio. Duas formas de usar:
- **Mais fácil:** me mande as fotos do antes e do depois (em pé, de preferência) e eu gero as artes prontas.
- **Sozinho, no Canva:** crie um design 1080×1350, coloque a foto, e por cima a moldura `posts/07-molduras-antes-e-depois/01.png` (antes) ou `02.png` (depois). A área da foto é transparente.

Dica de foto: mesmo ângulo e mesma distância no antes e no depois, celular em pé, quadro inteiro aparecendo, sem flash estourado.

```
Antes e depois ⚡ Troca de quadro em [bairro], [cidade].

Como estava: [fios soltos, sem DR, sem identificação…]
Como ficou: quadro novo, organizado, com DR, DPS e cada circuito identificado.

✅ Substituição do quadro de distribuição
✅ Instalação de DR e DPS
✅ Divisão e identificação dos circuitos
✅ Teste final de todos os circuitos

Arraste para ver o resultado 👉
Quer o mesmo na sua casa ou empresa? Orçamento pelo link da bio.

#AntesEDepois #QuadroDeDistribuicao #QuadroEletrico #EletricistaSuaCidade #SuaCidade #InstalacoesEletricas
```

Peça licença ao cliente antes de postar e não mostre número da casa, placa de carro ou rosto.

---

## Calendário do primeiro mês (dezembro de 2026)

Ritmo: **2 posts por semana (terça e quinta, por volta das 19h)** + stories 3 vezes por semana. É melhor manter esse ritmo o mês inteiro do que postar muito na primeira semana e parar.

| Data | O que postar | Observação |
|---|---|---|
| até 30/11 | Criar a conta, foto, bio, link e os 4 destaques | Ver "Antes do primeiro post" |
| **Ter 01/12** | **Post 1 Apresentação** + **Post 2 Como funciona** | Os dois no mesmo dia: quem entrar no perfil já entende o que você faz. Story: "Chegamos no Instagram!" |
| Qua 02/12 | Story | Divulgue o @ no status do WhatsApp e nos grupos do bairro |
| **Qui 03/12** | **Post 3 DR no quadro** | Story com enquete: "Seu quadro tem DR? Sim / Não sei" |
| Sáb 05/12 | Story | Foto de um serviço da semana (bastidores) → destaque *Trabalhos* |
| **Ter 08/12** | **Antes e depois nº 1** | Com fotos reais de um trabalho seu |
| **Qui 10/12** | **Post 4 Sobrecarga** | Story: caixa de perguntas "Dúvida sobre elétrica? Pergunte" |
| Sáb 12/12 | Story | Responder as perguntas da caixinha → destaque *Dicas* |
| **Ter 15/12** | **Reels curto (15–30 s):** apertando o botão "T" do DR | Gravado com o celular em pé. Legenda: "Você testa o DR da sua casa? Deveria, todo mês." |
| **Qui 17/12** | **Antes e depois** com outro trabalho | O post do TRT fica para depois do registro no CRT |
| Sáb 19/12 | Story | Quadro de comando em montagem → destaque *Quadros* |
| **Ter 22/12** | **Dica de Natal: pisca-pisca e extensões** | Foto de um benjamim cheio ou reels. Legenda abaixo |
| Qui 24/12 | Story de boas festas | Sem post no feed |
| **Ter 29/12** | **Antes e depois nº 2** (de preferência um quadro de comando) | |
| Qui 31/12 | Story de feliz ano novo + "agenda de janeiro aberta" | Link para o orçamento |

Legenda da dica de Natal (22/12):
```
Pisca-pisca, árvore e luzes na varanda? 🎄 Cuidado com a sobrecarga!

🔹 Não ligue vários enfeites no mesmo benjamim
🔹 Use extensão com fio grosso e sem emendas, e desenrole toda
🔹 Na área externa, só produto próprio para uso externo, em tomada protegida por DR
🔹 Desligue os enfeites ao sair de casa e na hora de dormir
🔹 Tomada ou plugue esquentando? Desligue na hora

Boas festas com segurança! ⚡

#NatalSeguro #PiscaPisca #SegurancaEletrica #EletricistaSuaCidade #SuaCidade
```

### Rotina rápida
- **Responda todo comentário e direct no mesmo dia.** Pedido de orçamento que chegar pelo direct: cadastre em **Clientes** no sistema, como os outros.
- **Toda semana, guarde 2 ou 3 fotos** dos serviços (antes, durante e depois). É o conteúdo que mais gera cliente.
- **No fim do mês**, veja em *Painel profissional → Insights* quais posts tiveram mais salvamentos e compartilhamentos e faça mais daquele tipo.
