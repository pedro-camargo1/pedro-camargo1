# Juntaê · prévia do código

O [Juntaê](https://usejuntae.com.br/) começou como uma sala web para minha equipe ouvir música e compartilhar a tela enquanto trabalhava. Aqui estão dois trechos da lógica de reprodução sincronizada.

![Exemplo do Juntaê: uma faixa tocando para quatro ouvintes sincronizados e três músicas na fila.](sala-exemplo.jpg)

*Sala de exemplo da página inicial, com nomes e faixas fictícios.*

**[Testar o app](https://usejuntae.com.br/)** · **[Ver como funciona a sincronização](#como-funciona-a-sincronização)**

## Como funciona a sincronização

| Trecho | O que mostra |
| --- | --- |
| [Início da faixa](inicio-compartilhado.ts) | O servidor espera os ouvintes ficarem prontos e combina um horário para começar. Se alguém demora, há um limite para não travar a sala. |
| [Relógio de reprodução](relogio-de-reproducao.ts) | O player calcula onde a faixa deveria estar a partir de um horário de referência. A posição para de avançar durante uma pausa e não passa do fim da faixa. |

Por exemplo, se a faixa começou às 14h e já se passaram 12 segundos, alguém que chegou depois pode partir da posição esperada de 0:12, em vez de começar do zero.

Esta pasta tem só trechos selecionados de TypeScript. Não inclui o app completo, dados, chaves nem o histórico do repositório original.
