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

    // Formulário de demonstração: nada é enviado nem guardado.
    var form = document.getElementById('bookingForm');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        form.reset();
        document.getElementById('msgSucesso').classList.add('show');
    });
    // Fallback anti-clickjacking (só útil se o alojamento não aplicar _headers)
    if (window.top !== window.self) {
       document.documentElement.innerHTML = '';
       window.top.location = window.self.location;
}
})();
    var form = document.getElementById('bookingForm');
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        var nome = document.getElementById('nome').value.trim();
        var dataRaw = document.getElementById('data').value;
        var hora = document.getElementById('hora').value;
        var pessoas = document.getElementById('pessoas').value;
        var telemovel = document.getElementById('telemovel').value.trim();

        // Formatar a data de AAAA-MM-DD para DD/MM/AAAA
        var partes = dataRaw.split('-');
        var dataFormatada = partes.length === 3 ? partes[2] + '/' + partes[1] + '/' + partes[0] : dataRaw;

        var texto = 'Olá! Gostaria de fazer uma reserva em nome de ' + nome +
                    ' (tel: ' + telemovel + ') para o dia ' + dataFormatada +
                    ', às ' + hora + ', para ' + pessoas + '. Obrigado(a)!';

        var numeroWhatsApp = '351900000000'; // <-- COLOCA AQUI O TEU NÚMERO (com 351)
        var url = 'https://wa.me/' + numeroWhatsApp + '?text=' + encodeURIComponent(texto);

        document.getElementById('msgSucesso').classList.add('show');
        window.open(url, '_blank', 'noopener,noreferrer');
        form.reset();
    });
