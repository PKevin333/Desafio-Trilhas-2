export function somenteNumeros(valor) {
  return valor.replace(/\D/g, "");
}

export function dataEhValida(valor) {
  const formato = /^(\d{2})\/(\d{2})\/(\d{4})$/;
  const resultado = valor.match(formato);

  if (!resultado) return false;

  const dia = Number(resultado[1]);
  const mes = Number(resultado[2]);
  const ano = Number(resultado[3]);
  const data = new Date(ano, mes - 1, dia);

  const dataExiste =
    data.getFullYear() === ano &&
    data.getMonth() === mes - 1 &&
    data.getDate() === dia;

  if (!dataExiste) return false;

  const hoje = new Date();
  hoje.setHours(23, 59, 59, 999);

  return data <= hoje;
}

export function cpfEhValido(valor) {
  const cpf = somenteNumeros(valor);

  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;

  const calcularDigito = (quantidade) => {
    let soma = 0;

    for (let indice = 0; indice < quantidade; indice += 1) {
      soma += Number(cpf[indice]) * (quantidade + 1 - indice);
    }

    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
  };

  return (
    calcularDigito(9) === Number(cpf[9]) &&
    calcularDigito(10) === Number(cpf[10])
  );
}

export function emailEhValido(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor.trim());
}

export function telefoneEhValido(valor) {
  const telefone = somenteNumeros(valor);
  return telefone.length === 10 || telefone.length === 11;
}
