---
title: Images WMS Unique
description: Tous les détails sur les « Web Map Service » de la Géoplateforme sur un service unique
tags:
    - WMS Unique
eleventyNavigation:
    key: Images WMS Unique
    order: 5
pictogram: digital/internet.svg
summary:
    visible: true
    depth: 1
---

## Généralités

Une URL unique de WMS a été mise en place sur la Géoplateforme :

```plain
https://data.geopf.fr/wms
```

Elle regroupe les deux flux publics WMS-Raster et WMS-Vecteur sous un même point d’accès.

Ce service n’est pas disponible pour les services privés.

---

## Limitations

Par homogénéité entre les deux services, l’appel est limité à 2 couches (LayerName) par appel. Pour appeler plus de 2 couches, vous pouvez multiplier vos appels.

Il est aussi à noter qu’un appel ne peut pas mixer deux couches de deux services différents (WMS-Raster + WMS-Vecteur). Pour mixer les appels depuis cette url vous devez là aussi procéder à deux appels distincts.

---

## Ce qui ne change pas

D’un point de vue Géoplateforme Entrepôt, cette url ne constitue pas un endpoint. Vous devez donc toujours choisir de publier vos données soit sur le WMS-Raster si vos données sources sont de type image, soit sur le WMS-Vecteur si vos données source sont de type vecteur.

Ce service unique reste limité au support de la version 1.3.0 du standard WMS.

Le « rate limiting » associé à chacun des deux services WMS-Raster et WMS-Vecteur s’applique toujours.

<br>

---

Il propose les méthodes suivantes :
- `GetCapabilities` pour obtenir les métadonnées du service
- `GetMap` pour obtenir une carte
- `GetFeatureInfo` pour obtenir les métadonnées d’une carte

---

## Requête `GetCapabilities`

```plain
https://data.geopf.fr/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetCapabilities
```
---

## Requête `GetMap`

```plain
https://data.geopf.fr/wms?LAYERS={couche}&FORMAT={format}&SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&STYLES=&CRS={crs}&BBOX={Xmin,Ymin,Xmax,Ymax}&WIDTH={largeur}&HEIGHT={hauteur}
```

---

## Requête `GetFeatureInfo`

```plain
https://data.geopf.fr/wms?LAYERS={couche}&QUERY_LAYERS={donnée_requêtée}&INFO_FORMAT={format_de_sortie}&FORMAT={format}&SERVICE=WMS&VERSION=1.3.0&REQUEST=GetFeatureInfo&STYLES={style}&CRS={crs}&BBOX={Xmin,Ymin,Xmax,Ymax}&WIDTH={largeur}&HEIGHT={hauteur}&I={abscisse}&J={ordonnée}
```