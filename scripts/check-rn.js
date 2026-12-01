// Static checks for the RN app without node_modules:
//  - syntax errors
//  - undefined identifiers (like ESLint no-undef)  [TS 2304/2552]
//  - imports of local files that don't exist / missing named exports [2307/2305/2614]
//  - bare package imports not declared in package.json
const ts = require(process.env.TS_PATH || 'typescript');
const fs = require('fs'), path = require('path');
const root = process.argv[2];
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json')));
const deps = new Set([...Object.keys(pkg.dependencies||{}), ...Object.keys(pkg.devDependencies||{}), 'react-native', 'react', '@env']);
const files = [];
(function walk(d){ for (const f of fs.readdirSync(d)) { const p=path.join(d,f); if (fs.statSync(p).isDirectory()) walk(p); else if (/\.(jsx?|tsx?)$/.test(f)) files.push(p);} })(path.join(root,'src'));
files.push(path.join(root,'App.jsx'));
// Ambient declarations: every package is `any`; assets are `any`; RN globals.
const shim = path.join(require('os').tmpdir(),'rn-check-shim.d.ts');
fs.writeFileSync(shim, `declare module '*.svg'; declare module '*.png'; declare module '*.jpg';
${[...deps].map(d=>`declare module '${d}';`).join('\n')}
declare module 'react-native-vector-icons/*'; declare module 'react-native-vector-icons/dist/*';
declare var __DEV__: boolean; declare var require: any; declare var console: any; declare var setTimeout: any; declare var clearTimeout: any; declare var setInterval: any; declare var clearInterval: any; declare var requestAnimationFrame: any; declare var Promise: any; declare namespace JSX { interface IntrinsicElements { [k: string]: any } interface Element {} }`);
const program = ts.createProgram([...files, shim], {
  allowJs: true, checkJs: true, noEmit: true, jsx: ts.JsxEmit.Preserve, noLib: true,
  module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Node10,
  allowSyntheticDefaultImports: true, esModuleInterop: true, resolveJsonModule: true,
  types: [], skipLibCheck: true, noImplicitAny: false,
});
const WANT = new Set([2304, 2552, 2307, 2305, 2614, 1005, 1109, 1128, 1003, 17002, 17008, 2300, 2451, 1382]);
let issues = 0;
for (const sf of program.getSourceFiles()) {
  if (!sf.fileName.startsWith(root)) continue;
  const diags = [...program.getSyntacticDiagnostics(sf), ...program.getSemanticDiagnostics(sf)];
  for (const d of diags) {
    if (!WANT.has(d.code)) continue;
    const msg = ts.flattenDiagnosticMessageText(d.messageText, '\n');
    // names provided by the noLib environment that RN really has
    if (d.code===2304 && /'(Number|String|Math|Object|Array|JSON|Set|Map|Boolean|parseInt|parseFloat|isNaN|Date|Error|Symbol|undefined|Infinity|fetch|globalThis)'/.test(msg)) continue;
    const { line } = sf.getLineAndCharacterOfPosition(d.start||0);
    console.log(`${path.relative(root, sf.fileName)}:${line+1}  TS${d.code} ${msg}`); issues++;
  }
  // bare imports not in package.json
  sf.statements.forEach(s => { if (ts.isImportDeclaration(s)) { const m = s.moduleSpecifier.text; if (!m.startsWith('.')) { const base = m.startsWith('@') ? m.split('/').slice(0,2).join('/') : m.split('/')[0]; if (!deps.has(base)) { console.log(`${path.relative(root, sf.fileName)}  undeclared package import: ${m}`); issues++; } } } });
}
console.log(`\nChecked ${files.length} files, ${issues} issue(s).`);
process.exit(issues ? 1 : 0);
