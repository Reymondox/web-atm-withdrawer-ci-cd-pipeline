const { expect } = require('chai');

function calcularBilletes(monto) {
    let billetes = {};
    let restante = monto;
    const valores = [2000, 1000, 500, 200, 100, 50];
    valores.forEach(valor => {
        billetes[valor] = Math.floor(restante / valor);
        restante %= valor;
    });
    return billetes;
}

describe('calcularBilletes', () => {
    it('debe dispensar la cantidad correcta para un monto exacto como 150', () => {
        const resultado = calcularBilletes(150);
        expect(resultado).to.deep.equal({ 2000:0, 1000:0, 500:0, 200:0, 100:1, 50:1});
    });

    it('debe dispensar la cantidad correcta para un monto como 1800', () => {
        const resultado = calcularBilletes(1800);
        expect(resultado).to.deep.equal({ 2000:0, 1000:1, 500:1, 200:1, 100:1, 50:0 });
    });

    it('debe dispensar la cantidad correcta para un monto como 700', () => {
        const resultado = calcularBilletes(700);
        expect(resultado).to.deep.equal({ 2000:0, 1000:0, 500:1, 200:1, 100:0, 50:0 });
    });

    it('debe dispensar cero billetes para un monto de 23550', () => {
        const resultado = calcularBilletes(23550);
        expect(resultado).to.deep.equal({ 2000:11, 1000:1, 500:1, 200:0, 100:0, 50:1 });
    });
});