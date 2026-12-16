---
title: Montagne, des données actualisées pour vos cartes cet hiver
description: Informer les visiteurs, préparer une étude ou enrichir un portail cartographique ; les professionnels de la montagne peuvent s’appuyer sur deux ressources actualisées cet hiver, la carte des pentes de l’IGN et les traces de randonnée hivernale de la Fondation Petzl.  
tags:
    - LiDAR
    - Mises à jour
    - Partenaire
eleventyNavigation:
    key: Montagne, des données actualisées pour vos cartes cet hiver
    order: -20261217
date: 2026-12-17

---

{% from "components/component.njk" import component with context %}

Informer les visiteurs, préparer une étude ou enrichir un portail cartographique : les professionnels de la montagne peuvent s’appuyer sur deux ressources actualisées cet hiver, la carte des pentes de l’IGN et les traces de randonnée hivernale de la Fondation Petzl. Consultables sur cartes.gouv.fr, elles peuvent également être intégrées dans vos propres outils grâce aux services de la Géoplateforme.

---

### Une carte des pentes plus précise pour mieux lire le relief

Actualisée en novembre 2026 à partir des données LiDAR HD, la carte des pentes offre une représentation plus fine et plus homogène du relief. Elle conserve les quatre classes de la légende habituelle, de 30° à plus de 45°, pour faciliter la lecture des secteurs les plus raides.

La mise à jour de novembre 2026 concerne les Alpes, les Pyrénées, la Corse, le Jura, les Vosges et le Massif Central. L’actualisation se poursuivra au fil de l’avancement du programme LiDAR HD. Les secteurs non encore actualisés restent couverts par les données précédentes.

{% imageContent "/img/partenaires/ign/generalites/actualites/2026-12-rando-hiver/00-2026-12-rando-hiver.png", "" %}
{% imageContent "/img/partenaires/ign/generalites/actualites/2026-12-rando-hiver/01-2026-12-rando-hiver.png", "À Chamonix, comparaison de la carte des pentes avant et après actualisation à partir du LiDAR HD. Fond de carte et données : IGN." %}

[Consulter la carte des pentes sur cartes.gouv.fr](https://cartes.gouv.fr/explorer-les-cartes/?c=6.863070,45.921733&z=14&l=GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2$GEOPORTAIL:OGC:WMTS%281;0.57;1;0%29,IGNF_PLAN-IGN-HD$GEOPORTAIL:OGC:WMTS%283;0.59;1;0%29,GEOGRAPHICALGRIDSYSTEMS.MAPS.SCAN25TOUR$GEOPORTAIL:OGC:WMTS%282;1;0;0%29,GEOGRAPHICALGRIDSYSTEMS.SLOPES.MOUNTAIN$GEOPORTAIL:OGC:WMTS%284;0.53;1;0%29&permalink=yes)

---

### Des traces hivernales dans les Alpes et les Pyrénées

Produites par la Fondation Petzl en partenariat avec Skitourenguru, les traces de randonnée hivernale concernent la pratique du ski de randonnée et des raquettes. Leur couverture comprend désormais les Alpes et les Pyrénées, avec une actualisation des traces alpines. Une mise à jour annuelle des traces est prévue. Les données actualisées sont également reprises dans le SCAN 25® touristique.

Ces tracés sont élaborés pour limiter l’exposition aux zones avalancheuses et aux passages présentant un risque de glissade, en tenant compte des contraintes environnementales. Ils ne correspondent pas à des sentiers balisés : leur lecture et leur utilisation s’adressent à des pratiquants avertis.

{% imageContent "/img/partenaires/ign/generalites/actualites/2026-12-rando-hiver/02-2026-12-rando-hiver.png", "" %}
{% imageContent "/img/partenaires/ign/generalites/actualites/2026-12-rando-hiver/03-2026-12-rando-hiver.png", "Traces de randonnée hivernale autour du Mont Thabor, sur le Plan IGN HD. Traces : Fondation Petzl ; fond de carte : IGN. Les pointillés signalent des passages délicats." %}

[Consulter la carte des pentes sur cartes.gouv.fr](https://cartes.gouv.fr/explorer-les-cartes/?c=6.880948,45.876486&z=14&l=IGNF_PLAN-IGN-HD$GEOPORTAIL:OGC:WMTS%281;0.73;1;0%29,GEOGRAPHICALGRIDSYSTEMS.SLOPES.MOUNTAIN$GEOPORTAIL:OGC:WMTS%282;0;1;0%29,TRACES.RANDO.HIVERNALE$GEOPORTAIL:OGC:WMTS%283;1;1;0%29,PLAN.IGN$GEOPORTAIL:GPP:TMS%284;1;1;0;toponymes%29&permalink=yes)  
[Accéder à la fiche des traces hivernales](https://cartes.gouv.fr/rechercher-une-donnee/dataset/PETZL_TRACES-RANDO-HIVERNALE)

L’IGN diffuse ces traces à titre informatif, sans modifier les données de la Fondation Petzl. Pour signaler une erreur ou suggérer une correction : [randohiver@fondation-petzl.org](mailto:randohiver@fondation-petzl.org).

---

### Comment utiliser ces ressources dans vos projets

- **Examiner un secteur**. Sur cartes.gouv.fr, superposez les traces et la carte des pentes à un fond cartographique pour situer les pratiques hivernales dans leur relief.
- **Les afficher dans vos outils**. Les services WMS et WMTS de la Géoplateforme permettent d’afficher la carte des pentes et les traces de randonnée hivernale dans un logiciel SIG tel que QGIS ou dans un portail cartographique. Une collectivité peut, par exemple, les superposer à ses parkings, points d’accueil et équipements afin de mieux informer les visiteurs sur les accès aux secteurs de pratique et d’enrichir son portail touristique. Également accessibles en WFS, les traces de randonnée hivernale peuvent être exploitées sous forme de données vectorielles dans un SIG, pour les interroger, les sélectionner ou les croiser avec d’autres données géographiques. 

[Accéder au service WMTS de la Géoplateforme](https://data.geopf.fr/wmts?SERVICE=WMTS&VERSION=1.0.0&REQUEST=GetCapabilities) - couches « Carte des pentes » et « Traces de randonnée hivernale ».  
[Accéder au service WFS de la Géoplateforme](https://data.geopf.fr/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetCapabilities) - couches « Traces de randonnée hivernale ».

- **Réaliser vos propres analyses du relief**. Les modèles numériques de terrain (MNT) LiDAR HD sont téléchargeables en licence ouverte. Ils peuvent être exploités dans un SIG pour calculer des pentes ou établir des profils de terrain, selon les besoins de votre étude et les dalles disponibles. Les nuages de points LiDAR HD sont également accessibles pour vos traitements 3D.

[Télécharger les MNT LiDAR HD](https://cartes.gouv.fr/telechargement/IGNF_MNT-LIDAR-HD)  
[Télécharger les nuages de points LiDAR HD](https://cartes.gouv.fr/telechargement/IGNF_NUAGES-DE-POINTS-LIDAR-HD)  
[Consulter la présentation des modèles et de leurs accès](https://cartes.gouv.fr/aide/fr/partenaires/ign/generalites-ign/actualites/2025-03-lidarhd-et-produits-derives/)

Avant intégration, vérifiez l’édition, le territoire couvert et les conditions de réutilisation de chaque ressource, y compris du fond de carte choisi.

---

### Les consulter aussi dans l’application Cartes IGN 

Pour une consultation sur mobile, les traces hivernales et la carte des pentes sont également disponibles dans l’application gratuite Cartes IGN. Elles peuvent être superposées à tous les fonds proposés dans l’application : plans IGN, photographies aériennes et cartes IGN. Cette superposition permet de situer les traces dans leur environnement et de mieux lire le relief.  
[Découvrir les ressources hivernales de l’application Cartes IGN](https://www.ign.fr/actualites/lappli-gratuite-cartes-ign-compagne-de-votre-hiver)

*La carte des pentes décrit le relief ; elle n’indique pas le risque d’avalanche du jour. Les traces ne garantissent pas la sécurité d’une sortie. Leur utilisation doit être complétée par les bulletins météo et avalanche, les informations locales et l’appréciation des conditions sur le terrain. La préparation et la conduite de la sortie restent sous la responsabilité du pratiquant.*
