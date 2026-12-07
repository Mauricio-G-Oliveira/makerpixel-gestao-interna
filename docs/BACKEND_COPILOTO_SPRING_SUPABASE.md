# Especificação do Backend — Copiloto de Prospecção (Java Spring Boot + Supabase + Render)

Este documento define o contrato de banco de dados (PostgreSQL/Supabase) e os endpoints REST em Java Spring Boot para sincronizar a aba **Prospecção (Modo Copiloto Seguro — Máx. 10/semana)** do painel PWA.

> **Regra de Segurança do Chip:** O disparo inicial continua sendo aberto via link `wa.me` no WhatsApp Business oficial do titular (R$ 0,00 e risco zero de banimento por automação não oficial). O backend gerencia a persistência na nuvem, a fila semanal, a trava de 10 envios/semana e o histórico de interações.

---

## 1. Schema SQL (PostgreSQL / Supabase)

```sql
CREATE TABLE IF NOT EXISTS copiloto_config (
  id SMALLINT PRIMARY KEY DEFAULT 1,
  ativo BOOLEAN NOT NULL DEFAULT TRUE,
  limite_semanal INTEGER NOT NULL DEFAULT 10 CHECK (limite_semanal <= 10),
  atualizado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO copiloto_config (id, ativo, limite_semanal)
VALUES (1, TRUE, 10)
ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS leads_prospeccao (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome_fantasia TEXT NOT NULL,
  telefone TEXT NOT NULL UNIQUE,
  cidade TEXT NOT NULL DEFAULT 'Tubarão',
  uf CHAR(2) NOT NULL DEFAULT 'SC',
  bairro TEXT,
  endereco TEXT,
  has_whatsapp BOOLEAN NOT NULL DEFAULT TRUE,
  etapa TEXT NOT NULL DEFAULT 'NOVO', -- NOVO, CONTATADO, LEMBRETE_ENVIADO, RESPONDEU, DEMONSTRACAO, PROPOSTA, GANHO, PERDIDO, SAIU_DA_LISTA
  prioridade_fila INTEGER NOT NULL DEFAULT 50,
  data_primeiro_contato TIMESTAMPTZ,
  data_ultimo_lembrete TIMESTAMPTZ,
  data_resposta TIMESTAMPTZ,
  quarentena_ate TIMESTAMPTZ,
  motivo_perda TEXT,
  criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS mensagens_prospeccao_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES leads_prospeccao(id) ON DELETE CASCADE,
  canal TEXT NOT NULL, -- WHATSAPP | EMAIL
  modelo TEXT NOT NULL,
  conteudo_enviado TEXT NOT NULL,
  enviado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

---

## 2. Endpoints REST (Spring Boot 3 / Java 21 no Render)

Base URL: `/api/prospeccao`

1. **`GET /api/prospeccao/copiloto/status`**
   - Retorna `{ ativo, limiteSemanal, enviosSemanaAtual, restanteSemana }`.
   - Cálculo de `enviosSemanaAtual`: `COUNT(*) FROM leads_prospeccao WHERE data_primeiro_contato >= date_trunc('week', NOW())`.

2. **`PATCH /api/prospeccao/copiloto/config`**
   - Body: `{ "ativo": true }`
   - Ativa ou pausa o Copiloto.

3. **`GET /api/prospeccao/fila-semana`**
   - Retorna até 10 leads elegíveis ordenados por:
     1) Cidade sede (`Tubarão/SC`) primeiro;
     2) Nunca contatados (`data_primeiro_contato IS NULL`) primeiro;
     3) Menor `prioridade_fila`.

4. **`POST /api/prospeccao/leads/{id}/registrar-envio`**
   - Valida se `enviosSemanaAtual < limiteSemanal` quando `data_primeiro_contato IS NULL` (retorna `429 Too Many Requests` se o teto semanal de 10 já foi atingido).
   - Grava o registro em `mensagens_prospeccao_log` e atualiza a etapa do lead (`CONTATADO` ou `LEMBRETE_ENVIADO`).

5. **`POST /api/prospeccao/leads/importar-lote`**
   - Recebe array de contatos da planilha CSV e faz `ON CONFLICT (telefone) DO NOTHING` para somar novos escritórios sem duplicar.
