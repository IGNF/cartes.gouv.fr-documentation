---
title: Comparer les données
eleventyNavigation:
    order: 1
tertiaryTitle: Comparer les données
---

{% from "components/component.njk" import component with context %}

### Haie

{{ component("table", {
    custom: true,
    class: "fr-table--bordered",
    first_column_width: "20%",
    first_column_bold: true,
    first_cell_background: "var(--grey-900-175)",
    first_column_background: "var(--background-default-grey)",
    first_row_background: "var(--blue-france-925-125-hover)",
    cells_background: "var(--background-alt-grey)",
    headers: ["", "BD Haie V1", "BD Haie V2", "BD Haie V3"],
    data: [
        [
            "Cas d’usage",
            "Vous cherchez des données historiques sur les haies, pour connaître la répartition des haies sur le territoire",
            "Vous cherchez la référence DSB actuellement diffusée, ou vous utilisez déjà la BD TOPO®",
            "Vous souhaitez la donnée de référence la plus complète et actuelle sur les haies et structures arborées"
        ],
        [
            "Programme",
            "Dispositif de suivi des bocages (DSB)",
            "Dispositif de suivi des bocages (DSB)",
            "Pacte en faveur de la haie : Observatoire de la haie (France Nation Verte)"
        ],
        [
            "Commanditaire",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>MAASA</span>
                </li>
                <li>
                    <span class='fr-tag'>MTE</span>
                </li>
                <li>
                    <span class='fr-tag'>OFB</span>
                </li>
            </ul>",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>MTE</span>
                </li>
                <li>
                    <span class='fr-tag'>OFB</span>
                </li>
            </ul>",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>MAASA</span>
                </li>
                <li>
                    <span class='fr-tag'>MTE</span>
                </li>
            </ul>"
        ],
        [
            "Finalité",
            "Première cartographie des haies sur le territoire métropolitain. Référentiel national pour le suivi des bocages",
            "Mise à jour de la BD Haie V1",
            "Couche nationale de référence des haies fondée sur la détection, permettant le suivi des objectifs nationaux de plantation de haies"
        ],
        [
            "Couverture",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>France métropolitaine</span>
                </li>
            </ul>",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>France métropolitaine</span>
                </li>
            </ul>",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>France métropolitaine</span>
                </li>
                <li>
                    <span class='fr-tag'>DROM</span>
                </li>
            </ul>"
        ],
        [
            "Représentation",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>Haies</span>
                </li>
                <li>
                    <span class='fr-tag'>Alignements</span>
                </li>
            </ul>",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>Haies</span>
                </li>
                <li>
                    <span class='fr-tag'>Alignements</span>
                </li>
            </ul>",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>Haies</span>
                </li>
                <li>
                    <span class='fr-tag'>Alignements d’arbres</span>
                </li>
                <li>
                    <span class='fr-tag'>Arbres isolés</span>
                </li>
                <li>
                    <span class='fr-tag'>Bosquets</span>
                </li>
            </ul>"
        ],
        [
            "Géométrie",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>Linéaire</span>
                </li>
            </ul>",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>Linéaire</span>
                </li>
            </ul>",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>Linéaire</span>
                </li>
                <li>
                    <span class='fr-tag'>Surfacique</span>
                </li>
            </ul>"
        ],
        [
            "Diffusion",
            "Flux WMTS et téléchargement<br><strong>HAIES linéaires 2020 :</strong><br>IGNF_BD-HAIE-V1_2020",
            "Flux et téléchargement via la BD TOPO®<br><strong>BD TOPO® V3 – Haies :</strong><br>hedge.hedge",
            "<p class='fr-badge fr-badge--sm fr-badge--yellow-tournesol'><span class='fr-icon-flashlight-fill fr-mr-1v fr-icon--xs'></span>À venir 2027</p>"
        ],
        [
            "Source",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>BD TOPO®</span>
                </li>
                <li>
                    <span class='fr-tag'>RPG</span>
                </li>
            </ul>",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>BD Haie V1</span>
                </li>
                <li>
                    <span class='fr-tag'>RPG</span>
                </li>
                <li>
                    <span class='fr-tag'>MNH</span>
                </li>
            </ul>",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>Orthophotographies</span>
                </li>
            </ul>"
        ],
        [
            "Année de référence",
            "Année moyenne : 2011<br>PVA thème végétation BD TOPO® : 2004 – 2015<br>PVA RPG : 2011 – 2014",
            "Année moyenne : 2021<br>PVA RPG : 2020 – 2022<br>PVA MNH : 2020 – 2022",
            "Ortho-images 2021 à 2025"
        ],
        [
            "Points d’attention",
            "Agrégation de données existantes entre 2004 et 2015, hétérogénéité sur le territoire",
            "Actualisation des données de la V1, enrichie via des sources différentes, comparaison avec la V1 à manipuler avec précaution",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-yellow'>
                <li>
                    <span class='fr-tag tournesol'>Produite par un modèle d’IA</span>
                </li>
            </ul>"
        ],
        [
            "Plus d’information",
            "<a class='fr-link fr-icon-arrow-right-line fr-link--icon-right fr-text--sm frx-link-no-underline' href='https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-HAIE'>Lien documentation</a>",
            "<a class='fr-link fr-icon-arrow-right-line fr-link--icon-right fr-text--sm frx-link-no-underline' href='https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-HAIE'>Lien documentation</a>",
            "À venir"
        ]
    ]
}) }}

### Occupation du sol

{{ component("table", {
    custom: true,
    class: "fr-table--bordered",
    first_column_bold: true,
    first_cell_background: "var(--grey-900-175)",
    first_column_background: "var(--background-default-grey)",
    first_row_background: "var(--blue-france-925-125-hover)",
    cells_background: "var(--background-alt-grey)",
    headers: ["", "Thème végétation", "RPG", "OCS GE", "CoSIA", "Nature en ville"],
    data: [
        [
            "Objet principal",
            "Végétation",
            "Agriculture",
            "Occupation du sol",
            "Occupation du sol",
            "Végétation urbaine"
        ],
        [
            "Cas d’usage",
            "Vous recherchez une vision simple et cohérente de la végétation",
            "Vous avez besoin des parcelles agricoles et des cultures déclarées",
            "Vous recherchez une occupation du sol de référence compatible avec les standards nationaux",
            "Vous souhaitez disposer d’une donnée brute très détaillée de couverture du sol ou alimenter des traitements thématiques",
            "Vous analysez la place de la nature en ville"
        ],
        [
            "Commanditaire",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>IGN</span>
                </li>
            </ul>",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>MAASA</span>
                </li>
                <li>
                    <span class='fr-tag'>ASP</span>
                </li>
            </ul>",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>DGALN</span>
                </li>
                <li>
                    <span class='fr-tag'>MTE</span>
                </li>
            </ul>",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>IGN</span>
                </li>
            </ul>",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>DGALN</span>
                </li>
                <li>
                    <span class='fr-tag'>DHUP</span>
                </li>
            </ul>"
        ],
        [
            "Finalité",
            "Description homogène de la végétation du territoire",
            "Identifier les parcelles et cultures déclarées à la PAC",
            "Décrire l’occupation du sol selon une nomenclature nationale pour le suivi de l’artificialisation et l’objectif ZAN",
            "Produit IA intermédiaire à la production de l’OCS GE",
            "Appui au suivi des politiques publiques de renaturation et de nature en ville"
        ],
        [
            "Couverture",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>France entière</span>
                </li>
            </ul>",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>France entière</span>
                </li>
            </ul>",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>France entière</span>
                </li>
            </ul>",
            "<ul class='fr-tags-group fr-tags-group--sm frx-table-tags frx-tags-blue'>
                <li>
                    <span class='fr-tag'>France entière</span>
                </li>
            </ul>",
            "Communes urbaines denses et intermédiaires de métropole et des DROM"
        ],
        [
            "Actualisation",
            "Selon les mises à jour des référentiels source",
            "Annuelle",
            "Mise à jour progressive tous les 3 ans, à chaque nouveau millésime BD ORTHO®",
            "Mise à jour progressive tous les 3 ans, nouveau calcul à chaque nouveau millésime BD ORTHO®",
            "Liée aux nouveaux millésimes CoSIA / BD ORTHO®"
        ],
        [
            "Millésimes",
            "—",
            "Depuis 2007",
            "2 millésimes France entière : 2017 – 2020 et 2021 – 2023<br>1 millésime en cours de production : 2024 – 2026",
            "2 millésimes France entière : 2017 – 2020 et 2021 – 2023<br>1 millésime en cours de production : 2024 – 2026",
            "2 millésimes disponibles"
        ],
        [
            "Principaux objets représentés",
            "Forêts, zones arborées, landes, prairies, cultures, vignes, vergers, haies",
            "Cultures et parcelles agricoles déclarées",
            "Ensemble des postes d’occupation du sol (couverture et usage)",
            "Bâtiments, surfaces imperméables, surfaces en eau, sols nus, conifères, feuillus, broussailles, pelouses, cultures, vignes",
            "Couvert arboré, végétation basse permanente, surfaces d’eau, bâtiments végétalisés"
        ],
        [
            "Origine des données",
            "Croisement de bases nationales de référence (RPG, OCS GE, BD Forêt®, BD TOPO®)",
            "Déclarations PAC",
            "Photo-interprétation, BD TOPO®, données locales, CoSIA",
            "IA sur orthophotos",
            "IA sur orthophotos"
        ],
        [
            "Points d’attention",
            "Croisement de référentiels : traitement et réallocation de données",
            "Ne couvre que les parcelles déclarées dans le cadre des aides PAC",
            "Nomenclature parfois complexe pour des usages non spécialistes",
            "Donnée IA de prédiction, avec probabilités d’appartenance aux classes et incertitudes associées",
            "Produit dérivé de CoSIA, limité aux communes urbaines denses et intermédiaires, avec les limites inhérentes à la détection automatique"
        ]
    ]
}) }}