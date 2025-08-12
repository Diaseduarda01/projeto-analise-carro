let carros = [];

// Peso total máximo possível (para calcular percentual)
const pesoMaximo = 5*1 + 5*1.5 + 3*1.5 + 8*3 + 3*3 + 4*2 + 4*1 + 4*2; // 64 pontos máximos

function adicionarCarro() {
    const modelo = document.getElementById('modelo').value;
    const ano = document.getElementById('ano').value;
    const preco = document.getElementById('preco').value;
    const portas = document.getElementById('portas').value;
    const estado = document.getElementById('estado').value;
    const riscos = document.getElementById('riscos').value;
    const necessidades = document.getElementById('necessidades').value;

    if (!modelo || !ano || !preco || !portas || !estado) {
        alert('Por favor, preencha todos os campos obrigatórios!');
        return;
    }

    // Calcular score do checklist
    const checkboxes = document.querySelectorAll('.checklist-checkbox');
    const totalItens = checkboxes.length;
    let pontosObtidos = 0;
    let itensVerificados = 0;

    checkboxes.forEach(cb => {
        if (cb.checked) {
            const peso = parseFloat(cb.dataset.weight);
            pontosObtidos += peso;
            itensVerificados++;
        }
    });

    const scorePercentual = Math.round((pontosObtidos / pesoMaximo) * 100);
    
    // Calcular nível de risco baseado no score ponderado
    let nivelRisco = 'Muito Alto';
    if (scorePercentual >= 90) nivelRisco = 'Muito Baixo';
    else if (scorePercentual >= 75) nivelRisco = 'Baixo';
    else if (scorePercentual >= 50) nivelRisco = 'Médio';
    else if (scorePercentual >= 25) nivelRisco = 'Alto';

    const carro = {
        id: Date.now(),
        modelo,
        ano: parseInt(ano),
        preco: parseFloat(preco),
        portas: parseInt(portas),
        estado,
        riscos,
        necessidades,
        scorePercentual,
        itensVerificados,
        totalItens,
        pontosObtidos,
        nivelRisco
    };

    carros.push(carro);
    renderizarCarros();
    limparFormulario();
    atualizarResumo();
}

function limparFormulario() {
    document.getElementById('modelo').value = '';
    document.getElementById('ano').value = '';
    document.getElementById('preco').value = '';
    document.getElementById('portas').value = '';
    document.getElementById('estado').value = '';
    document.getElementById('riscos').value = '';
    document.getElementById('necessidades').value = '';
    
    // Reset checklist
    document.querySelectorAll('.checklist-checkbox').forEach(cb => cb.checked = false);
    updateRiskIndicator();
}

function removerCarro(id) {
    if (confirm('Remover este carro da análise?')) {
        carros = carros.filter(c => c.id !== id);
        renderizarCarros();
        atualizarResumo();
    }
}

function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
}

function getRiskColor(score) {
    if (score >= 90) return '#16a085';
    if (score >= 75) return '#27ae60';
    if (score >= 50) return '#f39c12';
    if (score >= 25) return '#e67e22';
    return '#e74c3c';
}

function updateRiskIndicator() {
    const checkboxes = document.querySelectorAll('.checklist-checkbox');
    const totalItens = checkboxes.length;
    let pontosObtidos = 0;
    let itensVerificados = 0;

    checkboxes.forEach(cb => {
        if (cb.checked) {
            const peso = parseFloat(cb.dataset.weight);
            pontosObtidos += peso;
            itensVerificados++;
        }
    });

    const scorePercentual = Math.round((pontosObtidos / pesoMaximo) * 100);
    
    // Atualizar indicadores visuais
    document.getElementById('riskScore').textContent = scorePercentual + '%';
    document.getElementById('checkedCount').textContent = `${itensVerificados}/${totalItens}`;
    
    const riskLevel = document.getElementById('riskLevel');
    const riskScore = document.getElementById('riskScore');
    
    // Determinar nível de risco e cores
    let nivel, classe;
    if (scorePercentual >= 90) {
        nivel = 'Risco: Muito Baixo';
        classe = 'risk-muito-baixo';
        riskScore.style.color = '#16a085';
    } else if (scorePercentual >= 75) {
        nivel = 'Risco: Baixo';
        classe = 'risk-baixo';
        riskScore.style.color = '#27ae60';
    } else if (scorePercentual >= 50) {
        nivel = 'Risco: Médio';
        classe = 'risk-medio';
        riskScore.style.color = '#f39c12';
    } else if (scorePercentual >= 25) {
        nivel = 'Risco: Alto';
        classe = 'risk-alto';
        riskScore.style.color = '#e67e22';
    } else {
        nivel = 'Risco: Muito Alto';
        classe = 'risk-muito-alto';
        riskScore.style.color = '#e74c3c';
    }
    
    riskLevel.textContent = nivel;
    riskLevel.className = `risk-level ${classe}`;
}

function renderizarCarros() {
    const carsList = document.getElementById('carsList');
    const emptyState = document.getElementById('emptyState');

    if (carros.length === 0) {
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';

    const html = carros.map(carro => `
        <div class="car-card">
            <div class="car-header">
                <div class="car-title">${carro.modelo} (${carro.ano})</div>
                <div class="car-price">${formatarMoeda(carro.preco)}</div>
            </div>
            <div class="car-details">
                <div class="detail-grid">
                    <div class="detail-item">
                        <div class="detail-label">Portas</div>
                        <div class="detail-value">${carro.portas} portas</div>
                    </div>
                    <div class="detail-item">
                        <div class="detail-label">Estado</div>
                        <div class="detail-value">${carro.estado}</div>
                    </div>
                    <div class="detail-item" style="border-left-color: ${getRiskColor(carro.scorePercentual)};">
                        <div class="detail-label">Score Checklist</div>
                        <div class="detail-value">
                            ${carro.scorePercentual}% (${carro.itensVerificados}/${carro.totalItens})
                            <div style="width: 100%; height: 8px; background: #e0e6ed; border-radius: 4px; margin-top: 5px;">
                                <div style="width: ${carro.scorePercentual}%; height: 100%; background: ${getRiskColor(carro.scorePercentual)}; border-radius: 4px;"></div>
                            </div>
                        </div>
                    </div>
                    <div class="detail-item" style="border-left-color: ${getRiskColor(carro.scorePercentual)};">
                        <div class="detail-label">Nível de Risco</div>
                        <div class="detail-value">${carro.nivelRisco}</div>
                    </div>
                </div>
                
                ${carro.riscos ? `
                    <div class="detail-item" style="margin-bottom: 15px;">
                        <div class="detail-label">Riscos Identificados</div>
                        <div class="detail-value">${carro.riscos}</div>
                    </div>
                ` : ''}
                
                ${carro.necessidades ? `
                    <div class="detail-item" style="margin-bottom: 15px;">
                        <div class="detail-label">Reparos Necessários</div>
                        <div class="detail-value">${carro.necessidades}</div>
                    </div>
                ` : ''}
                
                <button class="delete-btn" onclick="removerCarro(${carro.id})">
                    🗑️ Remover
                </button>
            </div>
        </div>
    `).join('');

    carsList.innerHTML = html;
}

function atualizarResumo() {
    const summary = document.getElementById('summary');
    const summaryStats = document.getElementById('summaryStats');

    if (carros.length === 0) {
        summary.style.display = 'none';
        return;
    }

    summary.style.display = 'block';

    const totalCarros = carros.length;
    const precoMedio = carros.reduce((sum, c) => sum + c.preco, 0) / totalCarros;
    const scoreMedio = carros.reduce((sum, c) => sum + c.scorePercentual, 0) / totalCarros;
    const melhorCarro = carros.reduce((melhor, atual) => 
        atual.scorePercentual > melhor.scorePercentual ? atual : melhor);
    const piorCarro = carros.reduce((pior, atual) => 
        atual.scorePercentual < pior.scorePercentual ? atual : pior);

    summaryStats.innerHTML = `
        <div class="stat-card">
            <div class="stat-number">${totalCarros}</div>
            <div class="stat-label">Carros Analisados</div>
        </div>
        <div class="stat-card">
            <div class="stat-number">${formatarMoeda(precoMedio)}</div>
            <div class="stat-label">Preço Médio</div>
        </div>
        <div class="stat-card">
            <div class="stat-number" style="color: ${getRiskColor(scoreMedio)};">${Math.round(scoreMedio)}%</div>
            <div class="stat-label">Score Médio</div>
        </div>
        <div class="stat-card">
            <div class="stat-number" style="color: ${getRiskColor(melhorCarro.scorePercentual)};">${melhorCarro.scorePercentual}%</div>
            <div class="stat-label">Melhor Score<br><small>${melhorCarro.modelo}</small></div>
        </div>
        <div class="stat-card">
            <div class="stat-number" style="color: ${getRiskColor(piorCarro.scorePercentual)};">${piorCarro.scorePercentual}%</div>
            <div class="stat-label">Pior Score<br><small>${piorCarro.modelo}</small></div>
        </div>
        <div class="stat-card">
            <div class="stat-number">${carros.filter(c => c.scorePercentual >= 75).length}</div>
            <div class="stat-label">Carros Seguros<br><small>(Score ≥ 75%)</small></div>
        </div>
    `;
}

// Event listeners para o checklist
document.addEventListener('DOMContentLoaded', function() {
    const checkboxes = document.querySelectorAll('.checklist-checkbox');
    checkboxes.forEach(cb => {
        cb.addEventListener('change', updateRiskIndicator);
    });
    
    updateRiskIndicator();
});