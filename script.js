
function rateConverterUSD(exsumMoney) {
  return exsumMoney * 0.01;
}

function rateConverterILS(exsumMoney) {
  return exsumMoney * 0.04;
}

function rateConverterEuro(exsumMoney) {
  return exsumMoney * 0.009;
}


function converter(targetCurrency, currency = 'RUB', exsumMoney = 1000) {
  switch (true) {
    case targetCurrency === 'USD':
      return rateConverterUSD(exsumMoney);
    case targetCurrency === 'EURO':
      return rateConverterEuro(exsumMoney);
    case targetCurrency === 'KZT':
      return rateConverterILS(exsumMoney);
    default:
      return null;
  }
}

console.log(converter('KZT'));


