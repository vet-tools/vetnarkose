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
        for want in ['Cepetor · 1 mg/ml | i.m. | 0,125–0,375 mg/m² | 0,11–0,34 ml',
                     'Narcofol · 10 mg/ml | i.v. | 2–4 mg/kg | 5,48–10,96 ml',
                     'Narcofol · 10 mg/ml | DTI | 0,1–0,5 mg/kg/min | 16,44–82,2 ml/h',
                     'Fentadon · 0,05 mg/ml | i.v. | 0,001–0,01 mg/kg | 0,55–5,48 ml']:
            check('Rechnerzeile vorhanden', want in text, True)

        # Verlauf: Infusion, Messung, DTI
        await pg.click('nav [data-tab=ver]')
        check('Infusion vorausgewählt', await pg.input_value('#i-r'), '274')
        await pg.click('#i-ok')
        await pg.click('#mbtn')
        await pg.fill('#f-hf', '90')
        await pg.click('#add')
        await pg.click('#dtibtn')
        await pg.fill('#d-n', 'Lidocain')
        await pg.fill('#d-d', '0,05')
        check('Lidocain-DTI Rate', await pg.input_value('#d-r'), '82,2')
        await pg.click('#d-ok')
        await pg.click('#mbtn')
        await pg.fill('#f-hf', '85')
        await pg.click('#add')
        header = await pg.inner_text('#vt thead')
        check('DTI-Spalte in Tabelle', 'Lido' in header, True)

        # PDF
        await pg.click('nav [data-tab=abs]')
        async with pg.expect_download() as d:
            await pg.click('#pdf')
        path = tempfile.mktemp(suffix='.pdf')
        await (await d.value).save_as(path)
        check('PDF erzeugt', open(path, 'rb').read(4), b'%PDF')

        check('Skriptfehler', errors, [])
        await b.close()
        print('Alle Prüfungen bestanden.')


asyncio.run(main())
