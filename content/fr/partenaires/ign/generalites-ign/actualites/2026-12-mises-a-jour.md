---
title: Mises à jour Décembre 2026
description: Toutes les nouvelles données IGN disponibles en services web et en téléchargement au mois de décembre 2026
tags:
    - Mises à jour
eleventyNavigation:
    key: Mises à jour Décembre 2026
    order: -20261201
date: 2026-12-01
---

{% from "components/component.njk" import component with context %}

{% imageContent "/img/partenaires/ign/generalites/actualites/2026-12-mises-a-jour/00-2026-12-mises-a-jour.jpg", "Actualité mise à jour le 14 décembre 2026" %}

#### Services web

:::callout
Dans ce **[document](https://data.geopf.fr/annexes/ressources/capabilities/services.csv)** au format CSV mis à jour chaque vendredi, vous retrouvez toutes les ressources mises en avant par l’Institut national de l’information géographique et forestière.
:::

##### Liste des mises à jour de flux en accès libre

{{ component("table", {
    headers: ["Donnée", "Nom technique", "Service", "Thématique", "Édition ou emprise"],
    data: [
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-ORTHO-HISTO" target="_blank" rel="noopener noreferrer" title="BD ORTHO Histo - ouvre une nouvelle fenêtre">Photographies aériennes 1965-1980</a>', "ORTHOIMAGERY.ORTHOPHOTOS.1965-1980", "WMS-Raster et WMTS", "orthohisto", "D008 (1971), D052 (1971), D076 (1973)"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-ORTHO-HISTO" target="_blank" rel="noopener noreferrer" title="BD ORTHO Histo - ouvre une nouvelle fenêtre">Graphe de mosaïquage ORTHO 1965-1980 </a>', "ORTHOIMAGERY.ORTHOPHOTOS.GRAPHE.1965-1980", "WFS et WMS-Vecteur", "orthohisto", "D008 (1971), D052 (1971), D076 (1973)"]
    ]
}) }}

Les ressources PLAN IGN J+1 (GEOGRAPHICALGRIDSYSTEMS.MAPS.BDUNI.J1 services WMS-Raster et WMTS) et BD Géodésie ([IGNF_GEODESIE-XXX services WFS et WMS-Vecteur](https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_GEODESIE-ET-NIVELLEMENT){target="_blank" rel="noopener noreferrer" title="GEODESIE ET NIVELLEMENT - ouvre une nouvelle fenêtre"}) sont mises à jour quotidiennement et la ressource Base Adresse Nationale ([BAN.DATA.GOUV services WFS et WMS-Vecteur](https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BAN-PLUS){target="_blank" rel="noopener noreferrer" title="BAN PLUS - ouvre une nouvelle fenêtre"}) est actualisée hebdomadairement.

La ressource FORETS.PUBLIQUES (WMS-Raster et WMTS) sera prochainement dépubliée (premier trimestre 2027). Elle fait doublon avec la ressource ONF.FORETS_PUBLIQUES diffusée par l’Office National des Forêts.

{% imageContent "/img/partenaires/ign/generalites/actualites/2026-12-mises-a-jour/01-2026-12-mises-a-jour.jpg", "Photographies aériennes 1965-1980 - Le Havre (76)" %}
<br/>

---

#### Téléchargement

##### Liste des mises à jour de données en téléchargement en accès libre

{{ component("table", {
    headers: ["Donnée", "Zone", "Édition"],
    data: [
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_GEODESIE-ET-NIVELLEMENT" target="_blank" rel="noopener noreferrer" title="GEODESIE ET NIVELLEMENT - ouvre une nouvelle fenêtre">Fiches Géodésiques</a>', "FXX + DROM", "2026-11-30"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_OCS-GE" target="_blank" rel="noopener noreferrer" title="OCS GE - ouvre une nouvelle fenêtre">OCS GE</a>', "D031, D065", "2025"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_OCS-GE" target="_blank" rel="noopener noreferrer" title="OCS GE - ouvre une nouvelle fenêtre">OCS GE</a>', "D031, D065", "Correctif 2022"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_OCS-GE" target="_blank" rel="noopener noreferrer" title="OCS GE - ouvre une nouvelle fenêtre">OCS GE</a>', "D031, D065", "Différentiel entre 2022 et 2025"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_OCS-GE-ARTIFICIALISATION" target="_blank" rel="noopener noreferrer" title="OCS GE Artificialisation - ouvre une nouvelle fenêtre">OCS GE Artificialisation</a>', "D031, D065", "2025"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_OCS-GE-ARTIFICIALISATION" target="_blank" rel="noopener noreferrer" title="OCS GE Artificialisation - ouvre une nouvelle fenêtre">OCS GE Artificialisation</a>', "D031, D065", "Différentiel entre 2022 et 2025"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_PARCS-JARDINS-PUBLICS-OUVERTS-PUBLIC" target="_blank" rel="noopener noreferrer" title=" PARCS ET JARDINS PUBLICS OUVERTS AU PUBLIC  - ouvre une nouvelle fenêtre">PARCS ET JARDINS PUBLICS OUVERTS AU PUBLIC</a>', "D032", "2022"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_PARCS-JARDINS-PUBLICS-OUVERTS-PUBLIC" target="_blank" rel="noopener noreferrer" title=" PARCS ET JARDINS PUBLICS OUVERTS AU PUBLIC  - ouvre une nouvelle fenêtre">PARCS ET JARDINS PUBLICS OUVERTS AU PUBLIC</a>', "D006, D035, D069, D083", "2023"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_PARCS-JARDINS-PUBLICS-OUVERTS-PUBLIC" target="_blank" rel="noopener noreferrer" title=" PARCS ET JARDINS PUBLICS OUVERTS AU PUBLIC  - ouvre une nouvelle fenêtre">PARCS ET JARDINS PUBLICS OUVERTS AU PUBLIC</a>', "D001, D002, D011, D017, D022, D024, D029, D02A, D02B, D030, D033, D034, D038, D040, D047, D059, D060, D062, D064, D066, D067, D068, D075, D077, D078, D080, D091, D092, D093, D094, D095", "2024"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_PARCS-JARDINS-PUBLICS-OUVERTS-PUBLIC" target="_blank" rel="noopener noreferrer" title=" PARCS ET JARDINS PUBLICS OUVERTS AU PUBLIC  - ouvre une nouvelle fenêtre">PARCS ET JARDINS PUBLICS OUVERTS AU PUBLIC</a>', "D010, D012, D015, D042, D043, D044, D049, D051, D052, D053, D056, D072, D085", "2025"]                                
        ]
}) }}

{% imageContent "/img/partenaires/ign/generalites/actualites/2026-12-mises-a-jour/02-2026-12-mises-a-jour.jpg", "Données géodésiques et BD ORTHO® - Saint-Vaast-La-Hougue (50)" %}

