// ===== CONFIGURAÇÃO DOS ALARMES (PASTA1.CSV) =====
const ALARMES_CSV_URL = "https://raw.githubusercontent.com/Angaldoantunesilva-SVG/sr-vibmanager-app/main/Pasta1.csv";
let ALARMES_CACHE = [];
let alarmesCarregados = false;

async function carregarAlarmesDoGitHub(forcar = false) {
    if (!forcar && alarmesCarregados && ALARMES_CACHE.length > 0) return ALARMES_CACHE;

    try {
        const url = ALARMES_CSV_URL + (ALARMES_CSV_URL.includes('?') ? '&' : '?') + 'v=' + Date.now();
        const res = await fetch(url, { cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const texto = await res.text();
        // Usa o mesmo parseCSV que já existe no seu código
        const linhas = parseCSV(texto); 

        const alarmes = [];
        linhas.forEach(l => {
            // O parseCSV mapeia as colunas assim: A=matricula, B=nome, C=funcao, D=senha
            const tag = l.matricula; 
            const desc = l.nome;
            const crit = String(l.funcao || '').toUpperCase().trim();
            
            if (!tag || !['A1','A2','A3','A4'].includes(crit)) return;

            alarmes.push({
                id: 7000 + alarmes.length + 1,
                tag: tag,
                descricao: desc,
                criticidade: crit,
                num_relatorio: l.senha || '-' // Coluna D
            });
        });

        ALARMES_CACHE = alarmes;
        alarmesCarregados = true;
        console.log(`Alarmes A1–A4 carregados com sucesso: ${alarmes.length}`);
        return ALARMES_CACHE;

    } catch (e) {
        console.error('Falha ao carregar Pasta1.csv:', e.message);
        return [];
    }
}
          return response; // Retorna do cache se estiver lá
        }
        return fetch(event.request); // Senão, busca na internet
      })
  );
});
