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
Dans ce **[document]({{ urls.annexes }}/ressources/capabilities/services.csv)** au format CSV mis à jour chaque vendredi, vous retrouvez toutes les ressources mises en avant par l’Institut national de l’information géographique et forestière.
:::

##### Ajout de flux en accès libre

{{ component("table", {
    headers: ["Donnée", "Nom technique", "Service", "Thématique", "Édition ou emprise"],
    data: [
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BETA-DEBROUSSAILLEMENT-ZONES-OLD-BATI-URBA" target="_blank" rel="noopener noreferrer" title="Beta - Zones à débroussailler autour des infrastructures bâties et selon les zonages d’urbanisme - ouvre une nouvelle fenêtre">Zones à débroussailler autour du bâti et zonages d’urbanisme</a>', "<code>IGNF_DEBROUSSAILLEMENT-ZONES-OLD</code>", "WFS et WMTS", "environnement", "France Métropolitaine"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_INDICATEURS-NATIONAUX-NATURE-EN-VILLE" target="_blank" rel="noopener noreferrer" title="INDICATEURS NATIONAUX NATURE EN VILLE - ouvre une nouvelle fenêtre">Indicateurs nationaux Nature en Ville 2017-2023</a>', "<code>IGNF_INDICATEURS-NATIONAUX-NATURE-EN-VILLE_2017-2023</code>", "WFS et WMTS", "environnement", "FXX + DROM"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_OCS-GE-URBA" target="_blank" rel="noopener noreferrer" title="OCS GE URBA - ouvre une nouvelle fenêtre">OCS GE Espaces urbanisés 2021-2023</a>', "<code>OCSGE.URBA_2021-2023</code>", "WMS-Raster et WMTS", "ocsge", "FXX + DROM"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_OCS-GE-URBA" target="_blank" rel="noopener noreferrer" title="OCS GE URBA - ouvre une nouvelle fenêtre">OCS GE Espaces urbanisés 2017-2020</a>', "<code>OCSGE.URBA_2017-2020</code>", "WMS-Raster et WMTS", "ocsge", "FXX + DROM"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_OCS-GE-URBA" target="_blank" rel="noopener noreferrer" title="OCS GE URBA - ouvre une nouvelle fenêtre">OCS GE Espaces urbanisés 2016-2017</a>', "<code>OCSGE.URBA_2016-2017</code>", "WMS-Raster et WMTS", "ocsge", "FXX + DROM"]
    ]
}) }}

##### Liste des mises à jour de flux en accès libre

{{ component("table", {
    headers: ["Donnée", "Nom technique", "Service", "Thématique", "Édition ou emprise"],
    data: [
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_ADMIN-EXPRESS" target="_blank" rel="noopener noreferrer" title="ADMIN EXPRESS - ouvre une nouvelle fenêtre">ADMIN EXPRESS</a>', "<code>ADMIN_EXPRESS</code>", "TMS", "administratif", "FXX + DROM - 2026-11"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_ADMIN-EXPRESS" target="_blank" rel="noopener noreferrer" title="ADMIN EXPRESS - ouvre une nouvelle fenêtre">ADMIN EXPRESS</a>', "<code>LIMITES_ADMINISTRATIVES_EXPRESS.LATEST</code>", "WFS, WMS-Raster et WMTS", "administratif", "FXX + DROM - 2026-11"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BAN-PLUS" target="_blank" rel="noopener noreferrer" title="BAN PLUS - ouvre une nouvelle fenêtre">BAN PLUS</a>', "<code>BAN-PLUS:XXX</code> 5 thématiques", "WFS", "adresse", "FXX + DROM - 2026-09"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_MNS-CORREL" target="_blank" rel="noopener noreferrer" title="MNS Correl - ouvre une nouvelle fenêtre">Estompage MNS Correl</a>', "<code>ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES.MNS.SHADOW</code>", "WMS-Raster et WMTS", "altimétrie", "D001, D007, D025, D026, D039, D061, D069, D071, D086, D089 - 2026"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_MNS-CORREL" target="_blank" rel="noopener noreferrer" title="MNS Correl - ouvre une nouvelle fenêtre">MNS Correl</a>', "<code>ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES.MNS</code>", "WMTS", "altimétrie", "D001, D007, D025, D026, D039, D061, D069, D071, D086, D089 - 2026"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-CARTO" target="_blank" rel="noopener noreferrer" title="BD CARTO - ouvre une nouvelle fenêtre">BD CARTO®</a>', "<code>BDCARTO_V5:XXX</code> 36 thématiques", "WFS", "cartovecto", "FXX + DROM - 2026-03"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-CARTO" target="_blank" rel="noopener noreferrer" title="BD CARTO - ouvre une nouvelle fenêtre">BD CARTO®</a>', "<code>BDCARTO-XXX</code> 8 thématiques", "WMS-Vecteur", "cartovecto", "FXX + DROM - 2026-03"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-ORTHO" target="_blank" rel="noopener noreferrer" title="BD ORTHO - ouvre une nouvelle fenêtre">BD ORTHO® 20 cm L93</a>', "<code>HR.ORTHOIMAGERY.ORTHOPHOTOS.L93</code>", "WMTS", "lambert-93", "D008, D012, D015, D051, D052, D054, D055, D057, D074, D088 - Édition 2025 et D013, D014, D035, D070, D083, D090 - Édition 2026"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-ORTHO" target="_blank" rel="noopener noreferrer" title="BD ORTHO - ouvre une nouvelle fenêtre">Photographies aériennes</a>', "<code>ORTHOIMAGERY.ORTHOPHOTOS</code>", "WMS-Raster et WMTS", "ortho", "D035, D070, D083, D090 - Édition 2026"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-ORTHO" target="_blank" rel="noopener noreferrer" title="BD ORTHO - ouvre une nouvelle fenêtre">BD ORTHO® 20 cm</a>', "<code>HR.ORTHOIMAGERY.ORTHOPHOTOS</code>", "WMS-Raster et WMTS", "ortho", "D035, D070, D083, D090 - Édition 2026"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-ORTHO" target="_blank" rel="noopener noreferrer" title="BD ORTHO - ouvre une nouvelle fenêtre">BD ORTHO® 20 cm IRC</a>', "<code>ORTHOIMAGERY.ORTHOPHOTOS.IRC</code>", "WMS-Raster et WMTS", "ortho", "D035, D070, D083, D090 - Édition 2026"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-ORTHO" target="_blank" rel="noopener noreferrer" title="BD ORTHO - ouvre une nouvelle fenêtre">BD ORTHO® 50 cm</a>', "<code>ORTHOIMAGERY.ORTHOPHOTOS.BDORTHO</code>", "WMS-Raster et WMTS", "ortho", "D035, D070, D083, D090 - Édition 2026"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-ORTHO" target="_blank" rel="noopener noreferrer" title="BD ORTHO - ouvre une nouvelle fenêtre">Graphe de mosaïquage BD ORTHO®</a>', "<code>ORTHOIMAGERY.ORTHOPHOTOS.GRAPHE-MOSAIQUAGE</code>", "WFS et WMS-Vecteur", "ortho", "D035, D070, D083, D090 - Édition 2026"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_ORTHO-EXPRESS" target="_blank" rel="noopener noreferrer" title="ORTHO Express - ouvre une nouvelle fenêtre">ORTHO Express IRC 2026</a>', "<code>ORTHOIMAGERY.ORTHOPHOTOS.IRC-EXPRESS.2026</code>", "WMS-Raster et WMTS", "ortho", "D021, D071, D086, D089 - 2026"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_ORTHO-EXPRESS" target="_blank" rel="noopener noreferrer" title="ORTHO Express - ouvre une nouvelle fenêtre">ORTHO Express RVB 2026</a>', "<code>ORTHOIMAGERY.ORTHOPHOTOS.RVB-EXPRESS.2026</code>", "WMS-Raster et WMTS", "ortho", "D021, D071, D086, D089 - 2026"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-ORTHO-HISTO" target="_blank" rel="noopener noreferrer" title="BD ORTHO Histo - ouvre une nouvelle fenêtre">Photographies aériennes 1965-1980</a>', "<code>ORTHOIMAGERY.ORTHOPHOTOS.1965-1980</code>", "WMS-Raster et WMTS", "orthohisto", "D080 (1974)"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-ORTHO-HISTO" target="_blank" rel="noopener noreferrer" title="BD ORTHO Histo - ouvre une nouvelle fenêtre">Graphe de mosaïquage ORTHO 1965-1980 </a>', "<code>ORTHOIMAGERY.ORTHOPHOTOS.GRAPHE.1965-1980</code>", "WFS et WMS-Vecteur", "orthohisto", "D080 (1974)"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_ORTHO-SAT_PLEIADES" target="_blank" rel="noopener noreferrer" title="PLEIADES - ouvre une nouvelle fenêtre">Pléiades 2024</a>', "<code>ORTHOIMAGERY.ORTHO-SAT.PLEIADES.2024</code>", "WMS-Raster et WMTS", "satellite", "Île de la Possession (Crozet)"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_COSIA" target="_blank" rel="noopener noreferrer" title="CoSIA - ouvre une nouvelle fenêtre">Couverture du Sol par IA 2024-2026</a>', "<code>IGNF_COSIA_2024-2026</code>", "WMS-Raster et WMTS", "sol", "D007, D026, D070, D083, D090 - 2026"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-TOPO" target="_blank" rel="noopener noreferrer" title="BD TOPO® - ouvre une nouvelle fenêtre">BD TOPO®</a>', "<code>BDTOPO</code>", "TMS", "topographie", "FXX + DROM - Édition septembre 2026"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-TOPO" target="_blank" rel="noopener noreferrer" title="BD TOPO® - ouvre une nouvelle fenêtre">BD TOPO®</a>', "54 thématiques", "WFS", "topographie", "FXX + DROM - Édition septembre 2026"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-TOPO" target="_blank" rel="noopener noreferrer" title="BD TOPO® - ouvre une nouvelle fenêtre">BD TOPO®</a>', "10 thématiques", "WMS-Vecteur", "topographie", "FXX + DROM - Édition septembre 2026"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-TOPO" target="_blank" rel="noopener noreferrer" title="BD TOPO® - ouvre une nouvelle fenêtre">BD TOPO®</a>', "7 thématiques", "WMS-Raster", "topographie", "FXX + DROM - Édition septembre 2026"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-TOPO" target="_blank" rel="noopener noreferrer" title="BD TOPO® - ouvre une nouvelle fenêtre">BD TOPO®</a>', "7 thématiques", "WMTS", "topographie", "FXX + DROM - Édition septembre 2026"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-TOPO" target="_blank" rel="noopener noreferrer" title="BD TOPO® Différentiel - ouvre une nouvelle fenêtre">Différentiel BD TOPO® Bâtiment</a>', "<code>BDTOPO-DIFF-BATI</code>", "WMS-Raster et WMTS", "topographie", "FXX + DROM - 2026-09"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-TOPO" target="_blank" rel="noopener noreferrer" title="BD TOPO® Différentiel - ouvre une nouvelle fenêtre">Différentiel BD TOPO® Hydrographie</a>', "<code>BDTOPO-DIFF-HYDROGRAPHIE</code>", "WMS-Raster et WMTS", "topographie", "FXX + DROM - 2026-09"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-TOPO" target="_blank" rel="noopener noreferrer" title="BD TOPO® Différentiel - ouvre une nouvelle fenêtre">Différentiel BD TOPO® Réseau routier</a>', "<code>BDTOPO-DIFF-RESEAU_ROUTIER</code>", "WMS-Raster et WMTS", "topographie", "FXX + DROM - 2026-09"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-TOPO" target="_blank" rel="noopener noreferrer" title="BD TOPO® Différentiel - ouvre une nouvelle fenêtre">Différentiel BD TOPO® Zone d’activités</a>', "<code>BDTOPO-DIFF-ZONE_ACTIVITES</code>", "WMS-Raster et WMTS", "topographie", "FXX + DROM - 2026-09"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-TOPO" target="_blank" rel="noopener noreferrer" title="BD TOPO® Différentiel - ouvre une nouvelle fenêtre">Différentiel BD TOPO® 50 thématiques</a>', "<code>BDTOPO_V3_DIFF:XXX</code>", "WFS", "topographie", "FXX + DROM - 2026-09"]
    ]
}) }}

Les ressources PLAN IGN J+1 (`GEOGRAPHICALGRIDSYSTEMS.MAPS.BDUNI.J1` services WMS-Raster et WMTS) et BD Géodésie ([`IGNF_GEODESIE-XXX` services WFS et WMS-Vecteur]({{ urls.rechercher_une_donnee }}/dataset/IGNF_GEODESIE-ET-NIVELLEMENT){target="_blank" rel="noopener noreferrer" title="GEODESIE ET NIVELLEMENT - ouvre une nouvelle fenêtre"}) sont mises à jour quotidiennement et la ressource Base Adresse Nationale ([`BAN.DATA.GOUV` services WFS et WMS-Vecteur]({{ urls.rechercher_une_donnee }}/dataset/IGNF_BAN-PLUS){target="_blank" rel="noopener noreferrer" title="BAN PLUS - ouvre une nouvelle fenêtre"}) est actualisée hebdomadairement.

La ressource `FORETS.PUBLIQUES` (WMS-Raster et WMTS) sera prochainement dépubliée (premier trimestre 2027). Elle fait doublon avec la ressource `ONF.FORETS_PUBLIQUES` diffusée par l’Office national des forêts.

{% imageContent "/img/partenaires/ign/generalites/actualites/2026-11-mises-a-jour/01-2026-11-mises-a-jour.jpg", "BD TOPO® et BD ORTHO® 20 cm RVB - Les-Salles-sur-Verdon (83)" %}

---

#### Téléchargement

##### Liste des mises à jour de données en téléchargement en accès libre

{{ component("table", {
    headers: ["Donnée", "Zone", "Édition"],
    data: [
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-ORTHO" target="_blank" rel="noopener noreferrer" title="BD ORTHO IRC - ouvre une nouvelle fenêtre">BD ORTHO® IRC</a>', "D007, D026, D083", "2026"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BD-ORTHO" target="_blank" rel="noopener noreferrer" title="BD ORTHO RVB - ouvre une nouvelle fenêtre">BD ORTHO® RVB</a>', "D007, D026, D083", "2026"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_ADMIN-EXPRESS" target="_blank" rel="noopener noreferrer" title="ADMIN EXPRESS - ouvre une nouvelle fenêtre">ADMIN EXPRESS</a>', "FXX + DROM", "2026-11"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_BAN-PLUS" target="_blank" rel="noopener noreferrer" title="BAN-PLUS - ouvre une nouvelle fenêtre">BAN-PLUS</a>', "FXX + DROM", "2026-09"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_COSIA" target="_blank" rel="noopener noreferrer" title="COSIA - ouvre une nouvelle fenêtre">CoSIA</a>', "D007, D026, D070, D083, D090", "2026"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_OCS-GE-URBA" target="_blank" rel="noopener noreferrer" title="OCS GE URBA - ouvre une nouvelle fenêtre">OCS GE Espaces urbanisés</a>', "FXX + DROM", "2016 à 2023"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_INDICATEURS-NATIONAUX-NATURE-EN-VILLE" target="_blank" rel="noopener noreferrer" title="INDICATEURS NATIONAUX NATURE EN VILLE - ouvre une nouvelle fenêtre">Indicateurs nationaux Nature en Ville</a>', "FXX + DROM", "2017-2023"],
        ['<a href="' ~ urls.rechercher_une_donnee ~ '/dataset/IGNF_MNS-CORREL" target="_blank" rel="noopener noreferrer" title="MNS CORREL - ouvre une nouvelle fenêtre">Modèles Numériques de Surfaces corrélés</a>', "D021, D071, D086, D089", "2026"]
    ]
}) }}

{% imageContent "/img/partenaires/ign/generalites/actualites/2026-11-mises-a-jour/02-2026-11-mises-a-jour.jpg", "CoSIA et MNH issu du LiDAR HD - Belfort (90)" %}