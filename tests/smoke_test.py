"""Rauchtest für VetNarkose.

Voraussetzung:
    pip install playwright && playwright install chromium
    python3 -m http.server 8765        (im Projektordner, in einem zweiten Fenster)

Aufruf:
    python3 tests/smoke_test.py [URL]

Spielt einen kurzen Narkoseablauf durch (Hund 27,4 kg), prüft einige Mengen gegen den
Narkoserechner der Praxis und erzeugt ein PDF. Bricht beim ersten Fehler ab.
"""
import asyncio
import sys
import tempfile
from playwright.async_api import async_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8765/'


def check(name, got, want):
    ok = got == want
    print(('OK   ' if ok else 'FEHL ') + f'{name}: {got!r}' + ('' if ok else f' (erwartet {want!r})'))
    if not ok:
        raise SystemExit(1)


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(accept_downloads=True, viewport={'width': 1280, 'height': 900})
        pg = await ctx.new_page()
        errors = []
        pg.on('pageerror', lambda e: errors.append(str(e)))
        await pg.goto(URL)
        await pg.evaluate('localStorage.clear()')
        await pg.reload()
        await pg.wait_for_timeout(500)

        # Vorbereitung
        await pg.fill('[data-b="p.name"]', 'Test')
        await pg.select_option('[data-b="p.tierart"]', 'Hund')
        await pg.fill('[data-b="p.gewicht"]', '27,4')

        # Prämedikation: Route vorausgewählt, Schieberegler rechnet ml
        await pg.fill('#m-pra .m-n', 'Methadon')
        check('Route Methadon Prämedikation', await pg.input_value('#m-pra .m-r'), 'i.m.')
        await pg.eval_on_selector('#m-pra .pick input',
                                  "s=>{s.value=0.3;s.dispatchEvent(new Event('input',{bubbles:true}))}")
        check('Methadon 0,3 mg/kg → ml', await pg.input_value('#m-pra .m-ml'), '0,822')
        await pg.click('#m-pra .m-add')
        await pg.click('#m-pra [data-now]')

        # Einleitung: ohne Dosis eintragen, bei „jetzt“ Menge abfragen
        await pg.fill('#m-ein .m-n', 'Propofol')
        await pg.click('#m-ein .m-add')
        await pg.click('#m-ein [data-now]')
        await pg.fill('#m-ein .m-ml', '8')
        await pg.click('#m-ein .m-add')

        # Rechner: Stichproben gegen den Narkoserechner (27,4 kg)
        await pg.click('nav [data-tab=rec]')
        rows = await pg.eval_on_selector_all(
            '#rbody tr', 'e=>e.map(r=>[...r.cells].slice(0,4).map(c=>c.innerText.replace(/\\n/g," ")).join(" | "))')
        text = '\n'.join(rows)
        for want in ['Medetomidin 1 mg/ml | i.m. | 0,125–0,375 mg/m² | 0,11–0,34 ml',
                     'Propofol 10 mg/ml | i.v. | 2–4 mg/kg | 5,48–10,96 ml',
                     'Propofol 10 mg/ml | DTI | 0,1–0,5 mg/kg/min | 16,44–82,2 ml/h',
                     'Fentanyl 0,05 mg/ml | i.v. | 0,001–0,01 mg/kg | 0,55–5,48 ml']:
            check('Rechnerzeile vorhanden', want in text, True)

        # Verlauf: Infusion, Messung, DTI
        await pg.click('nav [data-tab=ver]')
        check('Infusion vorausgewählt', await pg.input_value('#i-r'), '274')
        await pg.click('#i-ok')
        await pg.click('#mbtn2')
        await pg.fill('#f-hf', '90')
        await pg.click('#add')
        await pg.click('#dtibtn')
        await pg.fill('#d-n', 'Lidocain')
        await pg.fill('#d-d', '0,05')
        check('Lidocain-DTI Rate', await pg.input_value('#d-r'), '82,2')
        await pg.click('#d-ok')
        await pg.click('#mbtn2')
        await pg.fill('#f-hf', '85')
        await pg.click('#add')
        header = await pg.inner_text('#vt thead')
        check('DTI-Spalte in Tabelle', 'Lido' in header, True)

        # To-dos in der Kopfzeile: Auswahl → Speichern → Abhakliste
        await pg.click('#todobtn')
        await pg.click('[data-zl="Krallenschneiden"]')
        await pg.fill('#zl-in', 'Zahnfotos')
        await pg.click('#zlsave')
        check('To-do-Knopf rot mit Anzahl', (await pg.inner_text('#todobtn'), await pg.evaluate("document.querySelector('#todobtn').classList.contains('td-open')")), ('To-dos 2', True))
        await pg.click('[data-td="0"]')
        await pg.click('[data-td="1"]')
        await pg.click('#zlok')
        check('To-do-Knopf grün, alles erledigt', (await pg.inner_text('#todobtn'), await pg.evaluate("document.querySelector('#todobtn').classList.contains('td-done')")), ('To-dos ✓', True))

        # PDF
        await pg.click('nav [data-tab=abs]')
        async with pg.expect_download() as d:
            await pg.click('#pdf')
        path = tempfile.mktemp(suffix='.pdf')
        await (await d.value).save_as(path)
        check('PDF erzeugt', open(path, 'rb').read(4), b'%PDF')

        # Alte Einstellungen (v3) mit geänderter Konzentration: Rechner und Eingabe rechnen gleich
        await pg.evaluate('''()=>{localStorage.clear();localStorage.setItem('narko.cfg.v3',JSON.stringify({intv:5,spr:50,
          drugs:[{n:'Ketamin',c:'50',ph:{pra:true,ein:true,int:true}},{n:'Lidocain',c:'10',ph:{int:true}},{n:'Comfortan',c:'10',ph:{pra:true}}]}));
          localStorage.setItem('narko.v1',JSON.stringify({p:{tierart:'Hund',gewicht:'10'},v:{},i:{},a:{},meds:[],rows:[],ev:[],dti:[],infs:[]}))}''')
        await pg.reload()
        await pg.wait_for_timeout(300)
        cfg = await pg.evaluate("JSON.parse(localStorage.getItem('narko.cfg.v4'))")
        check('Migration: Ketamin-Konzentration übernommen', [x['c'] for x in cfg['prep'] if x['w'] == 'ketamin'], ['50'])
        check('Migration: freier Eintrag ohne Wirkstoff', [x['w'] for x in cfg['prep'] if x['n'] == 'Comfortan'], [None])
        check('Migration: Dobutamin ergänzt', [x.get('V') for x in cfg['prep'] if x['w'] == 'dobutamin'], [50])
        await pg.click('nav [data-tab=rec]')
        rows = await pg.eval_on_selector_all(
            '#rbody tr', 'e=>e.map(r=>[...r.cells].slice(0,4).map(c=>c.innerText.replace(/\\n/g," ")).join(" | "))')
        check('Rechner Ketamin i.m. mit 50 mg/ml', 'Ketamin 50 mg/ml | i.m. | 1–2 mg/kg | 0,2–0,4 ml' in rows, True)
        check('Rechner ohne Konzentration', any('Medetomidin keine Konzentration hinterlegt' in r for r in rows), True)
        await pg.click('nav [data-tab=vor]')
        await pg.fill('#m-pra .m-n', 'Ketamin')
        await pg.fill('#m-pra .m-k', '2')
        await pg.dispatch_event('#m-pra .m-k', 'input')
        check('Eingabe Ketamin 2 mg/kg mit 50 mg/ml', await pg.input_value('#m-pra .m-ml'), '0,4')

        # LA mit 2 %: Konzentration wählbar, wird gespeichert und gezählt
        await pg.evaluate('''()=>{const c=JSON.parse(localStorage.getItem('narko.cfg.v4'));
          c.prep.push({w:'lidocain',n:'Lidocain',c:'20',std:false,ph:{la:true}});localStorage.setItem('narko.cfg.v4',JSON.stringify(c))}''')
        await pg.reload()
        await pg.wait_for_timeout(300)
        await pg.click('nav [data-tab=ver]')
        await pg.click('#evbtn')
        await pg.click('[data-ev="Lokalanästhesie"]')
        opts = await pg.eval_on_selector_all('#la-p option', 'e=>e.map(o=>o.textContent)')
        check('LA-Auswahl', opts, ['1 % (10 mg/ml)', '2 % (20 mg/ml)'])
        await pg.select_option('#la-p', '1')
        await pg.fill('#la-ml', '1,5')
        await pg.click('#la-ok')
        meds = await pg.evaluate("JSON.parse(localStorage.getItem('narko.v1')).meds")
        check('LA gespeichert', [(m['c'], m['mg'], m['r']) for m in meds], [(20, 30, 'LA')])
        check('LA im Verlauf', 'Lidocain 2 % (20 mg/ml) 1,5 ml (30 mg)' in await pg.inner_text('#vt'), True)
        check('Lidocain-Zähler', 'Lidocain gesamt: 30 von 80 mg' in await pg.inner_text('#lidobar'), True)

        # Altes Protokoll (vor v36): LA ohne Konzentration, Revertor/Cepetor als Namen
        await pg.evaluate('''()=>{const t=Date.now();localStorage.setItem('narko.v1',JSON.stringify({p:{tierart:'Katze',gewicht:'4'},v:{},i:{},a:{},rows:[],ev:[],infs:[],
          meds:[{ph:'pra',n:'Cepetor',r:'i.m.',ml:0.1,mg:0.1,t:t-3600000},{ph:'int',n:'Lidocain',r:'LA',ml:0.6,mg:6,t:t-60000,la:'Q1'}],
          dti:[{id:'1',n:'Lidocain',c:1,u:'min',ch:[{t:t-3600000,d:0.02,r:4.8}],stop:t-1800000,mix:'',V:null}]}))}''')
        await pg.reload()
        await pg.wait_for_timeout(300)
        check('Altes LA im Verlauf', 'Lidocain 1 % (10 mg/ml) 0,6 ml (6 mg)' in await pg.inner_text('#vt'), True)
        check('Alter Zähler (LA + 30 min DTI)', 'Lidocain gesamt: 8,4 von' in await pg.inner_text('#lidobar'), True)
        await pg.click('nav [data-tab=rec]')
        check('Atipamezol aus altem Cepetor-Eintrag', 'Atipamezol i.m.\n0,05 ml' in await pg.inner_text('#rhead'), True)

        # Nach Wirkung (Propofol/Alfaxalon i.v.): keine Warnung unter der Spanne, aber darüber
        await pg.evaluate('''()=>{localStorage.setItem('narko.v1',JSON.stringify({p:{tierart:'Hund',gewicht:'20'},v:{},i:{},a:{},meds:[],rows:[],ev:[],dti:[],infs:[]}))}''')
        await pg.reload()
        await pg.wait_for_timeout(300)
        async def ein_hint(name, mgkg):
            await pg.fill('#m-ein .m-n', name)
            await pg.select_option('#m-ein .m-r', 'i.v.')
            await pg.fill('#m-ein .m-k', mgkg)
            await pg.dispatch_event('#m-ein .m-k', 'input')
            return await pg.inner_text('#m-ein .calc')
        check('Propofol unter Spanne ohne Warnung', 'Spanne' in await ein_hint('Propofol', '1'), False)
        check('Propofol über Spanne mit Warnung', 'über der Spanne' in await ein_hint('Propofol', '5'), True)
        check('Alfaxalon unter Spanne ohne Warnung', 'Spanne' in await ein_hint('Alfaxalon', '0,5'), False)
        check('Ketamin unter Spanne weiter mit Warnung', 'außerhalb der Spanne' in await ein_hint('Ketamin', '0,1'), True)

        check('Skriptfehler', errors, [])
        await b.close()
        print('Alle Prüfungen bestanden.')


asyncio.run(main())
