import test from 'node:test';
import assert from 'node:assert/strict';
import {updateDeadline} from '../lib/update-schedule.mjs';
const day=86400000, now=Date.parse('2026-01-02T12:00:00Z');
test('starts from release time when supplied',()=>assert.equal(updateDeadline('2','2026-01-02T10:00:00Z',null,now),Date.parse('2026-01-03T10:00:00Z')));
test('uses first detection when publication is absent or in the future',()=>{assert.equal(updateDeadline('2',null,null,now),now+day);assert.equal(updateDeadline('2','2027-01-01T00:00:00Z',null,now),now+day)});
test('does not reset the same version countdown',()=>assert.equal(updateDeadline('2',null,{version:'2',deadline:now+1000},now+2000),now+1000));
test('a new version receives its own deadline',()=>assert.equal(updateDeadline('3',null,{version:'2',deadline:now-1},now),now+day));
