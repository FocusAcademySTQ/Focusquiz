# FocusQuiz · Revisió dels 20 punts per a Espanya

Revisió tècnica. Abans d’usar dades reals de menors, cal validar els textos, les bases jurídiques i els acords amb centres i proveïdors. L’avís provisional no acredita compliment.

| Punt | Aplicació i límits |
| --- | --- |
| 1. Privacitat | legal.html explica fluxos, destinataris i drets. Falten responsable, bases per finalitat, registre de tractaments, retenció remota i transferències. |
| 2. Condicions | Ús educatiu, credencials, drets i límits. Validar les condicions contractuals del centre. |
| 3. Devolucions | Sense compra integrada identificada. Revisar contractes externs, desistiment i excepcions abans de cobrar. |
| 4. Galetes | Informació sobre emmagatzematge de sessió i persistent i mesura opcional. Auditar també els serveis externs en producció. |
| 5. Avís | Accepta i Rebutja amb el mateix pes. Canvi a Privacitat. L’acceptació té efecte a la següent càrrega. analytics=off preval. Cal tancar les altres pestanyes carregades. |
| 6. Formularis | Registre docent amb casella obligatòria buida, separada de les estadístiques. Control de client. Falta acreditar versió i acceptació al servidor. |
| 7. Minimització | Àlies en lloc de nom complet. Revisar camps lliures, registres tècnics i informes amb el centre. |
| 8. Tercers | Inventari inicial a sota. Pendent validar contractes, permisos i subprocessadors. |
| 9. Disseny honest | Rebuig directe sense penalització. Esborrat separat i amb confirmació. Revisió parcial. |
| 10. Càrrecs | Sense passarel·la detectada. Monedes virtuals sense valor monetari. |
| 11. Ressenyes | Panell docent de mostra etiquetat. No s’han identificat ressenyes comercials en els fluxos revisats. |
| 12. Promeses | Condicions sense garantia de qualificació. Verificar materials comercials externs. |
| 13. Text alternatiu | Comprovats atributs alt de les imatges HTML estàtiques. Revisar manualment significat, imatges dinàmiques, SVG, mapes i canvas. |
| 14. Contrast | Paleta de privacitat i indicador de focus de doble color. Falta auditar la resta segons WCAG 2.2 AA, inclosos estats interactius. |
| 15. Teclat | Controls HTML natius i focus visible. Falta provar tots els jocs, arrossegaments, mapes i lectors de pantalla. |
| 16. Titular | Correu general publicat al projecte. Confirmar que atén drets. Falten nom legal, NIF, domicili, registre si escau i contacte del delegat si correspon. |
| 17. Menors | Avís i declaració familiar per al seguiment local. No verifica tutela ni edat. Si es basa en consentiment i són menors de 14 anys cal autorització verificable. Determinar rols del centre i plataforma, base educativa i necessitat d’avaluació d’impacte. |
| 18. Baixa | Informe preparat manualment per correu. Sense campanyes automàtiques identificades. Abans d’enviar publicitat cal habilitar i provar la baixa en cada enviament. |
| 19. Llicències | Inter local a Focus Battle. Pendent acreditar autoria o permisos de fotos, il·lustracions, icones i textos, i conservar les atribucions exigides. |
| 20. Supressió | Esborrat per claus conegudes amb confirmació. No elimina sessions docents, còpies, descàrregues ni dades remotes. Petició per correu. Verificar identitat de manera proporcional, coordinar amb el centre, documentar resposta i aplicar terminis del RGPD. |

## Proveïdors i llicències per revisar

- Netlify, Supabase i Cloudflare. Confirmar regió, retenció, acords, subencarregats i garanties de transferència.
- Supabase JS v2, KaTeX 0.16.9 i Leaflet 1.9.4. Revisar distribucions de jsDelivr, esm.sh i unpkg, fixació de versions i fitxers de llicència.
- OpenStreetMap, CARTO, world.geo.json de GitHub, FlagCDN i Wixstatic. Revisar atribució, drets de reutilització i peticions de xarxa abans d’activar les activitats.
- Inter amb llicència a selectivitat/OFL.txt. Per a cada altre recurs registrar fitxer, autor, origen, permís, data i atribució. Retirar o substituir els que no es puguin justificar.

## Acció de seguretat immediata

Revocar la clau anterior de DeepSeek, revisar consum, historial i desplegaments antics. La retirada del client no invalida una credencial. No incorporar secrets al JavaScript públic.

## Referències per a la validació

[RGPD, articles 5 a 8, 12 a 22, 28 i 35](https://eur-lex.europa.eu/eli/reg/2016/679/oj?locale=es) · [LOPDGDD, article 7](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673) · [LSSI, articles 10, 21 i 22](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758) · [AEPD](https://www.aepd.es/) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
