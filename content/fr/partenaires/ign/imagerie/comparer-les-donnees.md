---
title: Comparer les données
eleventyNavigation:
    order: 1
tertiaryTitle: Comparer les données
---

{% from "components/component.njk" import component with context %}

{{ component("table", {
    custom: true,
    class: "fr-table--bordered",
    first_column_bold: true,
    first_cell_background: "var(--grey-900-175)",
    first_column_background: "var(--background-contrast-grey)",
    first_row_background: "var(--blue-france-850-200)",
    cells_background: "var(--background-alt-grey)",
    headers: ["", "BD ORTHO®", "Ortho-Express", "ORTHO-SAT® Pléiades Neo", "ORTHO-SAT® Pléiades", "ORTHO-SAT® SPOT", "BD ORTHO® 8 cm", "PCRS"],
    data: [
        [
            "Résolution",
            "20 cm",
            "20 cm",
            "30 cm",
            "50 cm",
            "150 cm",
            "8 cm",
            "5 cm"
        ],
        [
            "Flux",
            "Ortho-mosaïque 8 bits – 3 canaux RVB et IRC*",
            "Ortho-mosaïque 8 bits – 3 canaux RVB et IRC*",
            "Ortho-mosaïque 8 bits – 3 canaux RVB et IRC*",
            "Ortho-mosaïque 8 bits – 3 canaux RVB",
            "Ortho-mosaïque 8 bits – 3 canaux RVB",
            "Ortho-mosaïque 8 bits – 3 canaux RVB",
            "Ortho-mosaïque 8 bits – 3 canaux RVB"
        ],
        [
            "Téléchargement",
            "Ortho-mosaïque 8 bits – 3 canaux RVB et IRC*",
            "Non",
            "Ortho-images unitaires 16 bits – 6 canaux RVB PIR Red Edge Deep Blue*",
            "Ortho-images unitaires 16 bits – 4 canaux RVB PIR*",
            "Ortho-images unitaires 16 bits – 4 canaux RVB PIR*",
            "Ortho-mosaïque 8 bits – 3 canaux RVB",
            "Ortho-mosaïque 8 bits – 3 canaux RVB"
        ],
        [
            "Classe de précision",
            "20 cm",
            "20 cm",
            "1 m",
            "1 m",
            "1 m",
            "10 cm",
            "10 cm"
        ],
        [
            "Type de rectification",
            "Ortho classique (MNT)",
            "Ortho vraie (MNS)",
            "Ortho classique (MNT)",
            "Ortho classique (MNT)",
            "Ortho classique (MNT)",
            "Ortho classique (MNT)",
            "Ortho classique (MNT) ou ortho vraie (MNS)"
        ],
        [
            "Délai de mise à disposition",
            "6 à 12 mois après acquisition",
            "2 à 5 mois après acquisition",
            "4 à 6 mois après acquisition",
            "0 à 2 mois après acquisition",
            "3 à 5 mois après acquisition",
            "6 à 8 mois après acquisition",
            "Maximum 12 mois après acquisition"
        ],
        [
            "Fenêtre d’acquisition",
            "Avril à octobre",
            "Avril à octobre",
            "Avril à octobre",
            "Toute l’année",
            "Mars à septembre",
            "Avril à octobre",
            "Mars à octobre"
        ],
        [
            "Couverture",
            "Métropole et DROM",
            "Métropole et DROM",
            "Selon commandes pour des compléments régionaux et zones localisées",
            "Littoraux et selon commandes",
            "Métropole",
            "Départements selon commande",
            "Selon commande APLC"
        ]
    ]
}) }}