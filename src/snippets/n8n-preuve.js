const analyse = item.json.output ?? {};
const part = normaliser(analyse.part_devis);
const preuve = String(analyse.citation_preuve ?? '').trim();
const age = (maintenant - Date.parse(offre.date_pub)) / 86400000;
const siren = String(offre.siren ?? '');
if (!/^\d{9}$/.test(siren) || analyse.employeur_direct !== true ||
    !['principale', 'partielle'].includes(part) || !preuve ||
    !normaliser(offre.description).includes(normaliser(preuve)) ||
    !Number.isFinite(age) || age < 0 || age > 30 ||
    !/^https:\/\//i.test(String(offre.url_offre ?? ''))) continue;

const chaud = part === 'principale' && age <= 15 && !offre.match_incertain;
const score = (chaud ? 100 : 0) + (part === 'principale' ? 20 : 0) - age;
if ((meilleurs.get(siren)?.score ?? -Infinity) >= score) continue;
