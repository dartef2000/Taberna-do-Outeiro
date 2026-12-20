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

            var dataRaw = document.getElementById('data').value;
            var hora = document.getElementById('hora').value;
            var pessoasRaw = document.getElementById('pessoas').value;

            // Formatar a data de AAAA-MM-DD para DD/MM/AAAA
            var partes = dataRaw.split('-');
            var dataFormatada = partes.length === 3 ? partes[2] + '/' + partes[1] + '/' + partes[0] : dataRaw;

            // Extrair o número e ajustar singular/plural ("1 pessoa" vs "2 pessoas")
            var numeroPessoas = pessoasRaw.replace(' pessoas', '').replace(' pessoa', '').replace('Grupo (', '').replace(')', '');
            var labelPessoas = numeroPessoas === '1' ? '1 pessoa' : numeroPessoas + ' pessoas';

            var texto = 'Olá! Gostaria de fazer uma reserva para o dia ' + dataFormatada +
                        ', às ' + hora + ', para ' + labelPessoas + '. Obrigado(a)!';

            var numeroWhatsApp = '351900000000'; // <-- COLOCA AQUI O TEU NÚMERO REAL (só dígitos)
            var url = 'https://whatsapp.com' + numeroWhatsApp + '&text=' + encodeURIComponent(texto);

            window.location.href = url;

        });
    }

    // Fallback anti-clickjacking
    if (window.top !== window.self) {
        document.documentElement.innerHTML = '';
        window.top.location = window.self.location;
    }
})();
