---
title: Végétation et agriculture
eleventyNavigation:
    key: Végétation et agriculture
    order: 6
image:
    src: /img/partenaires/ign/referentiels-description-territoire/vegetation-agriculture.jpg
    alt: Végétation et agriculture
---

{% from "components/component.njk" import component with context %}

<div class="dsfr-doc-tab-navigation vegetation-nav">
  <div class="fr-sidemenu" data-fr-js-sidemenu-actionee="true">
    <div class="fr-sidemenu__inner">
      <button aria-expanded="false" aria-controls="dsfr-doc-tab-navigation--collapse" type="button" class="fr-sidemenu__btn" data-fr-js-collapse-button="true">
      Présentation
      </button>
      <div class="fr-collapse" id="dsfr-doc-tab-navigation--collapse" data-fr-js-collapse="true">
        <ul>
          <li>
            <div aria-current="page" class="dsfr-doc-tab-navigation__tab">
            Présentation
            </div>
          </li>
          <li>
            <a class="dsfr-doc-tab-navigation__tab" href="/fr/partenaires/ign/referentiels-description-territoire/vegetation-agriculture/comparer-les-donnees">Comparer les données</a>
          </li>
        </ul>
      </div>
    </div>
  </div>
</div>

<div data-pagefind-ignore>
  <h3>Dernières éditions</h3>
  <div class="fr-grid-row fr-grid-row--gutters vegetation">
    <div class="fr-grid-row fr-grid-row--gutters fr-mt-6w" data-pagefind-ignore>
      <div class="fr-col-12 fr-col-md-6 fr-col-lg-4">
      {{ component("card", {
          title: "Thème végétation BD TOPO",
          description: "Une cartographie harmonisée de la végétation combinant plusieurs bases nationales de référence et décrivant de manière cohérente les principales composantes végétalisées du territoire : forêts, zones arborées, landes ligneuses, zones herbacées, zones agricoles, haies",
          tags: ["IGN"],
          image: {src: "/img/partenaires/ign/referentiels-description-territoire/vegetation-agriculture/bdvege.png", alt: "RPG"},
          small: true,
          ratio:"16x9",
          black: true,
          detailEnd: '<a href=https://cartes.gouv.fr/rechercher-une-donnee/dataset/BETA-IGN_BD-FRANCE-TOPO-VEGETATION class="fr-link fr-text-mention--grey" data-fr-js-link-actionee="true"><span class="fr-icon-arrow-right-line" aria-hidden="true"></span>Consulter&nbsp;</a>'
        }) 
      }}  
      </div>
      <div class="fr-col-12 fr-col-md-6 fr-col-lg-4">
      {{ component("card", {
          title: "RPG",
          description: "Le Registre Parcellaire Graphique (RPG) est le système d’information géographique permettant l’identification de parcelles agricoles, c’est l’outil de référence pour l’instruction et le contrôle des aides PAC",
          tags: ["ASP"],
          image: {src: "/img/partenaires/ign/referentiels-description-territoire/vegetation-agriculture/rpg.jpg", alt: "RPG"},
          small: true,
          ratio:"16x9",
          black: true,
          detailEnd: '<a href=https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_RPG class="fr-link fr-text-mention--grey" data-fr-js-link-actionee="true"><span class="fr-icon-arrow-right-line" aria-hidden="true"></span>Consulter&nbsp;</a>'
        }) 
      }}  
      </div>
      <div class="fr-col-12 fr-col-md-6 fr-col-lg-4">
      {{ component("card", {
          title: "BCAE 9",
          description: "Les prairies sensibles identifiées par les règles des bonnes conditions agricoles environnementales",
          tags: ["MAASA"],
          image: {src: "/img/partenaires/ign/referentiels-description-territoire/vegetation-agriculture/bcae.jpg", alt: "BCAE"},
          small: true,
          ratio:"16x9",
          black: true,
          detailEnd: '<a href=https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BCAE class="fr-link fr-text-mention--grey" data-fr-js-link-actionee="true"><span class="fr-icon-arrow-right-line" aria-hidden="true"></span>Consulter&nbsp;</a>'
        }) 
      }}  
      </div>
      <div class="fr-col-12 fr-col-md-6 fr-col-lg-4">
      {{ component("card", {
          title: "Parcs et jardins ouverts au public",
          description: "La base de données Parcs et jardins publics ouverts au public répertorie les parcs et jardins accessibles au grand public à la date précise de la production",
          tags: ["DGALN"],
          image: {src: "/img/partenaires/ign/referentiels-description-territoire/vegetation-agriculture/parcs-jardins.jpg", alt: "Parcs et jardins ouverts au public"},
          small: true,
          ratio:"16x9",
          black: true,
          detailEnd: '<a href=https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_PARCS-JARDINS-PUBLICS-OUVERTS-PUBLIC class="fr-link fr-text-mention--grey" data-fr-js-link-actionee="true"><span class="fr-icon-arrow-right-line" aria-hidden="true"></span>Consulter&nbsp;</a>'
        }) 
      }}  
      </div>
      <div class="fr-col-12 fr-col-md-6 fr-col-lg-4">
      {{ component("card", {
          title: "BD Haie v2",
          description: "La BD Haie V2 est une version mise à jour et millésimmée de la BD Haie V1, c’est une couche nationale de référence des haies linéaires en France métropolitaine élaborée dans le cadre du dispositif de suivi des bocages (DSB) OFB-IGN initié en 2017",
          tags: ["MTE", "OFB"],
          image: {src: "/img/partenaires/ign/referentiels-description-territoire/vegetation-agriculture/bdhaiev2.jpg", alt: "BD Haie"},
          small: true,
          ratio:"16x9",
          black: true,
          detailEnd: '<a href=https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-HAIE class="fr-link fr-text-mention--grey" data-fr-js-link-actionee="true"><span class="fr-icon-arrow-right-line" aria-hidden="true"></span>Consulter&nbsp;</a>'
        }) 
      }}  
      </div>
      <div class="fr-col-12 fr-col-md-6 fr-col-lg-4">
      {{ component("card", {
          title: "Nature en ville",
          description: "Recenser les surfaces végétalisées et surfaces d’eau en contexte urbain",
          tags: ["DHUP"],
          image: {src: "/img/partenaires/ign/referentiels-description-territoire/vegetation-agriculture/nature-ville.jpg", alt: "Nature en ville"},
          small: true,
          ratio:"16x9",
          black: true,
          detailEnd: '<a href=https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_NATURE-EN-VILLE class="fr-link fr-text-mention--grey" data-fr-js-link-actionee="true"><span class="fr-icon-arrow-right-line" aria-hidden="true"></span>Consulter&nbsp;</a>'
        }) 
      }}  
      </div>
    </div>
  </div>
</div>

<div data-pagefind-ignore>
  <h3>Éditions historiques</h3>
  <div class="fr-grid-row fr-grid-row--gutters vegetation">
    <div class="fr-grid-row fr-grid-row--gutters fr-mt-6w" data-pagefind-ignore>
      <div class="fr-col-12 fr-col-md-6 fr-col-lg-4">
        {{ component("card", {
            title: "BD Haie v1",
            description: "La BD Haie V1 est la version initiale de la couche nationale de référence des haies linéaires en France métropolitaine, élaborée dans le cadre du dispositif de suivi des bocages (DSB), OFB-IGN initié en 2017",
            tags: ["MAASA", "MTE", "OFB"],
            image: {src: "/img/partenaires/ign/referentiels-description-territoire/vegetation-agriculture/bdhaie.jpg", alt: "BD Haie"},
            small: true,
            ratio:"16x9",
            black: true,
            detailEnd: '<a href=https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-HAIE class="fr-link fr-text-mention--grey" data-fr-js-link-actionee="true"><span class="fr-icon-arrow-right-line" aria-hidden="true"></span>Consulter&nbsp;</a>'
          }) 
        }}  
      </div>
    </div>
  </div>
</div>