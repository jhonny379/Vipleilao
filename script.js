// Função para gerar código de rastreamento único
function generateTrackingCode() {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substr(2, 5);
    return `RT${timestamp}${random}`.toUpperCase();
}

// Função para salvar pedido no localStorage
function saveOrder(orderData) {
    const orders = JSON.parse(localStorage.getItem('rastreioonline_orders') || '[]');
    orders.push(orderData);
    localStorage.setItem('rastreioonline_orders', JSON.stringify(orders));
}

// Função para buscar pedido por código
function findOrderByCode(trackingCode) {
    const orders = JSON.parse(localStorage.getItem('rastreioonline_orders') || '[]');
    return orders.find(order => order.trackingCode === trackingCode);
}

// Função para criar dados de exemplo (apenas para demonstração)
function createSampleData() {
    const sampleOrders = [
        {
            trackingCode: 'RT1A2B3C4D5E',
            nome: 'João Silva',
            email: 'joao@email.com',
            telefone: '(11) 99999-1234',
            endereco: 'Rua das Flores, 123 - São Paulo/SP',
            produto: 'Smartphone Galaxy S23',
            observacoes: 'Entrega pela manhã',
            dataHora: '06/01/2025 14:30:00',
            status: 'Pedido Recebido'
        },
        {
            trackingCode: 'RT9F8E7D6C5B',
            nome: 'Maria Santos',
            email: 'maria@email.com',
            telefone: '(11) 88888-5678',
            endereco: 'Av. Paulista, 456 - São Paulo/SP',
            produto: 'Notebook Dell Inspiron',
            observacoes: '',
            dataHora: '05/01/2025 10:15:00',
            status: 'Em Preparação'
        },
        {
            trackingCode: 'RT5X4Y3Z2W1V',
            nome: 'Carlos Oliveira',
            email: 'carlos@email.com',
            telefone: '(11) 77777-9012',
            endereco: 'Rua Augusta, 789 - São Paulo/SP',
            produto: 'Fone de Ouvido Bluetooth',
            observacoes: 'Cor preta',
            dataHora: '04/01/2025 16:45:00',
            status: 'Enviado'
        }
    ];
    
    // Salvar dados de exemplo se não existirem
    const existingOrders = localStorage.getItem('rastreioonline_orders');
    if (!existingOrders) {
        localStorage.setItem('rastreioonline_orders', JSON.stringify(sampleOrders));
        console.log('Dados de exemplo criados para demonstração');
    }
}

// Função para cadastrar novo pedido
function submitNewOrder(event) {
    event.preventDefault();
    
    const clientName = document.getElementById('clientName').value.trim();
    const product = document.getElementById('product').value.trim();
    
    if (!clientName || !product) {
        alert('Por favor, preencha todos os campos!');
        return;
    }
    
    // Gerar código de rastreamento único
    const trackingCode = generateTrackingCode();
    
    // Criar objeto do pedido
    const orderData = {
        trackingCode: trackingCode,
        nome: clientName,
        produto: product,
        dataHora: new Date().toLocaleString('pt-BR'),
        status: 'Em Preparação'
    };
    
    // Salvar pedido
    saveOrder(orderData);
    
    // Ocultar formulário de cadastro
    document.getElementById('orderForm').style.display = 'none';
    
    // Mostrar código gerado
    alert(`Pedido cadastrado com sucesso!\n\nSeu código de rastreamento é:\n${trackingCode}\n\nGuarde este código para rastrear seu pedido.`);
    
    // Mostrar automaticamente as informações do pedido
    displayOrderInfo(orderData);
    
    // Mostrar mensagem de confirmação
    showConfirmationMessage();
}

// Função para exibir informações do pedido
function displayOrderInfo(order) {
    document.getElementById('trackingCode').textContent = order.trackingCode;
    document.getElementById('customerName').textContent = order.nome;
    document.getElementById('product').textContent = order.produto;
    document.getElementById('orderDate').textContent = order.dataHora;
    document.getElementById('status').textContent = order.status;
    document.getElementById('orderInfo').style.display = 'block';
    document.getElementById('errorMessage').style.display = 'none';
}

// Função para mostrar mensagem de confirmação
function showConfirmationMessage() {
    const confirmationDiv = document.createElement('div');
    confirmationDiv.className = 'confirmation-message';
    confirmationDiv.innerHTML = `
        <div class="confirmation-content">
            <h3>⏳ Em breve entraremos em contato para confirmar os detalhes</h3>
            <p>Seu pedido está em preparação. Acompanhe o status usando o código de rastreamento fornecido.</p>
        </div>
    `;
    
    // Inserir após o header
    const header = document.querySelector('.header');
    header.insertAdjacentElement('afterend', confirmationDiv);
}

// Inicialização da página
document.addEventListener('DOMContentLoaded', function() {
    // Criar dados de exemplo para demonstração
    createSampleData();
    
    // Adicionar event listener para o formulário de cadastro
    const newOrderForm = document.getElementById('newOrderForm');
    if (newOrderForm) {
        newOrderForm.addEventListener('submit', submitNewOrder);
    }
    
    console.log('Rastreioonline - Sistema de Rastreamento carregado');
});



// Função para exibir informações de rastreamento
function displayTrackingInfo() {
    const urlParams = new URLSearchParams(window.location.search);
    const trackingCode = urlParams.get('code');
    
    if (trackingCode) {
        const order = findOrderByCode(trackingCode);
        
        if (order) {
            document.getElementById('trackingCode').textContent = order.trackingCode;
            document.getElementById('customerName').textContent = order.nome;
            document.getElementById('product').textContent = order.produto;
            document.getElementById('orderDate').textContent = order.dataHora;
            document.getElementById('status').textContent = order.status;
            document.getElementById('orderInfo').style.display = 'block';
        } else {
            document.getElementById('errorMessage').style.display = 'block';
        }
    }
}

// Função para buscar pedido manualmente
function searchOrder() {
    const searchCode = document.getElementById('searchCode').value.trim().toUpperCase();
    
    if (!searchCode) {
        alert('Por favor, digite um código de rastreamento!');
        return;
    }
    
    const order = findOrderByCode(searchCode);
    
    if (order) {
        displayOrderInfo(order);
        // Remover mensagem de confirmação se existir
        const confirmationMsg = document.querySelector('.confirmation-message');
        if (confirmationMsg) {
            confirmationMsg.remove();
        }
    } else {
        document.getElementById('orderInfo').style.display = 'none';
        document.getElementById('errorMessage').style.display = 'block';
    }
}

// Função para voltar ao formulário
function goBack() {
    window.location.href = 'index.html';
}