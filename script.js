(function () {
    'use strict';

    var btn = document.getElementById('menuBtn');
    var menu = document.getElementById('mobileMenu');

    function setMenu(open) {
        menu.classList.toggle('open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    }

    btn.addEventListener('click', function () {
        setMenu(!menu.classList.contains('open'));
    });
    menu.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { setMenu(false); });
    });

    // Não permitir datas passadas (data local, não UTC)
    var dateInput = document.getElementById('data');
    if (dateInput) {
        var d = new Date();
        var mm = String(d.getMonth() + 1).padStart(2, '0');
        var dd = String(d.getDate()).padStart(2, '0');
        dateInput.min = d.getFullYear() + '-' + mm + '-' + dd;
    }

    // Redirecionar diretamente para o WhatsApp com os dados preenchidos
    var form = document.getElementById('bookingForm');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            var nome = document.getElementById('nome').value.trim();
            var dataRaw = document.getElementById('data').value;
            var hora = document.getElementById('hora').value;
            var numeroPessoas = document.getElementById('pessoas').value.trim();

            // Formatar a data de AAAA-MM-DD para DD/MM/AAAA
            var partes = dataRaw.split('-');
            var dataFormatada = partes.length === 3 ? partes[2] + '/' + partes[1] + '/' + partes[0] : dataRaw;

            // Ajustar singular/plural ("1 pessoa" vs "2 pessoas")
            var labelPessoas = numeroPessoas === '1' ? '1 pessoa' : numeroPessoas + ' pessoas';

            var texto = 'Olá! Gostaria de fazer uma reserva em nome de ' + nome +
                        ' para o dia ' + dataFormatada + ', às ' + hora +
                        ', para ' + labelPessoas + '. Obrigado(a)!';

            var numeroWhatsApp = '351900000000'; // <-- COLOCA AQUI O TEU NÚMERO REAL (só dígitos)
            var url = 'https://wa.me/' + numeroWhatsApp + '?text=' + encodeURIComponent(texto);

            window.location.href = url;
        });
    }

    // Mostrar/ocultar nota de privacidade no rodapé
    var btnPrivacidade = document.getElementById('btnPrivacidade');
    var notaPrivacidade = document.getElementById('notaPrivacidade');
    if (btnPrivacidade && notaPrivacidade) {
        btnPrivacidade.addEventListener('click', function (e) {
            e.preventDefault();
            notaPrivacidade.hidden = !notaPrivacidade.hidden;
        });
    }

    // Fallback anti-clickjacking
    if (window.top !== window.self) {
        document.documentElement.innerHTML = '';
        window.top.location = window.self.location;
    }
})();
