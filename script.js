
function rateConverterFromRubInUsd(exsumMoney) {
  return exsumMoney * 0.012038;
}

function rateConverterFromRubInEuro(exsumMoney) {
  return exsumMoney * 0.010262;
}

function rateConverterFromUsDInRub(exsumMoney) {
  return exsumMoney * 83.07;
}

function rateConverterFromEuroInRub(exsumMoney) {
  return exsumMoney * 97.45;
}


function converter(exsumMoney, currency, targetCurrency) {
  switch (true) {
    case targetCurrency === 'USD' && currency === 'RUB':
      return rateConverterFromRubInUsd(exsumMoney);
    case targetCurrency === 'EURO':
      return rateConverterFromRubInEuro(exsumMoney) && currency === 'RUB';
    case targetCurrency === 'RUB' && currency === 'USD':
      return rateConverterFromUsDInRub(exsumMoney);
    case targetCurrency === 'RUB' && currency === 'EURO':
      return rateConverterFromEuroInRub(exsumMoney);
    default:
      return null;
  }
}

console.log(converter(1000, 'RUB', 'USD'));