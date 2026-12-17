let geoCaptchaReady = false;
const geoCaptchaConfig = window.__CARTESGOUVFR_DOCS_ENV__ ?? {};

function getGeoCaptchaToken() {
    return new Promise((resolve, reject) => {
        const options = {
            submit: (token) => {
                geoCaptchaReady = true;
                resolve(token);
            },
            cancel: () => {
                geoCaptchaReady = true;
                reject(new Error("GéoCaptcha non résolu"));
            },
        };
        if (geoCaptchaReady) {
            window.geoCaptcha.launch(options);
            return;
        }

        const script = document.createElement("script");
        const geocaptchaApiBaseUrl = geoCaptchaConfig.geocaptchaApiBaseUrl?.replace(/\/+$/, "");
        if (!geocaptchaApiBaseUrl) {
            reject(new Error("L'URL du GéoCaptcha n'est pas configurée."));
            return;
        }
        script.src = `${geocaptchaApiBaseUrl}/lib.js?dsfr=true`;
        script.async = true;
        let captchaScript;
        const fail = (error) => {
            script.remove();
            if (captchaScript) {
                captchaScript.remove();
            }
            reject(error);
        };
        script.onload = () => {
            captchaScript = Array.from(document.scripts).find((candidate) => candidate.src.startsWith(`${geocaptchaApiBaseUrl}/captcha`));
            if (!captchaScript) {
                fail(new Error("Impossible d'initialiser le GeoCaptcha."));
                return;
            }
            captchaScript.addEventListener("error", () => fail(new Error(`Impossible de charger ${captchaScript.src}`)), { once: true });
            window.geoCaptcha.captchas.push(options);
        };
        script.onerror = () => fail(new Error(`Impossible de charger ${script.src}`));
        document.head.appendChild(script);
    });
}

//remplissage automatique des champs si l'utilisateur est connecté
fetch(window.location.origin + "/api/users/me", {
    method: "GET",
    headers: {
        "X-Requested-With": "XMLHttpRequest",
    },
}).then(async function (res) {
    if (res.ok) {
        let result = await res.json();
        result.email ? (document.getElementsByName("email_contact")[0].value = result.email) : null;
        result.first_name ? (document.getElementsByName("first_name")[0].value = result.first_name) : null;
        result.last_name ? (document.getElementsByName("last_name")[0].value = result.last_name) : null;
    }
});

//booléen pour la validation du formulaire
let isFormValid = true;
let isSendingForm = false;

let firstInvalidField = null;

let setFirstInvalidField = function (inputId) {
    if (!firstInvalidField) {
        firstInvalidField = document.getElementById(inputId);
    }
};

//Listener pour le nombre de caractères restants du textarea
document.getElementById("input-message").addEventListener("input", function (e) {
    let num = 8000 - e.target.value.length;
    if (num > 1) {
        document.getElementById("input-message-messages-group").innerHTML = "<p class='fr-mt-2v fr-text--xs'>" + num + " caractères restants</p>";
    } else {
        document.getElementById("input-message-messages-group").innerHTML = "<p class='fr-mt-2v fr-text--xs'>" + num + " caractère restant</p>";
    }
});

//Récupération des alertes
fetch("https://data.geopf.fr/annexes/cartes.gouv.fr-config/public/alerts.json", { method: "GET", cache: "no-cache" }).then(async function (res) {
    let result = await res.json();
    for (let i in result) {
        //si alerte concernant la page nous-ecrire
        if (result[i].visibility.contact) {
            //ajout du HTML de l'alerte
            createAlertHTML(result[i]);
            //gestion de la visibilité et du style de l'alerte
            document.getElementById("contact-alert").classList.toggle("hidden");
            document.getElementById("contact-alert").classList.add("fr-notice--" + result[i].severity);
            break;
        }
    }
});

//fonction pour créer le HTML des alertes
let createAlertHTML = function (alert) {
    let container = document.createElement("div");
    container.classList.add("fr-container");
    container.setAttribute("name", "alert-container");
    let noticeBody = document.createElement("div");
    noticeBody.classList.add("fr-notice__body");
    let content = document.createElement("p");
    let title = document.createElement("span");
    title.classList.add("fr-notice__title");
    title.innerText = alert.title ? alert.title : "";
    let description = document.createElement("span");
    description.classList.add("fr-notice__desc");
    description.innerText = alert.description ? alert.description : "";
    let link = document.createElement("a");
    link.classList.add("fr-notice__link");
    if (alert.link) {
        link.setAttribute("title", alert.link.label + " - ouvre une nouvelle fenêtre");
        link.setAttribute("href", "https://cartes.gouv.fr" + alert.link.url);
        link.setAttribute("target", "_blank");
        link.innerText = alert.link.label;
    }
    let closeBtn = document.createElement("button");
    closeBtn.classList.add("fr-btn--close");
    closeBtn.classList.add("fr-btn");
    closeBtn.innerText = "Fermer";
    closeBtn.addEventListener("click", () => document.getElementById("contact-alert").classList.toggle("hidden"));

    content.append(title);
    content.append(description);
    content.append(link);
    noticeBody.append(content);
    noticeBody.append(closeBtn);
    container.append(noticeBody);
    document.getElementById("contact-alert").append(container);
};

//Fonction d'envoie du formulaire
let sendForm = async function () {
    if (isSendingForm) {
        return;
    }
    //récupération des valeurs du formulaire
    let cat = null;
    if (document.getElementsByName("category")[0].checked) {
        cat = document.getElementsByName("category")[0].value;
    } else if (document.getElementsByName("category")[1].checked) {
        cat = document.getElementsByName("category")[1].value;
    }

    let formContent = {
        email_contact: document.getElementsByName("email_contact")[0].value,
        first_name: document.getElementsByName("first_name")[0].value.trim(),
        last_name: document.getElementsByName("last_name")[0].value.trim(),
        category: cat,
        request_type: document.getElementsByName("request_type")[0].value,
        organization: document.getElementsByName("organization")[0].value.trim(),
        message: document.getElementsByName("message")[0].value,
        importance: document.getElementsByName("importance")[0].value,
    };

    //vérification de la validité du formulaire (met à jour le booléen isFormValid et affiche les messages d'erreurs si nécessaire)
    checkForm(formContent);

    //si le formulaire est valide, on envoie la requête POST vers la route "/api/contact/contact-us"
    if (isFormValid) {
        isSendingForm = true;
        const submitButton = document.getElementById("fr-button-:r22:");
        submitButton.disabled = true;
        document.title = "Nous écrire | Aide | cartes.gouv.fr";
        document.getElementById("contact-error").classList.add("hidden");

        let token;
        if (geoCaptchaConfig.geocaptchaEnabled) {
            try {
                token = await getGeoCaptchaToken();
            } catch (error) {
                document.getElementById("contact-error-content").innerText = error.message;
                document.getElementById("waiting-screen").classList.add("hidden");
                document.getElementById("contact-error").classList.remove("hidden");
                isSendingForm = false;
                submitButton.disabled = false;
                return;
            }
        }

        if (token) {
            formContent.geocaptchaToken = token;
        }
        document.getElementById("waiting-screen").classList.remove("hidden");

        await fetch(window.location.origin + "/api/contact/contact-us", {
            method: "POST",
            headers: {
                "X-Requested-With": "XMLHttpRequest",
            },
            body: JSON.stringify(formContent),
        })
            .then(async function (res) {
                if (!res.ok) {
                    //Gestion des erreurs
                    if (res.status.toString().match(/^5[0-9][0-9]$/)) {
                        throw new Error("Une erreur s'est produite lors de l'envoi de votre demande. Veuillez réessayer dans quelques instants.");
                    } else {
                        let result = await res.json();
                        throw new Error(result.detail ?? result.error ?? "Une erreur s’est produite lors de l’envoi de votre demande.");
                    }
                } else {
                    //si le requête s'est bien passée
                    window.location.replace(window.location.origin + "/aide/fr/nous-ecrire/demande-envoyee");
                }
            })
            .catch(function (error) {
                document.getElementById("contact-error-content").innerText = error.message;
                document.getElementById("waiting-screen").classList.add("hidden");
                document.getElementById("contact-error").classList.remove("hidden");
            })
            .finally(() => {
                isSendingForm = false;
                submitButton.disabled = false;
            });
    } else {
        document.title = "Erreur - Nous écrire | Aide | cartes.gouv.fr";
        firstInvalidField.focus();
    }
};

//Fonction de vérification de la validité du formulaire
let checkForm = function (formContent) {
    isFormValid = true;
    firstInvalidField = null;
    checkMail(formContent.email_contact);
    checkLastName(formContent.last_name);
    checkFirstName(formContent.first_name);
    checkCategory(formContent.category);
    checkOrganization(formContent.organization);
    checkMessage(formContent.message);
};

//Gestion de la validité du mail
let checkMail = function (mail) {
    document.getElementById("mail-input-group").classList.contains("fr-input-group--error")
        ? document.getElementById("mail-input-group").classList.toggle("fr-input-group--error")
        : null;
    document.getElementById("input-mail-messages-group").innerHTML = "";
    if (!mail || !mail.match(/^[\w-.]+@([\w-]+\.)+[\w-]{2,}$/)) {
        document.getElementById("mail-input-group").classList.toggle("fr-input-group--error");
        document.getElementById("input-mail-messages-group").innerHTML = "<p class='fr-error-text'> Veuillez saisir une adresse électronique valide </p>";
        setFirstInvalidField("input-mail");
        isFormValid = false;
    }
};

//Gestion de la validité du prénom
let checkFirstName = function (firstName) {
    document.getElementById("first-name-input-group").classList.contains("fr-input-group--error")
        ? document.getElementById("first-name-input-group").classList.toggle("fr-input-group--error")
        : null;
    document.getElementById("input-first-name-messages-group").innerHTML = "";
    if (!firstName) {
        document.getElementById("first-name-input-group").classList.toggle("fr-input-group--error");
        document.getElementById("input-first-name-messages-group").innerHTML = "<p class='fr-error-text'> Veuillez saisir votre prénom </p>";
        setFirstInvalidField("input-first-name");
        isFormValid = false;
    }
};

//Gestion de la validité du nom
let checkLastName = function (lastName) {
    document.getElementById("last-name-input-group").classList.contains("fr-input-group--error")
        ? document.getElementById("last-name-input-group").classList.toggle("fr-input-group--error")
        : null;
    document.getElementById("input-last-name-messages-group").innerHTML = "";
    if (!lastName) {
        document.getElementById("last-name-input-group").classList.toggle("fr-input-group--error");
        document.getElementById("input-last-name-messages-group").innerHTML = "<p class='fr-error-text'> Veuillez saisir votre nom </p>";
        setFirstInvalidField("input-last-name");
        isFormValid = false;
    }
};

//Gestion de la validité de la catégorie
let checkCategory = function (category) {
    document.getElementById("fr-fieldset-radio-messages-group").classList.contains("fr-input-group--error")
        ? document.getElementById("fr-fieldset-radio-messages-group").classList.toggle("fr-input-group--error")
        : null;
    document.getElementById("fr-fieldset-radio-messages-group").innerHTML = "";
    if (!category) {
        document.getElementById("fr-fieldset-radio-messages-group").classList.toggle("fr-input-group--error");
        document.getElementById("fr-fieldset-radio-messages-group").innerHTML =
            "<p class='fr-error-text'> Veuillez indiquer si vous êtes un particulier ou un professionnel </p>";
        setFirstInvalidField("input-category-0");
        isFormValid = false;
    }
};

//Gestion de la validité de l'organisation
let checkOrganization = function (organization) {
    document.getElementById("organization-input-group").classList.contains("fr-input-group--error")
        ? document.getElementById("organization-input-group").classList.toggle("fr-input-group--error")
        : null;
    document.getElementById("input-organization-messages-group").innerHTML = "";
    if (!organization && !document.getElementById("input-category-0").checked) {
        document.getElementById("organization-input-group").classList.toggle("fr-input-group--error");
        document.getElementById("input-organization-messages-group").innerHTML = "<p class='fr-error-text'> Veuillez saisir le nom de votre organisation </p>";
        setFirstInvalidField("input-organization");
        isFormValid = false;
    }
};

//Gestion de la validité du message
let checkMessage = function (message) {
    document.getElementById("message-input-group").classList.contains("fr-input-group--error")
        ? document.getElementById("message-input-group").classList.toggle("fr-input-group--error")
        : null;
    document.getElementById("input-message-messages-group").innerHTML = "";
    if (message.length < 10) {
        document.getElementById("message-input-group").classList.toggle("fr-input-group--error");
        document.getElementById("input-message-messages-group").innerHTML =
            "<p class='fr-error-text'> Veuillez saisir une demande d’au moins 10 caractères </p>";
        setFirstInvalidField("input-message");
        isFormValid = false;
    }
};

//Affichage de l'information complémentaire pour le signalement d'un contenu illicite
let onRequestTypeChange = function () {
    const isIllegal = document.getElementById("select-hint").value === "illegal_content";
    document.getElementById("select-hint-messages").innerHTML = isIllegal
        ? "<p class='fr-message fr-message--info'>Veuillez préciser les éléments suivants : nom de la personne physique ou morale signalant le contenu, lien de la page où figure le contenu litigieux, les raisons pour lesquelles le contenu litigieux est illicite</p>"
        : "";
};

//Gestion de l'affichage du champ "organisation" en fonction de la catégorie
let onCategoryChange = function () {
    if (document.getElementById("input-category-0").checked) {
        document.getElementById("organization-input-group").style.display = "none";
        document.getElementsByName("organization")[0].value = "";
    } else {
        document.getElementById("organization-input-group").style.display = "block";
    }
};
