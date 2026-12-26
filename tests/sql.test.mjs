import {test} from 'node:test';import assert from 'node:assert/strict';import {runSQL,examples} from '../sql-lab.mjs';
test('SELECT WHERE order',()=>assert.deepEqual(runSQL(examples[0][1]).rows,[['R102',4,'DP'],['R101',3,'Lunas']]));
test('INNER JOIN actual rows',()=>assert.equal(runSQL(examples[1][1]).rows.length,3));
test('JOIN WHERE actual filtering',()=>assert.deepEqual(runSQL(examples[2][1]).rows,[['R102','Melati',850000],['R104','Melati',850000]]));
test('write statements, unknown columns, injection, unsupported syntax rejected',()=>{for(const x of ['DELETE FROM reservasi','SELECT no_field FROM pelanggan','SELECT id FROM reservasi; DELETE FROM reservasi','SELECT id FROM reservasi WHERE jam > 2 OR 1=1','SELECT id FROM reservasi JOIN pelanggan ON reservasi.pelanggan_id = pelanggan.id'])assert.throws(()=>runSQL(x))});
test('zero records still validates column',()=>{assert.throws(()=>runSQL('SELECT false_col FROM reservasi WHERE jam > 1000'));assert.equal(runSQL('SELECT id FROM reservasi WHERE jam > 1000').rows.length,0)});
