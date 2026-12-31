import { typof, string, object, array } from '../src/main';

if (string(typof('')) !== '["string"]') {
  throw new Error(`❌ Error: ${string(typof(''))}`);
}

if (string(typof('test')) !== '["string"]') {
  throw new Error(`❌ Error: ${string(typof('test'))}`);
}

if (string(typof('0')) !== '["string","number","integer"]') {
  throw new Error(`❌ Error: ${string(typof('0'))}`);
}

if (string(typof(0)) !== '["number","integer"]') {
  throw new Error(`❌ Error: ${string(typof(0))}`);
}

if (string(typof('0.5')) !== '["string","number","float"]') {
  throw new Error(`❌ Error: ${string(typof('0.5'))}`);
}

if (string(typof(0.5)) !== '["number","float"]') {
  throw new Error(`❌ Error: ${string(typof(0.5))}`);
}

if (string(typof('true')) !== '["string","boolean"]') {
  throw new Error(`❌ Error: ${string(typof('true'))}`);
}

if (string(typof(true)) !== '["boolean"]') {
  throw new Error(`❌ Error: ${string(typof(true))}`);
}

if (string(typof('2025-01-01')) !== '["string","date"]') {
  throw new Error(`❌ Error: ${string(typof('2025-01-01'))}`);
}

if (string(typof(new Date('2025-01-01'))) !== '["date","object"]') {
  throw new Error(`❌ Error: ${string(typof(new Date('2025-01-01')))}`);
}

if (string(typof('{"key": "value"}')) !== '["string","object"]') {
  throw new Error(`❌ Error: ${string(typof('{"key": "value"}'))}`);
}

if (string(typof({ key: 'value' })) !== '["object"]') {
  throw new Error(`❌ Error: ${string(typof({ key: 'value' }))}`);
}

if (string(typof('["test"]')) !== '["string","array"]') {
  throw new Error(`❌ Error: ${string(typof('["test"]'))}`);
}

if (string(typof(['test'])) !== '["array"]') {
  throw new Error(`❌ Error: ${string(typof(['test']))}`);
}

const object_text = '\uFEFF{"key":"value"}';
const array_text = '\u00A0["test"]\u00A0';

if (string(typof(object_text)) !== '["string","object"]' || JSON.stringify(object(object_text)) !== '{"key":"value"}') {
  throw new Error('Expected an object after a leading byte order mark');
}

if (string(typof(array_text)) !== '["string","array"]' || JSON.stringify(array(array_text)) !== '["test"]') {
  throw new Error('Expected an array surrounded by non-breaking spaces');
}

if (array(object_text) !== object_text || object(array_text) !== array_text) {
  throw new Error('Expected mismatched JSON to be returned unchanged');
}

if (object('null') !== 'null' || array('[1,]') !== '[1,]') {
  throw new Error('Expected primitive or malformed JSON to be returned unchanged');
}

if (string(typof('null')) !== '["string","null"]') {
  throw new Error(`❌ Error: ${string(typof('null'))}`);
}

if (string(typof(null)) !== '["null"]') {
  throw new Error(`❌ Error: ${string(typof(null))}`);
}

if (string(typof('undefined')) !== '["string","undefined"]') {
  throw new Error(`❌ Error: ${string(typof('undefined'))}`);
}

if (string(typof(undefined)) !== '["undefined"]') {
  throw new Error(`❌ Error: ${string(typof(undefined))}`);
}

console.log('✅ Success');
