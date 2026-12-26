// Tiny read-only SQL teaching subset evaluated on explicit synthetic rows.
// No eval, database drivers, network requests, or write statements.
export const schema={
 pelanggan:[{id:'C01',nama:'Pelanggan A'},{id:'C02',nama:'Pelanggan B'}],
 fasilitas:[{id:'F01',nama:'Anggrek',tarif:500000},{id:'F02',nama:'Melati',tarif:850000}],
 reservasi:[{id:'R101',pelanggan_id:'C01',fasilitas_id:'F01',jam:3,status:'Lunas'},{id:'R102',pelanggan_id:'C02',fasilitas_id:'F02',jam:4,status:'DP'},{id:'R104',pelanggan_id:'C01',fasilitas_id:'F02',jam:2,status:'Belum'}]
};
export const examples=[
 ['SELECT + WHERE', "SELECT id, jam, status FROM reservasi WHERE jam >= 3 ORDER BY jam DESC;"],
 ['INNER JOIN', "SELECT reservasi.id, pelanggan.nama, reservasi.jam FROM reservasi INNER JOIN pelanggan ON reservasi.pelanggan_id = pelanggan.id ORDER BY reservasi.jam DESC;"],
 ['JOIN + filter', "SELECT reservasi.id, fasilitas.nama, fasilitas.tarif FROM reservasi JOIN fasilitas ON reservasi.fasilitas_id = fasilitas.id WHERE fasilitas.tarif >= 600000;"]
];
const id='[a-z_][a-z0-9_]*', col=id+'(?:\\.'+id+')?';
const comparison=new RegExp('^('+col+')\\s*(=|<>|!=|>=|<=|>|<)\\s*(?:\'([^\']*)\'|(-?\\d+(?:\\.\\d+)?))$','i');
const pattern=new RegExp('^SELECT\\s+(.+?)\\s+FROM\\s+('+id+')(?:(?:\\s+INNER)?\\s+JOIN\\s+('+id+')\\s+ON\\s+('+col+')\\s*=\\s*('+col+'))?(?:\\s+WHERE\\s+(.+?))?(?:\\s+ORDER\\s+BY\\s+('+col+')(?:\\s+(ASC|DESC))?)?\\s*;?$','i');
function get(row,field,cols){const f=field.toLowerCase();if(f.includes('.')){if(!cols.includes(f))throw Error('Kolom tidak dikenal: '+field);return row[f]}const matches=cols.filter(c=>c.split('.')[1]===f);if(matches.length!==1)throw Error('Kolom tidak dikenal atau ambigu: '+field);return row[matches[0]]}
export function runSQL(query){const q=String(query).trim();if(q.length>1000)throw Error('Maksimum 1.000 karakter.');const m=q.match(pattern);if(!m)throw Error('Gunakan SELECT, FROM, satu INNER JOIN, WHERE sederhana, dan ORDER BY. Tidak ada INSERT/UPDATE/DELETE.');let [,fields,base,join,left,right,where,order,dir]=m;base=base.toLowerCase();join=join?.toLowerCase();if(!Object.hasOwn(schema,base)||join&&!Object.hasOwn(schema,join)||join===base)throw Error('Gunakan tabel pelanggan, fasilitas, atau reservasi.');const tables=join?[base,join]:[base],cols=tables.flatMap(t=>Object.keys(schema[t][0]).map(k=>t+'.'+k)),prefix=(t,row)=>Object.fromEntries(Object.entries(row).map(([k,v])=>[t+'.'+k,v]));let rows=schema[base].map(r=>prefix(base,r));if(join){rows=rows.flatMap(r=>schema[join].map(j=>({...r,...prefix(join,j)})));rows=rows.filter(r=>get(r,left,cols)===get(r,right,cols))}
const chosen=fields.trim()==='*'?cols:fields.split(',').map(f=>f.trim());if(chosen.some(f=>!new RegExp('^'+col+'$','i').test(f)))throw Error('Kolom SELECT harus berupa nama kolom yang dikenal (atau *).');for(const f of chosen)get({},f,cols);if(where){const w=where.trim().match(comparison);if(!w)throw Error("WHERE mendukung satu perbandingan sederhana, misalnya jam >= 3 atau status = 'Lunas'.");const [,f,op,str,num]=w,value=num!==undefined?Number(num):str;get({},f,cols);rows=rows.filter(r=>{const a=get(r,f,cols);if(typeof a!==typeof value)return false;switch(op){case '=':return a===value;case '<>':case '!=':return a!==value;case '>':return a>value;case '<':return a<value;case '>=':return a>=value;case '<=':return a<=value;}})}
if(order){get({},order,cols);rows.sort((a,b)=>{const x=get(a,order,cols),y=get(b,order,cols),d=x>y?1:x<y?-1:0;return dir?.toUpperCase()==='DESC'?-d:d})}
return {headers:chosen,rows:rows.map(r=>chosen.map(f=>get(r,f,cols)))};
}
