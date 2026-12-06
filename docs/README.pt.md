# dsh-conversation-float

Move a conversa atual para uma janela flutuante dentro do DSH.

[English](../README.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Русский](README.ru.md)

## Visão geral

O plugin move a própria conversa para uma janela flutuante dentro do DSH, em vez de desenhar uma segunda cópia; por isso, digitar, enviar e trocar de vista se comportam exatamente como na coluna principal.

## Recursos

- **Janela flutuante**: a barra de título arrasta, o canto inferior direito redimensiona e há uma barra de rolagem própria. 450×720 por padrão, 320×240 no mínimo; uma janela que sairia da área visível é trazida de volta.
- **Trocar de lugar**: segure a barra de título por cerca de 1,2 s para entrar na escolha de zona e arraste para a esquerda, o centro ou a direita. Esquerda guarda a conversa, o centro fecha a janela e a devolve, a direita a acopla como aba da barra direita.
- **Barra de tarefas esquerda**: uma linha por janela aberta. Um clique traz a janela de volta; a linha some quando a janela é fechada.
- **Acoplamento à direita**: a conversa é acoplada como aba na barra direita e salva junto com o layout da barra direita dessa sessão. Se a barra direita estiver recolhida, uma entrada de recuperação com o ícone da barra direita aparece à esquerda; ao clicar, volta-se à sessão e expande-se a barra direita.
- **Várias janelas**: uma janela por sessão; um clique a traz para frente. A janela de uma sessão que não é a atual mostra um registro somente leitura; ao vir para frente, oferece «Mudar para esta conversa».
- **Ocultar a interface**: enquanto existir uma janela, o botão do cabeçalho da conversa alterna «Ocultar DSH» e «Mostrar DSH» e oculta a interface do DSH fora da janela flutuante; Esc a restaura. Se a última janela for guardada com a interface oculta, ela volta e as duas barras laterais são recolhidas.
- **Agrupamento de janelas**: o botão de grade de quatro painéis entre minimizar e fechar abre um seletor de células com duas colunas ou quatro células (superior esquerda/direita, inferior esquerda/direita). Escolher uma célula encaixa a janela atual nela; enquanto não for movida nem redimensionada, ela mantém a célula. As bordas compartilhadas podem ser arrastadas: o divisor de colunas e, em quatro células, também o de linhas. Células ocupadas ou parcialmente ocupadas ficam bloqueadas; duas janelas numa coluna bloqueiam a coluna inteira. Ao arrastar, apenas uma linha de pré-visualização se move e os tamanhos são aplicados ao soltar, para não refazer o layout da conversa a cada quadro; quando a última janela agrupada sai, os divisores voltam ao centro para o próximo grupo começar alinhado.
- **Menu lateral**: a barra esquerda oferece «Guardar a conversa aqui», a direita «Mover a conversa para aqui»; a entrada some quando a conversa já está ali.
- **Idiomas da interface**: chinês, inglês, alemão, espanhol, francês, japonês, português e russo.

## Uso

| Ação | Como | Resultado |
| --- | --- | --- |
| Abrir a janela | ícone de janela no cabeçalho da conversa | cria uma janela quando não há; traz de volta uma janela guardada; alterna a ocultação quando a janela está na tela |
| Mover | arrastar a barra de título | a janela se move e sempre fica dentro da área visível |
| Redimensionar | arrastar o canto inferior direito | altera largura e altura |
| Agrupar | botão de grade de quatro painéis na barra de título | abre o seletor de duas colunas ou quatro células; passar o mouse abre, clicar fixa |
| Borda compartilhada | arrastar a linha entre células ocupadas | um lado encolhe, o vizinho cresce |
| Guardar | «—» na barra de título | oculta a janela; a barra de tarefas esquerda mantém a linha |
| Fechar | «✕» na barra de título | fecha a aba; a conversa volta à coluna principal |
| Trocar de lugar | segurar a barra de título ~1,2 s e arrastar | esquerda: guardar; centro: voltar; direita: acoplar |
| Restaurar interface | Esc | apenas com a interface oculta |

## Instalação

Requer DSH 0.2.2 ou posterior e Node 18 ou posterior.

O desktop e a linha de comando `dsh web` usam perfis diferentes:

| Uso | Comando de instalação |
| --- | --- |
| Desktop | `dsh plugin --profile desktop add dsh-conversation-float` |
| Linha de comando `dsh web` | `dsh plugin --profile web add dsh-conversation-float` |

Também é possível instalar diretamente do npm:

```bash
npm install dsh-conversation-float
```

Após instalar, confirme que `dsh-conversation-float` está em `dsh.profile.bundles` do perfil (instalar pela página de plugins do desktop faz isso automaticamente) e reinicie o DSH.

## Notas de implementação

- O que se move é a coluna ancestral que carrega a conversa, não o nó da conversa. O mesmo documento e a mesma raiz React mantêm eventos e entrada conectados.
- Mover desconecta o editor Lexical atrás do campo de entrada do `persistDraft` do shell, o que aparece como «dá para digitar, mas não enviar». O plugin chama `setRootElement` de novo após cada mudança de layout e só restaura o draft writer quando o slot está vazio.
- As atualizações são guiadas pela lista de sessões, por um MutationObserver da área principal (limite de 200 ms) e por esperas condicionais quadro a quadro; não há polling. O único timer fixo é o toque de 1,2 s.
- Os retângulos das janelas ficam apenas na memória. Um instantâneo da barra direita restaurado do localStorage que traga uma aba de uma execução anterior é apagado na inicialização.
- Diagnóstico: `window.__dshSessionWindow.diag()`. Entradas de teste que movem a conversa só são expostas com `?dshFloatDebug=1` no endereço.

## Compatibilidade

- DSH 0.2.2 ou posterior, abaixo de 1.0; Node 18 ou posterior.
- Sem opções de configuração.
- Depende de alguns internos não publicados do DSH; pode precisar de ajuste após uma atualização maior do DSH.

## Licença

MIT © gosutry
