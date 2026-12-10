---
title: Végétation et agriculture
layout: layouts/partenaire/parent_nav_tertiaire.njk
eleventyNavigation:
    key: Végétation et agriculture
    order: 6
    clickableParent: true
image:
    src: /img/partenaires/ign/referentiels-description-territoire/vegetation-agriculture.jpg
    alt: Végétation et agriculture
tertiaryTitle: Présentation
---

{% from "components/component.njk" import component with context %}

### Dernières éditions

{% set latestEditions = [
    {
        data: {
            title: "Thème végétation BD TOPO",
            url: urls.rechercher_une_donnee + "/dataset/BETA-IGN_BD-FRANCE-TOPO-VEGETATION",
            description: "Une cartographie harmonisée de la végétation combinant plusieurs bases nationales de référence et décrivant de manière cohérente les principales composantes végétalisées du territoire : forêts, zones arborées, landes ligneuses, zones herbacées, zones agricoles, haies",
            tags: ["IGN"],
            image: { src: "/img/partenaires/ign/referentiels-description-territoire/vegetation-agriculture/theme-vegetation-bd-topo.jpg", alt: "BD France" }
        }
    },
    {
        data: {
            title: "RPG",
            url: urls.rechercher_une_donnee + "/dataset/IGNF_RPG",
            description: "Le Registre Parcellaire Graphique (RPG) est le système d’information géographique permettant l’identification de parcelles agricoles, c’est l’outil de référence pour l’instruction et le contrôle des aides PAC",
            tags: ["ASP"],
            image: { src: "/img/partenaires/ign/referentiels-description-territoire/vegetation-agriculture/rpg.jpg", alt: "RPG" }
        }
    },
    {
        data: {
            title: "BCAE 9",
            url: urls.rechercher_une_donnee + "/dataset/IGNF_BCAE",
            description: "Les prairies sensibles identifiées par les règles des bonnes conditions agricoles environnementales",
            tags: ["MAASA"],
            image: { src: "/img/partenaires/ign/referentiels-description-territoire/vegetation-agriculture/bcae.jpg", alt: "BCAE" }
        }
    },
    {
        data: {
            title: "Parcs et jardins ouverts au public",
            url: urls.rechercher_une_donnee + "/dataset/IGNF_PARCS-JARDINS-PUBLICS-OUVERTS-PUBLIC",
            description: "La base de données Parcs et jardins publics ouverts au public répertorie les parcs et jardins accessibles au grand public à la date précise de la production",
            tags: ["DGALN"],
            image: { src: "/img/partenaires/ign/referentiels-description-territoire/vegetation-agriculture/parcs-jardins.jpg", alt: "Parcs et jardins ouverts au public" }
        }
    },
    {
        data: {
            title: "BD Haie V2",
            url: urls.rechercher_une_donnee + "/dataset/IGNF_BD-HAIE",
            description: "La BD Haie V2 est une version mise à jour et millésimée de la BD Haie V1, c’est une couche nationale de référence des haies linéaires en France métropolitaine élaborée dans le cadre du dispositif de suivi des bocages (DSB) OFB-IGN initié en 2017",
            tags: ["MTE", "OFB"],
            image: { src: "/img/partenaires/ign/referentiels-description-territoire/vegetation-agriculture/bdhaiev2.jpg", alt: "BD Haie" }
        }
    },
    {
        data: {
            title: "Nature en ville",
            url: urls.rechercher_une_donnee + "/dataset/IGNF_NATURE-EN-VILLE",
            description: "Recenser les surfaces végétalisées et surfaces d’eau en contexte urbain",
            tags: ["DHUP"],
            image: { src: "/img/partenaires/ign/referentiels-description-territoire/vegetation-agriculture/nature-ville.jpg", alt: "Nature en ville" }
        }
    }
] %}

{{ component("card_list", {
    items: latestEditions,
    columns: 4,
    small_cards: true,
    ratio_cards: "16x9",
    black_cards: true,
    tags_as_badges: true,
    details_ends: "Consulter",
    details_ends_icons: "arrow-right-line",
    hide_arrows: true
}) }}

### Éditions historiques

{% set historicalEditions = [
    {
        data: {
            title: "BD Haie V1",
            url: urls.rechercher_une_donnee + "/dataset/IGNF_BD-HAIE",
            description: "La BD Haie V1 est la version initiale de la couche nationale de référence des haies linéaires en France métropolitaine, élaborée dans le cadre du dispositif de suivi des bocages (DSB), OFB-IGN initié en 2017",
            tags: ["MAASA", "MTE", "OFB"],
            image: { src: "/img/partenaires/ign/referentiels-description-territoire/vegetation-agriculture/bdhaie.jpg", alt: "BD Haie" }
        }
    }
] %}

{{ component("card_list", {
    items: historicalEditions,
    columns: 4,
    small_cards: true,
    ratio_cards: "16x9",
    black_cards: true,
    tags_as_badges: true,
    details_ends: "Consulter",
    details_ends_icons: "arrow-right-line",
    hide_arrows: true
}) }}