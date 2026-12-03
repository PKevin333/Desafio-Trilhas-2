import {
  cpfEhValido,
  dataEhValida,
  emailEhValido,
  somenteNumeros,
  telefoneEhValido,
} from "./validadores.js";

const formulario = document.querySelector("#registration-form");
const mensagemSucesso = document.querySelector("#form-success");

const campos = {
  nascimento: document.querySelector("#nascimento"),
  cpf: document.querySelector("#cpf"),
  email: document.querySelector("#email"),
  telefone: document.querySelector("#telefone"),
};

function mostrarErro(campo, mensagem) {
  const grupo = campo.closest(".field-group");
  const elementoErro = document.querySelector(`#erro-${campo.id}`);

  grupo.classList.add("has-error");
  campo.setAttribute("aria-invalid", "true");
  elementoErro.textContent = mensagem;
}

function limparErro(campo) {
  const grupo = campo.closest(".field-group");
  const elementoErro = document.querySelector(`#erro-${campo.id}`);

  grupo.classList.remove("has-error");
  campo.removeAttribute("aria-invalid");
  elementoErro.textContent = "";
}

function aplicarMascaraData(valor) {
  const numeros = somenteNumeros(valor).slice(0, 8);

  if (numeros.length <= 2) return numeros;

  if (numeros.length <= 4) {
    return `${numeros.slice(0, 2)}/${numeros.slice(2)}`;
  }

  return `${numeros.slice(0, 2)}/${numeros.slice(2, 4)}/${numeros.slice(4)}`;
}

function aplicarMascaraCpf(valor) {
  const numeros = somenteNumeros(valor).slice(0, 11);

  return numeros
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1-$2");
}

function aplicarMascaraTelefone(valor) {
  const numeros = somenteNumeros(valor).slice(0, 11);

  if (numeros.length === 0) return "";
  if (numeros.length <= 2) return `(${numeros}`;

  if (numeros.length <= 6) {
    return `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`;
  }

  if (numeros.length <= 10) {
    return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 6)}-${numeros.slice(6)}`;
  }

  return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`;
}

function validarNascimento() {
  const valor = campos.nascimento.value.trim();

  if (!valor) {
    mostrarErro(campos.nascimento, "Informe sua data de nascimento.");
    return false;
  }

  if (!dataEhValida(valor)) {
    mostrarErro(
      campos.nascimento,
      "Insira uma data válida que não esteja no futuro."
    );
    return false;
  }

  limparErro(campos.nascimento);
  return true;
}

function validarCpf() {
  const valor = campos.cpf.value.trim();

  if (!valor) {
    mostrarErro(campos.cpf, "Informe seu CPF.");
    return false;
  }

  if (!cpfEhValido(valor)) {
    mostrarErro(campos.cpf, "Insira um CPF válido com 11 números.");
    return false;
  }

  limparErro(campos.cpf);
  return true;
}

function validarEmail() {
  const valor = campos.email.value.trim();

  if (!valor) {
    mostrarErro(campos.email, "Informe seu e-mail.");
    return false;
  }

  if (!emailEhValido(valor)) {
    mostrarErro(
      campos.email,
      "Insira um e-mail válido, como nome@email.com."
    );
    return false;
  }

  limparErro(campos.email);
  return true;
}

function validarTelefone() {
  const valor = somenteNumeros(campos.telefone.value);

  if (!valor) {
    mostrarErro(campos.telefone, "Informe seu telefone.");
    return false;
  }

  if (!telefoneEhValido(valor)) {
    mostrarErro(
      campos.telefone,
      "Insira um telefone com DDD e 10 ou 11 números."
    );
    return false;
  }

  limparErro(campos.telefone);
  return true;
}

const validadores = {
  nascimento: validarNascimento,
  cpf: validarCpf,
  email: validarEmail,
  telefone: validarTelefone,
};

campos.nascimento.addEventListener("input", (evento) => {
  evento.target.value = aplicarMascaraData(evento.target.value);
  mensagemSucesso.hidden = true;
  limparErro(evento.target);
});

campos.cpf.addEventListener("input", (evento) => {
  evento.target.value = aplicarMascaraCpf(evento.target.value);
  mensagemSucesso.hidden = true;
  limparErro(evento.target);
});

campos.telefone.addEventListener("input", (evento) => {
  evento.target.value = aplicarMascaraTelefone(evento.target.value);
  mensagemSucesso.hidden = true;
  limparErro(evento.target);
});

campos.email.addEventListener("input", (evento) => {
  mensagemSucesso.hidden = true;
  limparErro(evento.target);
});

Object.entries(campos).forEach(([nome, campo]) => {
  campo.addEventListener("blur", validadores[nome]);
});

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const resultados = Object.values(validadores).map((validar) => validar());
  const formularioValido = resultados.every(Boolean);

  mensagemSucesso.hidden = !formularioValido;

  if (!formularioValido) {
    formulario.querySelector('[aria-invalid="true"]')?.focus();
  }
});

formulario.addEventListener("reset", () => {
  window.setTimeout(() => {
    Object.values(campos).forEach(limparErro);
    mensagemSucesso.hidden = true;
  }, 0);
});
