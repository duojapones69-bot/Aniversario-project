// Número do WhatsApp que recebe as confirmações, com DDI e DDD, só dígitos (ex.: "5544999999999").
  // Vazio: o WhatsApp abre e a pessoa escolhe o contato.
  var WHATSAPP_NUMBER = "5518998137334";

  var form = document.getElementById("rsvp-form");
  var pronto = document.getElementById("pronto");
  var contagem = document.getElementById("contagem");
  var erro = document.getElementById("erro");
  var msgBox = document.getElementById("mensagem");
  var aviso = document.getElementById("aviso-copia");

  function copyText(text, onOk, onFail, fallbackEl) {
    function fallback() {
      if (fallbackEl) { fallbackEl.focus(); fallbackEl.select(); }
      onFail();
    }
    try {
      navigator.clipboard.writeText(text).then(onOk, fallback);
    } catch (e) { fallback(); }
  }

  document.getElementById("copiar-endereco").addEventListener("click", function (ev) {
    var btn = ev.currentTarget;
    var txt = "Recanto Benan - " + document.getElementById("endereco").textContent;
    copyText(txt, function () {
      btn.textContent = "Endereço copiado!";
      setTimeout(function () { btn.textContent = "Copiar endereço"; }, 2200);
    }, function () {
      btn.textContent = "Selecione e copie o endereço";
    });
  });

  Array.prototype.forEach.call(form.elements.vai, function (r) {
    r.addEventListener("change", function () {
      contagem.hidden = form.elements.vai.value === "nao";
    });
  });

  function numberOrZero(v) {
    var n = parseInt(v, 10);
    return isNaN(n) || n < 0 ? 0 : n;
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var nome = form.elements.nome.value.trim();
    var vai = form.elements.vai.value;
    var adultos = numberOrZero(form.elements.adultos.value);
    var criancas = numberOrZero(form.elements.criancas.value);
    var recado = form.elements.recado.value.trim();

    if (!nome) {
      erro.textContent = "Escreva seu nome para continuar.";
      form.elements.nome.focus();
      return;
    }
    if (vai === "sim" && adultos + criancas < 1) {
      erro.textContent = "Informe pelo menos uma pessoa na confirmação.";
      form.elements.adultos.focus();
      return;
    }
    erro.textContent = "";

    var linhas = [];
    if (vai === "sim") {
      linhas.push("Oi! Confirmo presença no aniversário de 2 aninhos da Júlia 💗");
      linhas.push("");
      linhas.push("Nome: " + nome);
      linhas.push("Adultos: " + adultos);
      linhas.push("Crianças: " + criancas);
    } else {
      linhas.push("Oi! Infelizmente não poderei ir ao aniversário de 2 aninhos da Júlia, mas estarei torcendo por vocês 💗");
      linhas.push("");
      linhas.push("Nome: " + nome);
    }
    if (recado) { linhas.push(""); linhas.push("Recado: " + recado); }
    var texto = linhas.join("\n");

    msgBox.value = texto;
    document.getElementById("whats").href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(texto);
    aviso.textContent = "";
    form.hidden = true;
    pronto.hidden = false;
    pronto.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  document.getElementById("copiar-msg").addEventListener("click", function () {
    copyText(msgBox.value, function () {
      aviso.textContent = "Mensagem copiada. Cole no WhatsApp para enviar.";
    }, function () {
      aviso.textContent = "Não foi possível copiar sozinho. Toque na mensagem acima, selecione o texto e copie.";
    }, msgBox);
  });

  document.getElementById("voltar").addEventListener("click", function () {
    pronto.hidden = true;
    form.hidden = false;
    form.elements.nome.focus();
  });
