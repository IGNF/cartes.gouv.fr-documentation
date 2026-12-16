---
title: Mises à jour Novembre 2026
description: Toutes les nouvelles données IGN disponibles en services web et en téléchargement au mois de novembre 2026
tags:
    - Mises à jour
eleventyNavigation:
    key: Mises à jour Novembre 2026
    order: -20261101
date: 2026-11-01
---

{% from "components/component.njk" import component with context %}

{% imageContent "/img/partenaires/ign/generalites/actualites/2026-11-mises-a-jour/00-2026-11-mises-a-jour.jpg", "Actualité mise à jour le 27 novembre 2026" %}

#### Services web

:::callout
Dans ce **[document](https://data.geopf.fr/annexes/ressources/capabilities/services.csv)** au format CSV mis à jour chaque vendredi, vous retrouvez toutes les ressources mises en avant par l’Institut national de l’information géographique et forestière.
:::

##### Ajout de flux en accès libre

{{ component("table", {
    headers: ["Donnée", "Nom technique", "Service", "Thématique", "Édition ou emprise"],
    data: [
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BETA-DEBROUSSAILLEMENT-ZONES-OLD-BATI-URBA" target="_blank" rel="noopener noreferrer" title="Beta - Zones à débroussailler autour des infrastructures bâties et selon les zonages d’urbanisme - ouvre une nouvelle fenêtre">Zones à débroussailler autour du bâti et zonages d’urbanisme</a>', "IGNF_DEBROUSSAILLEMENT-ZONES-OLD", "WFS et WMTS", "environnement", "France Métropolitaine"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_INDICATEURS-NATIONAUX-NATURE-EN-VILLE" target="_blank" rel="noopener noreferrer" title="INDICATEURS NATIONAUX NATURE EN VILLE - ouvre une nouvelle fenêtre">Indicateurs nationaux Nature en Ville 2017-2023</a>', "IGNF_INDICATEURS-NATIONAUX-NATURE-EN-VILLE_2017-2023", "WFS et WMTS", "environnement", "FXX + DROM"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_OCS-GE-URBA" target="_blank" rel="noopener noreferrer" title="OCS GE URBA - ouvre une nouvelle fenêtre">OCS GE Espaces urbanisés 2021-2023</a>', "OCSGE.URBA_2021-2023", "WMS-Raster et WMTS", "ocsge", "FXX + DROM"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_OCS-GE-URBA" target="_blank" rel="noopener noreferrer" title="OCS GE URBA - ouvre une nouvelle fenêtre">OCS GE Espaces urbanisés 2017-2020</a>', "OCSGE.URBA_2017-2020", "WMS-Raster et WMTS", "ocsge", "FXX + DROM"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_OCS-GE-URBA" target="_blank" rel="noopener noreferrer" title="OCS GE URBA - ouvre une nouvelle fenêtre">OCS GE Espaces urbanisés 2016-2017</a>', "OCSGE.URBA_2016-2017", "WMS-Raster et WMTS", "ocsge", "FXX + DROM"]
    ]
}) }}

##### Liste des mises à jour de flux en accès libre

{{ component("table", {
    headers: ["Donnée", "Nom technique", "Service", "Thématique", "Édition ou emprise"],
    data: [
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_ADMIN-EXPRESS" target="_blank" rel="noopener noreferrer" title="ADMIN EXPRESS - ouvre une nouvelle fenêtre">ADMIN EXPRESS</a>', "ADMIN_EXPRESS", "TMS", "administratif", "FXX + DROM - 2026-11"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_ADMIN-EXPRESS" target="_blank" rel="noopener noreferrer" title="ADMIN EXPRESS - ouvre une nouvelle fenêtre">ADMIN EXPRESS</a>', "LIMITES_ADMINISTRATIVES_EXPRESS.LATEST", "WFS, WMS-Raster et WMTS", "administratif", "FXX + DROM - 2026-11"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BAN-PLUS" target="_blank" rel="noopener noreferrer" title="BAN PLUS - ouvre une nouvelle fenêtre">BAN PLUS</a>', "BAN-PLUS:XXX 5 thématiques", "WFS", "adresse", "FXX + DROM - 2026-09"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_MNS-CORREL" target="_blank" rel="noopener noreferrer" title="MNS Correl - ouvre une nouvelle fenêtre">Estompage MNS Correl</a>', "ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES.MNS.SHADOW", "WMS-Raster et WMTS", "altimétrie", "D001, D007, D025, D026, D039, D061, D069, D071, D086, D089 - 2026"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_MNS-CORREL" target="_blank" rel="noopener noreferrer" title="MNS Correl - ouvre une nouvelle fenêtre">MNS Correl</a>', "ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES.MNS", "WMTS", "altimétrie", "D001, D007, D025, D026, D039, D061, D069, D071, D086, D089 - 2026"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-CARTO" target="_blank" rel="noopener noreferrer" title="BD CARTO - ouvre une nouvelle fenêtre">BD CARTO®</a>', "BDCARTO_V5:XXX 36 thématiques", "WFS", "cartovecto", "FXX + DROM - 2026-03"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-CARTO" target="_blank" rel="noopener noreferrer" title="BD CARTO - ouvre une nouvelle fenêtre">BD CARTO®</a>', "BDCARTO-XXX 8 thématiques", "WMS-Vecteur", "cartovecto", "FXX + DROM - 2026-03"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-ORTHO" target="_blank" rel="noopener noreferrer" title="BD ORTHO - ouvre une nouvelle fenêtre">BD ORTHO® 20 cm L93</a>', "HR.ORTHOIMAGERY.ORTHOPHOTOS.L93", "WMTS", "lambert-93", "D008, D012, D015, D051, D052, D054, D055, D057, D074, D088 - Édition 2025 et D013, D014, D035, D070, D083, D090 - Édition 2026"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-ORTHO" target="_blank" rel="noopener noreferrer" title="BD ORTHO - ouvre une nouvelle fenêtre">Photographies aériennes</a>', "ORTHOIMAGERY.ORTHOPHOTOS", "WMS-Raster et WMTS", "ortho", "D035, D070, D083, D090 - Édition 2026"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-ORTHO" target="_blank" rel="noopener noreferrer" title="BD ORTHO - ouvre une nouvelle fenêtre">BD ORTHO® 20 cm</a>', "HR.ORTHOIMAGERY.ORTHOPHOTOS", "WMS-Raster et WMTS", "ortho", "D035, D070, D083, D090 - Édition 2026"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-ORTHO" target="_blank" rel="noopener noreferrer" title="BD ORTHO - ouvre une nouvelle fenêtre">BD ORTHO® 20 cm IRC</a>', "ORTHOIMAGERY.ORTHOPHOTOS.IRC", "WMS-Raster et WMTS", "ortho", "D035, D070, D083, D090 - Édition 2026"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-ORTHO" target="_blank" rel="noopener noreferrer" title="BD ORTHO - ouvre une nouvelle fenêtre">BD ORTHO® 50 cm</a>', "ORTHOIMAGERY.ORTHOPHOTOS.BDORTHO", "WMS-Raster et WMTS", "ortho", "D035, D070, D083, D090 - Édition 2026"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-ORTHO" target="_blank" rel="noopener noreferrer" title="BD ORTHO - ouvre une nouvelle fenêtre">Graphe de mosaïquage BD ORTHO®</a>', "ORTHOIMAGERY.ORTHOPHOTOS.GRAPHE-MOSAIQUAGE", "WFS et WMS-Vecteur", "ortho", "D035, D070, D083, D090 - Édition 2026"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_ORTHO-EXPRESS" target="_blank" rel="noopener noreferrer" title="ORTHO Express - ouvre une nouvelle fenêtre">ORTHO Express IRC 2026</a>', "ORTHOIMAGERY.ORTHOPHOTOS.IRC-EXPRESS.2026", "WMS-Raster et WMTS", "ortho", "D021, D071, D086, D089 - 2026"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_ORTHO-EXPRESS" target="_blank" rel="noopener noreferrer" title="ORTHO Express - ouvre une nouvelle fenêtre">ORTHO Express RVB 2026</a>', "ORTHOIMAGERY.ORTHOPHOTOS.RVB-EXPRESS.2026", "WMS-Raster et WMTS", "ortho", "D021, D071, D086, D089 - 2026"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-ORTHO-HISTO" target="_blank" rel="noopener noreferrer" title="BD ORTHO Histo - ouvre une nouvelle fenêtre">Photographies aériennes 1965-1980</a>', "ORTHOIMAGERY.ORTHOPHOTOS.1965-1980", "WMS-Raster et WMTS", "orthohisto", "D080 (1974)"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-ORTHO-HISTO" target="_blank" rel="noopener noreferrer" title="BD ORTHO Histo - ouvre une nouvelle fenêtre">Graphe de mosaïquage ORTHO 1965-1980 </a>', "ORTHOIMAGERY.ORTHOPHOTOS.GRAPHE.1965-1980", "WFS et WMS-Vecteur", "orthohisto", "D080 (1974)"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_ORTHO-SAT_PLEIADES" target="_blank" rel="noopener noreferrer" title="PLEIADES - ouvre une nouvelle fenêtre">Pleiades 2024</a>', "ORTHOIMAGERY.ORTHO-SAT.PLEIADES.2024", "WMS-Raster et WMTS", "satellite", "Ile de la Possession (Crozet)"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_COSIA" target="_blank" rel="noopener noreferrer" title="CoSIA - ouvre une nouvelle fenêtre">Couverture du Sol par IA 2024-2026</a>', "IGNF_COSIA_2024-2026", "WMS-Raster et WMTS", "sol", "D007, D026, D070, D083, D090 - 2026"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-TOPO" target="_blank" rel="noopener noreferrer" title="BD TOPO® - ouvre une nouvelle fenêtre">BD TOPO®</a>', "BDTOPO", "TMS", "topographie", "FXX + DROM - Édition septembre 2026"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-TOPO" target="_blank" rel="noopener noreferrer" title="BD TOPO® - ouvre une nouvelle fenêtre">BD TOPO®</a>', "54 thématiques", "WFS", "topographie", "FXX + DROM - Édition septembre 2026"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-TOPO" target="_blank" rel="noopener noreferrer" title="BD TOPO® - ouvre une nouvelle fenêtre">BD TOPO®</a>', "10 thématiques", "WMS-Vecteur", "topographie", "FXX + DROM - Édition septembre 2026"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-TOPO" target="_blank" rel="noopener noreferrer" title="BD TOPO® - ouvre une nouvelle fenêtre">BD TOPO®</a>', "7 thématiques", "WMS-Raster", "topographie", "FXX + DROM - Édition septembre 2026"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-TOPO" target="_blank" rel="noopener noreferrer" title="BD TOPO® - ouvre une nouvelle fenêtre">BD TOPO®</a>', "7 thématiques", "WMTS", "topographie", "FXX + DROM - Édition septembre 2026"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-TOPO" target="_blank" rel="noopener noreferrer" title="BD TOPO® Différentiel - ouvre une nouvelle fenêtre">Différentiel BD TOPO® Bâtiment</a>', "BDTOPO-DIFF-BATI", "WMS-Raster et WMTS", "topographie", "FXX + DROM - 2026-09"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-TOPO" target="_blank" rel="noopener noreferrer" title="BD TOPO® Différentiel - ouvre une nouvelle fenêtre">Différentiel BD TOPO® Hydrographie</a>', "BDTOPO-DIFF-HYDROGRAPHIE", "WMS-Raster et WMTS", "topographie", "FXX + DROM - 2026-09"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-TOPO" target="_blank" rel="noopener noreferrer" title="BD TOPO® Différentiel - ouvre une nouvelle fenêtre">Différentiel BD TOPO® Réseau routier</a>', "BDTOPO-DIFF-RESEAU_ROUTIER", "WMS-Raster et WMTS", "topographie", "FXX + DROM - 2026-09"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-TOPO" target="_blank" rel="noopener noreferrer" title="BD TOPO® Différentiel - ouvre une nouvelle fenêtre">Différentiel BDTOPO® Zone d’activités</a>', "BDTOPO-DIFF-ZONE_ACTIVITES", "WMS-Raster et WMTS", "topographie", "FXX + DROM - 2026-09"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-TOPO" target="_blank" rel="noopener noreferrer" title="BD TOPO® Différentiel - ouvre une nouvelle fenêtre">Différentiel BD TOPO® 50 thématiques</a>', "BDTOPO_V3_DIFF:XXX", "WFS", "topographie", "FXX + DROM - 2026-09"]
    ]
}) }}

Les ressources PLAN IGN J+1 (GEOGRAPHICALGRIDSYSTEMS.MAPS.BDUNI.J1 services WMS-Raster et WMTS) et BD Géodésie ([IGNF_GEODESIE-XXX services WFS et WMS-Vecteur](https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_GEODESIE-ET-NIVELLEMENT){target="_blank" rel="noopener noreferrer" title="GEODESIE ET NIVELLEMENT - ouvre une nouvelle fenêtre"}) sont mises à jour quotidiennement et la ressource Base Adresse Nationale ([BAN.DATA.GOUV services WFS et WMS-Vecteur](https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BAN-PLUS){target="_blank" rel="noopener noreferrer" title="BAN PLUS - ouvre une nouvelle fenêtre"}) est actualisée hebdomadairement.

La ressource FORETS.PUBLIQUES (WMS-Raster et WMTS) sera prochainement dépubliée (premier trimestre 2027). Elle fait doublon avec la ressource ONF.FORETS_PUBLIQUES diffusée par l’Office National des Forêts.

{% imageContent "/img/partenaires/ign/generalites/actualites/2026-11-mises-a-jour/01-2026-11-mises-a-jour.jpg", "BD TOPO® et BD ORTHO® 20 cm RVB - Les-Salles-sur-Verdon (83)" %}
<br/>

---

#### Téléchargement

##### Liste des mises à jour de données en téléchargement en accès libre

{{ component("table", {
    headers: ["Donnée", "Zone", "Édition"],
    data: [
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-ORTHO" target="_blank" rel="noopener noreferrer" title="BD ORTHO IRC - ouvre une nouvelle fenêtre">BD ORTHO® IRC</a>', "D007, D026, D083", "2026"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-ORTHO" target="_blank" rel="noopener noreferrer" title="BD ORTHO RVB - ouvre une nouvelle fenêtre">BD ORTHO® RVB</a>', "D007, D026, D083", "2026"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_ADMIN-EXPRESS" target="_blank" rel="noopener noreferrer" title="ADMIN EXPRESS - ouvre une nouvelle fenêtre">ADMIN EXPRESS</a>', "FXX + DROM", "2026-11"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BAN-PLUS" target="_blank" rel="noopener noreferrer" title="BAN-PLUS - ouvre une nouvelle fenêtre">BAN-PLUS</a>', "FXX + DROM", "2026-09"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_COSIA" target="_blank" rel="noopener noreferrer" title="COSIA - ouvre une nouvelle fenêtre">CoSIA</a>', "D007, D026, D070, D083, D090", "2026"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_INDICATEURS-NATIONAUX-NATURE-EN-VILLE" target="_blank" rel="noopener noreferrer" title="INDICATEURS NATIONAUX NATURE EN VILLE - ouvre une nouvelle fenêtre">OCS GE Espaces urbanisés</a>', "FXX + DROM", "2016 à 2023"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_OCS-GE-URBA" target="_blank" rel="noopener noreferrer" title="OCS GE URBA - ouvre une nouvelle fenêtre">Indicateurs nationaux Nature en Ville</a>', "FXX + DROM", "2017-2023"],
        ['<a href="https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_MNS-CORREL" target="_blank" rel="noopener noreferrer" title="MNS CORREL - ouvre une nouvelle fenêtre">Modèles Numériques de Surfaces corrélés</a>', "D021, D071, D086, D089", "2026"]
        ]
}) }}

{% imageContent "/img/partenaires/ign/generalites/actualites/2026-11-mises-a-jour/02-2026-11-mises-a-jour.jpg", "CoSIA et MNH issu du LiDAR HD - Belfort (90)" %}

