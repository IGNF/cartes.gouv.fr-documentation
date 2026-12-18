---
title: Imagerie
layout: layouts/partenaire/parent_nav_tertiaire.njk
description: "La France vue du ciel et de l’espace : des couvertures de référence du territoire national en images aériennes et satellitaires"
eleventyComputed:
    link:
        title: Catalogue cartes.gouv.fr
        url: "{{ urls.rechercher_une_donnee }}/search"
quote: De l’orthophotographie à très haute résolution (5 cm) au suivi satellitaire régulier (30 cm à 1,5 m), l’offre image vous accompagne dans la gestion, l’aménagement et l’observation de votre territoire.
eleventyNavigation:
    key: Imagerie
    order: 2
    clickableParent: true
image:
    src: /img/partenaires/ign/imagerie.jpg
    alt: Imagerie
tertiaryTitle: Présentation
---

{% from "components/component.njk" import component with context %}

{% set imageryProducts = [
    {
        data: {
            title: "BD ORTHO®",
            url: urls.rechercher_une_donnee + "/dataset/IGNF_BD-ORTHO",
            description: "Ortho-images géoréférencées et assemblées à partir des acquisitions aériennes triennales de l’IGN, en couleurs et infrarouge, à 20 cm de résolution.",
            image: { src: "/img/partenaires/ign/imagerie/bd-ortho.jpg", alt: "BD ORTHO®" }
        }
    },
    {
        data: {
            title: "Ortho-Express",
            url: urls.rechercher_une_donnee + "/dataset/IGNF_ORTHO-EXPRESS",
            description: "Ortho-images aériennes à 20 cm, en couleurs et infrarouge, produites automatiquement et rapidement à partir des mêmes images que la BD ORTHO®.",
            image: { src: "/img/partenaires/ign/imagerie/ortho-express.jpg", alt: "Ortho-Express" }
        }
    },
    {
        data: {
            title: "ORTHO-SAT® Pléiades Neo",
            url: urls.rechercher_une_donnee + "/dataset/IGNF_ORTHO-SAT_PLEIADES-NEO",
            description: "Ortho-images issues d’acquisitions satellites Pléiades Neo à haute résolution de 30 cm, en couleurs et infrarouge, en complément de la BD ORTHO®.",
            image: { src: "/img/partenaires/ign/imagerie/ortho-sat-pleiades-neo.jpg", alt: "ORTHO-SAT® Pléiades Neo" }
        }
    },
    {
        data: {
            title: "ORTHO-SAT® Pléiades",
            url: urls.rechercher_une_donnee + "/dataset/IGNF_ORTHO-SAT_PLEIADES",
            description: "Ortho-images issues d’acquisitions satellites Pléiades à 50 cm de résolution. Ces images sont disponibles selon les commandes réalisées via le dispositif DINAMIS.",
            image: { src: "/img/partenaires/ign/imagerie/ortho-sat-pleiades.jpg", alt: "ORTHO-SAT® Pléiades" }
        }
    },
    {
        data: {
            title: "ORTHO-SAT® SPOT",
            url: urls.rechercher_une_donnee + "/dataset/IGNF_ORTHO-SAT_SPOT",
            description: "Ortho-images issues des acquisitions satellites SPOT 6/7 à 1,5 m de résolution. Elles couvrent l’ensemble du territoire annuellement.",
            image: { src: "/img/partenaires/ign/imagerie/ortho-sat-spot.jpg", alt: "ORTHO-SAT® SPOT" }
        }
    },
    {
        data: {
            title: "BD ORTHO® 8 cm",
            url: urls.rechercher_une_donnee + "/dataset/IGNF_BD-ORTHO",
            description: "Ortho-images de résolution 8 cm réalisées dans le cadre de la mutualisation entre mises à jour des PCRS et BD ORTHO®.",
            image: { src: "/img/partenaires/ign/imagerie/bd-ortho-8-cm.jpg", alt: "BD ORTHO® 8 cm" }
        }
    },
    {
        data: {
            title: "PCRS",
            url: urls.rechercher_une_donnee + "/dataset/IGNF_PCRS",
            description: "Ortho-images aériennes à très haute résolution, conformes au standard du CNIG. Elles sont produites en partenariat avec les collectivités et les gestionnaires de réseaux.",
            image: { src: "/img/partenaires/ign/imagerie/pcrs.jpg", alt: "PCRS" }
        }
    }
] %}

{{ component("card_list", {
    items: imageryProducts,
    columns: 4,
    title_tag: "h2",
    small_cards: true,
    ratio_cards: "16x9",
    black_cards: true,
    details_ends: "Consulter",
    details_ends_icons: "arrow-right-line",
    hide_arrows: true
}) }}