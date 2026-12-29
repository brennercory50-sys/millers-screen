export function calculatePayment(principal:number,annualRate:number,months:number):number {
 if(!Number.isFinite(principal)||principal<0||!Number.isFinite(annualRate)||annualRate<0||!Number.isInteger(months)||months<1||months>600) return NaN
 const rate=annualRate/1200
 return rate===0?principal/months:principal*rate/(-Math.expm1(-months*Math.log1p(rate)))
}
