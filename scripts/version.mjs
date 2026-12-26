export function valid(v) {
    return /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(v) && v.split('.').every(x=>Number.isSafeInteger(Number(x)))
}
export function newer(a,b) {
    const x=a.split('.').map(Number),y=b.split('.').map(Number)
    return x[0]-y[0]||x[1]-y[1]||x[2]-y[2]
}
